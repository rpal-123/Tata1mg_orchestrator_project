import { Locator, Page } from '@playwright/test';
import { TATA1MG_URL } from './tata1mg.page';

export class ConsultationPage {
  constructor(readonly page: Page) {}

  get joinNowLink(): Locator {
    return this.page.getByRole('link', { name: 'Join Now', exact: true });
  }

  get consultingDoctorsFaq(): Locator {
    return this.page.getByRole('button', { name: /Who are the consulting doctors\?/i });
  }

  async open(): Promise<void> {
    await this.page.goto(`${TATA1MG_URL}/online-doctor-consultation`);
  }
}