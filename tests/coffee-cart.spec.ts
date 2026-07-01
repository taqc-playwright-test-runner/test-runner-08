import { expect, test } from '@playwright/test';

// App under test: Coffee Cart — https://seleniumbase.io/coffee/
// Routes: menu — /coffee/, cart — /coffee/cart
//
// This file is a structural skeleton only. Test bodies are intentionally
// left as test.skip(true, 'TODO: ...') placeholders — no locators or
// expect() assertions are implemented yet. Replace each TODO with the
// real steps/assertions described in the comment.

test.describe('Coffee Cart', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/coffee/');
  });

  test('Smoke: menu loads with drinks list and Total button @smoke', async ({ page }) => {
    const cups = page.locator('div.cup-body[aria-label][data-test]');
    await expect(cups).toHaveCount(9);

    const espressoMacchiatoCup = page.getByLabel('Espresso Macchiato');
    await expect(espressoMacchiatoCup).toBeVisible();

    const totalButton = page.getByLabel('Proceed to checkout');
    await expect(totalButton).toBeVisible();
    await expect(totalButton).toContainText('Total: $0.00');
  });

  test('Adding two different drinks updates the header cart counter and Total', async ({
    page,
  }) => {
    const espressoCup = page.locator('[data-test="Espresso"]');
    const espressoMacchiatoCup = page.locator('[data-test="Espresso_Macchiato"]');

    await espressoCup.click();
    await espressoMacchiatoCup.click();

    await expect(page.getByText('cart (2)')).toBeVisible();

    const totalButton = page.locator('[data-test="checkout"]');
    await expect(totalButton).toContainText('Total: $22.00');
  });

  test('Cart page lists exactly the added items', async ({ page }) => {
    const espressoCup = page.locator('[data-test="Espresso"]');
    const espressoMacchiatoCup = page.locator('[data-test="Espresso_Macchiato"]');

    await espressoCup.click();
    await espressoMacchiatoCup.click();

    await page.getByRole('link', { name: /cart/i }).click();
    const itemRows = page
      .locator('li.list-item')
      .filter({ has: page.getByRole('button', { name: /remove all/i }) });
    await expect(itemRows).toHaveCount(2);
  });

  test('Increasing item quantity on the cart page updates counter and Total', async ({ page }) => {
    const espressoMacchiatoCup = page.locator('[data-test="Espresso_Macchiato"]');
    await espressoMacchiatoCup.click();

    await page.getByRole('link', { name: /cart/i }).click();
    const addOneEspressoMacchiato = page.getByRole('button', {
      name: /^Add one Espresso Macchiato$/,
    });
    await addOneEspressoMacchiato.click();

    await expect(page.locator('[data-test="checkout"]')).toContainText('Total: $24.00');
    await expect(page.getByText('cart (2)')).toBeVisible();
  });

  test('Empty cart shows no items on a fresh session', async ({ page }) => {
    await page.getByRole('link', { name: /cart/i }).click();
    await expect(page.getByText('No coffee, go add some.')).toBeVisible();
  });

  test('Payment modal shows Name, Email and Submit', async ({ page }) => {
    await page.locator('[data-test="Espresso"]').click();
    await page.locator('[data-test="checkout"]').click();

    await expect(page.getByRole('heading', { name: 'Payment details' })).toBeVisible();
    await expect(page.getByRole('form', { name: 'Payment form' })).toBeVisible();

    await expect.soft(page.getByRole('textbox', { name: 'Name' })).toBeVisible();
    await expect.soft(page.getByRole('textbox', { name: 'Email' })).toBeVisible();
    await expect.soft(page.getByRole('button', { name: 'Submit' })).toBeVisible();
  });

  test.describe('Optional', () => {
    test('Promo dialog after a 3rd drink is dismissed with No', async () => {
      test.skip(
        true,
        'TODO (bonus): add 3 drinks so the promo dialog appears, click "No", ' +
          'then assert the scenario completes (e.g. cart still has 3 items)',
      );
    });

    test('Completed payment form shows a success message', async () => {
      test.skip(
        true,
        'TODO (bonus): open the payment modal, fill Name and Email, click Submit, ' +
          'assert a success message/state appears',
      );
    });

    test('Skipped on a specific browser with a documented reason', async ({ browserName }) => {
      test.skip(
        browserName === 'webkit',
        'webkit project is disabled in playwright.config.ts for this assignment',
      );
      test.skip(true, 'TODO (bonus): implement the real assertions for this scenario');
    });

    test('Annotated with a tracking issue', async () => {
      const issueUrl = 'https://example.com/issues/123';
      test.info().annotations.push({ type: 'issue', description: issueUrl });
      test.skip(true, 'TODO (bonus): implement the real assertions for this scenario');
    });
  });
});
