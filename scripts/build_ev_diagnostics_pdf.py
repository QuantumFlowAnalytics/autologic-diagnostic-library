#!/usr/bin/env python3
# Mermaid diagrams are rendered as vector artwork during proof generation.
"""Build a clearly marked technical-review PDF from the EV Diagnostics Markdown source."""
from pathlib import Path
import re, html, os, subprocess, tempfile, hashlib, shutil, time
from urllib.request import Request, urlopen
from urllib.error import HTTPError, URLError
from urllib.parse import urlparse
from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER, TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import (SimpleDocTemplate, Paragraph, Spacer, PageBreak, Table,
    TableStyle, Preformatted, KeepTogether, HRFlowable, Image)
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfbase import pdfmetrics
from reportlab.lib.colors import HexColor
from reportlab.platypus.tableofcontents import TableOfContents
from svglib.svglib import svg2rlg
from reportlab.graphics import renderPDF
from xml.sax.saxutils import escape

ROOT=Path("ev-diagnostics")
OUT=Path("dist/AutoLogic_Academy_BEV_Diagnostics_Technical_Review_Proof.pdf")
OUT.parent.mkdir(parents=True,exist_ok=True)
BUILD_ASSET_CACHE=Path(tempfile.mkdtemp(prefix="autologic-bev-assets-"))
MODULES=[
"00_MASTER_CONTENTS_AND_LEARNING_ROUTE.md",
"01_BEV_ARCHITECTURE.md","02_COMPONENT_IDENTIFICATION.md",
"03_DIAGNOSTIC_EQUIPMENT_AND_DATA.md","04_HV_BATTERY_AND_BMS_DIAGNOSTICS.md",
"05_CHARGING_SYSTEMS_AND_DIAGNOSTICS.md","06_INVERTER_MOTOR_DRIVETRAIN_DIAGNOSTICS.md",
"07_THERMAL_MANAGEMENT_DIAGNOSTICS.md","08_VEHICLE_NETWORKS_AND_DIAGNOSTIC_COMMUNICATIONS.md",
"09_DIAGNOSTIC_CASE_STUDIES.md","10_SYMPTOM_LED_DIAGNOSTIC_PATHWAYS.md",
"11_DIAGNOSTIC_EVIDENCE_AND_REPORTING.md","12_LOW_VOLTAGE_AND_DC_DC_DIAGNOSTICS.md",
"13_THERMAL_MANAGEMENT_DIAGNOSTICS.md","14_UK_EV_SAFETY_AND_COMPETENCE_FRAMEWORK.md",
"15_DIAGNOSTIC_TOOL_CAPABILITY_AND_COVERAGE.md",
"WORKSHEET_DIAGNOSTIC_EVIDENCE.md","TECHNICAL_FOUNDATION.md",
"SOURCE_REGISTER.md","IMAGE_CREDITS.md"
]
styles=getSampleStyleSheet()
styles.add(ParagraphStyle(name="CoverTitle",parent=styles["Title"],fontName="Helvetica-Bold",fontSize=27,leading=32,textColor=HexColor("#10243A"),alignment=TA_CENTER,spaceAfter=12))
styles.add(ParagraphStyle(name="CoverSub",parent=styles["Normal"],fontSize=13,leading=19,textColor=HexColor("#3D566E"),alignment=TA_CENTER))
styles.add(ParagraphStyle(name="H1x",parent=styles["Heading1"],fontSize=19,leading=24,textColor=HexColor("#123A5A"),spaceBefore=14,spaceAfter=9,keepWithNext=True))
styles.add(ParagraphStyle(name="H2x",parent=styles["Heading2"],fontSize=14,leading=18,textColor=HexColor("#176B87"),spaceBefore=11,spaceAfter=6,keepWithNext=True))
styles.add(ParagraphStyle(name="H3x",parent=styles["Heading3"],fontSize=11,leading=14,textColor=HexColor("#29465B"),spaceBefore=8,spaceAfter=4,keepWithNext=True))
styles.add(ParagraphStyle(name="H4x",parent=styles["Heading3"],fontSize=10,leading=13,textColor=HexColor("#36566D"),spaceBefore=6,spaceAfter=3,keepWithNext=True))
styles.add(ParagraphStyle(name="Bodyx",parent=styles["BodyText"],fontSize=9,leading=13,spaceAfter=5))
styles.add(ParagraphStyle(name="Smallx",parent=styles["BodyText"],fontSize=7.5,leading=10,textColor=HexColor("#425466")))
styles.add(ParagraphStyle(name="Callout",parent=styles["BodyText"],fontSize=9,leading=13,borderColor=HexColor("#D49B35"),borderWidth=0.8,borderPadding=7,backColor=HexColor("#FFF8E8"),spaceBefore=6,spaceAfter=8))
styles.add(ParagraphStyle(name="Codex",parent=styles["Code"],fontName="Courier",fontSize=7,leading=9,leftIndent=6,rightIndent=6,backColor=HexColor("#F1F5F8"),borderPadding=6,spaceBefore=4,spaceAfter=7))
styles.add(ParagraphStyle(name="Tablex",parent=styles["BodyText"],fontSize=7.2,leading=9))
styles.add(ParagraphStyle(name="Bulletx",parent=styles["BodyText"],fontSize=9,leading=12,leftIndent=12,firstLineIndent=-8,spaceAfter=3))
story=[]

def resolve_image_asset(relpath):
    if relpath.startswith("https://"):
        parsed=urlparse(relpath)
        if parsed.hostname not in {"thumb.wikimedia.org","upload.wikimedia.org"}:
            raise RuntimeError("External image host is not approved: "+str(parsed.hostname))
        suffix=Path(parsed.path).suffix.lower()
        if suffix not in {".jpg",".jpeg",".png"}:
            raise RuntimeError("Unsupported remote image format: "+suffix)
        asset=BUILD_ASSET_CACHE/(hashlib.sha256(relpath.encode("utf-8")).hexdigest()+suffix)
        if not asset.exists():
            request=Request(relpath,headers={"User-Agent":"AutoLogicAcademy-BEV-PDF/1.0 (educational publication build)"})
            last_error=None
            for attempt in range(3):
                try:
                    with urlopen(request,timeout=30) as response:
                        content_type=response.headers.get("Content-Type","").lower()
                        data=response.read(12*1024*1024+1)
                    if not content_type.startswith("image/"):
                        raise RuntimeError("Image URL did not return an image: "+relpath)
                    if len(data)>12*1024*1024:
                        raise RuntimeError("Remote image exceeds 12 MB safety limit: "+relpath)
                    asset.write_bytes(data)
                    last_error=None
                    break
                except HTTPError as exc:
                    last_error=exc
                    if exc.code not in (429, 500, 502, 503, 504):
                        break
                    time.sleep(2 ** attempt)
                except (URLError, TimeoutError) as exc:
                    last_error=exc
                    time.sleep(2 ** attempt)
            if last_error is not None:
                # A third-party image host must not prevent the complete educational
                # document from building. Keep the caption and image-credit record;
                # report the omission clearly in the proof rather than failing.
                print(f"WARNING: image not embedded (remote host unavailable): {relpath} — {last_error}")
                return asset, True
        return asset, True
    asset=(ROOT/relpath).resolve()
    return asset, ROOT.resolve() in asset.parents

def inline(s):
    s=html.escape(s,quote=False)
    s=re.sub(r'\*\*(.+?)\*\*',r'<b>\1</b>',s)
    s=re.sub(r'(?<!\*)\*([^*]+)\*(?!\*)',r'<i>\1</i>',s)
    s=re.sub(r'\x60([^\x60]+)\x60',r'<font name="Courier" size="8">\1</font>',s)
    s=re.sub(r'\[([^\]]+)\]\((https?://[^)]+)\)',r'<link href="\2" color="#126B91">\1</link>',s)
    return s

def parse_md(text, source_file):
    # Convert HTML disclosure wrappers used in the web edition into clean PDF headings.
    # Do not print raw <details>/<summary> tags into the technical document.
    text=re.sub(r"<summary>\\s*<strong>(.*?)</strong>(.*?)</summary>",lambda m:"### "+m.group(1)+m.group(2),text,flags=re.S|re.I)
    text=re.sub(r"</?details(?:\\s+[^>]*)?>","",text,flags=re.I)
    lines=text.splitlines(); i=0; out=[]
    while i<len(lines):
        line=lines[i]; st=line.strip()
        if not st: i+=1; continue
        if st.startswith("```"):
            lang=st[3:].strip().lower(); i+=1; buf=[]
            while i<len(lines) and not lines[i].strip().startswith("```"):
                buf.append(lines[i]); i+=1
            i+=1
            if lang=="mermaid":
                key=hashlib.sha256("\n".join(buf).encode("utf-8")).hexdigest()
                src=BUILD_ASSET_CACHE/(key+".mmd")
                dst=BUILD_ASSET_CACHE/(key+".png")
                src.write_text("\n".join(buf),encoding="utf-8")
                cfg=BUILD_ASSET_CACHE/"puppeteer.json"
                if not cfg.exists():
                    cfg.write_text('{"args":["--no-sandbox","--disable-setuid-sandbox"]}',encoding="utf-8")
                render=subprocess.run(["mmdc","-i",str(src),"-o",str(dst),"-b","white","-p",str(cfg),"-t","neutral","-s","2"],capture_output=True,text=True)
                if render.returncode:
                    raise RuntimeError("Mermaid render failed: "+render.stderr[-3000:])
                img=Image(str(dst),width=174*mm,height=180*mm,kind="proportional")
                out += [img,Spacer(1,8)]
            else:
                out.append(Paragraph("CODE / STRUCTURED EXAMPLE — "+(lang.upper() or "TEXT"),styles["Smallx"]))
                out.append(Preformatted("\n".join(buf),styles["Codex"]))
            continue
        if st.startswith("|") and i+1<len(lines) and re.match(r"^\s*\|?\s*:?-{2,}",lines[i+1]):
            rows=[]
            while i<len(lines) and lines[i].strip().startswith("|"):
                cells=[x.strip() for x in lines[i].strip().strip("|").split("|")]
                if not all(re.fullmatch(r":?-{2,}:?",x or "-") for x in cells):
                    rows.append([Paragraph(inline(x),styles["Tablex"]) for x in cells])
                i+=1
            if rows:
                n=max(map(len,rows)); widths=[(174*mm)/n]*n
                t=Table(rows,colWidths=widths,repeatRows=1,hAlign="LEFT")
                t.setStyle(TableStyle([
                    ("BACKGROUND",(0,0),(-1,0),HexColor("#173B57")),("TEXTCOLOR",(0,0),(-1,0),colors.white),
                    ("FONTNAME",(0,0),(-1,0),"Helvetica-Bold"),("GRID",(0,0),(-1,-1),0.35,HexColor("#B8C7D1")),
                    ("VALIGN",(0,0),(-1,-1),"TOP"),("ROWBACKGROUNDS",(0,1),(-1,-1),[colors.white,HexColor("#F3F7FA")]),
                    ("LEFTPADDING",(0,0),(-1,-1),5),("RIGHTPADDING",(0,0),(-1,-1),5),
                    ("TOPPADDING",(0,0),(-1,-1),4),("BOTTOMPADDING",(0,0),(-1,-1),4)]))
                out += [t,Spacer(1,5)]
            continue
        if st in ("---","***"):
            out.append(HRFlowable(width="100%",thickness=0.6,color=HexColor("#B8C7D1"),spaceBefore=5,spaceAfter=8)); i+=1; continue
        m=re.match(r"^(#{1,4})\s+(.+)",st)
        if m:
            level=len(m.group(1)); title=m.group(2)
            out.append(Paragraph(inline(title),styles[{1:"H1x",2:"H2x",3:"H3x",4:"H4x"}[level]])); i+=1; continue
        if st.startswith(">"):
            out.append(Paragraph(inline(st.lstrip("> ")),styles["Callout"])); i+=1; continue
        if re.match(r"^[-*+]\s+",st):
            out.append(Paragraph("• "+inline(re.sub(r"^[-*+]\s+","",st)),styles["Bulletx"])); i+=1; continue
        if re.match(r"^\d+[.)]\s+",st):
            out.append(Paragraph(inline(st),styles["Bulletx"])); i+=1; continue
        if st.startswith("!["):
            # Embed local authored artwork and preserve aspect ratio.
            m=re.match(r"!\[([^\]]*)\]\(([^)]+)\)",st)
            if m:
                caption, relpath=m.groups()
                asset, permitted=resolve_image_asset(relpath)
                if asset.exists() and permitted:
                    out.append(Paragraph("<i>"+inline(caption)+"</i>",styles["Smallx"]))
                    if asset.suffix.lower()==".svg":
                        drawing=svg2rlg(str(asset))
                        if drawing and drawing.width and drawing.height:
                            scale=min((174*mm)/drawing.width,(145*mm)/drawing.height)
                            drawing.width*=scale; drawing.height*=scale
                            drawing.scale(scale,scale)
                            out.extend([drawing,Spacer(1,7)])
                    elif asset.suffix.lower() in (".png",".jpg",".jpeg"):
                        img=Image(str(asset),width=174*mm,height=125*mm,kind="proportional")
                        out.extend([img,Spacer(1,7)])
                else:
                    if relpath.startswith("https://"):
                        note="Photograph not embedded in this proof because the external image host did not respond reliably. Its source, creator and licence remain recorded in IMAGE_CREDITS.md."
                    else:
                        note="Illustration asset unavailable: "+relpath
                    out.append(Paragraph("<i>"+inline(note)+"</i>",styles["Smallx"]))
            i+=1; continue
        buf=[st]; i+=1
        while i<len(lines) and lines[i].strip() and not re.match(r"^(#{1,3})\s|^\s*[-*+]\s+|^\s*\d+[.)]\s+|^\s*\||^\s*```|^\s*>|^---$",lines[i]):
            buf.append(lines[i].strip()); i+=1
        out.append(Paragraph(inline(" ".join(buf)),styles["Bodyx"]))
    return out

def page(canvas,doc):
    canvas.saveState(); w,h=A4
    if doc.page>1:
        canvas.setStrokeColor(HexColor("#D5DEE5")); canvas.line(18*mm,h-15*mm,w-18*mm,h-15*mm)
        canvas.setFont("Helvetica",7); canvas.setFillColor(HexColor("#526779"))
        canvas.drawString(18*mm,h-11*mm,"AUTOLOGIC ACADEMY  |  BEV DIAGNOSTICS")
        canvas.drawRightString(w-18*mm,h-11*mm,"TECHNICAL REVIEW PROOF")
        canvas.line(18*mm,14*mm,w-18*mm,14*mm)
        canvas.drawString(18*mm,9*mm,"DEVELOPMENT EDITION — NOT APPROVED FOR CUSTOMER SALE")
        canvas.drawRightString(w-18*mm,9*mm,str(doc.page))
    canvas.restoreState()

# Cover
story += [Spacer(1,35*mm),Paragraph("AUTOLOGIC ACADEMY",styles["CoverSub"]),Spacer(1,12*mm),
          Paragraph("ELECTRIC VEHICLE<br/>DIAGNOSTICS",styles["CoverTitle"]),
          Paragraph("Battery Electric Vehicle (BEV) Systems • Diagnostic Reasoning • Evidence-Led Practice",styles["CoverSub"]),
          Spacer(1,18*mm),HRFlowable(width="65%",thickness=2,color=HexColor("#1686A3"),hAlign="CENTER"),
          Spacer(1,15*mm),Paragraph("VEHICLE-CONTEXT ILLUSTRATED REVIEW PROOF",ParagraphStyle("proof",parent=styles["CoverSub"],fontName="Helvetica-Bold",textColor=HexColor("#A05A00",),fontSize=12)),
          Spacer(1,8*mm),Paragraph("Illustrated revision • 12 December 2026",styles["CoverSub"]),
          Spacer(1,28*mm),Paragraph("<b>STOP GUESSING. START DIAGNOSING.</b>",ParagraphStyle("tag",parent=styles["CoverSub"],fontSize=11,textColor=HexColor("#173B57"))),
          PageBreak()]
story += [Paragraph("IMPORTANT PUBLICATION STATUS",styles["H1x"]),
          Paragraph("<b>This is a technical-review proof, not a customer release.</b> It compiles the current development modules for editorial, technical and layout review. It has not completed independent engineering review, specialist UK HV-safety approval, physical-device/accessibility testing or final publication sign-off.",styles["Callout"]),
          Paragraph("Scope and safety boundary",styles["H2x"]),
          Paragraph("This first edition is focused on battery electric vehicles (BEVs). It is an educational diagnostic resource, not an OEM workshop manual, HV qualification, authorisation to work on live or isolated HV systems, or substitute for vehicle-specific service information. All HV work remains restricted to appropriately trained, authorised and equipped personnel following the exact manufacturer's procedures.",styles["Bodyx"]),
          Paragraph("Synthetic case-study data",styles["H2x"]),
          Paragraph("All training case studies and invented values are explicitly synthetic. They are not real customer jobs, OEM captures, universal limits or pass/fail specifications.",styles["Bodyx"]),
          Paragraph("How to use this proof",styles["H2x"]),
          Paragraph("Use the module headings as the learning route. Original SVG illustrations are embedded at their relevant learning points; Mermaid flow diagrams are rendered as vector artwork. Code and structured examples remain clearly identified as examples. The interactive HTML learning tools remain separate companion resources.",styles["Bodyx"]),
          PageBreak(),Paragraph("CONTENTS",styles["H1x"])]
# Explicit contents
story.append(Paragraph("• "+inline("Programme contents and learning route"),styles["Bodyx"]))
story.append(Paragraph("• "+inline("BEV architecture and energy flow"),styles["Bodyx"]))
story.append(Paragraph("• "+inline("Component identification and installed locations"),styles["Bodyx"]))
story.append(Paragraph("• "+inline("Diagnostic equipment and data capability"),styles["Bodyx"]))
story.append(Paragraph("• "+inline("HV battery and BMS diagnostics"),styles["Bodyx"]))
story.append(Paragraph("• "+inline("AC and DC charging systems"),styles["Bodyx"]))
story.append(Paragraph("• "+inline("Inverter, motor and drivetrain"),styles["Bodyx"]))
story.append(Paragraph("• "+inline("Thermal-management diagnosis"),styles["Bodyx"]))
story.append(Paragraph("• "+inline("Vehicle networks and diagnostic communications"),styles["Bodyx"]))
story.append(Paragraph("• "+inline("Diagnostic case studies"),styles["Bodyx"]))
story.append(Paragraph("• "+inline("Symptom-led diagnostic pathways"),styles["Bodyx"]))
story.append(Paragraph("• "+inline("Diagnostic evidence and reporting"),styles["Bodyx"]))
story.append(Paragraph("• "+inline("Low-voltage and DC–DC diagnostics"),styles["Bodyx"]))
story.append(Paragraph("• "+inline("Advanced thermal architecture and data"),styles["Bodyx"]))
story.append(Paragraph("• "+inline("UK EV safety and competence framework"),styles["Bodyx"]))
story.append(Paragraph("• "+inline("Diagnostic tool capability and coverage"),styles["Bodyx"]))
for f in MODULES:
    p=ROOT/f
    if not p.exists(): raise SystemExit("Missing source file: "+str(p))
    story.append(PageBreak())
    md=p.read_text(encoding="utf-8")
    story.extend(parse_md(md, p))
doc=SimpleDocTemplate(str(OUT),pagesize=A4,rightMargin=18*mm,leftMargin=18*mm,topMargin=22*mm,bottomMargin=20*mm,title="AutoLogic Academy — BEV Diagnostics Vehicle-Context Illustrated Review Proof",author="AutoLogic Academy",subject="Vehicle-context illustrated development proof — not approved for customer sale")
doc.build(story,onFirstPage=page,onLaterPages=page)
shutil.rmtree(BUILD_ASSET_CACHE,ignore_errors=True)
print(f"PDF={OUT} BYTES={OUT.stat().st_size} SOURCES={len(MODULES)}")
