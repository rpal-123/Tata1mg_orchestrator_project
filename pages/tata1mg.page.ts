import { Locator, Page } from '@playwright/test';

export const TATA1MG_URL = 'https://www.1mg.com';

export class Tata1mgPage {
  constructor(readonly page: Page) {}

  get medicineSearch(): Locator {
    return this.page.getByRole('textbox', { name: 'Search for Medicines and Health Products' });
  }

  get cartLink(): Locator {
    return this.page.getByRole('link', { name: 'cart icon' });
  }

  async openHome(): Promise<void> {
    await this.page.goto(`${TATA1MG_URL}/?wpsrc=Bing+Organic+Search`);
  }

  async search(query: string): Promise<void> {
    await this.medicineSearch.fill(query);
    await this.medicineSearch.press('Enter');
  }

  async dismissCallbackPrompt(): Promise<void> {
    const loginDialog = this.page.getByRole('dialog');
    const closeLoginPopup = loginDialog.getByRole('button', { name: /Close login popup/i });
    if (await closeLoginPopup.isVisible().catch(() => false)) {
      await closeLoginPopup.click();
    }

    const closeButton = this.page.getByRole('button', { name: 'Close' });
    if (await closeButton.isVisible().catch(() => false)) {
      await closeButton.click();
    }
  }
}