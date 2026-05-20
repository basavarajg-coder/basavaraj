import { Page, Locator } from '@playwright/test';
import { BasePage } from '../../src/framework/base-page';

export type AdUnitType = 'Banner' | 'Video' | 'Mobile' | 'Social' | 'Native';
export type StudioType = 'Dynamic Canvas Studio' | 'Creative Design Studio';

export class CreateAdPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  adUnitTypeOption(type: AdUnitType): Locator {
    const container = this.page.locator('[data-test-container="adType-container"]');
    return container.getByRole('heading', { name: type, exact: true }).first();
  }

  studioButton(testId: 'create-dcs-ad' | 'create-adStudio-ad'): Locator {
    return this.page.getByTestId(testId);
  }

  dynamicCanvasStudioButton(): Locator {
    return this.studioButton('create-dcs-ad');
  }

  creativeDesignStudioButton(): Locator {
    return this.studioButton('create-adStudio-ad');
  }

  creativeMasterHeading(): Locator {
    return this.page.getByRole('heading', { name: /Choose From Creative Master Collections/i });
  }

  creativeMasterSearchInput(): Locator {
    return this.page.getByPlaceholder('Search').or(this.page.getByRole('textbox', { name: 'search' }));
  }

  selectMasterButton(): Locator {
    return this.page.getByRole('button', { name: 'Select Master' });
  }

  creativeAssetSourceCheckbox(): Locator {
    return this.page.getByTestId('cas-toggle').or(this.page.getByLabel('Enable Creative Asset Source'));
  }
 
  cancelButton(): Locator {
    return this.page.getByRole('button', { name: 'Cancel' }).first();
  }

  quitButton(): Locator {
    return this.page.getByRole('button', { name: 'Quit' });
  }

  okButton(): Locator {
    return this.page.getByRole('button', { name: 'Ok' }).first();
  }
}
