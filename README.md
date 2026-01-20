QA Skills Assessment – Surge Global
Assignment ID: 7558837:0

This repository contains my submission for the QA Skills Assessment provided by Surge Global.

The assessment is based on testing the “Related Products – Best Sellers” section for an e-commerce product page scenario. The work includes manual testing artifacts and a small set of automated test cases created using Playwright with JavaScript.

For the manual part, I prepared a test strategy, assumptions, preconditions, required test data, detailed positive and negative test cases, and sample defect reports. The test cases focus on validating category matching, price range consistency, UI behavior (such as maximum product limits), and edge scenarios like empty results and broken images.

For the automation part, I automated a selected number of important and stable test cases that are suitable for UI automation. These include:
- Verifying the visibility of the related products section
- Validating the maximum number of products displayed
- Checking category matching between main product and related products
- Validating price range consistency
- Handling scenarios where no related products are available
- Verifying behavior when a related product image is broken

Automation was implemented using Playwright (JavaScript). Since the actual production environment and real product URLs are not available, URLs, selectors and data were assumed to reflect realistic implementation scenarios.

This assignment was completed while I was learning Playwright fundamentals in parallel. My focus was on demonstrating my testing approach, understanding of real-world QA scenarios and ability to learn and apply new tools within a limited time frame, rather than writing perfect or advanced automation.

Tools used:
- Playwright
- JavaScript
- Node.js

To run the automated tests:
1. Clone the repository
2. Install dependencies: npm install
3. Run tests: npx playwright test

Author:
Maheesha Ranasinghe
QA Engineer
