import { Given, When } from '@cucumber/cucumber';
import { Page } from 'playwright';
import { getEnvConfig } from '../../../src/utils/env-helper';
import { LoginActions } from '../../Auth/actions/login/login.actions';
import { AdsNavigationActions } from '../../actions/template-account/ads-navigation.actions';

function getAdsNavigationActions(world: { page?: Page; adsNavigationActions?: AdsNavigationActions }): AdsNavigationActions {
  if (!world.page) {
    throw new Error('Page is not available in world context');
  }
  if (!world.adsNavigationActions) {
    world.adsNavigationActions = new AdsNavigationActions(world.page);
  }
  return world.adsNavigationActions;
}

Given('I navigate to {string}', async function (url: string) {
  const page = this.page as Page;
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
  await page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {
    // Network idle might timeout, that's okay
  });
});
Given('I navigate to the login page', { timeout: 60000 }, async function () {
  if (this.skipLogin) {
    console.log('⏭️ Skipping login page navigation - using existing auth state');
    return;
  }
  const page: Page = this.page;
  const envConfig = getEnvConfig();
  const loginUrl = envConfig.loginUrl ?? envConfig.baseUrl;
  await new LoginActions(page).navigateToLoginPage(loginUrl);
});

When('I navigate to Template Account', { timeout: 60000 }, async function () {
  // Check if we're using existing authentication state
  if (this.skipLogin) {
    const currentUrl = this.page.url();
    // Check if we're already on target page (Ads page, Assets page, Templates page, or Template Account page)
    if (
      currentUrl.includes('/ads') || 
      currentUrl.includes('/assets') || 
      currentUrl.includes('manageAssets') || 
      currentUrl.includes('/templates') ||
      currentUrl.includes('/apps/accounts/')
    ) {
      console.log('⏭️ Skipping Template Account navigation - already on target page');
      console.log(`📍 Current URL: ${currentUrl}`);
      return; // Already on target page
    }
  }
  
  // Try to use asset source actions first (if available)
  if (this.addAssetSourceActions) {
    await this.addAssetSourceActions.navigateToTemplateAccount();
    return;
  }
  
  // Try to use ads navigation actions (if available)
  if (this.adsNavigationActions) {
    await this.adsNavigationActions.navigateToTemplateAccount();
    return;
  }
  
  // If neither is available, create ads navigation actions (default for template account tests)
  const actions = new AdsNavigationActions(this.page);
  await actions.navigateToTemplateAccount();
});

When('I navigate to All Accounts', { timeout: 30000 }, async function (this: any) {
  if (this.skipLogin) return;
  const adsNavigationActions = getAdsNavigationActions(this);
  await adsNavigationActions.navigateToAllAccounts();
});

When('I search for the account {string}', { timeout: 15000 }, async function (this: any, accountName: string) {
  if (this.skipLogin) return;
  const name = accountName?.trim();
  if (!name) throw new Error('accountName not available');
  const adsNavigationActions = getAdsNavigationActions(this);
  await adsNavigationActions.searchAccount(name);
});

When('I click the Davinci icon on the first account result', { timeout: 60000 }, async function (this: any) {
  if (this.skipLogin) return;
  const adsNavigationActions = getAdsNavigationActions(this);
  this.page = await adsNavigationActions.clickDavinciIcon();
  this.adsNavigationActions = undefined;
});
