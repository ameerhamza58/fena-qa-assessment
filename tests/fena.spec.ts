import { test, expect } from '@playwright/test';

// Test 1: Pricing page navigation

test('Verify FENA pricing page navigation', async ({ page }) => {

  await page.goto('https://www.fena.co/');

  await expect(page).toHaveTitle(/Fena/i);

  const decline = page.getByRole('button', {
    name: /^decline all$/i
  });

  await expect(decline).toBeVisible({ timeout: 15000 });
  await decline.click();

  await page.getByRole('link', {
    name: 'Pricing',
    exact: true
  }).first().click();

  await expect(page).toHaveURL(/\/pricing/);
  await expect(page).toHaveTitle(/Pricing/i);

});


// Test 2: Login required-field validation

test('Verify login required fields validation', async ({ page }) => {

  await page.goto('https://app.fena.co/sign-in');

  const signIn = page.getByRole('button', {
    name: /^sign in$/i
  });

  await signIn.click();

  await expect(page.getByText('Email is required', {
    exact: true
  })).toBeVisible();

  await expect(page.getByText('Password is required', {
    exact: true
  })).toBeVisible();

  await expect(signIn).toBeDisabled();

});


// Test 3: Mobile horizontal overflow

test('Verify mobile homepage has no horizontal overflow', async ({ page }) => {

  await page.goto('https://www.fena.co/');

  const decline = page.getByRole('button', {
    name: /^decline all$/i
  });

  await decline.click({ timeout: 15000 });

  await page.setViewportSize({
    width: 320,
    height: 884
  });

  const dimensions = await page.evaluate(() => ({
    viewportWidth: document.documentElement.clientWidth,
    documentWidth: document.documentElement.scrollWidth
  }));

  console.log('Viewport width:', dimensions.viewportWidth);
  console.log('Document width:', dimensions.documentWidth);

  expect(dimensions.documentWidth)
    .toBeLessThanOrEqual(dimensions.viewportWidth);

});