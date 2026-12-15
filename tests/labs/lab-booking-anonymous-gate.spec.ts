import { expect, test } from '@playwright/test';
import { LabsPage } from '../../pages/labs.page';

test('anonymous lab booking remains behind address and sign-in verification', async ({ page }) => {
  const labs = new LabsPage(page);
  await labs.openFullBodyPackages();
  await labs.addFirstPackage();
  await expect(page.getByText(/item added/i)).toBeVisible();
  await labs.openCart();

  await expect(page).toHaveURL(/\/labs\/cart/);
  await expect(page.getByText(/1 test added/i)).toBeVisible();
  await expect(page.getByText(/Add Address|add your address/i).first()).toBeVisible();
  const continueButton = page.locator('main').getByRole('button', { name: /Continue/i }).first();
  await expect(continueButton).toBeVisible();
  await continueButton.click();

  const loginDialog = page.getByRole('dialog');
  await expect(loginDialog).toBeVisible({ timeout: 10000 });
  const identityField = loginDialog.getByRole('textbox', { name: /mobile number or email/i });
  await expect(identityField).toBeVisible({ timeout: 10000 });
  await expect(identityField).toHaveValue('');
  await expect(loginDialog.getByRole('button', { name: /Send OTP/i })).toBeVisible();
  await expect(page.getByText(/booking confirmed|order confirmed/i)).toHaveCount(0);
});