# AutoLogic Diagnostic Library

AutoLogic is a browser-based automotive diagnostic reference application. The current deployment source is the packaged MVP archive:

`AutoLogic_PWA_MVP_0.4.0_OBDeX_9533_DTC.zip`

## Current repository layout

- `.github/workflows/deploy.yml` - GitHub Pages deployment workflow.
- `AutoLogic_PWA_MVP_0.4.0_OBDeX_9533_DTC.zip` - application package, extracted by the deployment workflow.
- `README.md` - this project overview.

## Deployment behaviour

The workflow extracts the archive, locates the folder containing `index.html`, and publishes that folder to GitHub Pages. Before deployment it checks that:

- `index.html`, `app.js`, `manifest.webmanifest`, `icon.svg`, `sw.js`, `README_UK.txt`, and `data/generic.min.json` exist.
- `data/generic.min.json` is valid JSON and contains exactly 9,533 top-level records.

The workflow is configured to run on pushes to `main` and by manual dispatch.

## Development and release safeguards

- Keep the packaged source archive intact unless a reviewed replacement is ready.
- Develop on a separate branch and review changes before merging to `main`.
- Do not claim a successful deployment until the GitHub Actions run and published Pages URL have been checked.
- The 9,533 figure is the workflow's expected top-level JSON record count; it is not an independent audit of diagnostic coverage or accuracy.

## Outstanding verification

The archive itself still needs to be extracted and its application files inspected and tested. The workflow definition establishes the intended deployment checks, but does not by itself prove that the current archive passes them or that the live application is functioning.
