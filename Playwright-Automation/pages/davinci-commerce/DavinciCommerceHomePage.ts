import { Page, Locator } from '@playwright/test';
import { BasePage } from '../../src/framework/base-page';

/** `data-testid` values on each product card (`a.hp-card`). */
export const DAVINCI_COMMERCE_PRODUCT_CARD_TEST_IDS = [
  'Commerce Content Studio',
  'Commerce Media Campaign Manager',
  'BrandStore Studio',
] as const;

export class DavinciCommerceHomePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  pageRoot(): Locator {
    return this.page.locator('.hp-page');
  }

  main(): Locator {
    return this.page.locator('main.hp-main');
  }

  logo(): Locator {
    return this.page.getByRole('img', { name: 'DaVinci Commerce' });
  }

  welcomeHeading(): Locator {
    return this.page.locator('h2.hp-welcome');
  }

  subtitle(): Locator {
    return this.page.locator('p.hp-subtitle');
  }

  cardsContainer(): Locator {
    return this.page.locator('.hp-cards');
  }

  /**
   * Single product card link located by the card title text.
   */
  productCard(testId: string): Locator {
    return this.page.getByTestId(testId);
  }

  allProductCards(): Locator[] {
    return DAVINCI_COMMERCE_PRODUCT_CARD_TEST_IDS.map((id) => this.productCard(id));
  }

  async waitForRootVisible(timeout = 30000): Promise<void> {
    await this.pageRoot().waitFor({ state: 'visible', timeout });
  }

  async waitForSubtitleVisible(timeout = 15000): Promise<void> {
    await this.subtitle().waitFor({ state: 'visible', timeout });
  }
}
