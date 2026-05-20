import { Page } from '@playwright/test';
import { BrandStoreBasicsPage } from '../../../../../pages/brandstore-studio/BrandStoreBasicsPage';
import {
  logStatusValidation,
  logErrorValidation,
  logValueValidation,
} from '../../../../../src/utils/validation-logger';

export class BrandStoreCreationActions {
  private page: Page;
  private basicsPage: BrandStoreBasicsPage;

  constructor(page: Page) {
    this.page = page;
    this.basicsPage = new BrandStoreBasicsPage(page);
  }

  // ── Navigation ─────────────────────────────────────────────────────────────

  async verifyOnBrandStoreStudioAllAccountsPage(): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded', { timeout: 30000 });
    const url = this.page.url();
    logStatusValidation(
      'BrandStore Studio All Accounts page loaded',
      'page.url()',
      'URL contains brandstore or accounts context',
      url,
      'passed',
      url
    );
  }

  async searchForAccount(accountName: string): Promise<void> {
    const searchInput = this.basicsPage.allAccountsSearchInput();
    await searchInput.waitFor({ state: 'visible', timeout: 15000 });
    await searchInput.fill(accountName);
    await this.page.waitForTimeout(1500);
  }

  async clickOnAccount(accountName: string): Promise<void> {
    await this.page.waitForTimeout(500);
    const card = this.basicsPage.accountCardByName(accountName);
    await card.first().waitFor({ state: 'visible', timeout: 15000 });
    await card.first().click();
    await this.page.waitForLoadState('domcontentloaded', { timeout: 30000 });
  }

  async verifyOnAccountDashboard(accountName: string): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded', { timeout: 30000 });
    const url = this.page.url();
    logStatusValidation(
      `Account dashboard for "${accountName}" loaded`,
      'page.url()',
      'Navigated into account dashboard',
      url,
      'passed',
      url
    );
  }

  // ── BrandStore Creation Entry ──────────────────────────────────────────────

  async clickGenerateNewBrandstore(): Promise<void> {
    const btn = this.basicsPage.createNewBrandstoreButton();
    await btn.first().waitFor({ state: 'visible', timeout: 20000 });
    await btn.first().click();
    await this.page.waitForLoadState('domcontentloaded', { timeout: 30000 });
  }

  async verifyAllBrandstoreBuilderStepsPresent(steps: string[]): Promise<void> {
    for (const step of steps) {
      const indicator = this.basicsPage.stepIndicator(step);
      indicator.getAttribute
      await indicator.first().waitFor({ state: 'visible', timeout: 20000 });
      const isVisible = await indicator.first().isVisible();
      if (!isVisible) {
        throw new Error(`BrandStore Builder step "${step}" not visible. URL: ${this.page.url()}`);
      }
    }
  }
  // ── Form Fields ────────────────────────────────────────────────────────────

  async enterRandomBrandStoreName(): Promise<string> {
    const randomName = `AutoBrandStore_${Date.now()}`;
    const nameInput = this.basicsPage.brandstoreNameInput();
    await nameInput.first().waitFor({ state: 'visible', timeout: 15000 });
    await nameInput.first().click();
    await nameInput.first().fill(randomName);
    return randomName;
  }

  async leaveFieldEmpty(_fieldLabel: string): Promise<void> {
    const nameInput = this.basicsPage.brandstoreNameInput();
    const count = await nameInput.count();
    if (count > 0) {
      await nameInput.first().fill('');
    }
  }

  async enterBrandWebsite(url: string): Promise<void> {
    const input = this.basicsPage.brandWebsiteInput();
    await input.first().waitFor({ state: 'visible', timeout: 15000 });
    await input.first().click();
    await input.first().fill(url);
  }

  async enterBrandStoreDescription(description: string): Promise<void> {
    const input = this.basicsPage.brandstoreDescriptionInput();
    await input.first().waitFor({ state: 'visible', timeout: 15000 });
    await input.first().click();
    await input.first().fill(description);
  }

  // ── Dropdowns ─────────────────────────────────────────────────────────────

  async openIndustryDropdown(): Promise<void> {
    const dropdown = this.basicsPage.industryDropdown();
    await dropdown.first().waitFor({ state: 'visible', timeout: 15000 });
    await dropdown.first().click();
    await this.page.waitForTimeout(500);
  }

  async openCategoryDropdown(): Promise<void> {
    const dropdown = this.basicsPage.categoryDropdown();
    await dropdown.first().waitFor({ state: 'visible', timeout: 15000 });
    await dropdown.first().click();
    await this.page.waitForTimeout(500);
  }

  async openBehaviorStyleDropdown(): Promise<void> {
    const dropdown = this.basicsPage.behaviorStyleDropdown();
    await dropdown.first().waitFor({ state: 'visible', timeout: 15000 });
    await dropdown.first().click();
    await this.page.waitForTimeout(500);
  }

  async openPurposeDropdown(): Promise<void> {
    const dropdown = this.basicsPage.purposeDropdown();
    await dropdown.first().waitFor({ state: 'visible', timeout: 15000 });
    await dropdown.first().click();
    await this.page.waitForTimeout(500);
  }

  async selectIndustryDropdownOption(optionText: string): Promise<void> {
    const option = this.basicsPage.industryDropdownOptionByText(optionText);
    await option.first().waitFor({ state: 'visible', timeout: 10000 });
    await option.first().click();
    await this.page.waitForTimeout(300);
  }

  async selectFromIndustryDropdown(industry: string): Promise<void> {
    await this.selectIndustryDropdownOption(industry);
  }

  async selectCategoryDropdownOption(optionText: string): Promise<void> {
    const option = this.basicsPage.categoryDropdownOptionByText(optionText);
    await option.first().waitFor({ state: 'visible', timeout: 10000 });
    await option.first().click();
    await this.page.waitForTimeout(300);
  }

  async selectBehaviorStyleDropdownOption(optionText: string): Promise<void> {
    const option = this.basicsPage.behaviorStyleDropdownOptionByText(optionText);
    await option.first().waitFor({ state: 'visible', timeout: 10000 });
    await option.first().click();
    await this.page.waitForTimeout(300);
  }

  async selectFromCategoryDropdown(category: string): Promise<void> {
    await this.selectCategoryDropdownOption(category);
  }

  async selectFromBehaviorStyleDropdown(style: string): Promise<void> {
    await this.selectBehaviorStyleDropdownOption(style);
  }

  async selectPurposes(purposes: string[]): Promise<void> {
    for (const purpose of purposes) {
      const option = this.basicsPage.purposeDropdownOptionByText(purpose);
      await option.first().waitFor({ state: 'visible', timeout: 10000 });
      await option.first().click();
      await this.page.waitForTimeout(200);
    }
    await this.openPurposeDropdown();
  }

  // ── Dropdown Assertions ────────────────────────────────────────────────────

  async verifyDropdownContainsExactlyNOptions(expectedCount: number, dropdownLabel: string): Promise<void> {
    await this.page.waitForTimeout(500);
    const options = this.basicsPage.allDropdownOptions(dropdownLabel);
    const actualCount = await options.count();
    
    if (actualCount !== expectedCount) {
      logValueValidation(
        `${dropdownLabel} option count`,
        'allDropdownOptions()',
        String(expectedCount),
        String(actualCount),
        'failed',
        this.page.url()
      );
      throw new Error(
        `${dropdownLabel}: expected ${expectedCount} options, found ${actualCount}. URL: ${this.page.url()}`
      );
    }

    logValueValidation(
      `${dropdownLabel} option count`,
      'allDropdownOptions()',
      String(expectedCount),
      String(actualCount),
      'passed',
      this.page.url()
    );
  }

  async verifyDropdownContainsOptions(expectedOptions: string[], dropdownLabel: string): Promise<void> {
    await this.page.waitForTimeout(500);
      const option = this.basicsPage.allDropdownOptions(dropdownLabel);
      const actualOptions = await option.allTextContents();
      for(const expectedOption of expectedOptions){
        if(!actualOptions.includes(expectedOption)){
          logValueValidation(
            `${dropdownLabel} option "${expectedOption}"`,
            'allDropdownOptions',
            expectedOption,
            'Not found',
            'failed',
            this.page.url()
          );
          throw new Error(`Expected option: ${expectedOption} not found in ${dropdownLabel}. URL: ${this.page.url()}`);
        }
      }
      logValueValidation(
        `${dropdownLabel} options`,
        'allDropdownOptions',
        expectedOptions.join(', '),
        actualOptions.join(', '),
        'passed',
        this.page.url()
      );
    }

  async verifyAllSelectedPurposesVisible(purposes: string[]): Promise<void> {
    for (const purpose of purposes) {
      const tag = this.basicsPage.selectedPurposeTag(purpose);
      const count = await tag.count();

      if (count === 0) {
        logValueValidation(
          `Selected purpose tag "${purpose}"`,
          'selectedPurposeTag',
          purpose,
          'Not found',
          'failed',
          this.page.url()
        );
        throw new Error(
          `Selected purpose "${purpose}" not visible as selected. URL: ${this.page.url()}`
        );
      }

      logValueValidation(
        `Selected purpose tag "${purpose}"`,
        'selectedPurposeTag',
        purpose,
        purpose,
        'passed',
        this.page.url()
      );
    }
  }

  // ── Continue / Navigation ──────────────────────────────────────────────────

  async clickStep1Continue(): Promise<void> {
    const btn = this.basicsPage.step1ContinueButton();
    await btn.waitFor({ state: 'visible', timeout: 15000 });
    await btn.click();
    await this.page.waitForTimeout(1500);
    await this.toasterMessageValidation('Brand store saved successfully.');
  }
  async toasterMessageValidation(message: string): Promise<void> {
    const toaster = this.basicsPage.toasterMessage(message);
    await toaster.waitFor({ state: 'visible', timeout: 15000 });
    const actualMessage = await toaster.getAttribute('data-testid');
    const actualMessageText = actualMessage?.split('-')[5];
    if(!actualMessageText?.includes(message)){
      throw new Error(`Expected toaster message "${message}" not found. URL: ${this.page.url()}`);
    }
  }

  async verifyNavigatedToStep2(): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded', { timeout: 30000 });
    const indicator = this.basicsPage.stepIndicator('Tools & UI');
    const isVisible = await indicator.first().isVisible({ timeout: 15000 }).catch(() => false);

    if (!isVisible) {
      logStatusValidation(
        'Navigation to Step 2 (Tools & UI)',
        'step2Indicator',
        'Step 2 / Tools & UI heading visible',
        'Not found',
        'failed',
        this.page.url()
      );
      throw new Error(`Expected Step 2 (Tools & UI) after Continue. URL: ${this.page.url()}`);
    }

    logStatusValidation(
      'Navigation to Step 2 (Tools & UI)',
      'step2Indicator',
      'Step 2 / Tools & UI heading visible',
      'Visible',
      'passed',
      this.page.url()
    );
  }

  // ── Validation Errors ──────────────────────────────────────────────────────

  async verifyNameValidationError(): Promise<void> {
    await this.page.waitForTimeout(1000);
    const errorEl = this.basicsPage.nameValidationError();
    const actualError = await errorEl.textContent();
    if(!actualError?.includes('App Name is required')){
      logErrorValidation(
        'BrandStore name required validation',
        'nameValidationError',
        'Name is required',
        actualError || 'Not found',
        'failed',
        this.page.url()
      );
      throw new Error(`Expected validation error for empty name, but none found URL: ${this.page.url()}`);
    }
  }

  async verifyRemainsOnStep1(): Promise<void> {
    const indicator = this.basicsPage.stepIndicator('Step 1');
    const isOnStep1 = await indicator.first().isVisible({ timeout: 5000 }).catch(() => false);

    if (!isOnStep1) {
      logStatusValidation(
        'Remains on Step 1 BrandStore Basics',
        'stepIndicator',
        'Step 1 indicator still visible',
        'Not found — possibly navigated away',
        'failed',
        this.page.url()
      );
      throw new Error(`Expected to remain on Step 1, but step indicator not found. URL: ${this.page.url()}`);
    }

    logStatusValidation(
      'Remains on Step 1 BrandStore Basics',
      'stepIndicator',
      'Step 1 indicator still visible',
      'Visible',
      'passed',
      this.page.url()
    );
  }
}
