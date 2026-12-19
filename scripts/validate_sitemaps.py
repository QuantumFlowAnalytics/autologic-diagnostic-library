#!/usr/bin/env python3
"""Validate that AutoLogic's two published sitemaps describe the same real routes.

This checks repository source files and the preserved application archive. It does
not make network requests and does not modify production files.
"""
from pathlib import Path
from urllib.parse import urlparse
from zipfile import ZipFile
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
BASE = "https://autologicacademy.co.uk"
NS = {"sm": "http://www.sitemaps.org/schemas/sitemap/0.9"}


def read_locations(path: Path) -> list[str]:
    if not path.is_file():
        raise SystemExit(f"Missing sitemap: {path.relative_to(ROOT)}")
    try:
        document = ET.parse(path)
    except ET.ParseError as exc:
        raise SystemExit(f"Invalid XML in {path.relative_to(ROOT)}: {exc}") from exc
    root = document.getroot()
    if root.tag != f"{{{NS['sm']}}}urlset":
        raise SystemExit(f"Unexpected sitemap root element in {path.relative_to(ROOT)}")
    locations = []
    for node in root.findall("sm:url/sm:loc", NS):
        value = (node.text or "").strip()
        if not value:
            raise SystemExit(f"Empty <loc> in {path.relative_to(ROOT)}")
        locations.append(value)
    if not locations:
        raise SystemExit(f"No URL locations in {path.relative_to(ROOT)}")
    if len(locations) != len(set(locations)):
        raise SystemExit(f"Duplicate URL locations in {path.relative_to(ROOT)}")
    return locations


def source_for(url: str) -> Path | None:
    parsed = urlparse(url)
    if parsed.scheme != "https" or parsed.netloc != "autologicacademy.co.uk":
        raise SystemExit(f"Unexpected sitemap URL host or scheme: {url}")
    if parsed.query or parsed.fragment:
        raise SystemExit(f"Sitemap URL must not contain query or fragment: {url}")
    route = parsed.path
    if not route.startswith("/") or ".." in Path(route).parts:
        raise SystemExit(f"Unsafe sitemap route: {url}")
    if route == "/":
        return ROOT / "website/index.html"
    if route == "/app/":
        return None  # The app is sourced from the preserved ZIP archive.
    if route.endswith("/"):
        return ROOT / "website" / route.strip("/") / "index.html"
    return ROOT / "website" / route.lstrip("/")


primary = read_locations(ROOT / "sitemap.xml")
secondary = read_locations(ROOT / "website/sitemap.xml")
if set(primary) != set(secondary):
    missing_secondary = sorted(set(primary) - set(secondary))
    missing_primary = sorted(set(secondary) - set(primary))
    raise SystemExit(
        "Sitemap drift detected. "
        f"Missing from website/sitemap.xml: {missing_secondary}; "
        f"extra in website/sitemap.xml: {missing_primary}"
    )

for url in primary:
    source = source_for(url)
    if source is None:
        continue
    if not source.is_file():
        raise SystemExit(f"Sitemap route has no matching source page: {url} -> {source.relative_to(ROOT)}")

archive = ROOT / "AutoLogic_PWA_MVP_0.4.0_OBDeX_9533_DTC.zip"
if not archive.is_file():
    raise SystemExit("Preserved OBD application archive is missing.")
with ZipFile(archive) as bundle:
    app_indexes = [name for name in bundle.namelist() if name.endswith("index.html")]
    if len(app_indexes) != 1:
        raise SystemExit(f"Expected exactly one app index.html in archive; found {len(app_indexes)}")

print(f"Sitemap validation passed: {len(primary)} unique URLs; both sitemaps agree; all website routes map to source files; /app/ exists in the preserved application archive.")
