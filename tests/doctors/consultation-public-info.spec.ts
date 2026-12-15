import { expect, test } from '@playwright/test';
import { ConsultationPage } from '../../pages/consultation.page';

test('public doctor consultation information exposes external enrollment handoff', async ({ page }) => {
  const consultation = new ConsultationPage(page);
  await consultation.open();

  await expect(page.getByText(/Online doctor consultation with qualified doctors/i)).toBeVisible({ timeout: 10000 });
  await expect(page.getByText(/^Starting at\s*₹\s?\d+$/i)).toBeVisible();
  await expect(page.getByText(/30L\+|Total Consultations/i).first()).toBeVisible();
  await expect(page.getByText(/100% Confidential/i)).toBeVisible();
  await expect(page.getByText(/Certified Doctors/i)).toBeVisible();
  await expect(consultation.joinNowLink).toHaveAttribute('href', /^https:\/\/www\.1mgdoctors\.com\/doctors\/register\/new/);
});