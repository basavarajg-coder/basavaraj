import { Page, Locator } from '@playwright/test';
import { BasePage } from '../../src/framework/base-page';

export class BrandStoreBasicsPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  // ── All Accounts page ──────────────────────────────────────────────────────

  allAccountsSearchInput(): Locator {
    return this.page.getByRole('textbox', { name: /search/i });
  }

  accountCardByName(name: string): Locator {
    return this.page.getByRole('button', { name: new RegExp(name, 'i') })
      .or(this.page.getByText(name, { exact: false }).first());
  }

  createNewBrandstoreButton(): Locator {
    return this.page.getByTestId('brands-listing-Generate-your-new-Agentic-BrandStore-button');
  }

  // ── BrandStore Basics form ─────────────────────────────────────────────────

  brandstoreNameInput(): Locator {
      return this.page.getByTestId('brand-store-basics-name');
  }

  industryDropdown(): Locator {
      return this.page.getByTestId('brand-store-basics-industry-container');
  }

  categoryDropdown(): Locator {
    return this.page.getByTestId('brand-store-basics-category-Select Category');
 }

  behaviorStyleDropdown(): Locator {
    return this.page.getByTestId('brand-store-basics-behavior-Select a behavior style');
  }

  purposeDropdown(): Locator {
    return this.page.getByTestId('brand-store-basics-purpose-container');
  }

  brandWebsiteInput(): Locator {
    return this.page.getByTestId('brand-store-basics-brand-website');
  }

  brandstoreDescriptionInput(): Locator {
   return this.page.getByTestId('brand-store-basics-A short description of what your Brandstore does...');
  }

  step1ContinueButton(): Locator {
    return this.page.getByTestId('brand-store-builder-footer-continue-button');
  }

  toasterMessage(message: string): Locator {
    return this.page.getByTestId(`toast-brand-store-basics-toast-${message}`);
  }

  // ── Dropdown options ───────────────────────────────────────────────────────

  industryDropdownOptionByText(text: string): Locator {
    return this.page.getByTestId(`brand-store-basics-industry-${text}`);
  }

  categoryDropdownOptionByText(text: string): Locator {
    return this.page.getByTestId(`brand-store-basics-category-${text}`);
  }

  allDropdownOptions(dropdownLabel: string): Locator {
    if (dropdownLabel === 'Industry dropdown') {
      return this.page.locator('li[data-testid^="brand-store-basics-industry-"] span');
    } else if (dropdownLabel === 'Category dropdown') {
      return this.page.locator('li[data-testid^="brand-store-basics-category-"] span');
    } else if (dropdownLabel === 'Behavior Style dropdown') {
      return this.page.locator('li[data-testid^="brand-store-basics-behavior-"] span');
    } else if (dropdownLabel === 'Purpose dropdown') {
      return this.page.locator('li[data-testid^="brand-store-basics-purpose-"] span');
    }
    throw new Error(`Unknown dropdown label for allDropdownOptions: "${dropdownLabel}"`);
  }

  behaviorStyleDropdownOptionByText(text: string): Locator {
    return this.page.getByTestId(`brand-store-basics-behavior-${text}`);
  }

  purposeDropdownOptionByText(text: string): Locator {
    return this.page.getByTestId(`brand-store-basics-purpose-${text}`);
  }

  // ── Step indicator ─────────────────────────────────────────────────────────

  stepIndicator(stepLabel: string): Locator {
   return this.page.getByTestId(`brand-store-builder-step-${stepLabel}`);
  }

  // ── Assertions ─────────────────────────────────────────────────────────────

  nameValidationError(): Locator {
    return this.page.getByTestId('brand-store-basics-name-error');
  }

  selectedPurposeTag(text: string): Locator {
    return this.page.getByTestId(`brand-store-basics-purpose-selected-${text}`);
  }
}
