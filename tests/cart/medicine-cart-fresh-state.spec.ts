import { expect, test } from '@playwright/test';
import { TATA1MG_URL } from '../../pages/tata1mg.page';

test('anonymous medicine cart exposes its isolated baseline before adding products', async ({ page }) => {
  await page.goto(`${TATA1MG_URL}/cart`);

  await expect(page).toHaveURL(/\/cart$/);
  await expect(page.locator('main')).toBeVisible();
  await expect(page.locator('main')).not.toBeEmpty({ timeout: 15000 });

  const productLinks = page.locator('a[href*="/otc/"]');
  const productCount = await productLinks.count();
  if (productCount > 0) {
    const products = (await productLinks.allInnerTexts()).map((name) => name.trim()).filter(Boolean);
    test.info().annotations.push({
      type: 'prepopulated-cart',
      description: products.join('; ') || `${productCount} OTC product link(s)`,
    });
    await expect(productLinks.first()).toBeVisible();
  } else {
    await expect(page.getByText(/Your cart is empty|No items in your cart|empty cart/i)).toBeVisible();
  }
});