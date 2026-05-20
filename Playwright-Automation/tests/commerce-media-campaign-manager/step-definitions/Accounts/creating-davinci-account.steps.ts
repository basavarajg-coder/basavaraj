import { Given, When, Then } from '@cucumber/cucumber';
import { Page } from 'playwright';
import { CreatingDavinciAccountActions } from '../../actions/Accounts/creating-davinci-account.actions';
import { ManageAccountsActions } from '../../../commerce-content-studio/actions/managing-accounts/manage-accounts.actions';
import { AllAccountsActions } from '../../../commerce-content-studio/actions/managing-accounts/all-accounts.actions';

declare module '@cucumber/cucumber' {
  interface World {
    page: Page;
    creatingDavinciAccountActions?: CreatingDavinciAccountActions;
    advertiserAccountName?: string;
    advertiserAccountKey?: string;
  }
}

function getActions(world: {
  page: Page;
  creatingDavinciAccountActions?: CreatingDavinciAccountActions;
}): CreatingDavinciAccountActions {
  if (!world.creatingDavinciAccountActions) {
    world.creatingDavinciAccountActions = new CreatingDavinciAccountActions(world.page);
  } else {
    world.creatingDavinciAccountActions.setPage(world.page);
  }
  return world.creatingDavinciAccountActions;
}

function toAccountKey(name: string): string {
  return name.replace(/\s+/g, '');
}

When('I select account type {string}', { timeout: 60000 }, async function (this: any, accountType: string) {
  await getActions(this).selectAccountType(accountType);
});

When('I fill advertiser account name {string}', { timeout: 60000 }, async function (this: any, accountName: string) {
  const name = await getActions(this).fillAdvertiserAccountName(accountName);
  this.advertiserAccountName = name;
  this.advertiserAccountKey = toAccountKey(name);
});

When('I select retailer {string}', { timeout: 60000 }, async function (this: any, retailer: string) {
  await getActions(this).selectRetailer(retailer);
});

When('I click Add DaVinci Commerce Account button', { timeout: 60000 }, async function (this: any) {
  await getActions(this).clickAddDaVinciCommerceAccount();
});

When('I click Cancel on the Add New Account form', { timeout: 60000 }, async function (this: any) {
  await getActions(this).clickCancelOnAddNewAccount();
});

Then('success message for DaVinci account creation should be displayed', { timeout: 60000 }, async function (this: any) {
  await getActions(this).verifyDaVinciAccountCreationSuccess();
});

Then('required field validation should be displayed on Add New Account form', { timeout: 60000 }, async function (this: any) {
  await getActions(this).verifyRequiredFieldValidation();
});

Then('Campaign Manager account form fields should be visible', { timeout: 60000 }, async function (this: any) {
  await getActions(this).verifyCampaignManagerFormFields();
});

Then('Content Studio account form fields should be visible', { timeout: 60000 }, async function (this: any) {
  await getActions(this).verifyContentStudioFormFields();
});

Then('the created DaVinci account should appear in Commerce Media Campaign Manager', { timeout: 120000 }, async function (this: any) {
  const name = this.advertiserAccountName ?? '';
  const key = this.advertiserAccountKey ?? toAccountKey(name);
  if (!key) throw new Error('advertiserAccountKey not set — run "I fill advertiser account name" first');
  await getActions(this).verifyAccountVisibleInCmcm(key, name || key);
});

Then('the created advertiser account should not appear in Commerce Media Campaign Manager', { timeout: 120000 }, async function (this: any) {
  const key = this.advertiserAccountKey ?? toAccountKey(this.advertiserAccountName ?? '');
  if (!key) throw new Error('advertiserAccountKey not set');
  await getActions(this).verifyAccountNotInCmcmList(key);
});

When('I open DaVinci Commerce for the created advertiser account', { timeout: 120000 }, async function (this: any) {
  const name = this.advertiserAccountName ?? '';
  const key = this.advertiserAccountKey ?? toAccountKey(name);
  if (!key) throw new Error('advertiserAccountKey not set');
  await getActions(this).openCreatedAdvertiserInCmcm(key, name || key);
});

Given('I am on the Add New Account page for DaVinci Commerce', { timeout: 90000 }, async function (this: any) {
  const u = this.page.url();
  if (!u.includes('/accounts/allaccounts') && !u.includes('/apps/accounts')) {
    await new AllAccountsActions(this.page).navigateToAllAccountsViaUI().catch(() => {});
  }
  const manage = new ManageAccountsActions(this.page);
  await manage.navigateToAddNewAccountPage();
  await manage.verifyAddNewAccountFormVisible();
});

/** Manual test cases — see test-cases-creating-davinci-accounts.md */
Given('manual test case {string} is pending automation', function (testCaseId: string) {
  return `pending: ${testCaseId} — execute per test-cases-creating-davinci-accounts.md`;
});
