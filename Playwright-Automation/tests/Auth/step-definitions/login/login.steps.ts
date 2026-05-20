import { Given, When, Then } from '@cucumber/cucumber';
import { Page, BrowserContext } from 'playwright';
import { expect } from '@playwright/test';
import { LoginActions } from '../../actions/login/login.actions';
import { getCurrentEnvName } from '../../../../src/utils/env-helper';
import { saveAuthState } from '../../../../src/utils/auth-state';
import { getBrowserCredentialsWithKey } from '../../../../src/utils/browser-credentials';

declare module '@cucumber/cucumber' {
  interface World {
    page: Page;
    context?: BrowserContext;
    browserType?: string;
    skipLogin?: boolean;
    envConfig?: any;
    credentials?: { username: string; password: string };
    credentialKey?: string;
    loginActions?: LoginActions;
    email?: string;
    password?: string;
    errorMessage?: string;
  }
}

function getLoginActions(world: any): LoginActions {
  if (!world.loginActions) {
    world.loginActions = new LoginActions(world.page);
  }
  return world.loginActions;
}

When('I enter the username for {string}', { timeout: 15000 }, async function (this: any, key: string) {
  if (this.skipLogin) return;
  const k = key?.trim();
  const creds = getBrowserCredentialsWithKey(this.browserType, this.envConfig, k);
  if (k && this.envConfig?.credentials?.[k]) {
    this.credentialKey = k;
  }
  this.credentials = creds;
  const email = this.credentials?.username ?? this.envConfig?.chromiumCredentials?.username;
  if (!email) throw new Error('Email not available from credentials');
  const loginActions = getLoginActions(this);
  await loginActions.fillEmail(email);
});

When('I enter the password for {string}', { timeout: 15000 }, async function (this: any, key: string) {
  if (this.skipLogin) return;
  if (!this.credentials && key?.trim() && this.envConfig?.credentials?.[key.trim()]) {
    this.credentialKey = key.trim();
    this.credentials = getBrowserCredentialsWithKey(this.browserType, this.envConfig, key.trim());
  }
  const password = this.credentials?.password ?? this.envConfig?.chromiumCredentials?.password;
  if (!password) throw new Error('Password not available from credentials');
  const loginActions = getLoginActions(this);
  await loginActions.fillPassword(password);
});

Given('I am on the login page', async function () {
  if (this.skipLogin) {
    console.log('⚠️ Login test detected - forcing navigation to login page (ignoring auth state)');
    const loginUrl = (this.envConfig as any).loginUrl;
    await this.page.goto(loginUrl, { waitUntil: 'domcontentloaded', timeout: 30000 });
    this.skipLogin = false;
  }
  const loginActions = getLoginActions(this);
  await loginActions.verifyLoginPageLoaded();
});

When('I enter valid email', async function () {
  if (this.skipLogin) {
    console.log('⏭️ Skipping email entry - using existing auth state');
    return;
  }
  const email = this.credentials!.username;
  console.log(`🔐 Using ${this.browserType} credentials: ${email}`);
  this.email = email;
  const loginActions = getLoginActions(this);
  await loginActions.fillEmail(email);
});

When('I enter email {string}', async function (email: string) {
  this.email = email;
  const loginActions = getLoginActions(this);
  await loginActions.fillEmail(email);
});

When('I enter valid password', async function () {
  if (this.skipLogin) {
    console.log('⏭️ Skipping password entry - using existing auth state');
    return;
  }
  const password = this.credentials!.password;
  this.password = password;
  const loginActions = getLoginActions(this);
  await loginActions.fillPassword(password);
});

When('I enter password {string}', async function (password: string) {
  this.password = password;
  const loginActions = getLoginActions(this);
  await loginActions.fillPassword(password);
});

When('I click the Sign In button', { timeout: 60000 }, async function () {
  if (this.skipLogin) {
    console.log('⏭️ Skipping Sign In click - using existing auth state');
    return;
  }
  const loginActions = getLoginActions(this);
  await loginActions.clickSignIn();

  try {
    if (this.context && this.browserType && this.credentials) {
      const envName = getCurrentEnvName();
      await saveAuthState(this.context, this.browserType, envName, this.credentials.username);
      console.log(`💾 Authentication state saved for ${this.browserType} in ${envName} using ${this.credentials.username}`);
    }
  } catch (error) {
    console.log(`⚠️ Could not save auth state: ${error}`);
  }
});

When('I scroll the page completely to reveal the Agree button', { timeout: 60000 }, async function () {
  if (this.skipLogin) return;
  await getLoginActions(this).scrollToRevealAgreeButton();
});

When('I click the Agree button', { timeout: 60000 }, async function () {
  if (this.skipLogin) return;
  await getLoginActions(this).clickAgreeButton();
});

When('I click the Sign In button expecting an error', { timeout: 30000 }, async function () {
  const loginActions = getLoginActions(this);
  this.errorMessage = await loginActions.clickSignInAndExpectError();
});

Then('I should be on the DaVinci Commerce platform home page', { timeout: 45000 }, async function () {
  if (this.skipLogin) return;
  const loginActions = getLoginActions(this);
  await loginActions.verifyOnDaVinciCommercePlatformHomePage();
});

Then('I open the DaVinci Commerce product {string}', { timeout: 60000 }, async function (this: any, productName: string) {
  if (this.skipLogin) return;
  const loginActions = getLoginActions(this);
  await loginActions.clickDaVinciCommerceProductByName(productName);
});

Then('I should see all three DaVinci Commerce products on the page', { timeout: 45000 }, async function () {
  if (this.skipLogin) return;
  const loginActions = getLoginActions(this);
  await loginActions.verifyAllThreeDaVinciCommerceProductsOnPage();
});

Then('I should see the profile dropdown', { timeout: 30000 }, async function () {
  const loginActions = getLoginActions(this);
  await loginActions.verifyProfileDropdown();
});

Then('the Sign In button should be disabled', async function () {
  const loginActions = getLoginActions(this);
  const isEnabled = await loginActions.isSignInButtonEnabled();
  expect(isEnabled).toBe(false);
});

Then('I should see an error message', async function () {
  const loginActions = getLoginActions(this);
  await loginActions.verifyErrorMessageVisible();
  this.errorMessage = await loginActions.getErrorMessage();
});

Then('I should see the error message {string}', async function (expectedErrorMessage: string) {
  const loginActions = getLoginActions(this);
  await this.page.waitForTimeout(2000);
  const actualErrorMessage = await loginActions.getErrorMessage();
  expect(actualErrorMessage).toBe(expectedErrorMessage);
  this.errorMessage = actualErrorMessage;
});

Then('I should remain on the login page', async function () {
  const loginActions = getLoginActions(this);
  await loginActions.verifyRemainsOnLoginPage();
});

When('I open the profile menu and log out', { timeout: 60000 }, async function () {
  const loginActions = getLoginActions(this);
  await loginActions.logoutFromDashboard();
});

Then('I should be on the login page', { timeout: 30000 }, async function () {
  const loginActions = getLoginActions(this);
  await loginActions.verifyOnLoginPageAfterLogout();
});
