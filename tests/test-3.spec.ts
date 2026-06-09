import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.hepsiburada.com/');
  await page.getByText('Kabul Et', { exact: true }).click();
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Listene ekle: Mf Superclean' }).click();
  const page1 = await page1Promise;
  await page1.waitForLoadState();
  await page1.locator('[data-test-id="addToCart"]').click();
  await page1.getByRole('button', { name: 'Sepete git' }).click();
});