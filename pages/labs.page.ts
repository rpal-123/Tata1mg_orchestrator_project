import { Locator, Page } from '@playwright/test';
import { TATA1MG_URL } from './tata1mg.page';

export const FULL_BODY_PACKAGES_URL = `${TATA1MG_URL}/labs/tests?test_type=package&browse_by=health-categories&browse_by_id=full-body-check-up-62`;

export class LabsPage {
  constructor(readonly page: Page) {}

  get fullBodyPackagesLink(): Locator {
    return this.page.getByRole('link', { name: /Full Body\s*Packages/i });
  }

  get packageCards(): Locator {
    return this.page.getByRole('link').filter({
      has: this.page.getByRole('button', { name: 'BOOK', exact: true }),
    });
  }

  get firstPackageCard(): Locator {
    return this.packageCards.first();
  }

  async openLanding(): Promise<void> {
    await this.page.goto(`${TATA1MG_URL}/labs/`);
  }

  async openFullBodyPackages(): Promise<void> {
    await this.page.goto(FULL_BODY_PACKAGES_URL);
  }

  async openCart(): Promise<void> {
    await this.page.goto(`${TATA1MG_URL}/labs/cart`);
  }

  async addFirstPackage(): Promise<void> {
    await this.firstPackageCard.getByRole('button', { name: 'Add to Cart', exact: true }).click();
  }
}