import { Page, Locator } from '@playwright/test';
import { BasePage } from '../../src/framework/base-page';

export class CreateHTMLAdPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  uploadFromLocalOption(): Locator {
    return this.page.getByTestId('upload-cm');
  }

  adUnitTypeDropdown(): Locator {
    return this.page.getByTestId('adunit-type-dropdown');
  }

  adUnitTypeOption(dataValue: string): Locator {
    return this.page.locator(`[role="option"][data-value="${dataValue}"]`).first();
  }

  adUnitTypeShowMore(): Locator {
    return this.page.getByText('Show More', { exact: true });
  }

  browseAndUploadButton(): Locator {
    return this.page.getByTestId('upload-cm-button');
  }

  fileInput(): Locator {
    return this.page.locator('input[type="file"]').first();
  }

  adNameField(): Locator {
    return this.page.locator('input[data-testid="ad-name-label"]');
  }

  assetSourceInput(): Locator {
    return this.page.locator('input[data-testid="asset-source-input"]');
  }

  assetSourceSelectContainer(): Locator {
    const chevronSvg = this.page.locator('svg.fa-chevron-down, svg[data-icon="chevron-down"]');
    return this.page
      .getByTestId('asset-source-input')
      .filter({ has: chevronSvg })
      .first();
  }

  assetSourceSelectWrapper(): Locator {
    return this.assetSourceSelectContainer();
  }

  assetSourceSelectChevron(): Locator {
      return this.page.getByTestId('asset-source-input').first();
  }

  assetSourceDropdownPanel(): Locator {
    return this.page.getByTestId('assetSource-dropdown');
  }

  assetSourceListSearchField(): Locator {
    return this.page
      .locator(
        'input#assetSourceSearch, input[placeholder="Search Asset Source"], input[placeholder*="Search Asset Source" i]'
      )
      .first();
  }

  assetSourceSearchInput(): Locator {
    return this.assetSourceListSearchField();
  }

  assetSourceOption(assetSourceName: string): Locator {
    return this.page.locator(`[role="option"][data-value="${assetSourceName}"]`).first();
  }

  mapAssetButton(): Locator {
    return this.page.getByTestId('assetFieldMap');
  }

  /** @deprecated Use mapAssetButton. */
  mapAssetsButton(): Locator {
    return this.mapAssetButton();
  }

  /** Map Assets modal. Prefer container with title (app may not use role="dialog"). */
  mapAssetsModal(): Locator {
    const title = this.page.getByText('Map Assets with Asset Source Columns', { exact: true });
    return this.page
      .locator('div[data-size="large"]')
      .filter({ has: title })
      .first()
      .or(this.page.getByRole('dialog', { name: /Map Assets with Asset Source Columns/i }))
      .or(this.page.locator('[role="dialog"]').filter({ has: title }));
  }

  /** Save button inside Map Assets modal. */
  modalSaveButton(): Locator {
    return this.page.getByTestId('save-mapping');
  }

  /** Cancel button inside Map Assets modal. */
  modalCancelButton(): Locator {
    return this.page.getByTestId('cancel-mapping');
  }

  // --- Map Assets modal: static & dynamic mapping (same pattern: {name}-mapping, option by testid) ---

  /** Open mapping dropdown. Use for both static fields (Creative Name, etc.) and dynamic assets (jvxoffer_content_img, etc.). data-testid="{fieldOrAssetName}-mapping". */
  staticFieldMappingDropdown(fieldName: string): Locator {
    return this.page.getByTestId(`${fieldName}-mapping`);
  }

  /** Select mapping option after dropdown is open. Use role=option + data-value to avoid matching table labels (same testid). */
  staticFieldMappingOption(optionValue: string): Locator {
    return this.page.locator(`[role="option"][data-value="${optionValue}"]`).first();
  }

  /** Same as staticFieldMappingDropdown; use for dynamic asset rows (e.g. jvxoffer_content_img). */
  dynamicAssetMappingDropdown(assetName: string): Locator {
    return this.staticFieldMappingDropdown(assetName);
  }

  /** Same as staticFieldMappingOption; use to select column for a dynamic asset. */
  dynamicAssetMappingOption(columnName: string): Locator {
    return this.staticFieldMappingOption(columnName);
  }

  /** Static field dropdown by label (uses -mapping testid). Kept for backward compatibility. */
  staticFieldDropdown(fieldLabel: string): Locator {
    return this.staticFieldMappingDropdown(fieldLabel);
  }

  /** @deprecated Use staticFieldMappingDropdown. */
  findStaticFieldDropdown(fieldLabel: string): Locator {
    return this.staticFieldMappingDropdown(fieldLabel);
  }

  /** Add New IAB Banner Unit button (asset source page). */
  addNewIABBannerUnitButton(): Locator {
    return this.page.getByTestId('save-ad-unit');
  }

  /** Cancel button on asset source page. */
  cancelAdUnitButton(): Locator {
    return this.page.getByTestId('cancel-adunit');
  }

  /** Save & Exit button (edit ad page). */
  saveAndExitButton(): Locator {
    return this.page.getByTestId('save-and-exit-ad-button');
  }

  /** Save Ad button (edit ad page). */
  saveAdButton(): Locator {
    return this.page.getByTestId('save-ad-button');
  }

  /** Edit ad page button by testid: cancel-ad-button | save-ad-button | save-and-exit-ad-button. */
  editAdPageButton(testId: 'cancel-ad-button' | 'save-ad-button' | 'save-and-exit-ad-button'): Locator {
    return this.page.getByTestId(testId);
  }

  // --- Fallbacks / shared ---

  /**
   * Creative master **Warning** when upload exceeds **400KB**: a container that includes the truncation copy and the primary **Ok** footer
   * (same idea as `AdsPage.adDeleteConfirmPanelForAd`, without `role="dialog"` reliance).
   */
  creativeMasterFileSizeWarningModal(): Locator {
    return this.page
      .locator('div')
      .filter({ hasText: /exceeds 400KB/i })
      .filter({
        has: this.page
          .locator('button[data-variant="primary"]')
          .filter({ has: this.page.locator('span').filter({ hasText: /^Ok$/i }) }),
      })
      .last();
  }

  /**
   * **Warning** heading inside {@link creativeMasterFileSizeWarningModal} (parallel to `adDeleteConfirmHeadingForAd`).
   */
  creativeMasterFileSizeWarningHeading(): Locator {
    return this.creativeMasterFileSizeWarningModal().getByRole('heading').filter({ hasText: /^Warning$/i });
  }

  primaryOkButtonIn(container: Locator): Locator {
    return container
      .locator('button[data-variant="primary"]')
      .filter({ has: this.page.locator('span').filter({ hasText: /^Ok$/i }) });
  }
  /**
   * **Ok** on the >400KB modal — `button[data-variant="primary"]` + `span` **Ok** (via {@link BasePage.primaryOkButtonIn}).
   */
  creativeMasterFileSizeWarningOkButton(): Locator {
    return this.primaryOkButtonIn(this.creativeMasterFileSizeWarningModal());
  }

  /** @deprecated Use {@link creativeMasterFileSizeWarningModal}. */
  fileSizeWarningModal(): Locator {
    return this.creativeMasterFileSizeWarningModal();
  }

  /** @deprecated Use {@link creativeMasterFileSizeWarningOkButton}. */
  warningOkButton(): Locator {
    return this.creativeMasterFileSizeWarningOkButton();
  }

  assetsSectionHeader(): Locator {
    return this.page.getByText(/Assets\s*\(\d+\)/i);
  }

  /**
   * Select "Upload from Local" in Select Creative Master modal (UYOA).
   * Does not upload a file; use file input + setInputFiles in actions for the full flow.
   */
  async selectUploadFromLocal(): Promise<void> {
    const uploadOption = this.uploadFromLocalOption();
    if (await uploadOption.isVisible({ timeout: 5000 }).catch(() => false)) {
      await uploadOption.click();
      await this.page.waitForTimeout(1000);
    }
  }

  /** Dismiss creative master file size warning if it appears (e.g. when master > 400KB). */
  async dismissFileSizeWarningIfAppears(): Promise<void> {
    await this.page.waitForTimeout(2500);
    const modal = this.creativeMasterFileSizeWarningModal();
    if (!(await modal.isVisible({ timeout: 2000 }).catch(() => false))) {
      return;
    }
    try {
      await this.creativeMasterFileSizeWarningOkButton().click({ force: true, timeout: 5000 });
    } catch {
      await this.page.mouse.click(400, 300);
    }
    await this.page.waitForTimeout(1000);
  }

  /** Carousel tile for a creative asset (matches `data-testid` on the asset chip). */
  assetCarouselItem(assetName: string): Locator {
    return this.page.getByTestId(assetName).first();
  }

  /**
   * Per-asset settings panel: Column Level Settings tab.
   * The app renders these as custom divs (not role="tab"); label is the clickable text node.
   */
  columnLevelSettingsTab(): Locator {
    return this.page.getByText('Column Level Settings', { exact: true });
  }

  /** Per-asset settings panel: Row Level Settings tab (same custom tab pattern as column). */
  rowLevelSettingsTab(): Locator {
    return this.page.getByText('Row Level Settings', { exact: true });
  }

  /**
   * Per-asset Dynamic toggle under Column/Row settings (not the global Assets strip toggle).
   * DOM: wrapper `div[data-testid="dynamic"]` contains `input[name="showDynamic"][type="checkbox"]`.
   * `fieldset#settings` scopes to the asset settings panel so we never hit a duplicate `data-testid="dynamic"`.
   */
  perAssetDynamicCheckbox(): Locator {
    return this.page
      .locator('fieldset#settings')
      .getByTestId('dynamic')
      .locator('input[name="showDynamic"]');
  }

  /** Fieldset wrapping image transformation radios (`id` / `data-testid` = `imageTransformations`). */
  imageTransformationsSection(): Locator {
    return this.page.getByTestId('imageTransformations');
  }

  /**
   * Image transformation radio for one option row. Pass the DOM `data-testid` for that row
   * (e.g. `resize`, `fill`, `zoom-pan`, `generative-fill`, `background-removal`) — resolved in actions from test data.
   */
  imageTransformationRadio(optionDataTestId: string): Locator {
    return this.imageTransformationsSection()
      .getByTestId(optionDataTestId)
      .locator('input[type="radio"]');
  }

  /**
   * Background Fill row: `data-type="single-select"` whose subtree includes the label text.
   */
  imageTransformationBackgroundFillBlock(): Locator {
    return this.imageTransformationsSection()
      .locator('[data-type="single-select"]')
      .filter({ hasText: 'Background Fill' })
      .first();
  }

  /**
   * Background Fill dropdown: `data-testid="listbox"` + `role="listbox"` inside the block (stable vs role-only query).
   */
  imageTransformationBackgroundFillListbox(): Locator {
    return this.imageTransformationBackgroundFillBlock().getByRole('listbox').first();
  }

  /**
   * Visible trigger row inside the listbox (highlighted in DevTools): `div[data-disabled="false"]` wrapping the value + chevron.
   * Font Awesome may use `fa-chevron-down` without `data-icon="chevron-down"`, so click this row instead of the SVG alone.
   */
  imageTransformationBackgroundFillDropdownTrigger(): Locator {
    return this.imageTransformationBackgroundFillListbox().locator('div[data-disabled="false"]').first();
  }

  /** Opened option row; stable `data-value` matches test data (None, Solid, Background Removal). */
  imageTransformationBackgroundFillOption(dataValue: string): Locator {
    return this.page.locator(`[role="option"][data-value="${dataValue}"]`).first();
  }

  /**
   * Text-only Transformations block (`fieldset#textTransformations`, label "Transformations").
   * Options use visible labels: Scale to Fit, Crop, Vertical Align.
   */
  textTransformationsSection(): Locator {
    return this.page.locator('fieldset#textTransformations');
  }

  /**
   * Checkboxes under `fieldset#textTransformations` appear in fixed order:
   * **0** — Scale to Fit, **1** — Crop, **2** — Vertical Align.
   */
  textTransformationCheckboxByIndex(index: 0 | 1 | 2): Locator {
    return this.textTransformationsSection().locator('input[type="checkbox"]').nth(index);
  }

  assetSourceTable(): Locator {
    return this.page.locator('table').filter({ hasText: /Creative Name/i }).first();
  }

  /**
   * “Create New Asset source” table toolbar — **⋯** overflow: `<details id="more-options" data-popover="top-end">`.
   * (Do **not** use page-wide `summary#menu-id` — another copy exists under e.g. `#jvxoffer_cta`.)
   */
  assetSourceTableMoreOptionsDetails(): Locator {
    return this.page.locator('details#more-options').first();
  }

  /**
   * Click target for the asset-source **⋯** menu only: `details#more-options > summary#menu-id` (`svg[data-icon="ellipsis"]`).
   */
  assetSourceTableMoreOptionsTrigger(): Locator {
    return this.assetSourceTableMoreOptionsDetails().locator('summary#menu-id');
  }

  /**
   * **Add Column** inside the asset-source ⋮ menu. Scoped to {@link assetSourceTableMoreOptionsDetails}.
   */
  assetSourceTableAddColumnMenuItem(): Locator {
    return this.assetSourceTableMoreOptionsDetails().getByTestId('addNewColumnAssetSource');
  }

  /**
   * **Edit Column Names** inside the asset-source ⋮ menu. Scoped to {@link assetSourceTableMoreOptionsDetails}.
   */
  assetSourceTableEditColumnNamesMenuItem(): Locator {
    return this.assetSourceTableMoreOptionsDetails().getByTestId('editColumnNamesAssetSource');
  }

  /**
   * **Edit Column Names** shell: a `div` that contains both rename inputs and the **Update** action (`.last()` when multiple wrappers exist). No **visible** wait — the app may keep overlays in DOM without passing Playwright visibility.
   */
  editColumnNamesModalPanel(): Locator {
    return this.page
      .locator('div')
      .filter({ has: this.page.getByTestId('edit-input-field') })
      .filter({ has: this.page.getByTestId('Edit') })
      .last();
  }

  /**
   * Rename field: **`data-testid="edit-input-field"`** + **`value`** (e.g. **New Column 1**). Page-wide so it works if the modal is portaled.
   */
  editColumnNamesModalInputByExistingValue(existingValue: string): Locator {
    const escaped = existingValue.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
    return this.page.locator(`input[data-testid="edit-input-field"][value="${escaped}"]`);
  }

  /** **Update** inside the same block as the rename inputs (avoids other `Edit` buttons on the page). */
  editColumnNamesModalUpdateButton(): Locator {
    return this.editColumnNamesModalPanel().getByTestId('Edit');
  }
}
