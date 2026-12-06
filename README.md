# AutoLogic Diagnostic Library

**Version:** 0.4.0  
**Product type:** Browser-based automotive diagnostic reference  
**Live application:** https://quantumflowanalytics.github.io/autologic-diagnostic-library/

**OBD-II code reference and product information:** https://quantumflowanalytics.github.io/autologic-diagnostic-library/obd2-code-reference.html
**AutoLogic Academy website:** https://quantumflowanalytics.github.io/autologic-diagnostic-library/website/

AutoLogic is a searchable reference library for generic OBD-II diagnostic trouble codes. Enter a code to view its description and associated reference information, then follow the available links to research the issue further.

## Included application

The release source package is:

`AutoLogic_PWA_MVP_0.4.0_OBDeX_9533_DTC.zip`

The package contains the Progressive Web App (PWA) application and its diagnostic data. The deployment workflow checks for the application entry point, required assets and a JSON dataset containing 9,533 records.

## Use AutoLogic

1. Open the [live AutoLogic application](https://quantumflowanalytics.github.io/autologic-diagnostic-library/).
2. Enter a generic OBD-II trouble code, for example `P0100`, `P0300` or `U0100`.
3. Review the returned description and related information.
4. Follow the available reference links to investigate further.

For the most reliable experience, use a current version of Chrome, Edge, Safari or Firefox with JavaScript enabled and an internet connection.

## Download and local use

Download the ZIP package from this repository and extract it. The app is designed to run as a web application. If opening `index.html` directly from the file system does not load the data, serve the extracted folder through a local HTTP server instead; browser security restrictions can block data requests from a `file://` page.

## Data and limitations

The current dataset is described by the project build as 9,533 generic OBD-II records. A diagnostic trouble code is a starting point for diagnosis, not a definitive diagnosis of a failed component. Code definitions and diagnostic procedures can vary by manufacturer, model, year, engine and control module. Always confirm findings against the vehicle manufacturer's service information and appropriate test procedures before carrying out repairs.

AutoLogic is an informational reference. It does not connect to a vehicle, read live ECU data, clear fault codes, program control modules or replace professional diagnostic equipment.

## Support

For purchase or product support, use the contact or messaging facility on the marketplace product page from which AutoLogic was purchased. No personal email address is published in this repository.

## Project links

- [AutoLogic Academy website](https://quantumflowanalytics.github.io/autologic-diagnostic-library/website/)
- [OBD-II code reference and product information](https://quantumflowanalytics.github.io/autologic-diagnostic-library/obd2-code-reference.html)
- [Live application](https://quantumflowanalytics.github.io/autologic-diagnostic-library/)
- [GitHub repository](https://github.com/QuantumFlowAnalytics/autologic-diagnostic-library)
- [Deployment workflow](https://github.com/QuantumFlowAnalytics/autologic-diagnostic-library/actions/workflows/deploy.yml)
