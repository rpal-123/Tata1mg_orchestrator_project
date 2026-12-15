import { expect, test } from '@playwright/test';
import { LabsPage } from '../../pages/labs.page';

test('anonymous visitor can browse full-body lab packages in Gurgaon', async ({ page }) => {
  const labs = new LabsPage(page);
  await labs.openLanding();

  await expect(page.getByRole('heading', { name: /Book lab tests online/i })).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'Search city' })).toHaveValue('Gurgaon');
  await expect(page.getByRole('textbox', { name: 'Search tests or full body checkups' })).toBeVisible();
  await expect(page.getByRole('heading', { name: /home sample collection/i })).toBeVisible();

  await labs.fullBodyPackagesLink.click();
  await expect(page).toHaveURL(/browse_by_id=full-body-check-up-62/);
  await expect(page.getByRole('heading', { name: /Full body check up in Gurgaon/i })).toBeVisible();
  await expect(labs.firstPackageCard).toBeVisible();
  await expect(labs.firstPackageCard).toContainText(/Package/i);
  await expect(labs.firstPackageCard).toContainText(/Report within/i);
  await expect(labs.firstPackageCard).toContainText(/₹\s?\d+/);
  await expect(labs.firstPackageCard.getByRole('button', { name: 'BOOK', exact: true })).toBeVisible();
});