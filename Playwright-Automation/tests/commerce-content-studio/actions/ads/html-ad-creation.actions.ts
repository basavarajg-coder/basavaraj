import { Locator, Page } from 'playwright';
import * as path from 'path';
import * as fs from 'fs';
import { AdsPage } from '../../../../pages/ads/AdsPage';
import { CreateAdPage } from '../../../../pages/ads/CreateAdPage';
import { CreateHTMLAdPage } from '../../../../pages/ads/CreateHTMLAdPage';
import {
  getUYOAHTMLAdTestData,
  getStaticFieldMappingsAsRecord,
  getAssetMappingsAsRecord,
  uniqueSuffix,
  type AssetTransformationEntry,
} from '../../../../config/test-data/uyoa-html-ad-creation';

/** Test-data image transformation keys → row `data-testid` under `imageTransformations`. */
const IMAGE_TRANSFORMATION_OPTION_TEST_ID: Record<string, string> = {
  smartResize: 'resize',
  smartFill: 'fill',
  zoomAndPan: 'zoom-pan',
  backgroundRemoval: 'background-removal',
  generativeFill: 'generative-fill',
};

/** Image rows that show Background Fill after the radio is selected (Smart Resize, Smart Fill, Zoom & Pan). */
const OPTION_IDS_NEEDING_BACKGROUND_FILL = new Set(['fill', 'zoom-pan']);

/** Test-data keys → checkbox order inside `fieldset#textTransformations` (0 = Scale to Fit, 1 = Crop, 2 = Vertical Align). */
const TEXT_TRANSFORMATION_CHECKBOX_INDEX: Record<string, 0 | 1 | 2> = {
  scaleToFit: 0,
  crop: 1,
  verticalAlign: 2,
};

const ALL_TEXT_TRANSFORMATION_KEYS = Object.keys(TEXT_TRANSFORMATION_CHECKBOX_INDEX);

export class HTMLAdCreationActions {
  private adsPage: AdsPage;
  private createAdPage: CreateAdPage;
  private createHTMLAdPage: CreateHTMLAdPage;

  constructor(private page: Page) {
    this.adsPage = new AdsPage(page);
    this.createAdPage = new CreateAdPage(page);
    this.createHTMLAdPage = new CreateHTMLAdPage(page);
  }

  async navigateToAdsPage(): Promise<void> {
    const ads = this.adsPage.adsSidebarButton();
    await ads.waitFor({ state: 'visible', timeout: 15000 });
    await ads.click();
    await this.page.waitForTimeout(2000);
  }

  async handleDraftModal(): Promise<void> {
    const draftModal = this.adsPage.draftModal();
    const modalVisible = await draftModal.first().isVisible({ timeout: 5000 }).catch(() => false);
    if (!modalVisible) return;

    const discardInModal = this.adsPage.discardDraftButtonInModal();
    const visible = await discardInModal.first().isVisible({ timeout: 3000 }).catch(() => false);
    if (visible) {
      await discardInModal.first().click();
      await draftModal.first().waitFor({ state: 'hidden', timeout: 5000 }).catch(() => {});
      return;
    }

    const discardBtn = this.adsPage.discardDraftButton();
    if ((await discardBtn.count()) > 0 && (await discardBtn.first().isVisible({ timeout: 2000 }).catch(() => false))) {
      await discardBtn.first().click();
      await draftModal.first().waitFor({ state: 'hidden', timeout: 5000 }).catch(() => {});
    } else {
      const altBtn = this.page.locator('button').filter({ hasText: /Discard/i });
      if ((await altBtn.count()) > 0 && (await altBtn.first().isVisible({ timeout: 2000 }).catch(() => false))) {
        await altBtn.first().click();
      }
    }
  }

  async navigateToCreateAdPage(): Promise<void> {
    await this.createAdPage.adUnitTypeOption('Banner').waitFor({ state: 'visible', timeout: 10000 }).catch(() => {});
    await this.page.waitForTimeout(1000);
    const currentUrl = this.page.url();
    if (!currentUrl.includes('/banner/')) {
      try {
        const isBannerSelected = await this.createAdPage.adUnitTypeOption('Banner').isVisible({ timeout: 5000 }).catch(() => false)
          && currentUrl.toLowerCase().includes('banner');
        if (!isBannerSelected) {
          await this.createAdPage.adUnitTypeOption('Banner').click();
          await this.page.waitForTimeout(1000);
        }
      } catch {

      }
    }
    const studioBtn = this.createAdPage.dynamicCanvasStudioButton();
    await studioBtn.waitFor({ state: 'visible', timeout: 10000 });
    try {
      await studioBtn.click({ timeout: 5000 });
    } catch {
      await studioBtn.click({ force: true });
    }
    await this.page.waitForTimeout(2000);
  }

  async selectBannerAdUnitType(): Promise<void> {
    if (this.page.url().includes('/banner/')) return;
    try {
      const option = this.createAdPage.adUnitTypeOption('Banner');
      const isSelected = await option.isVisible({ timeout: 5000 }).catch(() => false)
        && this.page.url().toLowerCase().includes('banner');
      if (!isSelected) {
        await option.click();
      }
    } catch {
      
    }
  }

  async selectDynamicCanvasStudio(): Promise<void> {
    const btn = this.createAdPage.dynamicCanvasStudioButton();
    await btn.waitFor({ state: 'visible', timeout: 10000 });
    try {
      await btn.click({ timeout: 5000 });
    } catch {
      await btn.click({ force: true });
    }
    await this.page.waitForTimeout(2000);
  }

  /**
   * Upload HTML file for ad size
   * @param sizeFilePath - Relative path from project root (e.g., "config/test_data/html-ads/ad1/300x250.zip")
   * @param _adUnitType - Ad unit label from steps / test data (reserved; upload flow does not branch on it yet)
   */
  async uploadHTMLFile(sizeFilePath: string, _adUnitType: string): Promise<void> {
    // Resolve absolute path from project root
    const projectRoot = process.cwd();
    const absolutePath = path.join(projectRoot, sizeFilePath);
    if (!fs.existsSync(absolutePath)) {
      throw new Error(`HTML file not found at: ${absolutePath}`);
    }

    const uploadOption = this.createHTMLAdPage.uploadFromLocalOption();
    if (await uploadOption.isVisible({ timeout: 3000 }).catch(() => false)) {
      await uploadOption.click();
      await this.page.waitForTimeout(1000);
    }
    // Attach file directly to the hidden file input (do not click Browse and Upload - that opens OS file dialog)
    const fileInput = this.createHTMLAdPage.fileInput();
    await fileInput.waitFor({ state: 'attached', timeout: 10000 });
    await fileInput.setInputFiles(absolutePath);
    await this.page.waitForTimeout(3000);
    await this.handleFileSizeWarning();
    await this.waitForAdConfigurationPage();
  }

  /** Dismisses the creative master file-size warning modal if visible; no-op otherwise. */
  async dismissCreativeMasterFileSizeWarningIfPresent(): Promise<void> {
    const modal = this.createHTMLAdPage.creativeMasterFileSizeWarningModal();
    if ((await modal.count()) === 0) return;
    if (!(await modal.first().isVisible({ timeout: 5000 }).catch(() => false))) return;
    await this.createHTMLAdPage.creativeMasterFileSizeWarningOkButton().click({ force: true });
    await this.page.waitForTimeout(1000);
  }

  private async handleFileSizeWarning(): Promise<void> {
    await this.page.waitForTimeout(2000);
    try {
      await this.dismissCreativeMasterFileSizeWarningIfPresent();
    } catch {
      try {
        await this.page.mouse.click(400, 300);
        await this.page.waitForTimeout(1000);
      } catch {
        // ignore
      }
    }
  }

  private async waitForAdConfigurationPage(): Promise<void> {
    await this.page.waitForURL(
      (url: URL) => url.toString().includes('/customAsset.') || url.toString().includes('/edit'),
      { timeout: 60000 }
    ).catch(() => {});
    await this.page.waitForLoadState('domcontentloaded', { timeout: 30000 }).catch(() => {});
    await this.createHTMLAdPage.assetsSectionHeader().waitFor({ state: 'visible', timeout: 60000 }).catch(() => {});
    await this.page.waitForTimeout(3000);
  }

  async openMapAssetsModal(): Promise<void> {
    const mapBtn = this.createHTMLAdPage.mapAssetButton();
    await mapBtn.waitFor({ state: 'visible', timeout: 10000 });
    await mapBtn.click();
    await this.page.waitForTimeout(1500);
    await this.createHTMLAdPage.mapAssetsModal().waitFor({ state: 'visible', timeout: 10000 }).catch(() => {});
  }

  async saveAssetMappings(): Promise<void> {
    const saveBtn = this.createHTMLAdPage.modalSaveButton();
    await saveBtn.waitFor({ state: 'visible', timeout: 5000 }).catch(() => {});
    await saveBtn.click();
    await this.page.waitForTimeout(1500);
    await this.createHTMLAdPage.mapAssetsModal().waitFor({ state: 'hidden', timeout: 5000 }).catch(() => {});
  }

  /** Map static fields using {fieldName}-mapping dropdown + role=option data-value (shared by table and test-data flows). */
  private async mapStaticFields(mappings: Record<string, string>): Promise<void> {
    for (const [fieldName, columnName] of Object.entries(mappings)) {
      const dropdown = this.createHTMLAdPage.staticFieldMappingDropdown(fieldName);
      await dropdown.waitFor({ state: 'attached', timeout: 10000 });
      await dropdown.scrollIntoViewIfNeeded();
      await this.page.waitForTimeout(300);
      await dropdown.click();
      await this.page.waitForTimeout(400);
      const option = this.createHTMLAdPage.staticFieldMappingOption(columnName);
      await option.click();
      await this.page.waitForTimeout(300);
    }
  }

  /** Map dynamic assets using {assetName}-mapping dropdown + role=option data-value (shared by table and test-data flows). */
  private async mapDynamicAssets(mappings: Record<string, string>): Promise<void> {
    for (const [assetName, columnName] of Object.entries(mappings)) {
      const dropdown = this.createHTMLAdPage.dynamicAssetMappingDropdown(assetName);
      await dropdown.waitFor({ state: 'attached', timeout: 10000 });
      await dropdown.scrollIntoViewIfNeeded();
      await this.page.waitForTimeout(300);
      await dropdown.click();
      await this.page.waitForTimeout(400);
      const option = this.createHTMLAdPage.dynamicAssetMappingOption(columnName);
      await option.click();
      await this.page.waitForTimeout(300);
    }
  }

  async verifyAdConfigurationPageLoaded(): Promise<void> {
    const url = this.page.url();
    if (!url.includes('/customAsset.') && !url.includes('/edit')) {
      throw new Error(`Ad configuration page not loaded. Current URL: ${url}`);
    }
  }

  async verifyMapAssetsModalOpen(): Promise<void> {
    const modal = this.createHTMLAdPage.mapAssetsModal();
    await modal.waitFor({ state: 'visible', timeout: 10000 });
    if (!(await modal.isVisible())) {
      throw new Error('Map Assets modal is not open');
    }
  }

  async selectUploadFromLocalOption(): Promise<void> {
    const opt = this.createHTMLAdPage.uploadFromLocalOption();
    await opt.waitFor({ state: 'visible', timeout: 10000 });
    await opt.click();
    await this.page.waitForTimeout(1000);
  }

  async selectAdUnitTypeFromTestDataIfProvided(testDataKey: string): Promise<void> {
    const data = getUYOAHTMLAdTestData(testDataKey);
    if (!data.adUnitType) return;
    const dropdown = this.createHTMLAdPage.adUnitTypeDropdown();
    await dropdown.waitFor({ state: 'visible', timeout: 5000 });
    await dropdown.click();
    await this.page.waitForTimeout(500);
    const option = this.createHTMLAdPage.adUnitTypeOption(data.adUnitType);
    const visible = await option.isVisible({ timeout: 2000 }).catch(() => false);
    if (!visible) {
      const showMore = this.createHTMLAdPage.adUnitTypeShowMore();
      await showMore.click();
      await this.page.waitForTimeout(500);
    }
    await option.click();
    await this.page.waitForTimeout(500);
  }

  async uploadHTMLFileFromTestDataKey(testDataKey: string): Promise<void> {
    const data = getUYOAHTMLAdTestData(testDataKey);
    await this.uploadHTMLFile(data.filePath, data.adUnitType ?? '');
  }

  /** Sets ad name with unique suffix; returns the full name for later verification. */
  async setAdNameFromTestDataWithUnique(testDataKey: string): Promise<string> {
    const data = getUYOAHTMLAdTestData(testDataKey);
    const name = `${data.adName} ${uniqueSuffix()}`;
    const field = this.createHTMLAdPage.adNameField();
    await field.waitFor({ state: 'visible', timeout: 10000 });
    await field.clear();
    await field.fill(name);
    await this.page.waitForTimeout(300);
    return name;
  }

  async setAssetSourceNameFromTestDataWithUnique(testDataKey: string): Promise<void> {
    const data = getUYOAHTMLAdTestData(testDataKey);
    const name = `${data.assetSourceName} ${uniqueSuffix()}`;
    const field = this.createHTMLAdPage.assetSourceInput();
    await field.waitFor({ state: 'visible', timeout: 10000 });
    await field.clear();
    await field.fill(name);
    await this.page.waitForTimeout(300);
  }

  async scrollWithOffset(locator: Locator, offset: number = 150) {
    await locator.evaluate((el: HTMLElement, yOffset) => {
      const y = el.getBoundingClientRect().top + window.scrollY - yOffset;
      window.scrollTo({ top: y });
    }, offset);
  }
  

  /**
   * Amazon APC: **Add Column** × N (N = `assetSourceExtraColumnRenames.length`), then **Edit Column Names** and map each **existingName** → **newName**, **Update**.
   * No-op when `assetSourceExtraColumnRenames` is missing or empty.
   */
  async addAssetSourceTableColumnsAndSetNamesFromTestDataIfProvided(testDataKey: string): Promise<void> {
    const data = getUYOAHTMLAdTestData(testDataKey);
    const renames = data.assetSourceExtraColumnRenames;
    if (!renames?.length) return;

    const table = this.createHTMLAdPage.assetSourceTable();
    await table.waitFor({ state: 'visible', timeout: 15000 });
   await table.scrollIntoViewIfNeeded();
    await this.page.waitForTimeout(200);

    for (let i = 0; i < renames.length; i++) {
      await this.openAssetSourceTableMoreMenu();
      const addColumn = this.createHTMLAdPage.assetSourceTableAddColumnMenuItem();
      await addColumn.waitFor({ state: 'visible', timeout: 10000 });
      await this.scrollWithOffset(addColumn, 150);
      await this.page.waitForTimeout(200);
      await addColumn.click();
      await this.page.waitForTimeout(600);
    }

    await table.scrollIntoViewIfNeeded();
    await this.openAssetSourceTableMoreMenu();
    const editColumnNames = this.createHTMLAdPage.assetSourceTableEditColumnNamesMenuItem();
    await editColumnNames.waitFor({ state: 'attached', timeout: 10000 });
    await editColumnNames.scrollIntoViewIfNeeded();
    await editColumnNames.click({ force: true });
    await this.page.waitForTimeout(500);

    const firstExisting = renames[0]!.existingName;
    const firstRenameInput = this.createHTMLAdPage.editColumnNamesModalInputByExistingValue(firstExisting);
    await firstRenameInput.waitFor({ state: 'attached', timeout: 20000 });

    for (const { existingName, newName } of renames) {
      const input = this.createHTMLAdPage.editColumnNamesModalInputByExistingValue(existingName);
      await input.waitFor({ state: 'attached', timeout: 15000 });
      await input.scrollIntoViewIfNeeded();
      await input.click({ force: true });
      await input.fill(newName);
      await this.page.waitForTimeout(200);
    }

    const update = this.createHTMLAdPage.editColumnNamesModalUpdateButton();
    await update.waitFor({ state: 'attached', timeout: 15000 });
    await update.scrollIntoViewIfNeeded();
    await update.click({ force: true });
    // Do not wait for **Update** to be **hidden** — the same `data-testid="Edit"` can stay visible or match another control; the app still applies renames.
    await this.page.waitForTimeout(2500);
  }

  private async openAssetSourceTableMoreMenu(): Promise<void> {
    await this.createHTMLAdPage.assetSourceTable().scrollIntoViewIfNeeded();
    const details = this.createHTMLAdPage.assetSourceTableMoreOptionsDetails();
    const trigger = this.createHTMLAdPage.assetSourceTableMoreOptionsTrigger();
    await trigger.waitFor({ state: 'visible', timeout: 15000 });
    await trigger.scrollIntoViewIfNeeded();
    await trigger.click({ force: true });
    await this.page.waitForTimeout(200);

    const opened = await details.evaluate((el) => (el as HTMLDetailsElement).open);
    if (!opened) {
      await details.evaluate((el) => {
        (el as HTMLDetailsElement).open = true;
      });
      await this.page.waitForTimeout(150);
    }
  }

  async openSelectAssetSourceDropdown(): Promise<void> {
    const listSearch = this.createHTMLAdPage.assetSourceListSearchField();
    if (await listSearch.isVisible({ timeout: 1500 }).catch(() => false)) return;

    const input = this.createHTMLAdPage.assetSourceInput();
    await input.waitFor({ state: 'attached', timeout: 25000 });
    await input.evaluate((el: unknown) => {
      (el as { scrollIntoView?: (opts?: { block?: string }) => void }).scrollIntoView?.({ block: 'center' });
    });

    const table = this.createHTMLAdPage.assetSourceTable();
    await table.waitFor({ state: 'attached', timeout: 8000 }).catch(() => {});
    await table
      .evaluate((el: unknown) => {
        (el as { scrollIntoView?: (opts?: { block?: string }) => void }).scrollIntoView?.({ block: 'start' });
      })
      .catch(() => {});

    await this.page.waitForTimeout(300);

    const chevron = this.createHTMLAdPage.assetSourceSelectChevron();
    for (let i = 0; i < 12; i++) {
      if ((await chevron.count()) > 0) break;
      await this.page.evaluate(() => {
        (globalThis as unknown as { scrollBy?: (x: number, y: number) => void }).scrollBy?.(0, 350);
      });
      await this.page.waitForTimeout(200);
    }

    await chevron.waitFor({ state: 'attached', timeout: 15000 });
    await chevron.evaluate((el: unknown) => {
      (el as { scrollIntoView?: (opts?: { block?: string }) => void }).scrollIntoView?.({ block: 'center' });
    });
    await chevron.click({ force: true });

    await listSearch.waitFor({ state: 'visible', timeout: 15000 });
  }

  async searchForAssetSourceFromTestDataKey(testDataKey: string): Promise<void> {
    const data = getUYOAHTMLAdTestData(testDataKey);
    const searchInput = this.createHTMLAdPage.assetSourceListSearchField();
    await searchInput.waitFor({ state: 'visible', timeout: 15000 });
    await searchInput.fill(data.assetSourceName);
    await this.page.waitForTimeout(500);
  }

  async selectAssetSourceFromDropdownUsingTestDataKey(testDataKey: string): Promise<void> {
    const data = getUYOAHTMLAdTestData(testDataKey);
    const option = this.createHTMLAdPage.assetSourceOption(data.assetSourceName);
    await option.waitFor({ state: 'attached', timeout: 5000 });
    await option.scrollIntoViewIfNeeded();
    await option.click();
    await this.page.waitForTimeout(300);
  }

  async clickMapAssetButton(): Promise<void> {
    const btn = this.createHTMLAdPage.mapAssetButton();
    await btn.waitFor({ state: 'visible', timeout: 10000 });
    await btn.click();
    await this.page.waitForTimeout(2000);
  }

  async mapStaticFieldsFromTestDataKey(testDataKey: string): Promise<void> {
    const mappings = getStaticFieldMappingsAsRecord(testDataKey);
    await this.mapStaticFields(mappings);
  }

  async mapAllDynamicAssetsFromTestDataKey(testDataKey: string): Promise<void> {
    const mappings = getAssetMappingsAsRecord(testDataKey);
    await this.mapDynamicAssets(mappings);
  }

  /**
   * Runs per-asset UI from `transformation` on the UYOA test-data object (tabs, Dynamic, image/text transforms, Background Fill listbox).
   * No-op when `transformation` is missing or empty — matches “… if provided” in the feature file.
   */
  async configureTransformationsFromTestDataKeyIfProvided(testDataKey: string): Promise<void> {
    const data = getUYOAHTMLAdTestData(testDataKey);
    const entries = data.transformation;
    if (!entries?.length) return;

    for (const entry of entries) {
      await this.applySingleAssetTransformationEntry(entry);
    }
  }

  private async applySingleAssetTransformationEntry(entry: AssetTransformationEntry): Promise<void> {
    const tile = this.createHTMLAdPage.assetCarouselItem(entry.assetName);
    await tile.waitFor({ state: 'visible', timeout: 15000 });
    await tile.scrollIntoViewIfNeeded();
    await tile.click();
    await this.page.waitForTimeout(400);

    const tab = entry.settingsTab ?? 'column';
    if (tab === 'row') {
      await this.createHTMLAdPage.rowLevelSettingsTab().waitFor({ state: 'visible', timeout: 10000 });
      await this.createHTMLAdPage.rowLevelSettingsTab().click();
    } else {
      await this.createHTMLAdPage.columnLevelSettingsTab().waitFor({ state: 'visible', timeout: 10000 });
      await this.createHTMLAdPage.columnLevelSettingsTab().click();
    }
    await this.page.waitForTimeout(300);

    const wantDynamic = entry.dynamic !== false;
    await this.setPerAssetDynamic(wantDynamic);

    if (!wantDynamic) return;

    const keys = entry.transformations?.filter(Boolean) ?? [];
    if (keys.length === 0) return;

    if (entry.assetType === 'image') {
      if (keys.length > 1) {
        throw new Error(
          `Image asset "${entry.assetName}" allows at most one transformation; got: ${keys.join(', ')}`
        );
      }
      const imageKey = keys[0] as string;
      const optionTestId = IMAGE_TRANSFORMATION_OPTION_TEST_ID[imageKey];
      if (!optionTestId) {
        throw new Error(
          `Unknown image transformation "${imageKey}". Use: ${Object.keys(IMAGE_TRANSFORMATION_OPTION_TEST_ID).join(', ')}`
        );
      }
      const radio = this.createHTMLAdPage.imageTransformationRadio(optionTestId);
      await radio.waitFor({ state: 'visible', timeout: 8000 });
      await radio.click();
      await this.page.waitForTimeout(300);

      if (OPTION_IDS_NEEDING_BACKGROUND_FILL.has(optionTestId)) {
        const backgroundFillValue = entry.backgroundFill ?? 'None';
        await this.selectImageTransformationBackgroundFill(backgroundFillValue);
      }
      return;
    }

    if (entry.assetType === 'text') {
      if (keys.length > 2) {
        throw new Error(
          `Text asset "${entry.assetName}" allows at most two transformations; got: ${keys.join(', ')}`
        );
      }
      const unknown = keys.filter((k) => TEXT_TRANSFORMATION_CHECKBOX_INDEX[k] === undefined);
      if (unknown.length) {
        throw new Error(
          `Unknown text transformation(s): ${unknown.join(', ')}. Use: ${ALL_TEXT_TRANSFORMATION_KEYS.join(', ')}`
        );
      }
      for (const k of ALL_TEXT_TRANSFORMATION_KEYS) {
        const idx = TEXT_TRANSFORMATION_CHECKBOX_INDEX[k]!;
        const loc = this.createHTMLAdPage.textTransformationCheckboxByIndex(idx);
        const should = keys.includes(k);
        const checked = await loc.isChecked().catch(() => false);
        if (checked !== should) await loc.click({ force: true });
      }
      await this.page.waitForTimeout(200);
    }
  }

  private async selectImageTransformationBackgroundFill(dataValue: string): Promise<void> {
    await this.createHTMLAdPage.imageTransformationBackgroundFillBlock().waitFor({ state: 'visible', timeout: 8000 });
    const listbox = this.createHTMLAdPage.imageTransformationBackgroundFillListbox();
    await listbox.waitFor({ state: 'visible', timeout: 8000 });
    const trigger = this.createHTMLAdPage.imageTransformationBackgroundFillDropdownTrigger();
    if (await trigger.isVisible().catch(() => false)) {
      await trigger.click({ force: true });
    } else {
      await listbox.click({ force: true });
    }
    await this.page.waitForTimeout(250);
    const opt = this.createHTMLAdPage.imageTransformationBackgroundFillOption(dataValue);
    await opt.waitFor({ state: 'visible', timeout: 5000 });
    await opt.click();
    await this.page.waitForTimeout(200);
  }

  private async setPerAssetDynamic(dynamic: boolean): Promise<void> {
    const checkbox = this.createHTMLAdPage.perAssetDynamicCheckbox();
    await checkbox.waitFor({ state: 'attached', timeout: 10000 });
    const checked = await checkbox.isChecked().catch(() => false);
    if (checked !== dynamic) {
      await checkbox.click();
      await this.page.waitForTimeout(250);
    }
  }

  async clickAddNewIABBannerUnitButton(): Promise<void> {
    const btn = this.createHTMLAdPage.addNewIABBannerUnitButton();
    await btn.waitFor({ state: 'visible', timeout: 10000 });
    await btn.scrollIntoViewIfNeeded();
    await btn.click();
    await this.page.waitForTimeout(2000);
  }

  async clickSaveAndExitButton(): Promise<void> {
    const btn = this.createHTMLAdPage.saveAndExitButton();
    await btn.waitFor({ state: 'visible', timeout: 10000 });
    await btn.scrollIntoViewIfNeeded();
    await btn.click();
    await this.page.waitForTimeout(3000);
  }

  async verifyAdAppearsInTable(adName: string): Promise<void> {
    const byTestId = this.adsPage.adByName(adName);
    const visible = await byTestId.isVisible({ timeout: 5000 }).catch(() => false);
    if (visible) return;
    const byRow = this.adsPage.adRowByName(adName);
    await byRow.first().waitFor({ state: 'visible', timeout: 10000 });
  }

  /** Clicks `{adName}-deleteAd`, then **Ok** on “Ad Delete” confirmation; fails if the modal does not close (no silent miss on stale/hidden Ok). */
  async deleteAdFromAdsTableByName(adName: string): Promise<void> {
    const icon = this.adsPage.deleteAdIcon(adName);
    await icon.waitFor({ state: 'visible', timeout: 15000 });
    await icon.evaluate((el) => el.scrollIntoView({ block: 'center', inline: 'nearest' }));
    await this.page.waitForTimeout(150);
    await icon.click({ force: true });
    await this.adsPage.adDeleteConfirmHeadingForAd(adName).waitFor({ state: 'visible', timeout: 15000 });
    const ok = this.adsPage.adDeleteConfirmOkButtonForAd(adName);
    await ok.waitFor({ state: 'visible', timeout: 10000 });
    await ok.scrollIntoViewIfNeeded();
    await ok.click();
    const panel = this.adsPage.adDeleteConfirmPanelForAd(adName);
    await panel.waitFor({ state: 'hidden', timeout: 20000 });
  }
}
