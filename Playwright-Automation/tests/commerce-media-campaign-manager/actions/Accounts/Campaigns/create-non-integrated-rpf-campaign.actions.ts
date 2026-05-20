import { Page } from "@playwright/test";
import { NonIntegratedRpfCampaignPage } from "../../../../../pages/davinci-accounts/NonIntegratedRpfCampaignPage";
import { getEnvConfig } from "../../../../../src/utils/env-helper";
import type { EnvironmentConfig } from "../../../../../src/framework/env-loader";
import { 
  getNonIntegratedRpfCampaignData, 
  generateUniqueCampaignName 
} from "../../../../../config/test-data/non-integrated-rpf-campaign";

/**
 * ============================================================================
 * NON-INTEGRATED RPF CAMPAIGN CREATION ACTIONS
 * ============================================================================
 * Handles all business logic for DaVinci Non-Integrated RPF campaign creation
 * 
 * This actions class encapsulates the complete workflow for:
 * - Account navigation and search
 * - Template selection
 * - Media channel configuration
 * - Campaign setup with multiple ad groups
 * - Product selection across multiple dropdowns
 * - Preview generation and campaign activation
 * ============================================================================
 */
export class CreateNonIntegratedRpfCampaignActions {
  private page: Page;
  private campaignPage: NonIntegratedRpfCampaignPage;
  private env: EnvironmentConfig;

  constructor(page: Page) {
    this.page = page;
    this.campaignPage = new NonIntegratedRpfCampaignPage(page);
    this.env = getEnvConfig();
  }

  // =================================================================
  // ACCOUNT NAVIGATION METHODS
  // =================================================================

  async searchForAccount(accountName: string): Promise<void> {
    // Navigate to All Accounts first
    await this.page.getByText("Accounts", { exact: true }).click();
    await this.page.getByRole("link", { name: "All Accounts" }).click();
    await this.page.waitForLoadState("domcontentloaded");
    
    // Search for the account
    await this.page
      .getByRole("textbox", { name: "Search for Accounts" })
      .click();
    await this.page
      .getByRole("textbox", { name: "Search for Accounts" })
      .fill(accountName);
    
    console.log(`🔍 Navigated to All Accounts and searched for: ${accountName}`);
  }

  async submitSearch(): Promise<void> {
    await this.page.keyboard.press("Enter");
    await this.page.waitForLoadState("domcontentloaded");
    await this.page.waitForTimeout(1000);
    
    console.log("✅ Search submitted");
  }

  async openAccountCard(): Promise<Page> {
    const accountId = this.env.davinciAccountId || "14248";
    
    // Account card opens in new tab - handle popup
    const pagePromise = this.page.context().waitForEvent("page");
    await this.page.locator(`[id="${accountId}"]`).first().click();
    const newPage = await pagePromise;
    
    await newPage.waitForLoadState("domcontentloaded");
    await newPage.waitForTimeout(2000);
    
    console.log(`✅ Opened account card: ${accountId}`);
    
    return newPage;
  }

  // =================================================================
  // CAMPAIGN CREATION METHODS
  // =================================================================

  async clickCreateCampaign(): Promise<void> {
    await this.campaignPage.clickCreateCampaign();
    await this.page.waitForLoadState("domcontentloaded");
    await this.page.waitForTimeout(1500);

    // Some environments (e.g. qa4, qa5) redirect to an advertiser/account
    // selection page after clicking "Create Campaign" before showing the
    // template modal.  If the template search input is not yet visible we
    // assume we landed on that intermediate page and select the template
    // account automatically.
    const templateSearchVisible = await this.campaignPage.templateSearchInput
      .isVisible({ timeout: 3000 })
      .catch(() => false);

    if (!templateSearchVisible) {
      await this.selectAdvertiserAccountIfRequired();
    }

    console.log("✅ Clicked Create Campaign");
  }

  /**
   * Handles the intermediate advertiser / account selection page that some
   * environments show after clicking "Create Campaign".
   * Selects the account matching `templateAccountId` from the env config.
   */
  private async selectAdvertiserAccountIfRequired(): Promise<void> {
    const templateAccountId = (this.env as any).templateAccountId as string | undefined;

    if (!templateAccountId) {
      console.warn("⚠️  templateAccountId not set in env config – cannot auto-select advertiser account");
      return;
    }

    console.log(`🔄 Advertiser selection page detected. Selecting account: ${templateAccountId}`);

    // Try multiple selector strategies – the account card ID pattern matches
    // the same approach used in openAccountCard()
    const strategies = [
      () => this.page.locator(`[id="${templateAccountId}"]`).first(),
      () => this.page.locator(`a[href*="${templateAccountId}"]`).first(),
      () => this.page.locator(`[data-id="${templateAccountId}"]`).first(),
    ];

    for (const getLocator of strategies) {
      const locator = getLocator();
      const visible = await locator.isVisible({ timeout: 2000 }).catch(() => false);
      if (visible) {
        await locator.click();
        await this.page.waitForLoadState("domcontentloaded");
        await this.page.waitForTimeout(1000);
        console.log(`✅ Selected advertiser account: ${templateAccountId}`);
        return;
      }
    }

    console.warn(`⚠️  Could not find advertiser account ${templateAccountId} – proceeding anyway`);
  }

  async searchForTemplate(templateNameToSearch: string): Promise<void> {
    
    await this.campaignPage.searchTemplate(templateNameToSearch);
    await this.page.waitForTimeout(1000);
    
    console.log(`🔍 Searched for template: ${templateNameToSearch}`);
  }

  async selectTemplate(): Promise<void> {
    // Get template name from test data
    const testData = getNonIntegratedRpfCampaignData('happyPath');
    const templateName = testData.templateName;
    await this.campaignPage.selectTemplateByImage(templateName);
    await this.page.waitForTimeout(1000);
    
    console.log(`✅ Selected template by image: ${templateName}`);
  }

  async selectAdServerDropdown(): Promise<void> {
    console.warn("⚠️  Using BRITTLE SELECTOR for Ad Server dropdown!");
    
    await this.campaignPage.clickAdServerDropdown();
    await this.page.waitForTimeout(500);
    
    console.log("⚠️  Opened Ad Server dropdown");
  }

  async selectMediaChannel(mediaChannel?: string): Promise<void> {
    if (mediaChannel) {
      // Select specific media channel passed as parameter
      await this.page.getByText(mediaChannel).click();
    } else {
      // Select default media channel from test data
      const testData = getNonIntegratedRpfCampaignData('happyPath');
      const defaultChannel = testData.mediaChannel;
      await this.page.getByText(defaultChannel).click();
    }
    await this.page.waitForTimeout(1000);
    
    console.log(`✅ Selected media channel: ${mediaChannel || getNonIntegratedRpfCampaignData('happyPath').mediaChannel}`);
  }

  async enterCampaignName(): Promise<void> {
    // Generate unique campaign name using test data prefix
    const testData = getNonIntegratedRpfCampaignData('happyPath');
    const campaignName = generateUniqueCampaignName(testData.campaignNamePrefix);
    
    await this.campaignPage.fillCampaignName(campaignName);
    await this.page.waitForTimeout(500);
    
    console.log(`✅ Entered campaign name: ${campaignName}`);
  }

  async clickSaveAndContinue(): Promise<void> {
    await this.campaignPage.clickSaveAndContinue();
    await this.page.waitForLoadState("domcontentloaded");
    await this.page.waitForTimeout(2000);
    
    console.log("✅ Clicked Save & Continue");
  }

  // =================================================================
  // AD GROUP CONFIGURATION METHODS
  // =================================================================

  async enterAdGroupName(adGroupName: string): Promise<void> {
    await this.campaignPage.fillAdGroupName(adGroupName);
    await this.page.waitForTimeout(500);
    
    console.log(`✅ Entered ad group name: ${adGroupName}`);
  }

  async enterAdGroupId(adGroupId: string): Promise<void> {
    await this.campaignPage.fillAdGroupId(adGroupId);
    await this.page.waitForTimeout(500);
    
    console.log(`✅ Entered ad group ID: ${adGroupId}`);
  }

  /**
   * Select products for a specific ad group
   * 
   * @param adGroupId - The ad group identifier (e.g., "AdGroup1", "AdGroup2", "defaultAG")
   * @param products - Comma-separated list of product names
   * 
   * Logic:
   * - AdGroup1 / adgroup1 → Dropdown 0 (first)
   * - AdGroup2 / adgroup2 → Dropdown 1 (second)
   * - defaultAG / default → Dropdown 2 (third)
   */
  async selectProductsForAdGroup(adGroupId: string, products: string): Promise<void> {
    const productList = products.split(',').map(p => p.trim());
    
    // Determine which dropdown to open based on adGroupId
    let dropdownIndex: number;
    if (adGroupId.toLowerCase().includes('adgroup1')) {
      dropdownIndex = 0; // First dropdown
    } else if (adGroupId.toLowerCase().includes('adgroup2')) {
      dropdownIndex = 1; // Second dropdown
    } else if (adGroupId.toLowerCase().includes('defaultag')) {
      dropdownIndex = 0; // Third dropdown (defaultAG)
    } else {
      dropdownIndex = 0; // Default to first dropdown
    }
    
    console.log(`🔍 Opening dropdown ${dropdownIndex} for ${adGroupId}`);
    
    // Open the specific dropdown once and wait for it to be fully loaded
    await this.campaignPage.getCreativeVariantsDropdown(dropdownIndex).click();
    await this.page.waitForTimeout(2000); // Wait for dropdown to fully open and render products
    
    // Select all products from the list in that dropdown
    for (const product of productList) {
      console.log(`  🔍 Looking for product: "${product}"`);
      
      try {
        // Use partial text matching with filter and checkbox selection
        const productItem = this.page.getByRole('listitem').filter({ hasText: product });
        await productItem.waitFor({ state: 'visible', timeout: 5000 });
        
        const checkbox = productItem.getByRole('checkbox');
        await checkbox.check({ timeout: 3000 });
        await this.page.waitForTimeout(500);
        
        console.log(`  ✅ Selected product: ${product} for ${adGroupId}`);
      } catch (error) {
        console.error(`  ❌ Failed to select product: ${product}`, error);
        throw new Error(`Failed to select product "${product}" for ${adGroupId}`);
      }
    }
    
    // Close dropdown to ensure it collapses
    console.log(`  🔽 Closing dropdown for ${adGroupId}...`);
    
    // Method 1: Press Escape key multiple times
    await this.page.keyboard.press('Escape');
    await this.page.waitForTimeout(300);
    await this.page.keyboard.press('Escape');
    await this.page.waitForTimeout(500);
    
    // Method 2: Click outside the dropdown area (click on page body)
    await this.page.locator('body').click({ position: { x: 50, y: 50 } });
    await this.page.waitForTimeout(1000);
    
    console.log(`✅ Selected ${productList.length} products for ${adGroupId} - Dropdown collapsed`);
  }

  async clickUpdate(): Promise<void> {
    await this.campaignPage.clickUpdate();
    await this.page.waitForLoadState("domcontentloaded");
    await this.page.waitForTimeout(2000);
    
    console.log("✅ Clicked Update");
  }

  // =================================================================
  // PREVIEW AND ACTIVATION METHODS
  // =================================================================

  async clickGeneratePreview(): Promise<void> {
    await this.campaignPage.clickGeneratePreview();
    await this.page.waitForLoadState("domcontentloaded");
    await this.page.waitForTimeout(2000);
    
    console.log("✅ Clicked Generate Preview");
  }

  async selectAdFormat(): Promise<void> {
    console.warn("⚠️  Using index-based selector for radio button - brittle if buttons reordered!");
    await this.page.getByRole("radio").nth(1).check();
    await this.page.waitForTimeout(500);
    
    console.log("⚠️  Selected ad format (index 1)");
  }

  async clickActivateCampaign(): Promise<void> {
    await this.campaignPage.clickActivateCampaign();
    await this.page.waitForLoadState("domcontentloaded");
    await this.page.waitForTimeout(3000);
    
    console.log("✅ Clicked Activate Campaign");
  }

}
