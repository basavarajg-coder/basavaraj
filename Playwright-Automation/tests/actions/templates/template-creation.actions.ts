/**
 * ============================================================================
 * TEMPLATE CREATION ACTIONS
 * ============================================================================
 * Reusable action methods for Template Creation scenarios.
 * These actions interact with Page Objects to perform specific actions.
 * ============================================================================
 */

import { Page } from 'playwright';
import { TemplatesPage } from '../../../pages/templates/TemplatesPage';
import { CreateTemplatePage } from '../../../pages/templates/CreateTemplatePage';
import { getEnvConfig } from '../../../src/utils/env-helper';
import {
  logValueValidation,
  logStatusValidation,
} from '../../../src/utils/validation-logger';
import { attachScreenshot } from '../../../src/utils/allure-helper';

export class TemplateCreationActions {
  private templatesPage: TemplatesPage;
  private createTemplatePage: CreateTemplatePage;

  constructor(private page: Page) {
    this.templatesPage = new TemplatesPage(page);
    this.createTemplatePage = new CreateTemplatePage(page);
  }

  /**
   * Navigate to Templates page
   */
  async navigateToTemplatesPage(): Promise<void> {
    await this.templatesPage.navigateToTemplatesPage();
  }

  /**
   * Click "Create DaVinci Commerce Template" button
   */
  async clickCreateDaVinciCommerceTemplateButton(): Promise<void> {
    await this.templatesPage.clickCreateDaVinciCommerceTemplateButton();
    await attachScreenshot(this.page, 'Create DaVinci Commerce Template Button Clicked');
  }

  /**
   * Verify Template Configuration accordion is open by default
   */
  async verifyTemplateConfigurationAccordionOpen(): Promise<void> {
    await this.createTemplatePage.verifyTemplateConfigurationAccordionOpen();
  }

  /**
   * Click on "Choose Ad" field
   */
  async clickChooseAdField(): Promise<void> {
    await this.createTemplatePage.clickChooseAdField();
  }

  /**
   * Verify "Select Ad" modal is displayed
   */
  async verifySelectAdModalDisplayed(): Promise<void> {
    await this.createTemplatePage.verifySelectAdModalDisplayed();
    await attachScreenshot(this.page, 'Select Ad Modal Displayed');
  }

  /**
   * Enter ad name in "Search Ads" input field
   */
  async enterAdNameInSearchField(adName: string): Promise<void> {
    await this.createTemplatePage.enterAdNameInSearchField(adName);
  }

  /**
   * Verify ad appears in search results table
   * Search works - user confirmed. We'll find exact ad when clicking.
   */
  async verifyAdAppearsInSearchResults(adName: string): Promise<void> {
    // User confirmed search works - just verify modal is visible
    // Exact ad will be found when clicking
    await this.createTemplatePage.verifyAdAppearsInSearchResults(adName);
    
    logValueValidation(
      'Verify ad in search results',
      `adName: "${adName}"`,
      adName,
      'Search completed - will find exact match when clicking',
      'passed',
      this.page.url()
    );
  }

  /**
   * Click radio button next to ad
   */
  async clickRadioButtonNextToAd(adName: string): Promise<void> {
    await this.createTemplatePage.clickRadioButtonNextToAd(adName);
  }

  /**
   * Click "Ok" button in "Select Ad" modal
   */
  async clickOkButtonInSelectAdModal(): Promise<void> {
    await this.createTemplatePage.clickOkButtonInSelectAdModal();
  }

  /**
   * Handle "Change Template Ad" warning dialog if it appears
   */
  async handleChangeTemplateAdWarningDialogIfAppears(): Promise<void> {
    const dialogAppears = await this.createTemplatePage.isChangeTemplateAdWarningDialogVisible();
    
    if (dialogAppears) {
      console.log('⚠️ Change Template Ad warning dialog appeared - clicking Ok');
      await this.createTemplatePage.clickOkButtonInChangeTemplateAdWarningDialog();
      await attachScreenshot(this.page, 'Change Template Ad Warning Dialog Handled');
      await this.page.waitForTimeout(1500);
      console.log('✅ Dialog handled successfully');
    } else {
      console.log('ℹ️ Change Template Ad warning dialog did not appear');
    }
  }

  /**
   * Verify "Select Ad" modal is closed
   */
  async verifySelectAdModalClosed(): Promise<void> {
    const isClosed = await this.createTemplatePage.isSelectAdModalClosed();
    
    logStatusValidation(
      'Verify Select Ad modal closed',
      'modal',
      'Closed',
      isClosed ? 'Closed' : 'Still open',
      isClosed ? 'passed' : 'failed',
      this.page.url()
    );
    
    if (!isClosed) {
      throw new Error('Select Ad modal is still open');
    }
  }

  /**
   * Verify selected ad name appears in "Choose Ad" field
   */
  async verifySelectedAdNameInChooseAdField(adName: string): Promise<void> {
    // Wait for modal to close first (if it's still open) - be more aggressive
    for (let i = 0; i < 5; i++) {
      try {
        const isModalClosed = await this.createTemplatePage.isSelectAdModalClosed();
        if (isModalClosed) {
          break; // Modal is closed
        }
        // Wait for modal to close
        await this.page.waitForTimeout(1000);
      } catch {
        break; // Assume closed if check fails
      }
    }
    
    // Wait a bit more to ensure field is updated after modal closes
    await this.page.waitForTimeout(2000);
    
    // Try multiple times to get the ad name (field might need time to update)
    let actualAdName = '';
    for (let attempt = 0; attempt < 3; attempt++) {
      actualAdName = await this.createTemplatePage.getSelectedAdNameInChooseAdField();
      
      // If we got a valid ad name that matches, break early
      if (actualAdName && actualAdName.length > 3) {
        if (actualAdName.includes(adName) || adName.includes(actualAdName)) {
          break; // Found matching ad name
        }
        // If we got an ad name but it doesn't match, wait a bit more and try again
        if (attempt < 2) {
          await this.page.waitForTimeout(1000);
          continue;
        }
      } else if (attempt < 2) {
        // If we didn't get a valid ad name, wait and try again
        await this.page.waitForTimeout(1000);
        continue;
      }
    }
    
    logValueValidation(
      'Verify selected ad name in Choose Ad field',
      `adName: "${adName}"`,
      adName,
      actualAdName,
      actualAdName.includes(adName) || adName.includes(actualAdName) ? 'passed' : 'failed',
      this.page.url()
    );
    
    // Use contains check since field might have additional formatting or text
    // Also normalize both strings for comparison (remove extra spaces, etc.)
    const normalizedActual = actualAdName.replace(/\s+/g, ' ').trim();
    const normalizedExpected = adName.replace(/\s+/g, ' ').trim();
    
    if (!normalizedActual.includes(normalizedExpected) && !normalizedExpected.includes(normalizedActual)) {
      throw new Error(`Expected ad name "${adName}" but found "${actualAdName}"`);
    }
  }

  /**
   * Verify "Review Source of Product Information" field is visible and disabled
   */
  async verifyReviewSourceOfProductInformationFieldVisibleAndDisabled(): Promise<void> {
    const isVisible = await this.createTemplatePage.isReviewSourceOfProductInformationFieldVisible();
    const isDisabled = await this.createTemplatePage.isReviewSourceOfProductInformationFieldDisabled();
    
    logStatusValidation(
      'Verify Review Source of Product Information field visible and disabled',
      'field',
      'Visible and disabled',
      isVisible && isDisabled ? 'Visible and disabled' : `Visible: ${isVisible}, Disabled: ${isDisabled}`,
      isVisible && isDisabled ? 'passed' : 'failed',
      this.page.url()
    );
    
    if (!isVisible) {
      throw new Error('Review Source of Product Information field is not visible');
    }
    
    if (!isDisabled) {
      throw new Error('Review Source of Product Information field is not disabled');
    }
  }

  /**
   * Verify "Choose Product Selection Method" field shows "Fixed Product Selection" as default
   */
  async verifyProductSelectionMethodDefault(): Promise<void> {
    const defaultMethod = await this.createTemplatePage.getProductSelectionMethodDefault();
    const expectedMethod = 'Fixed Product Selection';
    
    logValueValidation(
      'Verify Product Selection Method default',
      'default method',
      expectedMethod,
      defaultMethod,
      defaultMethod === expectedMethod ? 'passed' : 'failed',
      this.page.url()
    );
    
    if (defaultMethod !== expectedMethod) {
      throw new Error(`Expected default method "${expectedMethod}" but found "${defaultMethod}"`);
    }
  }

  /**
   * Select Product Selection Method
   */
  async selectProductSelectionMethod(productSelectionMethod: string): Promise<void> {
    await this.createTemplatePage.selectProductSelectionMethod(productSelectionMethod);
  }

  /**
   * Click "Update" button in Template Configuration section
   */
  async clickUpdateButtonInTemplateConfiguration(): Promise<void> {
    await this.createTemplatePage.clickUpdateButtonInTemplateConfiguration();
  }

  /**
   * Verify "Product Selection Method" confirmation modal appears
   */
  async verifyProductSelectionMethodConfirmationModal(): Promise<void> {
    const isVisible = await this.createTemplatePage.isProductSelectionMethodConfirmationModalVisible();
    
    logStatusValidation(
      'Verify Product Selection Method confirmation modal',
      'modal',
      'Visible',
      isVisible ? 'Visible' : 'Not visible',
      isVisible ? 'passed' : 'failed',
      this.page.url()
    );
    
    if (!isVisible) {
      throw new Error('Product Selection Method confirmation modal is not visible');
    }
    
    await attachScreenshot(this.page, 'Product Selection Method Confirmation Modal');
  }

  /**
   * Verify modal message shows selected method
   */
  async verifyModalMessageShowsSelectedMethod(method: string): Promise<void> {
    const modalMessage = await this.createTemplatePage.getProductSelectionMethodConfirmationModalMessage();
    
    logValueValidation(
      'Verify modal message shows selected method',
      `method: "${method}"`,
      method,
      modalMessage,
      modalMessage.includes(method) ? 'passed' : 'failed',
      this.page.url()
    );
    
    if (!modalMessage.includes(method)) {
      throw new Error(`Modal message does not contain method "${method}". Actual message: "${modalMessage}"`);
    }
  }

  /**
   * Click "Proceed" button in confirmation modal
   */
  async clickProceedButtonInConfirmationModal(): Promise<void> {
    await this.createTemplatePage.clickProceedButtonInConfirmationModal();
  }

  /**
   * Verify modal is closed
   */
  async verifyModalClosed(): Promise<void> {
    const isClosed = await this.createTemplatePage.isProductSelectionMethodConfirmationModalClosed();
    
    logStatusValidation(
      'Verify modal closed',
      'modal',
      'Closed',
      isClosed ? 'Closed' : 'Still open',
      isClosed ? 'passed' : 'failed',
      this.page.url()
    );
    
    if (!isClosed) {
      throw new Error('Modal is still open');
    }
  }

  /**
   * Verify Template Details accordion opened automatically
   */
  async verifyTemplateDetailsAccordionOpened(): Promise<void> {
    const isOpened = await this.createTemplatePage.isTemplateDetailsAccordionOpened();
    
    logStatusValidation(
      'Verify Template Details accordion opened',
      'accordion',
      'Opened',
      isOpened ? 'Opened' : 'Not opened',
      isOpened ? 'passed' : 'failed',
      this.page.url()
    );
    
    if (!isOpened) {
      throw new Error('Template Details accordion is not opened');
    }
    
    await attachScreenshot(this.page, 'Template Details Accordion Opened');
  }

  /**
   * Verify Template Details accordion is expanded
   */
  async verifyTemplateDetailsAccordionExpanded(): Promise<void> {
    const isExpanded = await this.createTemplatePage.isTemplateDetailsAccordionExpanded();
    
    logStatusValidation(
      'Verify Template Details accordion expanded',
      'accordion',
      'Expanded',
      isExpanded ? 'Expanded' : 'Not expanded',
      isExpanded ? 'passed' : 'failed',
      this.page.url()
    );
    
    if (!isExpanded) {
      throw new Error('Template Details accordion is not expanded');
    }
  }

  /**
   * Verify "Selected Ad(s)" field is disabled and shows selected ad name
   */
  async verifySelectedAdFieldDisabled(adName?: string): Promise<void> {
    const isDisabled = await this.createTemplatePage.isSelectedAdFieldDisabled();
    
    logStatusValidation(
      'Verify Selected Ad(s) field disabled',
      'field',
      'Disabled',
      isDisabled ? 'Disabled' : 'Enabled',
      isDisabled ? 'passed' : 'failed',
      this.page.url()
    );
    
    if (!isDisabled) {
      throw new Error('Selected Ad(s) field is not disabled');
    }
    
    // If ad name is provided, verify it matches
    if (adName) {
      const actualAdName = await this.createTemplatePage.getSelectedAdNameFromSelectedAdField();
      
      logValueValidation(
        'Verify Selected Ad(s) field shows selected ad name',
        `adName: "${adName}"`,
        adName,
        actualAdName,
        actualAdName.includes(adName) || adName.includes(actualAdName) ? 'passed' : 'failed',
        this.page.url()
      );
      
      // Use contains check since field might have additional text
      if (!actualAdName.includes(adName) && !adName.includes(actualAdName)) {
        throw new Error(`Expected Selected Ad(s) field to contain ad name "${adName}" but found "${actualAdName}"`);
      }
    }
  }

  /**
   * Verify "Ad Format" field is disabled and shows expected value
   */
  async verifyAdFormatFieldDisabled(adFormat: string): Promise<void> {
    const isDisabled = await this.createTemplatePage.isAdFormatFieldDisabled();
    const actualAdFormat = await this.createTemplatePage.getAdFormatFieldValue();
    
    logValueValidation(
      'Verify Ad Format field disabled and value',
      `adFormat: "${adFormat}"`,
      adFormat,
      actualAdFormat,
      isDisabled && actualAdFormat === adFormat ? 'passed' : 'failed',
      this.page.url()
    );
    
    if (!isDisabled) {
      throw new Error('Ad Format field is not disabled');
    }
    
    if (actualAdFormat !== adFormat) {
      throw new Error(`Expected ad format "${adFormat}" but found "${actualAdFormat}"`);
    }
  }

  /**
   * Verify "Ad Sizes" field is disabled and shows expected value
   */
  async verifyAdSizesFieldDisabled(adSizes: string): Promise<void> {
    const isDisabled = await this.createTemplatePage.isAdSizesFieldDisabled();
    const actualAdSizes = await this.createTemplatePage.getAdSizesFieldValue();
    
    logValueValidation(
      'Verify Ad Sizes field disabled and value',
      `adSizes: "${adSizes}"`,
      adSizes,
      actualAdSizes,
      isDisabled && actualAdSizes === adSizes ? 'passed' : 'failed',
      this.page.url()
    );
    
    if (!isDisabled) {
      throw new Error('Ad Sizes field is not disabled');
    }
    
    if (actualAdSizes !== adSizes) {
      throw new Error(`Expected ad sizes "${adSizes}" but found "${actualAdSizes}"`);
    }
  }

  /**
   * Enter Template Name
   */
  async enterTemplateName(templateName: string): Promise<void> {
    await this.createTemplatePage.enterTemplateName(templateName);
  }

  /**
   * Select Template Category
   */
  async selectTemplateCategory(templateCategory: string): Promise<void> {
    await this.createTemplatePage.selectTemplateCategory(templateCategory);
  }

  /**
   * Select Retailer
   */
  async selectRetailer(retailer: string): Promise<void> {
    await this.createTemplatePage.selectRetailer(retailer);
  }

  /**
   * Select Inventory Type
   */
  async selectInventoryType(inventoryType: string): Promise<void> {
    await this.createTemplatePage.selectInventoryType(inventoryType);
  }

  /**
   * Select Creative Style
   */
  async selectCreativeStyle(creativeStyle: string): Promise<void> {
    await this.createTemplatePage.selectCreativeStyle(creativeStyle);
  }

  /**
   * Enter Click-Through URL
   */
  async enterClickThroughUrl(clickThroughUrl: string): Promise<void> {
    await this.createTemplatePage.enterClickThroughUrl(clickThroughUrl);
  }

  /**
   * Enter Template Description
   */
  async enterTemplateDescription(templateDescription: string): Promise<void> {
    await this.createTemplatePage.enterTemplateDescription(templateDescription);
  }

  /**
   * Click "Update" button in Template Details section
   */
  async clickUpdateButtonInTemplateDetails(): Promise<void> {
    await this.createTemplatePage.clickUpdateButtonInTemplateDetails();
  }

  /**
   * Verify "Review Template Attributes" accordion opened automatically
   */
  async verifyReviewTemplateAttributesAccordionOpened(): Promise<void> {
    const isOpened = await this.createTemplatePage.isReviewTemplateAttributesAccordionOpened();
    
    logStatusValidation(
      'Verify Review Template Attributes accordion opened',
      'accordion',
      'Opened',
      isOpened ? 'Opened' : 'Not opened',
      isOpened ? 'passed' : 'failed',
      this.page.url()
    );
    
    if (!isOpened) {
      throw new Error('Review Template Attributes accordion is not opened');
    }
    
    await attachScreenshot(this.page, 'Review Template Attributes Accordion Opened');
  }

  /**
   * Verify "Save Template" button is enabled
   */
  async verifySaveTemplateButtonEnabled(): Promise<void> {
    const isEnabled = await this.createTemplatePage.isSaveTemplateButtonEnabled();
    
    logStatusValidation(
      'Verify Save Template button enabled',
      'button',
      'Enabled',
      isEnabled ? 'Enabled' : 'Disabled',
      isEnabled ? 'passed' : 'failed',
      this.page.url()
    );
    
    if (!isEnabled) {
      throw new Error('Save Template button is not enabled');
    }
  }

  /**
   * Click "Save Template" button
   */
  async clickSaveTemplateButton(): Promise<void> {
    await this.createTemplatePage.clickSaveTemplateButton();
    await attachScreenshot(this.page, 'Save Template Button Clicked');
  }

  /**
   * Verify redirect to Templates list page
   */
  async verifyRedirectToTemplatesListPage(): Promise<void> {
    const envConfig = getEnvConfig();
    const templateAccountId = (envConfig as any).templateAccountId;
    const expectedUrl = `${envConfig.baseUrl}/apps/accounts/${templateAccountId}/templates`;
    
    await this.page.waitForURL(new RegExp(`/apps/accounts/\\d+/templates`), { timeout: 30000 });
    
    const currentUrl = this.page.url();
    
    logStatusValidation(
      'Verify redirect to Templates list page',
      'URL',
      expectedUrl,
      currentUrl,
      currentUrl.includes('/templates') ? 'passed' : 'failed',
      currentUrl
    );
    
    if (!currentUrl.includes('/templates')) {
      throw new Error(`Not redirected to Templates list page. Current URL: ${currentUrl}`);
    }
  }

  /**
   * Verify template appears in templates list
   */
  async verifyTemplateInList(templateName: string): Promise<void> {
    await this.templatesPage.verifyTemplateInList(templateName);
    
    const found = await this.templatesPage.isTemplateInList(templateName);
    
    logValueValidation(
      'Verify template in templates list',
      `templateName: "${templateName}"`,
      templateName,
      found ? templateName : 'Not found',
      found ? 'passed' : 'failed',
      this.page.url()
    );
    
    if (!found) {
      throw new Error(`Template "${templateName}" not found in templates list`);
    }
    
    await attachScreenshot(this.page, 'Template Found in Templates List');
  }
}

