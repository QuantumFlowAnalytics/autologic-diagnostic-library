# TraceMethod Diagnostic Library

**Application version:** 0.4.0 (corrected build)  
**Application:** Free generic OBD-II reference library  
**Live website:** https://tracemethod.co.uk/  
**Live application:** https://tracemethod.co.uk/app/  
**Current educational PDF shop:** https://tracemethod.co.uk/shop/

TraceMethod is a browser-based reference library for generic OBD-II diagnostic trouble codes. Search a code to review its description and associated reference information.

## Repository application archive

The repository currently contains this application archive:

`TraceMethod_PWA_MVP_0.4.0_OBDeX_9533_DTC.zip`

This is the filename present in the GitHub repository. The archive is retained for technical history. Current Payhip products are educational PDF workbooks and bundles, distinct from the free hosted code library; review their individual listings in the shop.

The application dataset contains **9,533 records** with **9,533 unique code entries**. Exact-code lookup is designed to return the matching code rather than unrelated records that merely share a search term. General text search remains available.

## Use TraceMethod

1. Open the [TraceMethod application](https://tracemethod.co.uk/app/).
2. Enter a generic OBD-II code, such as `P0100`, `P0300` or `U0100`.
3. Review the returned description and related reference information.
4. Use the toolkit and manufacturer service information to guide further testing.

For the most reliable experience, use a current version of Chrome, Edge, Safari or Firefox with JavaScript enabled.

## Local use

Extract the application files into a folder. The app is designed to run as a web application. If opening `index.html` directly does not load the data, serve the extracted folder through a local HTTP server; browser security restrictions can block data requests from a `file://` page.

## Data and diagnostic limitations

The dataset contains 9,533 generic OBD-II reference records. A diagnostic trouble code is a starting point for diagnosis, not proof that a particular component has failed. Definitions and procedures can vary by manufacturer, model, year, engine and control module. Confirm findings against the exact vehicle's manufacturer service information and appropriate test procedures before repairs.

TraceMethod is an informational reference. It does not connect to a vehicle, read live ECU data, clear fault codes, program control modules or replace professional diagnostic equipment.

## Support and project links

- [TraceMethod – Automotive Diagnostics Academy website](https://tracemethod.co.uk/)
- [Live diagnostic application](https://tracemethod.co.uk/app/)
- [OBD-II guides](https://tracemethod.co.uk/guides/)
- [Current diagnostic resource shop](https://tracemethod.co.uk/shop/)
- [GitHub repository](https://github.com/QuantumFlowAnalytics/autologic-diagnostic-library)
- [Deployment workflow](https://github.com/QuantumFlowAnalytics/autologic-diagnostic-library/actions/workflows/deploy.yml)

## Winter Diagnostic Challenge

A free, mobile-friendly interactive training experience is published at https://tracemethod.co.uk/winter-diagnostic-challenge/. It contains two simulated learning cases: cold-morning slow cranking with battery and voltage-drop testing, and a diesel cold-start investigation that distinguishes engine-speed, preheat and fuel-pressure evidence. All example readings are explicitly illustrative, not vehicle specifications.
