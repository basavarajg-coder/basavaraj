import { Page, Locator } from '@playwright/test';
import { BasePage } from '../../src/framework/base-page';

export class AddNewAccountPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  /** Main content area (excludes left sidebar). */
  mainContent(): Locator {
    return this.page
      .locator('main, [role="main"], .right-panel, .right-content, .page-content, .content-wrapper')
      .first();
  }

  pageHeading(): Locator {
    return this.page
      .getByRole('heading', { name: /Add New Account/i })
      .or(this.mainContent().getByText('Add New Account', { exact: true }))
      .first();
  }

  selectAccountTypeLabel(): Locator {
    return this.page.getByText(/Select Account Type/i);
  }

  contentStudioOption(): Locator {
    return this.accountForm()
      .getByText('Content Studio', { exact: true })
      .or(this.page.getByText('Content Studio', { exact: true }))
      .first();
  }

  campaignManagerOption(): Locator {
    return this.accountForm()
      .getByText('Campaign Manager', { exact: true })
      .or(this.page.getByText('Campaign Manager', { exact: true }))
      .first();
  }

  accountNameField(): Locator {
    return this.page.getByTestId('accountName');
  }

  accountNameFieldFallback(): Locator {
    const accountForm = this.page
      .locator('form[role="form"].account-form')
      .or(this.page.locator('form').filter({ hasText: /Account Name/i }))
      .first();
    return accountForm.getByRole('textbox').filter({ hasNot: this.page.locator('[disabled]') }).first();
  }

  accountForm(): Locator {
    return this.page
      .locator('form[role="form"].account-form')
      .or(this.page.locator('form.account-form'))
      .or(
        this.page
          .locator('form')
          .filter({ hasText: /Select Account Type|Content Studio|Campaign Manager|Account Name/i })
      )
      .first();
  }

  addAccountButton(): Locator {
    return this.page.getByRole('button', { name: 'Add  Account' }).or(this.page.getByRole('button', { name: /Add Account/i })).first();
  }

  accountTypeRadio(label: string): Locator {
    const pattern = new RegExp(label, 'i');
    return this.mainContent()
      .getByRole('radio', { name: pattern })
      .or(this.page.getByLabel(pattern))
      .or(this.mainContent().getByText(pattern, { exact: true }));
  }

  /**
   * Waits until the Add New Account shell has rendered (account type or form fields visible).
   */
  async waitForPageReady(timeoutMs = 45000): Promise<void> {
    await this.page.waitForURL(/\/accounts\/newaccount/, { timeout: timeoutMs });
    await this.page.waitForLoadState('domcontentloaded').catch(() => {});

    const deadline = Date.now() + timeoutMs;
    while (Date.now() < deadline) {
      const ready = await Promise.all([
        this.pageHeading().isVisible().catch(() => false),
        this.selectAccountTypeLabel().isVisible().catch(() => false),
        this.accountNameField().isVisible().catch(() => false),
        this.accountForm().isVisible().catch(() => false),
        this.contentStudioOption().isVisible().catch(() => false),
        this.campaignManagerOption().isVisible().catch(() => false),
        this.page.getByText(/Required Information/i).isVisible().catch(() => false),
        this.cancelButton().isVisible().catch(() => false),
      ]);
      if (ready.some(Boolean)) return;
      await this.page.waitForTimeout(400);
    }

    throw new Error(
      `Add New Account page did not finish loading within ${timeoutMs}ms. URL: ${this.page.url()}`
    );
  }

  /** Second form on the page — account details after account type is chosen. */
  accountDetailsForm(): Locator {
    return this.page
      .locator('form[role="form"].account-form')
      .nth(1)
      .or(this.page.locator('form.account-form').last())
      .or(this.accountForm());
  }

  advertiserAccountNameField(): Locator {
    const details = this.accountDetailsForm();
    return this.page
      .getByTestId('accountName')
      .or(
        details
          .locator('generic, label, div, span')
          .filter({ hasText: /Advertiser Account Name|Account Name\s*\*/i })
          .first()
          .locator('..')
          .getByRole('textbox')
          .first()
      )
      .or(details.getByRole('textbox').filter({ hasNot: this.page.locator('[disabled]') }).first())
      .or(this.page.getByLabel(/Advertiser Account Name/i))
      .or(this.page.getByLabel(/Account Name/i))
      .or(this.accountNameFieldFallback());
  }

  async waitForCampaignManagerFields(timeoutMs = 20000): Promise<void> {
    const deadline = Date.now() + timeoutMs;
    while (Date.now() < deadline) {
      const ready = await Promise.all([
        this.page.getByTestId('accountName').isVisible().catch(() => false),
        this.page.getByText(/Select Retailer|Search Retailer/i).isVisible().catch(() => false),
        this.page.getByText(/Advertiser Account Name|Account Name\s*\*/i).isVisible().catch(() => false),
        this.accountDetailsForm().getByRole('textbox').first().isVisible().catch(() => false),
      ]);
      if (ready.some(Boolean)) return;
      await this.page.waitForTimeout(300);
    }
    throw new Error(
      `Campaign Manager form fields did not appear within ${timeoutMs}ms. URL: ${this.page.url()}`
    );
  }

  addDaVinciCommerceAccountButton(): Locator {
    return this.page
      .getByRole('button', { name: /Add DaVinci Commerce Account/i })
      .or(this.page.getByRole('button', { name: /Add DaVinci Account/i }))
      .or(this.page.getByRole('button', { name: /\+ Add DaVinci/i }))
      .first();
  }

  cancelButton(): Locator {
    return this.page.getByRole('button', { name: /Cancel/i }).first();
  }

  validationErrorBanner(): Locator {
    return this.page
      .locator('[role="alert"], [class*="error"]')
      .filter({ hasText: /required|please|enter|select/i })
      .first();
  }

  successMessage(): Locator {
    return this.page
      .getByRole('button', { name: /Add New Account toast/i })
      .or(this.page.getByText('Account created Successfully', { exact: false }))
      .or(this.page.getByText(/account.*created.*successfully/i))
      .first();
  }

  toastButtonPattern(): Locator {
    return this.page.getByRole('button', { name: /toast/i });
  }

  successTextFallback(): Locator {
    return this.page.getByText(/account.*created|successfully/i);
  }
}
