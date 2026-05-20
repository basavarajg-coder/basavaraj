import { Page, Locator } from '@playwright/test';
import { BasePage } from '../../src/framework/base-page';

/**
 * Commerce Media Campaign Manager — accounts / advertisers hub (`/retailmedia/advertisers`).
 * Locators use `data-testid` from product DOM (see platform-knowledge for this product).
 */
export class DavinciCmcmAdvertisersPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  pageHeader(): Locator {
    return this.page.getByTestId('advertisers-page-header');
  }

  searchInput(): Locator {
    return this.page.getByTestId('advertiser-search-input');
  }

  searchSubmitButton(): Locator {
    return this.page.getByTestId('advertiser-search-button');
  }

  searchClearButton(): Locator {
    return this.page.getByTestId('advertiser-search-clear-button');
  }

  /**
   * Card root for an advertiser; `accountKey` is the suffix in `data-testid="advertiser-name-{accountKey}"`.
   * The same advertiser can appear in multiple sections (e.g. Recently Accessed + All); use the first match.
   */
  advertiserNameCard(accountKey: string): Locator {
    return this.page.getByTestId(`advertiser-name-${accountKey}`).first();
  }

  /** Card by visible advertiser name when testid key differs from display name. */
  advertiserCardByDisplayName(displayName: string): Locator {
    const pattern = new RegExp(displayName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    return this.page
      .locator('[data-testid^="advertiser-name-"]')
      .filter({ hasText: pattern })
      .first()
      .or(this.page.getByText(pattern).first());
  }
}
