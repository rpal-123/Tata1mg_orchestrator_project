import { expect, test } from '@playwright/test';
import { Tata1mgPage } from '../../pages/tata1mg.page';

test('medicine search handles no matches and recovers for a valid query', async ({ page }) => {
  const site = new Tata1mgPage(page);
  await site.openHome();
  await site.search('zzqvnonexistentproduct8472');

  await expect(page).toHaveURL(/\/search\/all\?name=zzqvnonexistentproduct8472/i);
  await expect(page.locator('a[href*="/otc/"]')).toHaveCount(0);
  await expect(page.getByText(/no (products|results|matches)|could not find/i)).toBeVisible();

  await site.search('digital thermometer');
  await expect(page).toHaveURL(/\/search\/all\?name=digital(%20|\+)thermometer/i);
  await expect(page.locator('a[href*="/otc/"]').first()).toBeVisible();
});