import { Given, When, Then } from '@cucumber/cucumber';
import { Page } from 'playwright';
import { ManageAccountsActions } from '../../actions/managing-accounts/manage-accounts.actions';
import { AllAccountsActions } from '../../actions/managing-accounts/all-accounts.actions';
import { getEnvConfig } from '../../../../src/utils/env-helper';

declare module '@cucumber/cucumber' {
  interface World {
    page: Page;
    manageAccountsActions?: ManageAccountsActions;
    allAccountsActions?: AllAccountsActions;
    searchAccountName?: string;
  }
}

function getManageAccountsActions(world: any): ManageAccountsActions {
  if (!world.manageAccountsActions) {
    world.manageAccountsActions = new ManageAccountsActions(world.page);
  }
  return world.manageAccountsActions;
}

function getAllAccountsActions(world: any): AllAccountsActions {
  if (!world.allAccountsActions) {
    world.allAccountsActions = new AllAccountsActions(world.page);
  }
  return world.allAccountsActions;
}

When('I navigate to the All Accounts page', { timeout: 60000 }, async function () {
  if (this.skipLogin) {
    const currentUrl = this.page.url();
    if (currentUrl.includes('/retailmedia/') && currentUrl.includes('/campaign')) return;
  }
  await getManageAccountsActions(this).ensureOnAllAccountsPage();
});

Given('I am on the All Accounts Page', { timeout: 60000 }, async function () {
  if (this.skipLogin) {
    const currentUrl = this.page.url();
    if (currentUrl.includes('/retailmedia/') && currentUrl.includes('/campaign')) return;
  }
  await getManageAccountsActions(this).ensureOnAllAccountsPage();
});

Then('the All Accounts page should load successfully', { timeout: 60000 }, async function () {
  if (this.skipLogin) {
    const currentUrl = this.page.url();
    if (currentUrl.includes('/retailmedia/') && currentUrl.includes('/campaign')) return;
  }
  const actions = getManageAccountsActions(this);
  await actions.verifyAllAccountsPageLoaded();
});

Then('account cards should be displayed', { timeout: 60000 }, async function () {
  if (this.skipLogin) {
    const currentUrl = this.page.url();
    if (currentUrl.includes('/retailmedia/') && currentUrl.includes('/campaign')) return;
  }
  const all = getAllAccountsActions(this);
  await all.assertAccountCardsVisible();
});

When('I search for account by name {string}', { timeout: 60000 }, async function (accountName: string) {
  this.searchAccountName = accountName;
  const all = getAllAccountsActions(this);
  await all.searchAccount(accountName);
});

Then('matching accounts should be displayed', { timeout: 60000 }, async function () {
  const accountName = this.searchAccountName || '';
  const all = getAllAccountsActions(this);
  await all.assertMatchingAccountShown(accountName);
});

When('I open advanced search options', { timeout: 60000 }, async function () {
  const actions = getManageAccountsActions(this);
  await actions.openAdvancedSearch();
});

Then('advanced search options should be visible', { timeout: 60000 }, async function () {
  const actions = getManageAccountsActions(this);
  await actions.verifyAdvancedSearchOptionsVisible();
});

When('I configure advanced search with brand name {string} and organization name {string}', { timeout: 60000 }, async function (brandName: string, orgName: string) {
  const actions = getManageAccountsActions(this);
  await actions.configureAdvancedSearch(brandName, orgName);
});

When('I toggle show deleted accounts', { timeout: 60000 }, async function () {
  const actions = getManageAccountsActions(this);
  await actions.toggleShowDeletedAccounts();
});

When('I click the search button', { timeout: 60000 }, async function () {
  if (this.skipLogin) {
    const currentUrl = this.page.url();
    if (currentUrl.includes('/retailmedia/') && currentUrl.includes('/campaign')) return;
  }
  const actions = getManageAccountsActions(this);
  await actions.clickSearchButton();
});

Then('filtered results should be displayed', { timeout: 60000 }, async function () {
  const actions = getManageAccountsActions(this);
  await actions.verifyFilteredResultsDisplayed();
});

Then('an error message should be displayed for no results found', { timeout: 60000 }, async function () {
  const actions = getManageAccountsActions(this);
  await actions.verifyErrorMessageForNoResults();
});

Then('account names should be visible on each card', { timeout: 60000 }, async function () {
  const actions = getManageAccountsActions(this);
  await actions.verifyAccountNamesVisible();
});

When('I hover over People icon on an account card', { timeout: 60000 }, async function () {
  const actions = getManageAccountsActions(this);
  await actions.hoverPeopleIconOnAccountCard();
});

Then('user count with Inherited Permissions should be displayed', { timeout: 60000 }, async function () {
  const actions = getManageAccountsActions(this);
  await actions.verifyUserCountWithInheritedPermissionsDisplayed();
});

When('I click on account name on a card', { timeout: 60000 }, async function () {
  const actions = getManageAccountsActions(this);
  await actions.clickAccountNameOnCard();
});

Then('navigation to account page should be successful', { timeout: 60000 }, async function () {
  const actions = getManageAccountsActions(this);
  await actions.verifyNavigationToAccountPage();
});

When('I click Favourite Account option on an account card', { timeout: 60000 }, async function () {
  const actions = getManageAccountsActions(this);
  await actions.clickFavouriteAccountOption();
});

Then('the account should be added to favourites', { timeout: 60000 }, async function () {
  const actions = getManageAccountsActions(this);
  await actions.verifyAccountAddedToFavourites();
});

Then('favourite status should be visible', { timeout: 60000 }, async function () {
  const actions = getManageAccountsActions(this);
  await actions.verifyFavouriteStatusVisible();
});

When('I click Delete Account option on an account card', { timeout: 60000 }, async function () {
  const actions = getManageAccountsActions(this);
  await actions.clickDeleteAccountOption();
});

When('I confirm deletion', { timeout: 60000 }, async function () {
  const actions = getManageAccountsActions(this);
  await actions.confirmDeletion();
});

Then('the account should be deleted successfully', { timeout: 60000 }, async function () {
  const actions = getManageAccountsActions(this);
  await actions.verifyAccountDeletedSuccessfully();
});

When('I click on Add New Account button', { timeout: 60000 }, async function () {
  const actions = getManageAccountsActions(this);
  await actions.navigateToAddNewAccountPage();
});

Then('the Add New Account form should be visible', { timeout: 60000 }, async function () {
  const actions = getManageAccountsActions(this);
  await actions.verifyAddNewAccountFormVisible();
});

When('I fill account name {string}', { timeout: 60000 }, async function (accountName: string) {
  const processedAccountName = accountName.replace('<timestamp>', Date.now().toString());
  this.accountName = processedAccountName;
  const actions = getManageAccountsActions(this);
  await actions.fillAccountName(processedAccountName);
});

When('I select organization {string}', { timeout: 60000 }, async function (organization: string) {
  const actions = getManageAccountsActions(this);
  const envConfig = getEnvConfig();
  const configOrganization = (envConfig as { testPerson?: { organization?: string } }).testPerson?.organization;
  const finalOrganization =
    (organization === 'IshanQA3' || organization === 'TODO' || !organization || organization.trim() === '') && configOrganization
      ? configOrganization
      : organization;
  await actions.selectOrganization(finalOrganization);
});

When('I select brand from dropdown', { timeout: 60000 }, async function () {
  const actions = getManageAccountsActions(this);
  await actions.selectBrandFromDropdown();
});

When('I select brand data from dropdown', { timeout: 60000 }, async function () {
  const actions = getManageAccountsActions(this);
  await actions.selectBrandDataFromDropdown();
});

When('I click Add Account button', { timeout: 60000 }, async function () {
  const actions = getManageAccountsActions(this);
  await actions.clickAddAccountButton();
});

Then('success message {string} should be displayed', { timeout: 60000 }, async function (expectedMessage: string) {
  const actions = getManageAccountsActions(this);
  await actions.verifySuccessMessageDisplayed(expectedMessage);
});

Then('account {string} should appear in the account list', { timeout: 60000 }, async function (accountName: string) {
  const accountNameToVerify = this.accountName || accountName.replace('<timestamp>', Date.now().toString());
  const actions = getManageAccountsActions(this);
  await actions.verifyAccountAppearsInList(accountNameToVerify);
});

Then('I search and enter the {string} account in Commerce Content Studio platform', { timeout: 120000 }, async function (accountName: string) {
  if (this.skipLogin) return;
  await new AllAccountsActions(this.page).searchAndClickAccount(accountName);
});

