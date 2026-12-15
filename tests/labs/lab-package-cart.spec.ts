import { expect, test } from '@playwright/test';
import { LabsPage } from '../../pages/labs.page';

test('a lab package can be added and reviewed in the lab cart', async ({ page }) => {
  const labs = new LabsPage(page);
  await labs.openFullBodyPackages();

  const selectedCard = labs.firstPackageCard;
  const selectedName = (await selectedCard.innerText()).split('\n')[0];
  await labs.addFirstPackage();
  await expect(page.getByText(/item added/i)).toBeVisible();

  await labs.openCart();
  await expect(page).toHaveURL(/\/labs\/cart/);
  await expect(page.getByText(new RegExp(selectedName, 'i')).first()).toBeVisible();
  await expect(page.getByText(/MRP|Maximum Retail Price/i)).toBeVisible();
  await expect(page.getByText(/discount/i)).toBeVisible();
  await expect(page.getByText(/amount due|total/i)).toBeVisible();
  await expect(page.getByText(/Gurgaon/i).first()).toBeVisible();
});