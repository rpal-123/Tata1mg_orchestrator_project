import { expect, test } from '@playwright/test';
import { ConsultationPage } from '../../pages/consultation.page';

test('anonymous visitor can expand a doctor consultation FAQ', async ({ page }) => {
  const consultation = new ConsultationPage(page);
  await consultation.open();

  await expect(consultation.consultingDoctorsFaq).toBeVisible({ timeout: 10000 });
  await consultation.consultingDoctorsFaq.click();

  await expect(consultation.consultingDoctorsFaq).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByText(/qualified|certified|experienced doctors/i).first()).toBeVisible();
});