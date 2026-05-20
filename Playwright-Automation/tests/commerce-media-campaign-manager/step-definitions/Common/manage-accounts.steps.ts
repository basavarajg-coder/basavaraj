import { Given, Then, When } from '@cucumber/cucumber';
import { Page } from 'playwright';
import { CmcmManageAccountsActions } from '../../actions/Common/manage-accounts.actions';

declare module '@cucumber/cucumber' {
  interface World {
    page: Page;
    cmcmManageAccountsActions?: CmcmManageAccountsActions;
  }
}

function getActions(world: { page: Page; cmcmManageAccountsActions?: CmcmManageAccountsActions }): CmcmManageAccountsActions {
  if (!world.cmcmManageAccountsActions) {
    world.cmcmManageAccountsActions = new CmcmManageAccountsActions(world.page);
  } else {
    world.cmcmManageAccountsActions.setPage(world.page);
  }
  return world.cmcmManageAccountsActions;
}

Given('I am on the Commerce Media Campaign Manager accounts accountsPage', { timeout: 90000 }, async function (this: any) {
  const actions = getActions(this);
  await actions.ensureOnAdvertisersAccountsPage();
});

Then('the CMCM accounts accountsPage should load successfully', { timeout: 60000 }, async function (this: any) {
  await getActions(this).verifyAccountsPageLoaded();
});

When('I search CMCM accounts for {string}', { timeout: 60000 }, async function (this: any, searchTerm: string) {
  await getActions(this).searchAccounts(searchTerm.trim());
});

Then('advertiser card {string} should be visible', { timeout: 60000 }, async function (this: any, accountKey: string) {
  await getActions(this).assertAdvertiserCardVisible(accountKey.trim());
});

When('I open the advertiser card {string}', { timeout: 60000 }, async function (this: any, accountKey: string) {
  await getActions(this).openAdvertiserCard(accountKey.trim());
});

Then('I should be on the Retail Media campaigns page', { timeout: 90000 }, async function (this: any) {
  const actions = getActions(this);
  actions.setPage(this.page);
  await actions.verifyRetailMediaCampaignsPageOpened();
});
