import { Page, Locator } from '@playwright/test';
import { BasePage } from '../../src/framework/base-page';


export class DashboardPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  dashboardHeading(): Locator {
    return this.page.getByRole('heading', { name: 'Dashboard' });
  }

  profileDropdownToggle(): Locator {
    return this.page.locator('#profileOption .user-profile.dropdown-toggle');
  }

  logOutLink(): Locator {
    return this.page.locator('ul.dropdown-usermenu').getByText('Log Out');
  }

  async waitForDashboard(): Promise<void> {
    await this.dashboardHeading().waitFor({ state: 'visible', timeout: 30000 });
    await this.page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {});
  }
}
