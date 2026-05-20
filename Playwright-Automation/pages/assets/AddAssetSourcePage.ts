import { Page, Locator } from '@playwright/test';
import { BasePage } from '../../src/framework/base-page';

export interface ColumnMapping {
  creativeNameColumn?: string;
  reportingColumn?: string;
  assetVariantColumn?: string;
  assetGroupColumn?: string;
  weightageColumn?: string;
  activationStartDateColumn?: string;
  activationEndDateColumn?: string;
  latitudeColumn?: string;
  longitudeColumn?: string;
  clickThroughURLColumn?: string;
  offerIdColumn?: string;
  brandColumn?: string;
  productColumn?: string;
  categoryColumn?: string;
  subCategoryColumn?: string;
  productImageColumn?: string;
  productIdColumn?: string;
}

/**
 * Add Asset Source form — locators only. Flow logic lives in actions.
 */
export class AddAssetSourcePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  serviceNameInput(): Locator {
    return this.page.locator('input[name="serviceName"]');
  }

  feedTypeOption(): Locator {
    return this.page.getByRole('listitem').filter({ hasText: 'Feed' }).getByRole('insertion');
  }

  protocolDropdown(): Locator {
    return this.page.locator('#feedUrlProtocolSelectBoxIt');
  }

  protocolDropdownOptions(): Locator {
    return this.page.locator('#feedUrlProtocolSelectBoxItOptions');
  }

  googleSheetsProtocolOption(): Locator {
    return this.protocolDropdownOptions().getByText('Google Sheets/Drive');
  }

  googleSheetsUrlInput(): Locator {
    return this.page.getByRole('textbox', { name: /https:\/\/docs\.google\.com or/i });
  }

  continueButton(): Locator {
    return this.page.getByRole('button', { name: /continue|Continue/i });
  }

  creativeNameColumnInput(): Locator {
    return this.page.locator('#feedKeyColumn');
  }

  reportingColumnInput(): Locator {
    return this.page.locator('#feedReportingColumn');
  }

  reportingColumnTableInput(): Locator {
    return this.page.getByRole('table').locator('input[name="reportingColumn"]').first();
  }

  assetVariantColumnInput(): Locator {
    return this.page.locator('#feedAssetVariantColumn');
  }

  assetGroupColumnInput(): Locator {
    return this.page.locator('#feedAssetGroupColumn');
  }

  assetGroupColumnTableInput(): Locator {
    return this.page.getByRole('table').locator('input[name="assetGroupColumn"]').first();
  }

  weightageColumnInput(): Locator {
    return this.page.locator('#feedWeightageColumn');
  }

  activationStartDateColumnInput(): Locator {
    return this.page.locator('#feedActivationStartDateColumn');
  }

  activationEndDateColumnInput(): Locator {
    return this.page.locator('#feedActivationEndDateColumn');
  }

  latitudeColumnInput(): Locator {
    return this.page.locator('#feedLatitudeColumn');
  }

  longitudeColumnInput(): Locator {
    return this.page.locator('#feedLongitudeColumn');
  }

  clickThroughURLColumnInput(): Locator {
    return this.page.locator('#feedClickThroughURLColumn');
  }

  offerIdColumnInput(): Locator {
    return this.page.locator('#feedOfferIdColumn');
  }

  offerIdColumnByNameInput(): Locator {
    return this.page.locator('input[name="offerIdColumn"]').first();
  }

  brandColumnInput(): Locator {
    return this.page.locator('#feedBrandColumn');
  }

  productColumnInput(): Locator {
    return this.page.locator('#feedProductColumn');
  }

  categoryColumnInput(): Locator {
    return this.page.locator('#feedCategoryColumn');
  }

  subCategoryColumnInput(): Locator {
    return this.page.locator('#feedSubCategoryColumn');
  }

  productImageColumnInput(): Locator {
    return this.page.locator('#feedProductImageColumn');
  }

  productIdColumnInput(): Locator {
    return this.page.locator('#feedProductIdColumn');
  }

  saveButton(): Locator {
    return this.page.getByRole('button', { name: '+ Save' });
  }

  uploadModeRadio(): Locator {
    return this.page.getByLabel('Upload', { exact: true }).first();
  }

  feedModeRadio(): Locator {
    return this.page.locator('#FeeddbType').or(this.page.getByLabel('Feed', { exact: true })).first();
  }

  realtimeLookupModeRadio(): Locator {
    return this.page
      .getByLabel('Real-time Lookup', { exact: true })
      .or(this.page.getByRole('radio', { name: 'Real-time Lookup' }))
      .first();
  }

  geoFeedCheckbox(): Locator {
    return this.page.locator('input[name="geoEnabled"][type="checkbox"]').first();
  }

  uploadFileButton(): Locator {
    return this.page.getByRole('button', { name: /Upload File/i }).first();
  }

  fileInput(): Locator {
    return this.page.locator('input[type="file"]').first();
  }

  replaceModeRadio(): Locator {
    return this.page.getByLabel('Replace', { exact: true }).first();
  }

  appendModeRadio(): Locator {
    return this.page
      .getByLabel('Append', { exact: true })
      .or(this.page.getByRole('radio', { name: 'Append' }))
      .first();
  }

  firstRowIsTitleCheckbox(): Locator {
    return this.page
      .getByText('First Row is Title', { exact: false })
      .locator('..')
      .locator('input[type="checkbox"]')
      .or(
        this.page
          .locator('input[type="checkbox"]')
          .filter({ has: this.page.getByText('First Row is Title', { exact: false }) })
      )
      .first();
  }

  createAndValidateButton(): Locator {
    return this.page.getByRole('button', { name: /Create.*Validate|Validate/i }).first();
  }

  autocompleteOptions(): Locator {
    return this.page.locator('ul.ui-autocomplete:visible li');
  }

  pageOverlay(): Locator {
    return this.page.locator('.overlay');
  }

  columnMappingFieldLocator(): Locator {
    return this.page.locator('#feedReportingColumn, #feedKeyColumn').first();
  }
}
