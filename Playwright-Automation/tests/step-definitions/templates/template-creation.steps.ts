/**
 * ============================================================================
 * TEMPLATE CREATION STEP DEFINITIONS
 * ============================================================================
 * Step definitions for Template Creation scenarios.
 * ============================================================================
 */

import { Given, When, Then } from '@cucumber/cucumber';
import { Page } from 'playwright';
import { TemplateCreationActions } from '../../actions/templates/template-creation.actions';
import {
  getTemplateCreationTestData,
  generateUniqueTemplateName,
} from '../../../config/test-data/template-creation';

// Extend Cucumber World to store TemplateCreationActions instance
declare module '@cucumber/cucumber' {
  interface World {
    page: Page;
    templateCreationActions?: TemplateCreationActions;
    templateName?: string; // Store generated template name for verification
    adName?: string; // Store ad name for verification
  }
}

/**
 * Get or create TemplateCreationActions instance
 * Reuses instance from World if exists, otherwise creates new one
 */
function getTemplateCreationActions(world: any): TemplateCreationActions {
  if (!world.page) {
    throw new Error('Page is not available in world context');
  }
  if (!world.templateCreationActions) {
    world.templateCreationActions = new TemplateCreationActions(world.page);
  }
  return world.templateCreationActions;
}

// Navigation steps
// Note: "I navigate to Template Account" step is defined in step-definitions/common/navigation.steps.ts

When('I navigate to Templates page', { timeout: 60000 }, async function () {
  // Check if we're using existing authentication state
  if (this.skipLogin) {
    const currentUrl = this.page.url();
    // Check if we're already on Templates page
    if (currentUrl.includes('/templates')) {
      console.log('⏭️ Skipping Templates page navigation - already on Templates page');
      console.log(`📍 Current URL: ${currentUrl}`);
      return; // Already on target page
    }
  }

  // Normal flow: Navigate to Templates page
  const actions = getTemplateCreationActions(this);
  await actions.navigateToTemplatesPage();
});

/**
 * Navigate to template creation page
 * This navigates to Templates page and clicks "Create DaVinci Commerce Template" button
 * 
 * AUTHENTICATION STATE MANAGEMENT:
 * - Checks skipLogin flag set by Before hook
 * - If skipLogin is true and already on template creation page, skips navigation
 * - If skipLogin is false, performs normal navigation
 */
Given('I navigate to template creation page', { timeout: 60000 }, async function () {
  // Check if we're using existing authentication state
  if (this.skipLogin) {
    const currentUrl = this.page.url();
    // Check if we're already on template creation page
    if (currentUrl.includes('/templates/new')) {
      console.log('⏭️ Skipping template creation page navigation - already on template creation page');
      console.log(`📍 Current URL: ${currentUrl}`);
      return; // Already on target page
    }
    // If we're on Templates list page, just click Create button
    if (currentUrl.includes('/templates') && !currentUrl.includes('/new')) {
      console.log('⏭️ Already on Templates page - clicking Create button');
      const actions = getTemplateCreationActions(this);
      await actions.clickCreateDaVinciCommerceTemplateButton();
      return;
    }
  }

  // Normal flow: Navigate to Templates page, then click Create button
  const actions = getTemplateCreationActions(this);
  await actions.navigateToTemplatesPage();
  await actions.clickCreateDaVinciCommerceTemplateButton();
});

/**
 * Navigate to Templates list page
 * This is the same as navigating to Templates page
 * 
 * AUTHENTICATION STATE MANAGEMENT:
 * - Checks skipLogin flag set by Before hook
 * - If skipLogin is true and already on Templates list page, skips navigation
 * - If skipLogin is false, performs normal navigation
 */
Given('I navigate to Templates list page', { timeout: 60000 }, async function () {
  // Check if we're using existing authentication state
  if (this.skipLogin) {
    const currentUrl = this.page.url();
    // Check if we're already on Templates list page
    if (currentUrl.includes('/templates') && !currentUrl.includes('/new')) {
      console.log('⏭️ Skipping Templates list page navigation - already on Templates list page');
      console.log(`📍 Current URL: ${currentUrl}`);
      return; // Already on target page
    }
  }

  // Normal flow: Navigate to Templates page
  const actions = getTemplateCreationActions(this);
  await actions.navigateToTemplatesPage();
});

// Template Creation Page steps
When('I click "Create DaVinci Commerce Template" button', { timeout: 60000 }, async function () {
  const actions = getTemplateCreationActions(this);
  await actions.clickCreateDaVinciCommerceTemplateButton();
});

Then('Template Configuration accordion should be open by default', { timeout: 60000 }, async function () {
  const actions = getTemplateCreationActions(this);
  await actions.verifyTemplateConfigurationAccordionOpen();
});

When('I click on "Choose Ad" field', { timeout: 60000 }, async function () {
  const actions = getTemplateCreationActions(this);
  await actions.clickChooseAdField();
});

Then('"Select Ad" modal should be displayed', { timeout: 60000 }, async function () {
  const actions = getTemplateCreationActions(this);
  await actions.verifySelectAdModalDisplayed();
});

When('I enter ad name {string} in "Search Ads" input field', { timeout: 60000 }, async function (adNameParam: string) {
  // Get test data for current environment (ignore placeholder from Examples table)
  // Pass page URL to detect environment from URL
  const testData = getTemplateCreationTestData(undefined, 'example1', undefined, this.page.url());
  const actualAdName = testData.adName;
  
  // Store ad name for later use
  this.adName = actualAdName;
  
  console.log(`🔍 Using actual ad name from test data: "${actualAdName}" (ignoring placeholder: "${adNameParam}")`);
  console.log(`🌐 Current page URL: ${this.page.url()}`);
  
  const actions = getTemplateCreationActions(this);
  await actions.enterAdNameInSearchField(actualAdName);
});

When('ad {string} appears in search results table', { timeout: 60000 }, async function (_adNameParam: string) {
  // Use actual ad name from World object (set in previous step)
  const actualAdName = this.adName;
  if (!actualAdName) {
    throw new Error('Ad name not found in World object. Make sure it was set in previous step.');
  }
  
  const actions = getTemplateCreationActions(this);
  await actions.verifyAdAppearsInSearchResults(actualAdName);
});

When('I click radio button next to ad {string}', { timeout: 60000 }, async function (_adNameParam: string) {
  // Use actual ad name from World object
  const actualAdName = this.adName;
  if (!actualAdName) {
    throw new Error('Ad name not found in World object.');
  }
  
  const actions = getTemplateCreationActions(this);
  await actions.clickRadioButtonNextToAd(actualAdName);
});

When('I click "Ok" button in "Select Ad" modal', { timeout: 60000 }, async function () {
  const actions = getTemplateCreationActions(this);
  await actions.clickOkButtonInSelectAdModal();
});

When('I handle "Change Template Ad" warning dialog if it appears', { timeout: 60000 }, async function () {
  const actions = getTemplateCreationActions(this);
  await actions.handleChangeTemplateAdWarningDialogIfAppears();
});

Then('"Select Ad" modal should close', { timeout: 60000 }, async function () {
  const actions = getTemplateCreationActions(this);
  await actions.verifySelectAdModalClosed();
});

Then('selected ad name {string} should appear in "Choose Ad" field', { timeout: 60000 }, async function (_adNameParam: string) {
  // Use actual ad name from World object
  const actualAdName = this.adName;
  if (!actualAdName) {
    throw new Error('Ad name not found in World object.');
  }
  
  const actions = getTemplateCreationActions(this);
  await actions.verifySelectedAdNameInChooseAdField(actualAdName);
});

Then('"Review Source of Product Information" field should be visible and disabled', { timeout: 60000 }, async function () {
  const actions = getTemplateCreationActions(this);
  await actions.verifyReviewSourceOfProductInformationFieldVisibleAndDisabled();
});

Then('"Choose Product Selection Method" field should show "Fixed Product Selection" as default', { timeout: 60000 }, async function () {
  const actions = getTemplateCreationActions(this);
  await actions.verifyProductSelectionMethodDefault();
});

When('I select Product Selection Method {string}', { timeout: 60000 }, async function (_productSelectionMethodParam: string) {
  // Get test data for current environment (ignore placeholder from Examples table)
  const testData = getTemplateCreationTestData(undefined, 'example1', undefined, this.page.url());
  const actualProductSelectionMethod = testData.productSelectionMethod;
  
  console.log(`🔍 Using actual product selection method from test data: "${actualProductSelectionMethod}"`);
  
  const actions = getTemplateCreationActions(this);
  await actions.selectProductSelectionMethod(actualProductSelectionMethod);
});

When('I click "Update" button in Template Configuration section', { timeout: 60000 }, async function () {
  const actions = getTemplateCreationActions(this);
  await actions.clickUpdateButtonInTemplateConfiguration();
});

Then('"Product Selection Method" confirmation modal should appear', { timeout: 60000 }, async function () {
  const actions = getTemplateCreationActions(this);
  await actions.verifyProductSelectionMethodConfirmationModal();
});

Then('modal message should show selected method {string}', { timeout: 60000 }, async function (_methodParam: string) {
  // Get test data for current environment
  const testData = getTemplateCreationTestData();
  const actualMethod = testData.productSelectionMethod;
  
  const actions = getTemplateCreationActions(this);
  await actions.verifyModalMessageShowsSelectedMethod(actualMethod);
});

When('I click "Proceed" button in confirmation modal', { timeout: 60000 }, async function () {
  const actions = getTemplateCreationActions(this);
  await actions.clickProceedButtonInConfirmationModal();
});

Then('modal should close', { timeout: 60000 }, async function () {
  const actions = getTemplateCreationActions(this);
  await actions.verifyModalClosed();
});

Then('Template Details accordion should open automatically', { timeout: 60000 }, async function () {
  const actions = getTemplateCreationActions(this);
  await actions.verifyTemplateDetailsAccordionOpened();
});

Then('Template Details accordion should be expanded', { timeout: 60000 }, async function () {
  const actions = getTemplateCreationActions(this);
  await actions.verifyTemplateDetailsAccordionExpanded();
});

// Match with Then keyword (Cucumber matches And steps that come after Then with Then)
// Use regex to match the step exactly - escape parentheses in regex
Then(/^"Selected Ad\(s\)" field should be disabled and show selected ad name$/, { timeout: 60000 }, async function () {
  // Use actual ad name from World object
  const actualAdName = this.adName;
  if (!actualAdName) {
    throw new Error('Ad name not found in World object. Make sure it was set in previous step.');
  }
  
  const actions = getTemplateCreationActions(this);
  await actions.verifySelectedAdFieldDisabled(actualAdName);
});

Then('"Ad Format" field should be disabled and show {string}', { timeout: 60000 }, async function (_adFormatParam: string) {
  // Get test data for current environment
  const testData = getTemplateCreationTestData();
  const actualAdFormat = testData.adFormat || '';
  
  if (!actualAdFormat) {
    throw new Error('Ad Format not found in test data. Please add adFormat to test data.');
  }
  
  const actions = getTemplateCreationActions(this);
  await actions.verifyAdFormatFieldDisabled(actualAdFormat);
});

Then('"Ad Sizes" field should be disabled and show {string}', { timeout: 60000 }, async function (_adSizesParam: string) {
  // Get test data for current environment
  const testData = getTemplateCreationTestData();
  const actualAdSizes = testData.adSizes || '';
  
  if (!actualAdSizes) {
    throw new Error('Ad Sizes not found in test data. Please add adSizes to test data.');
  }
  
  const actions = getTemplateCreationActions(this);
  await actions.verifyAdSizesFieldDisabled(actualAdSizes);
});

When('I enter Template Name {string} in Template Details section', { timeout: 60000 }, async function (_templateNameParam: string) {
  // Get test data for current environment
  const testData = getTemplateCreationTestData();
  
  // Generate unique template name dynamically
  const uniqueTemplateName = generateUniqueTemplateName(testData.templateNamePrefix);
  
  // Store in World object for later use
  this.templateName = uniqueTemplateName;
  
  console.log(`📝 Generated unique template name: ${uniqueTemplateName}`);
  
  // Use the generated name
  const actions = getTemplateCreationActions(this);
  await actions.enterTemplateName(uniqueTemplateName);
});

When('I select Template Category {string}', { timeout: 60000 }, async function (_templateCategoryParam: string) {
  // Get test data for current environment
  const testData = getTemplateCreationTestData(undefined, 'example1', undefined, this.page.url());
  // templateCategory is an array - get first value
  const templateCategoryArray = testData.templateCategory || [];
  const actualTemplateCategory = templateCategoryArray[0] || '';
  
  if (!actualTemplateCategory) {
    throw new Error('Template Category not found in test data. Please add templateCategory to test data.');
  }
  
  const actions = getTemplateCreationActions(this);
  await actions.selectTemplateCategory(actualTemplateCategory);
});

When('I select Retailer {string}', { timeout: 60000 }, async function (_retailerParam: string) {
  // Get test data for current environment
  const testData = getTemplateCreationTestData();
  const actualRetailer = testData.retailer || '';
  
  if (!actualRetailer) {
    throw new Error('Retailer not found in test data. Please add retailer to test data.');
  }
  
  const actions = getTemplateCreationActions(this);
  await actions.selectRetailer(actualRetailer);
});

When('I select Inventory Type {string}', { timeout: 60000 }, async function (_inventoryTypeParam: string) {
  // Get test data for current environment
  const testData = getTemplateCreationTestData();
  const actualInventoryType = testData.inventoryType || '';
  
  if (!actualInventoryType) {
    throw new Error('Inventory Type not found in test data. Please add inventoryType to test data.');
  }
  
  const actions = getTemplateCreationActions(this);
  await actions.selectInventoryType(actualInventoryType);
});

When('I select Creative Style {string}', { timeout: 60000 }, async function (_creativeStyleParam: string) {
  // Get test data for current environment
  const testData = getTemplateCreationTestData();
  const actualCreativeStyle = testData.creativeStyle || '';
  
  if (!actualCreativeStyle) {
    throw new Error('Creative Style not found in test data. Please add creativeStyle to test data.');
  }
  
  const actions = getTemplateCreationActions(this);
  await actions.selectCreativeStyle(actualCreativeStyle);
});

When('I enter Click-Through URL {string}', { timeout: 60000 }, async function (_clickThroughUrlParam: string) {
  // Get test data for current environment
  const testData = getTemplateCreationTestData();
  const actualClickThroughUrl = testData.clickThroughUrl || '';
  
  if (!actualClickThroughUrl) {
    throw new Error('Click-Through URL not found in test data. Please add clickThroughUrl to test data.');
  }
  
  const actions = getTemplateCreationActions(this);
  await actions.enterClickThroughUrl(actualClickThroughUrl);
});

When('I enter Template Description {string}', { timeout: 60000 }, async function (_templateDescriptionParam: string) {
  // Get test data for current environment (optional field)
  const testData = getTemplateCreationTestData();
  const actualTemplateDescription = testData.templateDescription || '';
  
  // Template Description is optional, so only enter if provided
  if (actualTemplateDescription) {
    const actions = getTemplateCreationActions(this);
    await actions.enterTemplateDescription(actualTemplateDescription);
  } else {
    console.log('ℹ️ Template Description not provided in test data - skipping (optional field)');
  }
});

When('I click "Update" button in Template Details section', { timeout: 60000 }, async function () {
  const actions = getTemplateCreationActions(this);
  await actions.clickUpdateButtonInTemplateDetails();
});

Then('"Review Template Attributes" accordion should open automatically', { timeout: 60000 }, async function () {
  const actions = getTemplateCreationActions(this);
  await actions.verifyReviewTemplateAttributesAccordionOpened();
});

Then('"Save Template" button should become enabled', { timeout: 60000 }, async function () {
  const actions = getTemplateCreationActions(this);
  await actions.verifySaveTemplateButtonEnabled();
});

When('I click "Save Template" button', { timeout: 60000 }, async function () {
  const actions = getTemplateCreationActions(this);
  await actions.clickSaveTemplateButton();
});

Then('I should be redirected to Templates list page', { timeout: 60000 }, async function () {
  const actions = getTemplateCreationActions(this);
  await actions.verifyRedirectToTemplatesListPage();
});

Then('created template {string} should appear in templates list', { timeout: 60000 }, async function (_expectedTemplateName: string) {
  // Use the stored template name from World object
  const actualTemplateName = this.templateName;
  
  if (!actualTemplateName) {
    throw new Error(
      'Template name not found in World object. Make sure it was generated in previous step.'
    );
  }
  
  console.log(`🔍 Verifying template: ${actualTemplateName}`);
  
  const actions = getTemplateCreationActions(this);
  await actions.verifyTemplateInList(actualTemplateName);
});

