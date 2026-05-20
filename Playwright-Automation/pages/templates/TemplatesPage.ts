/**
 * ============================================================================
 * TEMPLATES PAGE OBJECT
 * ============================================================================
 * Page Object for the Templates list page in Template Account.
 * 
 * Browser Validation:
 * - Selectors will be validated via headed mode browser interaction during test execution
 * ============================================================================
 */

import { Page } from '@playwright/test';
import { BasePage } from '../../src/framework/base-page';
import { getEnvConfig } from '../../src/utils/env-helper';

export class TemplatesPage extends BasePage {
  // Locators - To be validated via browser interaction
  // Priority: getByRole → getByText → getByLabel → scoped CSS

  // "Create DaVinci Commerce Template" button
  private readonly createDaVinciCommerceTemplateButton = () =>
    this.page
      .getByRole('button', { name: /Create DaVinci Commerce Template/i })
      .or(this.page.getByText(/Create DaVinci Commerce Template/i))
      .first();

  // Templates table
  private readonly templatesTable = () =>
    this.page.locator('table').or(this.page.locator('[role="table"]').or(this.page.locator('[role="grid"]'))).first();

  // Template name in table row
  private templateNameInTable = (templateName: string) =>
    this.templatesTable().getByText(templateName, { exact: false });

  constructor(page: Page) {
    super(page);
  }

  /**
   * Navigate to Templates page
   */
  async navigateToTemplatesPage(): Promise<void> {
    this.log('Navigate to Templates page');
    
    const envConfig = getEnvConfig();
    const templateAccountId = (envConfig as any).templateAccountId;
    const templatesUrl = `${envConfig.baseUrl}/apps/accounts/${templateAccountId}/templates`;
    
    await this.page.goto(templatesUrl, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await this.page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {
      // Network idle might timeout, that's okay
    });
    
    // Wait for page to load
    await this.page.waitForTimeout(2000);
  }

  /**
   * Click "Create DaVinci Commerce Template" button
   */
  async clickCreateDaVinciCommerceTemplateButton(): Promise<void> {
    this.log('Click Create DaVinci Commerce Template button');
    await this.createDaVinciCommerceTemplateButton().waitFor({ state: 'visible', timeout: 10000 });
    await this.createDaVinciCommerceTemplateButton().click();
    await this.page.waitForTimeout(2000);
  }

  /**
   * Verify template appears in templates list
   */
  async verifyTemplateInList(templateName: string): Promise<void> {
    this.log(`Verify template "${templateName}" appears in templates list`);
    await this.templateNameInTable(templateName).waitFor({ state: 'visible', timeout: 30000 });
  }

  /**
   * Check if template is in list
   */
  async isTemplateInList(templateName: string): Promise<boolean> {
    try {
      const count = await this.templateNameInTable(templateName).count();
      return count > 0;
    } catch {
      return false;
    }
  }
}

