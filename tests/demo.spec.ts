import { test, expect } from '@playwright/test';

test('homepage renders welcome title @SNC-1', async ({ page }) => {
  await test.step('Open welcome page', async () => {
    await page.setContent(
      '<div style="padding:40px;font-family:sans-serif"><h1>Welcome to Veriqa Demo</h1><p>Status: Ready</p></div>',
    );
  });

  await test.step('Verify welcome heading is visible', async () => {
    await expect(page.locator('h1')).toContainText('Veriqa');
  });
});

test('checkout error captures screenshot & trace', async ({ page }) => {
  await test.step('Open checkout payment summary', async () => {
    await page.setContent(
      '<div style="padding:40px;font-family:sans-serif"><h2>Payment Error 500</h2><p>Promo validation failed</p></div>',
    );
  });

  await test.step('Verify payment status shows success', async () => {
    await expect(page.locator('h2')).toHaveText('Payment Success', {
      timeout: 1000,
    });
  });
});
