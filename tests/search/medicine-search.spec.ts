import { expect, test } from '@playwright/test';
import { Tata1mgPage } from '../../pages/tata1mg.page';

test('medicine search reaches product results with suggestions when available', async ({ page }) => {
  const site = new Tata1mgPage(page);
  await site.openHome();
  await site.medicineSearch.fill('digital thermometer');

  await page.getByText(/digital thermometer/i).first()
    .waitFor({ state: 'visible', timeout: 2000 })
    .catch(() => undefined);
  await site.medicineSearch.press('Enter');

  await expect(page).toHaveURL(/\/search\/all\?name=digital(%20|\+)thermometer/i);
  await expect(page.getByText(/Search results for digital thermometer/i)).toBeVisible();
  await expect(page.locator('a[href*="/otc/"]').first()).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'Search Brands' })).toBeVisible();
  await expect(page.getByText(/Add to cart/i).first()).toBeVisible();
});