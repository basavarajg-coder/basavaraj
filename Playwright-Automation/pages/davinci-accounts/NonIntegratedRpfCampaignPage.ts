import { Page, Locator } from "@playwright/test";

/**
 * ============================================================================
 * NON-INTEGRATED RPF CAMPAIGN PAGE OBJECT
 * ============================================================================
 * Page Object for DaVinci Non-Integrated Retailer Product Feed Campaign Creation
 * 
 * ⚠️  CRITICAL BRITTLE SELECTORS DOCUMENTED:
 * - Ad Server Dropdown: NO semantic selectors available (discovery completed)
 * - Product Dropdowns: Styled component classes (brittle)
 * - Radio Button: Index-based selector (brittle)
 * 
 * See: knowledge/selectors/davinci-campaign-selectors.json for full analysis
 * ============================================================================
 */
export class NonIntegratedRpfCampaignPage {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // =================================================================
  // CAMPAIGN CREATION BUTTONS
  // =================================================================

  get createCampaignButton(): Locator {
    return this.page.getByRole("button", { name: "+ Create Campaign" });
  }

  async clickCreateCampaign(): Promise<void> {
    await this.createCampaignButton.click();
  }

  // =================================================================
  // TEMPLATE SELECTION
  // =================================================================

  get templateSearchInput(): Locator {
    return this.page.getByRole("textbox", { name: "Search templates..." });
  }

  getTemplateImage(templateName: string): Locator {
    return this.page.getByRole("img", { name: templateName });
  }

  async searchTemplate(templateName: string): Promise<void> {
    await this.templateSearchInput.click();
    await this.templateSearchInput.fill(templateName);
  }

  async selectTemplateByImage(templateName: string): Promise<void> {
    await this.getTemplateImage(templateName).click();
  }

  // =================================================================
  // MEDIA CHANNEL / AD SERVER SELECTION
  // =================================================================

  /**
   * ⚠️ CRITICAL: Ad Server Dropdown - NO SEMANTIC SELECTORS AVAILABLE!
   * 
   * DISCOVERY FINDINGS (2026-02-10):
   * - ❌ NO accessible labels (aria-label, aria-labelledby)
   * - ❌ NO data-testid attributes
   * - ❌ NO semantic roles (combobox, button)
   * - ❌ NO placeholder text
   * - ❌ ALL 9 tested strategies FAILED
   * 
   * Current selector uses data-testid which works, but the dropdown
   * content itself has no semantic structure.
   * 
   * RECOMMENDATION: Escalate to dev team for accessibility improvements
   * See: test-artifacts/accessibility-improvement-request-davinci-campaign-creation.md
   */
  get adServerDropdown(): Locator {
    // Using data-testid which is actually available
    return this.page.getByTestId("dropdown-menu").getByText("Select Media Channel");
    //return this.page.getByTestId("media-channel-select").getByText("Select Media Channel");  //QA5 Locator
  }

  async clickAdServerDropdown(): Promise<void> {
    await this.adServerDropdown.click();
  }

  // =================================================================
  // CAMPAIGN DETAILS
  // =================================================================

  get campaignNameInput(): Locator {
    return this.page.getByRole("textbox", { name: "Enter Campaign Name" });
  }

  async fillCampaignName(campaignName: string): Promise<void> {
    await this.campaignNameInput.click();
    await this.campaignNameInput.fill(campaignName);
  }

  get saveAndContinueButton(): Locator {
    return this.page.getByRole("button", { name: " Save & Continue" });
  }

  async clickSaveAndContinue(): Promise<void> {
    await this.saveAndContinueButton.click();
  }

  // =================================================================
  // AD GROUP CONFIGURATION
  // =================================================================

  get adGroupNameInput(): Locator {
    return this.page.getByRole("textbox", { name: "Enter Ad Group Name" });
  }

  get adGroupIdInput(): Locator {
    return this.page.getByRole("textbox", { name: "Enter Ad Group ID" });
  }

  async fillAdGroupName(adGroupName: string): Promise<void> {
    await this.adGroupNameInput.click();
    await this.adGroupNameInput.fill(adGroupName);
  }

  async fillAdGroupId(adGroupId: string): Promise<void> {
    await this.adGroupIdInput.click();
    await this.adGroupIdInput.fill(adGroupId);
  }

  // =================================================================
  // PRODUCT SELECTION - CREATIVE VARIANTS DROPDOWNS
  // =================================================================

  /**
   * ⚠️ BRITTLE: Product dropdowns use styled component classes
   * 
   * Returns the product dropdown by index (0-based)
   * - Index 0: First ad group products
   * - Index 1: Second ad group products  
   * - Index 2: Default ad group products
   * 
   * @param dropdownIndex - Zero-based index of dropdown (0, 1, or 2)
   */
  getCreativeVariantsDropdown(dropdownIndex: number): Locator {
    return this.page.getByText("Select Product").nth(dropdownIndex);
  }

  /**
   * Helper methods for clicking specific product dropdowns
   */
  async clickProductDropdown1(): Promise<void> {
    await this.getCreativeVariantsDropdown(0).click();
  }

  async clickProductDropdown2(): Promise<void> {
    await this.getCreativeVariantsDropdown(1).click();
  }

  async clickProductDropdown3(): Promise<void> {
    await this.getCreativeVariantsDropdown(2).click();
  }

  /**
   * Select product by name (works after dropdown is opened)
   */
  async selectProductByName(productName: string): Promise<void> {
    await this.page
      .getByRole("listitem")
      .filter({ hasText: productName })
      .getByRole("checkbox")
      .check();
  }

  // =================================================================
  // UPDATE & PREVIEW
  // =================================================================

  get updateButton(): Locator {
    return this.page.getByRole("button", { name: " Update" });
  }

  async clickUpdate(): Promise<void> {
    await this.updateButton.click();
  }

  get generatePreviewButton(): Locator {
    return this.page.getByRole("button", { name: "Generate Preview" });
  }

  async clickGeneratePreview(): Promise<void> {
    await this.generatePreviewButton.click();
  }


  // =================================================================
  // CAMPAIGN ACTIVATION
  // =================================================================

  get activateCampaignButton(): Locator {
    return this.page.getByRole("button", { name: " Activate Campaign" });
  }

  async clickActivateCampaign(): Promise<void> {
    await this.activateCampaignButton.click();
  }

  // =================================================================
  // VERIFICATION HELPERS
  // =================================================================

  async waitForCampaignListPage(): Promise<void> {
    await this.page.waitForURL(/\/campaign$/, { timeout: 10000 });
  }

  async getCampaignStatus(nth: number = 1): Promise<string | null> {
    return await this.page.getByText("Activated").nth(nth).textContent();
  }
}
