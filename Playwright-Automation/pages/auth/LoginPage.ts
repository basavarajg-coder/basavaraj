import { Page, Locator } from '@playwright/test';
import { BasePage } from '../../src/framework/base-page';

export class LoginPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  emailInput(): Locator {
    return this.page.locator('#loginEmail');
  }

  passwordInput(): Locator {
    return this.page.getByRole('textbox', { name: 'Password' });
  }

  signInButton(): Locator {
    return this.page.locator('#btnSignIn');
  }

  forgotPasswordLink(): Locator {
    return this.page.getByRole('link', { name: 'Forgot your password?' });
  }

  welcomeHeading(): Locator {
    return this.page.getByRole('heading', { name: 'Welcome. Sign In' });
  }

  sessionModal(): Locator {
    return this.page.locator('#sessionModal');
  }

  terminateSessionButton(): Locator {
    return this.page.locator('#btnForceIn');
  }

  loginErrorMessage(): Locator {
    return this.page.locator('#loginErrMsg');
  }

  /** Terms / consent dialog shown after sign-in (scroll required before Agree is enabled). */
  termsDialog(): Locator {
    return this.page
      .locator('[role="dialog"]')
      .filter({ has: this.page.getByRole('button', { name: /Agree/i }) })
      .first();
  }

  agreeButton(): Locator {
    return this.page
      .getByRole('button', { name: /^Agree$/i })
      .or(this.page.getByRole('button', { name: /I Agree/i }))
      .or(this.page.getByRole('button', { name: /Agree and Continue/i }))
      .first();
  }
}
