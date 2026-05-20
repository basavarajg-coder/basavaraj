import { Page } from 'playwright';
import { expect } from '@playwright/test';
import { LoginPage } from '../../../../pages/auth/LoginPage';
import { DashboardPage } from '../../../../pages/dashboard/DashboardPage';
import {
  DavinciCommerceHomePage,
  DAVINCI_COMMERCE_PRODUCT_CARD_TEST_IDS,
} from '../../../../pages/davinci-commerce/DavinciCommerceHomePage';
import { getEnvConfig } from '../../../../src/utils/env-helper';

const INVALID_CREDENTIALS_MSG = 'The credentials entered are invalid';

export class LoginActions {
  private loginPage: LoginPage;
  private dashboardPage: DashboardPage;
  private davinciHomePage: DavinciCommerceHomePage;

  constructor(private page: Page) {
    this.loginPage = new LoginPage(page);
    this.dashboardPage = new DashboardPage(page);
    this.davinciHomePage = new DavinciCommerceHomePage(page);
  }

  async navigateToLoginPage(urlOverride?: string): Promise<void> {
    const cfg = getEnvConfig();
    const url = urlOverride ?? cfg.loginUrl ?? cfg.baseUrl;
    if (!url) throw new Error('loginUrl/baseUrl missing in env config');
    await this.page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await this.page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {});
    await this.loginPage.emailInput().waitFor({ state: 'visible', timeout: 15000 });
    await this.loginPage.passwordInput().waitFor({ state: 'visible', timeout: 15000 });
  }

  async verifyLoginPageLoaded(): Promise<void> {
    const ok = await this.loginPage.welcomeHeading().isVisible();
    if (!ok) {
      throw new Error(`Login page not loaded. URL: ${this.page.url()}`);
    }
  }

  async fillEmail(email: string): Promise<void> {
    const el = this.loginPage.emailInput();
    await el.waitFor({ state: 'visible', timeout: 15000 });
    await el.fill(email, { timeout: 10000 });
  }

  async fillPassword(password: string): Promise<void> {
    const el = this.loginPage.passwordInput();
    await el.waitFor({ state: 'visible', timeout: 15000 });
    await el.fill(password, { timeout: 10000 });
  }

  private async clickSignInButton(): Promise<void> {
    const btn = this.loginPage.signInButton();
    await btn.waitFor({ state: 'visible', timeout: 10000 });
    await expect(btn).toBeEnabled({ timeout: 3000 });
    await btn.click({ timeout: 15000 });
  }

  private async dismissSessionModalIfShown(): Promise<void> {
    const modal = this.loginPage.sessionModal();
    const terminate = this.loginPage.terminateSessionButton();
    for (let i = 0; i < 45; i++) {
      if (!this.page.url().includes('login.html')) return;
      if (await modal.isVisible().catch(() => false)) {
        await terminate.click().catch(() => terminate.click({ force: true }));
        await this.page.waitForTimeout(1500);
        await modal.waitFor({ state: 'hidden', timeout: 15000 }).catch(() => {});
        return;
      }
      await this.page.waitForTimeout(320);
    }
  }

  async clickSignIn(): Promise<void> {
    await this.clickSignInButton();
    await this.dismissSessionModalIfShown();
  }

  /**
   * Scrolls the terms/consent view (modal or full page) to the bottom so the Agree control is visible/enabled.
   */
  async scrollToRevealAgreeButton(): Promise<void> {
    const agree = this.loginPage.agreeButton();
    const agreeVisible = await agree.isVisible({ timeout: 8000 }).catch(() => false);
    if (!agreeVisible) {
      console.log('ℹ️ Agree button not shown — skipping scroll');
      return;
    }

    const dialog = this.loginPage.termsDialog();
    const hasDialog = await dialog.isVisible({ timeout: 2000 }).catch(() => false);

    if (hasDialog) {
      for (let i = 0; i < 15; i++) {
        await dialog.evaluate((el) => {
          el.scrollTop = el.scrollHeight;
        });
        await this.page.waitForTimeout(250);
        const enabled = await agree.isEnabled().catch(() => false);
        if (enabled) break;
      }
    }

    await this.page.evaluate(async () => {
      const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));
      let lastHeight = 0;
      for (let i = 0; i < 20; i++) {
        window.scrollTo(0, document.documentElement.scrollHeight);
        await delay(200);
        const h = document.documentElement.scrollHeight;
        if (h === lastHeight) break;
        lastHeight = h;
      }
    });

    await agree.scrollIntoViewIfNeeded().catch(() => {});
    await this.page.waitForTimeout(500);
  }

  async clickAgreeButton(): Promise<void> {
    const agree = this.loginPage.agreeButton();
    const visible = await agree.isVisible({ timeout: 8000 }).catch(() => false);
    if (!visible) {
      console.log('ℹ️ Agree button not shown — skipping click');
      return;
    }
    await expect(agree).toBeEnabled({ timeout: 15000 });
    await agree.click();
    await this.page.waitForTimeout(1000);
  }

  async clickSignInAndExpectError(): Promise<string> {
    await this.clickSignInButton();
    const err = this.loginPage.loginErrorMessage();
    await expect(err).toBeVisible({ timeout: 8000 });
    return (await err.textContent())?.trim() ?? '';
  }

  async getErrorMessage(): Promise<string> {
    const err = this.loginPage.loginErrorMessage();
    if (await err.isVisible().catch(() => false)) {
      return (await err.textContent())?.trim() ?? '';
    }
    return '';
  }

  async isSignInButtonEnabled(): Promise<boolean> {
    return this.loginPage.signInButton().isEnabled();
  }

  async login(username: string, password: string): Promise<void> {
    await this.fillEmail(username);
    await this.fillPassword(password);
    await this.clickSignIn();
  }

  async verifyErrorMessageVisible(): Promise<void> {
    await this.page.waitForTimeout(1500);
    const msg = await this.getErrorMessage();
    if (!msg) throw new Error(`Error message not visible. URL: ${this.page.url()}`);
    if (msg !== INVALID_CREDENTIALS_MSG) {
      throw new Error(`Expected "${INVALID_CREDENTIALS_MSG}", got "${msg}". URL: ${this.page.url()}`);
    }
  }

  async verifyRemainsOnLoginPage(): Promise<void> {
    if (!this.page.url().includes('login')) {
      throw new Error(`Should remain on login. URL: ${this.page.url()}`);
    }
  }

  async verifyOnDaVinciCommercePlatformHomePage(): Promise<void> {
    await this.page.waitForURL('**/home', { timeout: 30000 });
    await this.davinciHomePage.waitForRootVisible();
    await this.davinciHomePage.waitForSubtitleVisible();
  }

  async verifyAllThreeDaVinciCommerceProductsOnPage(): Promise<void> {
    await this.davinciHomePage.cardsContainer().waitFor({ state: 'visible', timeout: 20000 });
    for (const id of DAVINCI_COMMERCE_PRODUCT_CARD_TEST_IDS) {
      await expect(this.davinciHomePage.productCard(id)).toBeVisible({ timeout: 15000 });
    }
  }

  /** Clicks the home-page product card whose `data-testid` matches the step string. */
  async clickDaVinciCommerceProductByName(testId: string): Promise<void> {
    const card = this.davinciHomePage.productCard(testId.trim());
    await card.waitFor({ state: 'visible', timeout: 20000 });
    await card.click();
    await this.page.waitForLoadState('domcontentloaded', { timeout: 30000 }).catch(() => {});
  }

  async verifyProfileDropdown(): Promise<void> {
    const toggle = this.dashboardPage.profileDropdownToggle();
    if (!(await toggle.isVisible())) {
      throw new Error(`Profile dropdown not visible. URL: ${this.page.url()}`);
    }
  }

  async logoutFromDashboard(): Promise<void> {
    const toggle = this.dashboardPage.profileDropdownToggle();
    await toggle.waitFor({ state: 'visible', timeout: 20000 });
    await toggle.click();
    const logOut = this.dashboardPage.logOutLink();
    await logOut.waitFor({ state: 'visible', timeout: 10000 });
    await logOut.click();
    await this.page.waitForURL(/login/, { timeout: 45000 });
    await this.page.waitForLoadState('domcontentloaded');
  }

  async verifyOnLoginPageAfterLogout(): Promise<void> {
    const url = this.page.url();
    if (!url.includes('login')) {
      throw new Error(`Expected login URL after logout, got: ${url}`);
    }
    await this.loginPage.welcomeHeading().waitFor({ state: 'visible', timeout: 15000 });
  }
}
