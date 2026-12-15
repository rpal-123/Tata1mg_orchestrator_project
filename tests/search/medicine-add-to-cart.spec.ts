import { expect, test } from '@playwright/test';
import { Tata1mgPage } from '../../pages/tata1mg.page';

test('a single medicine can be added from search results and reviewed in cart', async ({ page }) => {
  const site = new Tata1mgPage(page);
  await site.openHome();
  await site.search('digital thermometer');

  const targetProduct = page.getByRole('link', {
    name: /Digital Thermometer with One Touch Operation for Child and Adult \| by Tata 1mg/i,
  }).first();
  const initialCountText = await site.cartLink.innerText().catch(() => '0');
  const initialCount = Number(initialCountText.match(/\d+/)?.[0] ?? 0);
  await targetProduct.getByRole('button', { name: /Add to cart/i }).click();

  await expect(site.cartLink).toContainText(String(initialCount + 1));
  await site.cartLink.click();

  await expect(page).toHaveURL(/\/cart/);
  const cartItem = page.getByRole('link', {
    name: /Digital Thermometer with One Touch Operation for Child and Adult/i,
  });
  await expect(cartItem).toBeVisible();
  await expect(page.getByText(/Qty|Quantity/i)).toBeVisible();
  await expect(cartItem).toContainText(/Discounted Price:\s*₹\s?\d+/);
});