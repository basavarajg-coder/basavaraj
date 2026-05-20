import { Page, Locator } from '@playwright/test';
import { BasePage } from '../../src/framework/base-page';

export interface AdItem {
  name: string;
  adUnit: string;
  dateCreated: string;
  dateModified: string;
  status: string;
  locator: Locator;
}

export class AdsPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  adsSidebarButton(): Locator {
    // exact: true — default name match would also hit "Downloads" (contains "ads")
    return this.page
      .getByRole('navigation', { name: 'Application' })
      .getByRole('button', { name: 'Ads', exact: true });
  }

  createNewAdButton(): Locator {
    return this.page
      .getByTestId('Create-ad-button')
      .or(this.page.getByRole('button', { name: 'Create new Ad' }))
      .or(this.page.getByRole('button', { name: '+ Create new Ad' }))
      .first();
  }

  pageHeading(): Locator {
    return this.page.getByRole('heading', { name: /Create a new Advertisement/i });
  }

  pageDescription(): Locator {
    return this.page.getByText(/Creating an online ad is easy with our step-by-step builder/i);
  }

  searchInput(): Locator {
    return this.page
      .getByTestId('search-ads')
      .or(this.page.getByPlaceholder('Search Ads'))
      .or(this.page.getByRole('textbox', { name: 'Search Ads' }));
  }

  displayOptionsDropdown(): Locator {
    return this.page
      .locator('select, [role="combobox"]')
      .filter({ hasText: /Display.*Ads/i })
      .or(this.page.getByText(/Display \d+ Ads/i));
  }

  adsTable(): Locator {
    return this.page.locator('table').or(this.page.locator('[role="table"]').or(this.page.locator('[role="grid"]'))).first();
  }

  adByName(adName: string): Locator {
    return this.page.getByTestId(adName);
  }

  adRowByName(adName: string): Locator {
    return this.adsTable().locator('tr').filter({ hasText: adName });
  }

  pagination(): Locator {
    return this.page
      .locator('[role="navigation"]')
      .filter({ hasText: /Showing.*Ads/i })
      .or(this.page.getByText(/Showing \d+ to \d+ of \d+ Ads/i));
  }

  draftModal(): Locator {
    return this.page
      .locator('text="Advertisement Draft"')
      .or(this.page.locator('text=/A draft of your new advertisement/i'));
  }

  draftModalContainer(): Locator {
    return this.page
      .getByRole('dialog')
      .filter({ hasText: /Advertisement Draft|draft of your new advertisement/i })
      .or(this.page.locator('[role="dialog"]').filter({ hasText: /Advertisement Draft|draft/i }))
      .first();
  }

  discardDraftButtonInModal(): Locator {
    return this.draftModalContainer()
      .getByTestId('discard-draft')
      .or(this.draftModalContainer().getByRole('button', { name: /Discard Draft|Discard/i }));
  }

  discardDraftButton(): Locator {
    return this.page
      .getByTestId('discard-draft')
      .or(this.page.getByRole('button', { name: /Discard Draft/i }))
      .or(this.page.locator('button').filter({ hasText: /Discard Draft/i }));
  }

  deleteAdIcon(adName: string): Locator {
    return this.page.getByTestId(`${adName}-deleteAd`);
  }

  adDeleteConfirmHeadingForAd(adName: string): Locator {
    return this.page
      .getByRole('heading')
      .filter({ hasText: /Are you sure you want to delete this ad/i })
      .filter({ hasText: adName });
  }

  adDeleteConfirmDialog(): Locator {
    return this.page.getByRole('dialog').filter({ hasText: /Ad Delete\s*-\s/ }).first();
  }

  adDeleteConfirmPanelForAd(adName: string): Locator {
    return this.page
      .locator('div')
      .filter({ hasText: adName })
      .filter({ hasText: /Are you sure you want to delete this ad/i })
      .filter({
        has: this.page
          .locator('button[data-variant="primary"]')
          .filter({ has: this.page.locator('span').filter({ hasText: /^Ok$/i }) }),
      })
      .last();
  }

  /** Same as {@link adDeleteConfirmPanelForAd} (kept for existing call sites; there is no `role="dialog"` on this UI). */
  adDeleteConfirmDialogForAd(adName: string): Locator {
    return this.adDeleteConfirmPanelForAd(adName);
  }

  primaryOkButtonIn(container: Locator): Locator {
    return container
      .locator('button[data-variant="primary"]')
      .filter({ has: this.page.locator('span').filter({ hasText: /^Ok$/i }) });
  }
  
  adDeleteConfirmOkButtonForAd(adName: string): Locator {
    return this.primaryOkButtonIn(this.adDeleteConfirmPanelForAd(adName));
  }
}
