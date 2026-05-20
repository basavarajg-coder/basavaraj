import { Page, Locator } from '@playwright/test';
import { BasePage } from '../../src/framework/base-page';

export class AllAccountsPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  searchField(): Locator {
    return this.page
      .getByPlaceholder('Search by Account Name')
      .or(this.page.locator('#searchParent input.search-control-new'));
  }

  searchButton(): Locator {
    return this.page.getByRole('button').filter({ has: this.page.locator('.search-btn') }).or(this.page.getByRole('button').nth(1));
  }

  mainSearchButtonByIndex(): Locator {
    return this.page.getByRole('button').nth(1);
  }

  /** Header CTA on All Accounts (`/accounts/allaccounts`), not the old sidebar. */
  addNewAccountLink(): Locator {
    return this.page.locator('a[href*="newaccount"]').filter({ hasText: /Add New Account/i }).first();
  }

  accountCardsGrid(): Locator {
    return this.page.locator('[role="grid"]').first();
  }

  /** Commerce Content Studio carousel cards (stable class from product UI). */
  accountTitleLinks(): Locator {
    return this.page.locator('a.acc-title');
  }

  rowgroup(): Locator {
    return this.page.locator('[role="rowgroup"]').first();
  }

  accountsMenu(): Locator {
    return this.page.getByText('Accounts', { exact: true });
  }

  allAccountsLink(): Locator {
    return this.page.getByRole('link', { name: 'All Accounts' });
  }

  davinciCommerceLink(): Locator {
    return this.page.locator('a[data-tip="Go to Jivox DaVinci Commerce"]').first();
  }

  filterButton(): Locator {
    return this.page.getByRole('button').filter({ has: this.page.locator('.filter-btn') }).or(this.page.getByRole('button').nth(0));
  }

  advancedSearchHeading(): Locator {
    return this.page.getByRole('heading', { name: /Advanced Search/i }).or(this.page.getByText('Advanced Search', { exact: false }));
  }

  brandNameField(): Locator {
    return this.page.getByLabel('Brand Name', { exact: false }).or(this.page.locator('input[placeholder*="Brand" i], input[name*="brand" i]'));
  }

  organizationNameField(): Locator {
    return this.page
      .getByLabel('Organization Name', { exact: false })
      .or(this.page.locator('input[placeholder*="Organization" i], input[name*="organization" i]'));
  }

  advancedPanelSearchButton(): Locator {
    return this.page
      .getByRole('button', { name: /Search/i })
      .filter({ has: this.page.locator('svg, [class*="search"]') })
      .or(this.page.locator('button').filter({ hasText: /Search/i }).last());
  }

  showDeletedAccountsText(): Locator {
    return this.page.getByText('Show Deleted Accounts', { exact: false }).or(this.page.getByText('Show Deleted Account', { exact: false }));
  }

  showDeletedAccountsField(): Locator {
    return this.page.getByLabel('Show Deleted Accounts', { exact: false }).or(this.page.getByLabel('Show Deleted Account', { exact: false }));
  }

  mainContent(): Locator {
    return this.page.locator('main, [role="main"]').first();
  }

  errorMessageText(): Locator {
    return this.page.getByText(/sorry.*couldn't find|no.*account.*matching|no.*results/i);
  }

  alertRole(): Locator {
    return this.page.locator('[role="alert"]').first();
  }

  errorClassMessage(): Locator {
    return this.page.locator('[class*="error"], [class*="message"]').filter({ hasText: /.+/ }).first();
  }

  private accountNamePattern(name: string): RegExp {
    return new RegExp(name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
  }

  accountCardTitle(name: string): Locator {
    return this.page.locator('a.acc-title').filter({ hasText: this.accountNamePattern(name) }).first();
  }

  accountCardRow(name: string): Locator {
    const title = this.page.locator('a.acc-title').filter({ hasText: this.accountNamePattern(name) });
    return this.page.locator('.flip-container').filter({ has: title }).first();
  }

  confirmationDialog(): Locator {
    return this.page.locator('[role="dialog"], [class*="modal"], [class*="dialog"]').filter({ hasText: /delete|confirm/i });
  }

  gridOrTableFallback(): Locator {
    return this.page.locator('[role="grid"], [role="table"], [data-testid*="grid"], [data-testid*="table"]').first();
  }

  modalConfirmButton(): Locator {
    return this.page.getByRole('button', { name: /confirm/i }).first();
  }

  modalDeleteButton(): Locator {
    return this.page.getByRole('button', { name: /delete/i }).first();
  }

  modalYesButton(): Locator {
    return this.page.getByRole('button', { name: /yes/i }).first();
  }

  modalOkButton(): Locator {
    return this.page.getByRole('button', { name: /ok/i }).first();
  }
}
