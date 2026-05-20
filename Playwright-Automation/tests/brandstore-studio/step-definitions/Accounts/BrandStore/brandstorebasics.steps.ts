import { Given, When, Then } from '@cucumber/cucumber';
import { DataTable } from '@cucumber/cucumber';
import { Page, BrowserContext } from 'playwright';
import { BrandStoreCreationActions } from '../../../actions/Accounts/BrandStore/brandstorebasics.actions';

declare module '@cucumber/cucumber' {
  interface World {
    page: Page;
    context?: BrowserContext;
    browserType?: string;
    skipLogin?: boolean;
    envConfig?: any;
    credentials?: { username: string; password: string };
    brandStoreCreationActions?: BrandStoreCreationActions;
    selectedPurposes?: string[];
  }
}

function getBrandStoreCreationActions(world: any): BrandStoreCreationActions {
  if (!world.brandStoreCreationActions) {
    world.brandStoreCreationActions = new BrandStoreCreationActions(world.page);
  }
  return world.brandStoreCreationActions;
}


// ── BrandStore Studio All Accounts navigation ──────────────────────────────

Then('I should be on the BrandStore Studio All Accounts page', { timeout: 45000 }, async function (this: any) {
  if (this.skipLogin) return;
  const actions = getBrandStoreCreationActions(this);
  await actions.verifyOnBrandStoreStudioAllAccountsPage();
});

When('I search for account {string}', { timeout: 45000 }, async function (this: any, accountName: string) {
  const actions = getBrandStoreCreationActions(this);
  await actions.searchForAccount(accountName);
});

When('I click on account {string}', { timeout: 30000 }, async function (this: any, accountName: string) {
  const actions = getBrandStoreCreationActions(this);
  await actions.clickOnAccount(accountName);
});

Then('I should be on the BrandStore Automation account dashboard', { timeout: 30000 }, async function (this: any) {
  const actions = getBrandStoreCreationActions(this);
  await actions.verifyOnAccountDashboard('BrandStore Automation');
});

// ── BrandStore creation entry ──────────────────────────────────────────────

Given('I click on {string}', { timeout: 30000 }, async function (this: any, _buttonText: string) {
  const actions = getBrandStoreCreationActions(this);
  await actions.clickGenerateNewBrandstore();
});

Then('I validate all the below brandstore builder steps are present', { timeout: 30000 }, async function (this: any) {
  const steps = [
    'Brandstore Basics',
    'Tools & UI',
    'Branding & Identity',
    'Configure Tools',
    'Knowledge & Data',
    'Ready to Publish',
  ];
  const actions = getBrandStoreCreationActions(this);
  await actions.verifyAllBrandstoreBuilderStepsPresent(steps);
});

// ── BrandStore name field ──────────────────────────────────────────────────

When('I enter a random name in the {string} field', { timeout: 15000 }, async function (this: any, _fieldLabel: string) {
  const actions = getBrandStoreCreationActions(this);
  await actions.enterRandomBrandStoreName();
});

When('I leave the {string} field empty', { timeout: 10000 }, async function (this: any, fieldLabel: string) {
  const actions = getBrandStoreCreationActions(this);
  await actions.leaveFieldEmpty(fieldLabel);
});

// ── Industry dropdown ──────────────────────────────────────────────────────

When('I open the Industry dropdown', { timeout: 15000 }, async function (this: any) {
  const actions = getBrandStoreCreationActions(this);
  await actions.openIndustryDropdown();
});

Then('the Industry dropdown should contain exactly {int} options', { timeout: 15000 }, async function (this: any, count: number) {
  const actions = getBrandStoreCreationActions(this);
  await actions.verifyDropdownContainsExactlyNOptions(count, 'Industry dropdown');
});

Then('the Industry dropdown should contain the following options', { timeout: 15000 }, async function (this: any, dataTable: DataTable) {
  const expected = dataTable.raw().map((row) => row[0]!.trim());
  const actions = getBrandStoreCreationActions(this);
  await actions.verifyDropdownContainsOptions(expected, 'Industry dropdown');
});

When('I select {string} from the Industry dropdown', { timeout: 15000 }, async function (this: any, industry: string) {
  const actions = getBrandStoreCreationActions(this);
  await actions.selectFromIndustryDropdown(industry);
});

// ── Category dropdown ──────────────────────────────────────────────────────

When('I open the Category dropdown', { timeout: 15000 }, async function (this: any) {
  const actions = getBrandStoreCreationActions(this);
  await actions.openCategoryDropdown();
});

Then('the Category dropdown should contain exactly {int} options', { timeout: 15000 }, async function (this: any, count: number) {
  const actions = getBrandStoreCreationActions(this);
  await actions.verifyDropdownContainsExactlyNOptions(count, 'Category dropdown');
});

Then('the Category dropdown should contain the following options', { timeout: 15000 }, async function (this: any, dataTable: DataTable) {
  const expected = dataTable.raw().map((row) => row[0]!.trim());
  const actions = getBrandStoreCreationActions(this);
  await actions.verifyDropdownContainsOptions(expected, 'Category dropdown');
});

When('I select {string} from the Category dropdown', { timeout: 15000 }, async function (this: any, category: string) {
  const actions = getBrandStoreCreationActions(this);
  await actions.selectFromCategoryDropdown(category);
});

// ── Behavior Style dropdown ────────────────────────────────────────────────

When('I open the Behavior Style dropdown', { timeout: 15000 }, async function (this: any) {
  const actions = getBrandStoreCreationActions(this);
  await actions.openBehaviorStyleDropdown();
});

Then('the Behavior Style dropdown should contain exactly {int} options', { timeout: 15000 }, async function (this: any, count: number) {
  const actions = getBrandStoreCreationActions(this);
  await actions.verifyDropdownContainsExactlyNOptions(count, 'Behavior Style dropdown');
});

Then('the Behavior Style dropdown should contain the following options', { timeout: 15000 }, async function (this: any, dataTable: DataTable) {
  const expected = dataTable.raw().map((row) => row[0]!.trim());
  const actions = getBrandStoreCreationActions(this);
  await actions.verifyDropdownContainsOptions(expected, 'Behavior Style dropdown');
});

When('I select {string} from the Behavior Style dropdown', { timeout: 15000 }, async function (this: any, style: string) {
  const actions = getBrandStoreCreationActions(this);
  await actions.selectFromBehaviorStyleDropdown(style);
});

// ── Purpose dropdown (multi-select) ───────────────────────────────────────

When('I open the Purpose dropdown', { timeout: 15000 }, async function (this: any) {
  const actions = getBrandStoreCreationActions(this);
  await actions.openPurposeDropdown();
});

When('I select the following purposes', { timeout: 15000 }, async function (this: any, dataTable: DataTable) {
  const purposes = dataTable.raw().map((row) => row[0]!.trim());
  this.selectedPurposes = purposes;
  const actions = getBrandStoreCreationActions(this);
  await actions.selectPurposes(purposes);
});

Then('all {int} selected purposes should be visible as selected', { timeout: 15000 }, async function (this: any, _count: number) {
  const purposes = this.selectedPurposes ?? [];
  const actions = getBrandStoreCreationActions(this);
  await actions.verifyAllSelectedPurposesVisible(purposes);
});

// ── Additional fields ──────────────────────────────────────────────────────

When('I enter {string} in the Brand Website field', { timeout: 10000 }, async function (this: any, url: string) {
  const actions = getBrandStoreCreationActions(this);
  await actions.enterBrandWebsite(url);
});

When('I enter {string} in the Describe your BrandStore field', { timeout: 10000 }, async function (this: any, description: string) {
  const actions = getBrandStoreCreationActions(this);
  await actions.enterBrandStoreDescription(description);
});

// ── Continue / Navigation ──────────────────────────────────────────────────

When('I click the Continue button on BrandStore Basics', { timeout: 15000 }, async function (this: any) {
  const actions = getBrandStoreCreationActions(this);
  await actions.clickStep1Continue();
});

Then('I should be navigated to Tools and UI step', { timeout: 30000 }, async function (this: any) {
  const actions = getBrandStoreCreationActions(this);
  await actions.verifyNavigatedToStep2();
});

// ── Validation error ───────────────────────────────────────────────────────

Then('I should see a validation error for the BrandStore name field', { timeout: 15000 }, async function (this: any) {
  const actions = getBrandStoreCreationActions(this);
  await actions.verifyNameValidationError();
});

Then('I should remain on Step 1 BrandStore Basics', { timeout: 15000 }, async function (this: any) {
  const actions = getBrandStoreCreationActions(this);
  await actions.verifyRemainsOnStep1();
});
