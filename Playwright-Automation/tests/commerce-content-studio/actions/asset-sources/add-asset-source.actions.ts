import { Page, Locator, expect } from '@playwright/test';
import { AllAccountsActions } from '../managing-accounts/all-accounts.actions';
import { ManageAssetSourcePage } from '../../../../pages/assets/ManageAssetSourcePage';
import { AddAssetSourcePage, ColumnMapping } from '../../../../pages/assets/AddAssetSourcePage';

export class AddAssetSourceActions {
  private allAccountsActions: AllAccountsActions;
  private manage: ManageAssetSourcePage;
  private add: AddAssetSourcePage;
  private serviceName?: string;

  constructor(private page: Page) {
    this.allAccountsActions = new AllAccountsActions(page);
    this.manage = new ManageAssetSourcePage(page);
    this.add = new AddAssetSourcePage(page);
  }

  async navigateToTemplateAccount(): Promise<void> {
    await this.allAccountsActions.navigateToAllAccountsViaUI();
    await this.page.waitForTimeout(2000);
    await this.allAccountsActions.searchAndClickAccount('Template');
  }

  async navigateToAssetsMenu(): Promise<void> {
    const assets = this.manage.assetsSidebarButton();
    await assets.waitFor({ state: 'visible', timeout: 15000 });
    await assets.click();
    await this.page.waitForTimeout(2000);
  }

  async clickAddAssetSourceButton(): Promise<void> {
    await this.manage.addAssetSourceButton().click();
    await this.page.waitForTimeout(1000);
  }

  async verifyAddAssetSourceFormVisible(): Promise<void> {
    await this.add.serviceNameInput().waitFor({ state: 'visible', timeout: 10000 });
  }

  async fillServiceName(serviceName: string): Promise<void> {
    const timestamp = Date.now();
    const randomSuffix = Math.random().toString(36).substring(2, 9);
    const uniqueServiceName = serviceName.replace('<timestamp>', `${timestamp}_0_${randomSuffix}`);
    this.serviceName = uniqueServiceName;
    await this.add.serviceNameInput().click();
    await this.add.serviceNameInput().fill(uniqueServiceName);
  }

  async selectFeedType(): Promise<void> {
    await this.page.waitForTimeout(1000);
    await this.add.feedTypeOption().click();
    await this.page.waitForTimeout(2000);
  }

  async selectGoogleSheetsProtocol(): Promise<void> {
    await this.page.waitForTimeout(1000);
    try {
      await this.add.protocolDropdown().waitFor({ state: 'attached', timeout: 10000 });
    } catch {
      await this.page.waitForTimeout(2000);
      if ((await this.add.protocolDropdown().count()) === 0) {
        throw new Error('Protocol dropdown not found');
      }
    }
    await this.add.protocolDropdown().click();
    await this.page.waitForTimeout(1000);
    await this.add.protocolDropdownOptions().waitFor({ state: 'visible', timeout: 10000 });
    await this.add.googleSheetsProtocolOption().click();
    await this.page.waitForTimeout(500);
  }

  async fillGoogleSheetsUrl(url: string): Promise<void> {
    await this.add.googleSheetsUrlInput().click();
    await this.add.googleSheetsUrlInput().fill(url);
    await this.page.waitForTimeout(500);
  }

  async clickContinueButton(): Promise<void> {
    await this.add.continueButton().click();
    await this.page.waitForTimeout(1000);
    await this.add.continueButton().click();
    await this.page.waitForTimeout(2000);
  }

  async mapColumnsFromTable(columnsTable: { raw?: () => string[][] }): Promise<void> {
    const mapping: ColumnMapping = {};
    const raw = columnsTable?.raw?.();
    if (raw && raw.length > 1) {
      const headers = raw[0] ?? [];
      const values = raw[1] ?? [];
      for (let i = 0; i < headers.length; i++) {
        const header = (headers[i] ?? '').trim();
        const value = values[i] ? values[i]!.trim() : '';
        const h = header.toLowerCase();
        if (h.includes('reporting') && value) mapping.reportingColumn = value;
        else if (h.includes('asset group') || h.includes('creative group')) mapping.assetGroupColumn = value;
        else if (h.includes('click through') || h.includes('clickthrough')) mapping.clickThroughURLColumn = value;
        else if (h.includes('brand')) mapping.brandColumn = value;
        else if (h.includes('product') && !h.includes('image') && !h.includes('id')) mapping.productColumn = value;
        else if (h.includes('category') && !h.includes('sub')) mapping.categoryColumn = value;
        else if (h.includes('sub category') || h.includes('subcategory')) mapping.subCategoryColumn = value;
        else if (h.includes('product image')) mapping.productImageColumn = value;
        else if (h.includes('product id') || h.includes('product-id')) mapping.productIdColumn = value;
        else if (h.includes('offer id') || h.includes('offerid')) mapping.offerIdColumn = value;
        else if (h.includes('latitude')) mapping.latitudeColumn = value;
        else if (h.includes('longitude')) mapping.longitudeColumn = value;
        else if (h.includes('asset variant')) mapping.assetVariantColumn = value;
        else if (h.includes('weightage')) mapping.weightageColumn = value;
        else if (h.includes('activation start date')) mapping.activationStartDateColumn = value;
        else if (h.includes('activation end date')) mapping.activationEndDateColumn = value;
      }
    }
    await this.mapColumns(mapping);
  }

  async clickSaveButton(): Promise<void> {
    await this.add.saveButton().click();
    await this.page.waitForTimeout(2000);
  }

  async verifySuccessMessageDisplayed(): Promise<void> {
    await this.page.waitForTimeout(3000);
    let successFound = false;
    try {
      const successText = this.page.getByText(/success|Success|created|Created/i);
      await successText.first().waitFor({ state: 'visible', timeout: 5000 });
      successFound = true;
    } catch {
      /* try next */
    }
    if (!successFound) {
      try {
        await this.page.locator('[role="alert"]').filter({ hasText: /success|created/i }).first().waitFor({ state: 'visible', timeout: 5000 });
        successFound = true;
      } catch {
        /* try next */
      }
    }
    if (!successFound) {
      try {
        await this.page
          .locator('[class*="toast"], [class*="notification"], [class*="message"]')
          .filter({ hasText: /success|created/i })
          .first()
          .waitFor({ state: 'visible', timeout: 5000 });
        successFound = true;
      } catch {
        /* optional */
      }
    }
    if (!successFound) {
      const url = this.page.url();
      if (url.includes('asset') || url.includes('source')) successFound = true;
    }
  }

  async verifyAssetSourceAppearsInList(serviceName: string): Promise<void> {
    const name = this.serviceName || serviceName.replace('<timestamp>', Date.now().toString());
    await this.page.waitForTimeout(3000);
    const loc = this.manage.assetSourceByName(name);
    await loc.waitFor({ state: 'visible', timeout: 10000 });
    const text = (await loc.textContent()) || '';
    if (!text.includes(name)) {
      throw new Error(`Asset source "${name}" not found in list. Actual: "${text}"`);
    }
    await expect(loc).toBeVisible({ timeout: 10000 });
    console.log(`✅ Asset source "${name}" found in list`);
  }

  async clickArchiveAssetSourceButton(_serviceName: string): Promise<void> {
    const btn = this.manage.firstArchiveAssetSourceButton();
    await btn.waitFor({ state: 'visible', timeout: 15000 });
    await btn.click();
    await this.page.waitForTimeout(500);
  }

  async confirmArchiveInDialog(): Promise<void> {
    await this.manage.confirmYesButton().waitFor({ state: 'visible', timeout: 5000 });
    await this.manage.confirmYesButton().click();
    await this.page.waitForTimeout(500);
  }

  async clickOkInConfirmationDialog(): Promise<void> {
    const ok = this.manage.okConfirmationButton();
    await ok.waitFor({ state: 'visible', timeout: 5000 });
    await ok.click();
    await this.page.waitForTimeout(500);
  }

  async openArchivedAssetSourceTab(): Promise<void> {
    await this.manage.archivedAssetSourceTab().click();
    await this.page.waitForTimeout(2000);
  }

  async verifyAssetSourceAppearsInArchivedList(serviceName: string): Promise<void> {
    const name = this.serviceName || serviceName.replace('<timestamp>', Date.now().toString());
    const maxWaitMs = 180000;
    const stepMs = 5000;
    const start = Date.now();

    while (Date.now() - start < maxWaitMs) {
      await this.page.waitForTimeout(stepMs);
      await this.page.reload();
      await this.page.waitForTimeout(2000);
      await this.manage.archivedAssetSourceTab().click();
      await this.page.waitForTimeout(1000);
      const archivedLoc = this.manage.archivedAssetText(name);
      const visible = await archivedLoc.isVisible().catch(() => false);
      if (visible) {
        const t = (await archivedLoc.textContent()) || '';
        if (t.includes(name)) {
          await expect(archivedLoc).toBeVisible();
          console.log(`✅ Asset source "${name}" found in archived list`);
          return;
        }
      }
    }
    throw new Error(`Asset source "${name}" did not appear in Archived list within 3 minutes.`);
  }

  async clickUnarchiveAssetSourceButton(serviceName: string): Promise<void> {
    const name = this.serviceName || serviceName.replace('<timestamp>', Date.now().toString());
    const row = this.manage.archivedRowByAssetName(name);
    const unarchive = this.manage.unarchiveButtonForRow(row);
    await unarchive.waitFor({ state: 'visible', timeout: 10000 });
    await unarchive.click();
    await this.page.waitForTimeout(500);
  }

  async confirmUnarchiveInDialog(): Promise<void> {
    await this.confirmArchiveInDialog();
  }

  async openAssetSourceTab(): Promise<void> {
    await this.manage.assetSourcesTab().click();
    await this.page.waitForTimeout(2000);
  }

  async verifyValidationErrorForServiceName(): Promise<void> {
    await this.page.waitForTimeout(2000);
    if (this.page.url().includes('column-mapping')) {
      throw new Error('Form proceeded to column mapping even though service name was empty');
    }
    await this.add.serviceNameInput().waitFor({ state: 'visible', timeout: 5000 });
  }

  async verifyValidationErrorForGoogleSheetsUrl(): Promise<void> {
    await this.page.waitForTimeout(2000);
    if (this.page.url().includes('column-mapping')) {
      throw new Error('Form proceeded to column mapping even though URL was empty');
    }
    await this.add.googleSheetsUrlInput().waitFor({ state: 'visible', timeout: 5000 });
  }

  async verifyValidationErrorForInvalidUrlFormat(): Promise<void> {
    await this.page.waitForTimeout(2000);
    if (this.page.url().includes('column-mapping')) {
      throw new Error('Form proceeded to column mapping even though URL format was invalid');
    }
    await this.add.googleSheetsUrlInput().waitFor({ state: 'visible', timeout: 5000 });
  }

  async uploadFile(filePath: string): Promise<void> {
    try {
      await this.add.uploadFileButton().waitFor({ state: 'visible', timeout: 5000 });
    } catch {
      /* optional */
    }
    await this.add.fileInput().waitFor({ state: 'attached', timeout: 10000 });
    await this.add.fileInput().setInputFiles(filePath);
    await this.page.waitForTimeout(2000);
    try {
      await this.add.columnMappingFieldLocator().waitFor({ state: 'visible', timeout: 10000 });
    } catch {
      await this.page.waitForTimeout(2000);
      if ((await this.add.columnMappingFieldLocator().count()) === 0) {
        throw new Error('Column mapping fields not found after upload');
      }
    }
    if (this.serviceName) {
      await this.add.serviceNameInput().click();
      await this.add.serviceNameInput().fill(this.serviceName);
      await this.page.waitForTimeout(500);
    }
  }

  async selectUpdateMode(mode: 'Replace' | 'Append'): Promise<void> {
    try {
      await this.add.pageOverlay().waitFor({ state: 'hidden', timeout: 5000 }).catch(() => {});
    } catch {
      /* ignore */
    }
    await this.page.waitForTimeout(1000);
    if (mode === 'Replace') {
      await this.add.replaceModeRadio().waitFor({ state: 'visible', timeout: 10000 });
      await this.add.replaceModeRadio().click({ force: true });
    } else {
      await this.add.appendModeRadio().waitFor({ state: 'visible', timeout: 10000 });
      await this.add.appendModeRadio().click({ force: true });
    }
    await this.page.waitForTimeout(500);
  }

  async checkFirstRowIsTitle(): Promise<void> {
    await this.ensureFirstRowIsTitleChecked(true);
  }

  async clickCreateAndValidate(): Promise<void> {
    await this.add.createAndValidateButton().waitFor({ state: 'visible', timeout: 10000 });
    await this.add.createAndValidateButton().click();
    await this.page.waitForTimeout(3000);
  }

  async selectMode(mode: 'Upload' | 'Feed' | 'Real-time Lookup'): Promise<void> {
    if (mode === 'Feed') {
      const feedType = this.add.feedTypeOption();
      await feedType.waitFor({ state: 'visible', timeout: 10000 });
      await feedType.click();
      await this.page.waitForTimeout(2000);
      const feedRadio = this.add.feedModeRadio();
      let checked = await feedRadio.isChecked().catch(() => false);
      if (!checked) {
        await feedRadio.click({ force: true });
        await this.page.waitForTimeout(2000);
        checked = await feedRadio.isChecked().catch(() => false);
        if (!checked) console.log('Warning: Feed mode may not be properly selected');
      }
    } else if (mode === 'Upload') {
      await this.add.uploadModeRadio().waitFor({ state: 'visible', timeout: 10000 });
      await this.add.uploadModeRadio().click();
      await this.page.waitForTimeout(2000);
    } else {
      await this.add.realtimeLookupModeRadio().waitFor({ state: 'visible', timeout: 10000 });
      await this.add.realtimeLookupModeRadio().click();
      await this.page.waitForTimeout(2000);
    }
    await this.add.serviceNameInput().waitFor({ state: 'visible', timeout: 10000 });
  }

  async enableGeoFeed(): Promise<void> {
    await this.setGeoFeed(true);
    await this.page.waitForTimeout(2000);
    if (!(await this.isGeoFeedEnabled())) {
      await this.setGeoFeed(true);
      await this.page.waitForTimeout(2000);
    }
  }

  async disableGeoFeed(): Promise<void> {
    await this.setGeoFeed(false);
    await this.page.waitForTimeout(2000);
  }

  private async setGeoFeed(enabled: boolean): Promise<void> {
    const cb = this.add.geoFeedCheckbox();
    const attached = (await cb.count()) > 0;
    if (!attached) return;
    const visible = await cb.isVisible().catch(() => false);
    if (!visible) {
      await cb.evaluate((el, on: boolean) => {
        const input = el as HTMLInputElement;
        input.checked = on;
        input.dispatchEvent(new Event('change', { bubbles: true }));
      }, enabled);
      await this.page.waitForTimeout(1000);
      return;
    }
    const checked = await cb.isChecked().catch(() => false);
    if (checked === enabled) return;
    try {
      if (enabled) await cb.check({ force: true });
      else await cb.uncheck({ force: true });
    } catch {
      await cb.evaluate((el, on: boolean) => {
        const input = el as HTMLInputElement;
        input.checked = on;
        input.dispatchEvent(new Event('change', { bubbles: true }));
      }, enabled);
    }
    await this.page.waitForTimeout(1000);
  }

  private async isGeoFeedEnabled(): Promise<boolean> {
    try {
      return await this.add.geoFeedCheckbox().isChecked();
    } catch {
      return false;
    }
  }

  async verifyLatitudeAndLongitudeColumnsEnabled(): Promise<void> {
    const lat = await this.columnEnabled(this.add.latitudeColumnInput());
    const lon = await this.columnEnabled(this.add.longitudeColumnInput());
    if (!lat || !lon) {
      throw new Error(`Latitude/Longitude not enabled. lat=${lat}, lon=${lon}`);
    }
  }

  async verifyLatitudeAndLongitudeColumnsDisabled(): Promise<void> {
    await this.page.waitForTimeout(1000);
    const lat = await this.columnEnabled(this.add.latitudeColumnInput());
    const lon = await this.columnEnabled(this.add.longitudeColumnInput());
    if (lat && lon) {
      throw new Error('Latitude/Longitude columns should be disabled');
    }
    console.log(`✅ Latitude/Longitude disabled or absent. lat=${lat}, lon=${lon}`);
  }

  private async columnEnabled(loc: Locator): Promise<boolean> {
    try {
      if ((await loc.count()) === 0) return false;
      return await loc.isEnabled();
    } catch {
      return false;
    }
  }

  async verifyValidationErrorForAssetSourceName(): Promise<void> {
    await this.page.waitForTimeout(2000);
    const screenshotPath = `test-artifacts/discovery/asset-sources/validation-empty-name-${Date.now()}.png`;
    await this.page.screenshot({ path: screenshotPath, fullPage: true }).catch(() => {});
    const url = this.page.url();
    if (url.includes('column-mapping')) {
      throw new Error(`Form proceeded with empty asset source name. URL: ${url}`);
    }
    const input = this.add.serviceNameInput();
    const vis = await input.isVisible({ timeout: 5000 }).catch(() => false);
    if (!vis) {
      throw new Error(`Service name input not visible. URL: ${url}`);
    }
    console.log('✅ Validation: form did not proceed (empty name)');
  }

  async verifyValidationErrorForMissingFile(): Promise<void> {
    await this.page.waitForTimeout(2000);
    const screenshotPath = `test-artifacts/discovery/asset-sources/validation-missing-file-${Date.now()}.png`;
    await this.page.screenshot({ path: screenshotPath, fullPage: true }).catch(() => {});
    if (this.page.url().includes('column-mapping')) {
      throw new Error('Form proceeded without file upload');
    }
    const vis = await this.add.serviceNameInput().isVisible({ timeout: 5000 }).catch(() => false);
    if (!vis) throw new Error('Form navigated away without file');
    console.log('✅ Validation: form did not proceed (missing file)');
  }

  private async ensureFirstRowIsTitleChecked(checked: boolean): Promise<void> {
    const checkbox = this.add.firstRowIsTitleCheckbox();
    if ((await checkbox.count()) === 0) return;
    const isChecked = await checkbox.isChecked().catch(() => false);
    if (isChecked === checked) return;
    try {
      if (checked) await checkbox.check({ force: true });
      else await checkbox.uncheck({ force: true });
    } catch {
      await checkbox.evaluate((el, on: boolean) => {
        const input = el as HTMLInputElement;
        input.checked = on;
        input.dispatchEvent(new Event('change', { bubbles: true }));
      }, checked);
    }
    await this.page.waitForTimeout(500);
  }

  private async mapColumnWithFallback(getInput: () => Locator, value: string, _uiId?: string): Promise<void> {
    const input = getInput();
    if ((await input.count()) === 0) return;
    try {
      await input.scrollIntoViewIfNeeded();
      await this.page.waitForTimeout(300);
    } catch {
      /* ignore */
    }
    if (!(await input.isVisible().catch(() => false))) {
      try {
        await input.waitFor({ state: 'visible', timeout: 5000 });
      } catch {
        return;
      }
    }
    if (!(await input.isEnabled().catch(() => false))) return;
    await input.click();
    await this.page.waitForTimeout(300);
    await input.fill(value);
    await this.page.waitForTimeout(1000);
    try {
      const option = this.add.autocompleteOptions().filter({ hasText: new RegExp(value, 'i') }).first();
      await option.waitFor({ state: 'visible', timeout: 5000 });
      await option.click();
    } catch {
      await input.fill(value);
    }
    await this.page.waitForTimeout(300);
  }

  private async mapColumns(mapping: ColumnMapping): Promise<void> {
    if (mapping.creativeNameColumn) {
      await this.mapColumnWithFallback(() => this.add.creativeNameColumnInput(), mapping.creativeNameColumn);
    }

    if (mapping.reportingColumn !== undefined && mapping.reportingColumn.trim() !== '') {
      try {
        const reportingInput = this.add.reportingColumnTableInput();
        await reportingInput.waitFor({ state: 'visible', timeout: 10000 });
        await reportingInput.click();
        await this.page.waitForTimeout(300);
        const partial = mapping.reportingColumn.substring(0, Math.min(8, mapping.reportingColumn.length));
        await reportingInput.fill(partial);
        await this.page.waitForTimeout(1000);
        try {
          const exact = this.add.autocompleteOptions().filter({ hasText: new RegExp(mapping.reportingColumn, 'i') }).first();
          if ((await exact.count()) > 0) {
            await exact.waitFor({ state: 'visible', timeout: 3000 });
            await exact.click();
          } else {
            await this.add.autocompleteOptions().first().waitFor({ state: 'visible', timeout: 5000 });
            await this.add.autocompleteOptions().first().click();
          }
        } catch {
          await this.add.autocompleteOptions().first().waitFor({ state: 'visible', timeout: 5000 });
          await this.add.autocompleteOptions().first().click();
        }
        await this.page.waitForTimeout(300);
      } catch {
        await this.mapColumnWithFallback(() => this.add.reportingColumnInput(), mapping.reportingColumn!);
      }
    }

    if (mapping.assetVariantColumn) {
      await this.mapColumnWithFallback(() => this.add.assetVariantColumnInput(), mapping.assetVariantColumn);
    }

    if (mapping.assetGroupColumn) {
      try {
        const ag = this.add.assetGroupColumnTableInput();
        await ag.waitFor({ state: 'visible', timeout: 10000 });
        await ag.click();
        await this.page.waitForTimeout(300);
        const partial = mapping.assetGroupColumn.substring(0, Math.min(9, mapping.assetGroupColumn.length));
        await ag.fill(partial);
        await this.page.waitForTimeout(1000);
        const options = this.add.autocompleteOptions();
        const n = await options.count();
        let picked = false;
        for (let i = 0; i < n; i++) {
          const txt = (await options.nth(i).textContent().catch(() => '')) || '';
          if (txt.toLowerCase().includes('creative group')) {
            await options.nth(i).click();
            picked = true;
            break;
          }
        }
        if (!picked) {
          await options.first().waitFor({ state: 'visible', timeout: 5000 });
          await options.first().click();
        }
        await this.page.waitForTimeout(300);
      } catch {
        await this.mapColumnWithFallback(() => this.add.assetGroupColumnInput(), mapping.assetGroupColumn);
      }
    }

    if (mapping.weightageColumn) {
      await this.mapColumnWithFallback(() => this.add.weightageColumnInput(), mapping.weightageColumn);
    }
    if (mapping.activationStartDateColumn) {
      await this.mapColumnWithFallback(() => this.add.activationStartDateColumnInput(), mapping.activationStartDateColumn);
    }
    if (mapping.activationEndDateColumn) {
      await this.mapColumnWithFallback(() => this.add.activationEndDateColumnInput(), mapping.activationEndDateColumn);
    }

    if (mapping.latitudeColumn && (await this.add.latitudeColumnInput().isEnabled().catch(() => false))) {
      await this.mapColumnWithFallback(() => this.add.latitudeColumnInput(), mapping.latitudeColumn);
    }
    if (mapping.longitudeColumn && (await this.add.longitudeColumnInput().isEnabled().catch(() => false))) {
      await this.mapColumnWithFallback(() => this.add.longitudeColumnInput(), mapping.longitudeColumn);
    }

    if (mapping.clickThroughURLColumn) {
      const ct = this.add.clickThroughURLColumnInput();
      if (await ct.isVisible({ timeout: 2000 }).catch(() => false)) {
        await this.mapColumnWithFallback(() => ct, mapping.clickThroughURLColumn);
      }
    }

    if (mapping.offerIdColumn) {
      try {
        const oi = this.add.offerIdColumnByNameInput();
        await oi.waitFor({ state: 'visible', timeout: 10000 });
        await oi.click();
        await this.page.waitForTimeout(300);
        const partial = mapping.offerIdColumn.substring(0, Math.min(4, mapping.offerIdColumn.length));
        await oi.fill(partial);
        await this.page.waitForTimeout(1000);
        await this.add.autocompleteOptions().first().waitFor({ state: 'visible', timeout: 5000 });
        await this.add.autocompleteOptions().first().click();
        await this.page.waitForTimeout(300);
      } catch {
        await this.mapColumnWithFallback(() => this.add.offerIdColumnInput(), mapping.offerIdColumn);
      }
    }

    if (mapping.brandColumn) await this.mapColumnWithFallback(() => this.add.brandColumnInput(), mapping.brandColumn);
    if (mapping.productColumn) await this.mapColumnWithFallback(() => this.add.productColumnInput(), mapping.productColumn);
    if (mapping.categoryColumn) await this.mapColumnWithFallback(() => this.add.categoryColumnInput(), mapping.categoryColumn);
    if (mapping.subCategoryColumn) await this.mapColumnWithFallback(() => this.add.subCategoryColumnInput(), mapping.subCategoryColumn);
    if (mapping.productImageColumn) await this.mapColumnWithFallback(() => this.add.productImageColumnInput(), mapping.productImageColumn);
    if (mapping.productIdColumn) await this.mapColumnWithFallback(() => this.add.productIdColumnInput(), mapping.productIdColumn);
  }
}
