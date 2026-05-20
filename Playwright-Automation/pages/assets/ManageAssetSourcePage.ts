import { Page, Locator } from '@playwright/test';
import { BasePage } from '../../src/framework/base-page';

/**
 * Manage Asset Sources list — locators only. Interaction logic lives in actions.
 */
export class ManageAssetSourcePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  assetsSidebarButton(): Locator {
    return this.page.getByRole('navigation', { name: 'Application' }).getByRole('button', { name: 'Assets' });
  }

  addAssetSourceButton(): Locator {
    return this.page.getByRole('button', { name: '+ Add Asset Source' });
  }

  assetSourcesTab(): Locator {
    return this.page.locator('a[data-filter="assetSources"]');
  }

  archivedAssetSourceTab(): Locator {
    return this.page.locator('a[data-filter="archivedAssetSources"]');
  }

  confirmYesButton(): Locator {
    return this.page.getByRole('button', { name: 'Yes' });
  }

  okConfirmationButton(): Locator {
    return this.page.getByRole('button', { name: /^OK$/i });
  }

  /** First row archive control (newly created sources appear at top). */
  firstArchiveAssetSourceButton(): Locator {
    return this.page.locator('a[data-tooltip="assetSourceArchival"]').first();
  }

  archivedPanel(): Locator {
    return this.page.locator('#archivedAssetSourceTab');
  }

  archivedRowByAssetName(name: string): Locator {
    return this.archivedPanel().locator('tr').filter({ hasText: name });
  }

  unarchiveButtonForRow(row: Locator): Locator {
    return row.locator('a[data-tooltip="assetSourceUnArchival"]');
  }

  assetSourceByName(name: string): Locator {
    return this.page.getByText(name, { exact: false }).or(this.page.locator(`[data-testid*="${name}"]`));
  }

  archivedAssetText(name: string): Locator {
    return this.archivedPanel().getByText(name, { exact: false });
  }
}
