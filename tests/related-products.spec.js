const { test, expect } = require('@playwright/test');

test.describe('Related Products - Best Sellers Section', () => {

  test('TC-A1: Verify related products section is displayed on main product page', async function({ page }){

    // ASSUMPTIONS:
    // 1. User lands on a wallet product page
    // 2. Related products section exists with text like "Best Sellers"
    // 3. No login is required to view product details

    // Step 1: Navigate to main product page
    // (Sample URL used since actual product URL is unknown)
    await page.goto('https://www.ebay.com/itm/sample-wallet-product');

    // Step 2: Wait until page content loads
    await page.waitForLoadState('domcontentloaded');

    // Step 3: Locate the related products section
    const relatedProductsSection = page.locator(
      'section:has-text("Best Sellers")'
    );

    // Step 4: Verify the section is visible
    await expect(relatedProductsSection).toBeVisible();

    // Step 5: Optional log
    console.log('Related products section is visible on product page');

  });



test('TC-A2: Verify maximum of 6 related products are displayed', async function({ page })  {

  // Navigate to product page
  await page.goto('https://www.ebay.com/itm/sample-wallet-product');

  // Wait until DOM is ready
  await page.waitForLoadState('domcontentloaded');

  // Locate Best Sellers section
  const bestSellersSection = page.locator('section:has-text("Best Sellers")');

  // Locate all related product items inside the section
  const relatedProducts = bestSellersSection.locator('.item'); 
  

  // Get count of related products
  const productCount = await relatedProducts.count();

  // Verify product count is NOT more than 6
  expect(productCount).toBeLessThanOrEqual(6);

  console.log(`Verified related products count: ${productCount}`);
});



test('TC-A3: Verify related products belong to same category as main product', async function({ page })  {

// Step 1: Navigate to main product page
  await page.goto('https://www.ebay.com/itm/sample-wallet-product');
  await page.waitForLoadState('domcontentloaded');

  // Step 2: Capture main product category (assumption: category breadcrumb exists)
  const mainCategory = await page.locator('.breadcrumbs a').last().innerText();
  console.log('Main Product Category:', mainCategory);

  // Step 3: Locate related products section
  const relatedProducts = page.locator('.related-products .product-item');
  const count = await relatedProducts.count();

  // Step 4: Validate each related product category/title
  for (let i = 0; i < count; i++) {
    const productTitle = await relatedProducts.nth(i).locator('.product-title').innerText();

    // Assertion: related product title/category contains main category keyword
    expect(productTitle.toLowerCase()).toContain(mainCategory.toLowerCase());

    console.log(`Verified related product ${i + 1} belongs to category: ${mainCategory}`);
  }
});



test('TC-A4: Verify related products are within acceptable price range', async function({ page })  {

  // Step 1: Navigate to main product page
  await page.goto('https://www.ebay.com/itm/sample-wallet-product');

  await page.waitForLoadState('domcontentloaded');

  // Step 2: Capture main product price
  const mainPriceText = await page.locator('.x-price-primary span').innerText();
  const mainPrice = parseFloat(mainPriceText.replace('$', ''));

  console.log(`Main product price: ${mainPrice}`);

  // Step 3: Define acceptable price range (±20%)
  const minPrice = mainPrice * 0.8;
  const maxPrice = mainPrice * 1.2;

  console.log(`Accepted price range: ${minPrice} - ${maxPrice}`);

  // Step 4: Locate related product prices
  const relatedPrices = page.locator('.best-seller-item .item-price');

  const count = await relatedPrices.count();

  // Step 5: Validate each related product price
  for (let i = 0; i < count; i++) {
    const priceText = await relatedPrices.nth(i).innerText();
    const price = parseFloat(priceText.replace('$', ''));

    console.log(`Related product ${i + 1} price: ${price}`);

    expect(price).toBeGreaterThanOrEqual(minPrice);
    expect(price).toBeLessThanOrEqual(maxPrice);
  }

  console.log('TC-A4 passed: All related products are within price range');
});



test('TC-A5: Verify related products belong to same category', async function({ page }) {

  // Step 1: Navigate to main product page
  await page.goto('https://www.ebay.com/itm/sample-wallet-product');

  await page.waitForLoadState('domcontentloaded');

  // Step 2: Capture main product category (breadcrumb)
  const mainCategory = await page
    .locator('.breadcrumbs a')
    .last()
    .innerText();

  console.log(`Main product category: ${mainCategory}`);

  // Step 3: Locate related products
  const relatedProducts = page.locator('.best-seller-item');

  const count = await relatedProducts.count();

  // Step 4: Validate category for each related product
  for (let i = 0; i < count; i++) {

    // Open related product in same tab
    await relatedProducts.nth(i).click();
    await page.waitForLoadState('domcontentloaded');

    // Capture related product category
    const relatedCategory = await page
      .locator('.breadcrumbs a')
      .last()
      .innerText();

    console.log(`Related product ${i + 1} category: ${relatedCategory}`);

    // Assertion
    expect(relatedCategory).toContain(mainCategory);

    // Go back to main product page
    await page.goBack();
    await page.waitForLoadState('domcontentloaded');
  }

  console.log('TC-A5 passed: All related products match the main category');
});



test('TC-A6: Verify maximum of 6 related products are displayed', async function({ page }){

  // Step 1: Navigate to main product page
  await page.goto('https://www.ebay.com/itm/sample-wallet-product');

  await page.waitForLoadState('domcontentloaded');

  // Step 2: Locate Best Sellers / Related Products section
  const relatedProducts = page.locator('.best-seller-item');

  // Step 3: Get count of related products
  const productCount = await relatedProducts.count();

  console.log(`Related products displayed: ${productCount}`);

  // Step 4: Validate count is not more than 6
  expect(productCount).toBeLessThanOrEqual(6);

  console.log('TC-A6 passed: Related products count is within limit');
});



test('TC-A7: Verify related products are within same price range', async function({ page }) {

  // Step 1: Open main product page
  await page.goto('https://www.ebay.com/itm/sample-wallet-product');
  await page.waitForLoadState('domcontentloaded');

  // Step 2: Get main product price
  const mainPriceText = await page.locator('.main-product-price').innerText();
  const mainPrice = parseFloat(mainPriceText.replace('$', ''));

  console.log(`Main product price: ${mainPrice}`);

  // Step 3: Define acceptable price range (+/- 20%)
  const minPrice = mainPrice * 0.8;
  const maxPrice = mainPrice * 1.2;

  console.log(`Allowed price range: ${minPrice} - ${maxPrice}`);

  // Step 4: Get related product prices
  const relatedPrices = page.locator('.best-seller-item .price');

  const count = await relatedPrices.count();

  // Step 5: Validate each related product price
  for (let i = 0; i < count; i++) {
    const priceText = await relatedPrices.nth(i).innerText();
    const price = parseFloat(priceText.replace('$', ''));

    console.log(`Related product ${i + 1} price: ${price}`);

    expect(price).toBeGreaterThanOrEqual(minPrice);
    expect(price).toBeLessThanOrEqual(maxPrice);
  }

  console.log('TC-A7 passed: All related products are within price range');
});



test('TC-A8: Verify related products belong to same category', async function({ page }) {

  await page.goto('https://www.ebay.com/itm/sample-wallet-product');
  await page.waitForLoadState('domcontentloaded');

  // Step 1: Get main product category
  const mainCategory = await page.locator('.breadcrumb-category').innerText();
  console.log(`Main category: ${mainCategory}`);

  // Step 2: Get related product categories
  const relatedCategories = page.locator('.best-seller-item .category');

  const count = await relatedCategories.count();

  // Step 3: Validate each related product category
  for (let i = 0; i < count; i++) {
    const relatedCategory = await relatedCategories.nth(i).innerText();
    console.log(`Related product ${i + 1} category: ${relatedCategory}`);

    expect(relatedCategory).toBe(mainCategory);
  }

  console.log('TC-A8 passed: All related products belong to same category');
});



test('TC-A9: Verify behavior when no related products are available', async function({ page }) {

  // Step 1: Navigate to product page
  // (Assume this product has NO related best sellers)
  await page.goto('https://www.ebay.com/itm/sample-wallet-no-related');

  await page.waitForLoadState('domcontentloaded');

  // Step 2: Locate the Best Sellers / Related Products section
  const relatedSection = page.locator(
    'section:has-text("Best Sellers")'
  );

  // Step 3: Validate expected behavior
  // Case 1: Section should NOT be visible
  await expect(relatedSection).toHaveCount(0);

  // Optional Case 2 (if application shows an empty message instead)
  const emptyMessage = page.locator(
    'text=No related products available'
  );

  if (await emptyMessage.count() > 0) {
    await expect(emptyMessage).toBeVisible();
  }

  console.log('TC-A9 passed: Application handled no related products scenario correctly.');
});


test('TC-A11: Verify broken image handling for related products', async function({ page }) {

  // Step 1: Navigate to product page
  await page.goto('https://www.ebay.com/itm/sample-wallet-product');

  await page.waitForLoadState('domcontentloaded');

  // Step 2: Locate related product images
  const relatedImages = page.locator(
    'section:has-text("Best Sellers") img'
  );

  // Ensure at least one related product exists
  const imageCount = await relatedImages.count();
  expect(imageCount).toBeGreaterThan(0);

  // Step 3: Check each image is loaded correctly
  for (let i = 0; i < imageCount; i++) {

    const image = relatedImages.nth(i);

    // Validate image is visible
    await expect(image).toBeVisible();

    // Validate image is NOT broken
    const isImageLoaded = await image.evaluate(img => img.complete && img.naturalWidth > 0);

    expect(isImageLoaded).toBeTruthy();
  }

  console.log('TC-A11 passed: Broken images are handled correctly.');
});

})
