import { expect, test } from '@playwright/test';
import { Tata1mgPage } from '../../pages/tata1mg.page';

test('anonymous homepage loads with usable location and navigation', async ({ page }) => {
  const site = new Tata1mgPage(page);
  await site.openHome();

  await expect(page).toHaveTitle(/Tata 1mg|Online Pharmacy India/i);
  await expect(page.getByRole('link', { name: 'Tata 1mg logo' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'MEDICINES' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'LAB TESTS' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'CONSULT DOCTORS' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Offers' })).toBeVisible();
  await expect(site.cartLink).toBeVisible();
  await expect(page.getByRole('link', { name: 'Need Help?' })).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'Enter your city' })).toHaveValue('Gurgaon');
  await expect(site.medicineSearch).toBeVisible();
  await site.dismissCallbackPrompt();
  await expect(site.medicineSearch).toBeEditable();
});