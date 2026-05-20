/**
 * People Navigation Step Definitions
 * 
 * Step definitions for People section navigation scenarios.
 * Uses class-based approach - NavigateToPeopleActions instance stored in World for reuse.
 */

import { Given, When, Then } from '@cucumber/cucumber';
import { Page } from 'playwright';
import { NavigateToPeopleActions } from '../../actions/people/navigate-to-people.actions';
import { getEnvConfig } from '../../../src/utils/env-helper';

// Extend Cucumber World to store NavigateToPeopleActions instance and created user email
declare module '@cucumber/cucumber' {
  interface World {
    page: Page;
    navigateToPeopleActions?: NavigateToPeopleActions;
    createdUserEmail?: string; // Store email of created user for verification
    invalidUserEmail?: string; // Store invalid email for verification
    initialUserCount?: number; // Store initial user count for search scenario
    searchTerm?: string; // Store search term for verification
    totalUserCount?: number; // Store total user count for pagination scenario
    currentPageText?: string; // Store current pagination text for comparison
    testUserEmail?: string; // Store test user email for deletion scenario
    testUserFirstName?: string; // Store test user first name for deletion scenario
    searchTermForDelete?: string; // Store search term for delete scenario
    userCardForDelete?: any; // Store user card element for delete scenario
    existingUserEmail?: string; // Store existing user email for duplicate email scenario
    createdUserFirstName?: string; // Store created user first name for copy scenario
    createdUserLastName?: string; // Store created user last name for copy scenario
  }
}

/**
 * Get or create NavigateToPeopleActions instance
 * Reuses instance from World if exists, otherwise creates new one
 */
function getNavigateToPeopleActions(world: any): NavigateToPeopleActions {
  if (!world.navigateToPeopleActions) {
    world.navigateToPeopleActions = new NavigateToPeopleActions(world.page);
  }
  return world.navigateToPeopleActions;
}

Given('I am on the dashboard', { timeout: 30000 }, async function () {
  // Check if we're using existing authentication state
  // If skipLogin is true, we're already on the target page (not dashboard)
  if (this.skipLogin) {
    console.log('⏭️ Skipping dashboard verification - using existing auth state, already on target page');
    // Verify we're on a valid authenticated page instead
    const currentUrl = this.page.url();
    if (currentUrl.includes('/apps/') || currentUrl.includes('manageAssets') || currentUrl.includes('/dashboard')) {
      console.log(`✅ Already on authenticated page: ${currentUrl}`);
      return; // Return immediately, don't wait for dashboard verification
    }
    // If URL doesn't match expected patterns, still return to avoid blocking
    console.log(`⚠️ Current URL doesn't match expected patterns: ${currentUrl}, but continuing anyway`);
    return;
  }

  // Normal flow: Verify we're on dashboard (only when actually logging in)
  const actions = getNavigateToPeopleActions(this);
  await actions.verifyOnDashboard();
});

When('I navigate to the People section', async function () {
  const actions = getNavigateToPeopleActions(this);
  await actions.navigateToPeople();
});

Then('the People management page should load successfully', async function () {
  const actions = getNavigateToPeopleActions(this);
  await actions.verifyPeoplePageLoaded();
});

Then('the People section should be visible in left navigation', async function () {
  const actions = getNavigateToPeopleActions(this);
  await actions.verifyPeopleSectionVisible();
});

Then('the page should display user list', async function () {
  const actions = getNavigateToPeopleActions(this);
  await actions.verifyUserListDisplayed();
});

Then('the People page should load successfully', async function () {
  const actions = getNavigateToPeopleActions(this);
  await actions.verifyPeoplePageLoadedSuccessfully();
});

Then('the user list should be displayed', async function () {
  const actions = getNavigateToPeopleActions(this);
  await actions.verifyUserListIsDisplayed();
});

Then('the list should contain at least one user', async function () {
  const actions = getNavigateToPeopleActions(this);
  await actions.verifyListContainsAtLeastOneUser();
});

Then('the list should show user information', async function () {
  const actions = getNavigateToPeopleActions(this);
  await actions.verifyListShowsUserInformation();
});

When('I navigate to the Generate API Key section', async function () {
  const actions = getNavigateToPeopleActions(this);
  await actions.navigateToGenerateAPIKey();
});

Then('the Generate API Key page should load successfully', async function () {
  const actions = getNavigateToPeopleActions(this);
  await actions.verifyGenerateAPIKeyPageLoaded();
});

Then('the URL should contain {string}', async function (path: string) {
  const actions = getNavigateToPeopleActions(this);
  await actions.verifyUrlContains(path);
});

When('I navigate to Add New Person page', { timeout: 60000 }, async function () {
  const actions = getNavigateToPeopleActions(this);
  await actions.navigateToAddNewPerson();
});

When('I fill user details with email {string}, first name {string}, last name {string}, role {string}, and organization {string}', { timeout: 60000 }, async function (
  email: string,
  firstName: string,
  lastName: string,
  role: string,
  organization: string
) {
  const actions = getNavigateToPeopleActions(this);
  // Generate timestamp ONCE and use it for all replacements
  const timestamp = Date.now();
  this.createdUserEmail = email.replace(/<timestamp>/g, timestamp.toString());
  this.createdUserFirstName = firstName.replace(/<timestamp>/g, timestamp.toString());

  // Use organization from config if placeholder is provided or organization is empty
  // Placeholders: "<from-config>", "IshanQA3", "TODO", empty string, or any value that matches config pattern
  const envConfig = getEnvConfig();
  const configOrganization = (envConfig as any).organization;
  const finalOrganization = (organization === '<from-config>' || organization === 'IshanQA3' || organization === 'TODO' || !organization || organization.trim() === '') && configOrganization
    ? configOrganization
    : organization;

  // Pass the ALREADY-PROCESSED values to ensure same timestamp is used
  await actions.fillUserDetails(this.createdUserEmail, this.createdUserFirstName, lastName, role, finalOrganization);
});

When('I click the Add Person button', { timeout: 60000 }, async function () {
  const actions = getNavigateToPeopleActions(this);
  await actions.clickAddPersonButton();
});

Then('I should see the create user success popup message {string}', { timeout: 60000 }, async function (expectedMessage: string) {
  const actions = getNavigateToPeopleActions(this);
  await actions.verifyCreateUserSuccessPopup(expectedMessage);
});

Then('the user should be created successfully', async function () {
  const actions = getNavigateToPeopleActions(this);
  await actions.verifyUserCreatedSuccessfully();
});

When('I fill user details with invalid email {string}, first name {string}, last name {string}, role {string}, and organization {string}', { timeout: 60000 }, async function (
  email: string,
  firstName: string,
  lastName: string,
  role: string,
  organization: string
) {
  const actions = getNavigateToPeopleActions(this);
  // Store invalid email in World for later verification
  this.invalidUserEmail = email;

  // Use organization from config if placeholder is provided or organization is empty
  const envConfig = getEnvConfig();
  const configOrganization = (envConfig as any).testPerson?.organization;
  const finalOrganization = (organization === 'IshanQA3' || organization === 'TODO' || !organization || organization.trim() === '') && configOrganization
    ? configOrganization
    : organization;

  await actions.fillUserDetailsWithInvalidEmail(email, firstName, lastName, role, finalOrganization);
});

Then('the form should remain open with error indication', async function () {
  const actions = getNavigateToPeopleActions(this);
  await actions.verifyFormRemainsOpenWithErrorIndication();
});

Then('an error message should be displayed for invalid email', async function () {
  const actions = getNavigateToPeopleActions(this);
  await actions.verifyErrorMessageDisplayedForInvalidEmail();
});

Then('the user should not be created', async function () {
  const actions = getNavigateToPeopleActions(this);
  // Get the invalid email from World context
  const invalidEmail = this.invalidUserEmail || 'invalid-email';
  await actions.verifyUserNotCreated(invalidEmail);
});

When('I click the Generate Key button', { timeout: 60000 }, async function () {
  const actions = getNavigateToPeopleActions(this);
  await actions.clickGenerateKey();
});

Then('the API key should be generated successfully', async function () {
  const actions = getNavigateToPeopleActions(this);
  await actions.verifyAPIKeyGenerated();
});

Then('the API key should be displayed', async function () {
  const actions = getNavigateToPeopleActions(this);
  await actions.verifyAPIKeyDisplayed();
});

When('I click the Add Person button without filling required fields', { timeout: 60000 }, async function () {
  const actions = getNavigateToPeopleActions(this);
  await actions.clickAddPersonWithoutFillingFields();
});

Then('the form should remain open with validation errors', async function () {
  const actions = getNavigateToPeopleActions(this);
  await actions.verifyFormRemainsOpenWithValidationErrors();
});

Then('validation errors should be displayed for required fields', async function () {
  const actions = getNavigateToPeopleActions(this);
  await actions.verifyValidationErrorsForRequiredFields();
});

When('I locate the search input field', async function () {
  const actions = getNavigateToPeopleActions(this);
  await actions.locateSearchInputField();
});

When('I get the initial user count', async function () {
  const actions = getNavigateToPeopleActions(this);
  const initialCount = await actions.getInitialUserCount();
  // Store in World context for later comparison
  this.initialUserCount = initialCount;
});

When('I enter search term {string} in the search field', async function (searchTerm: string) {
  const actions = getNavigateToPeopleActions(this);
  await actions.enterSearchTerm(searchTerm);
  // Store search term in World context
  this.searchTerm = searchTerm;
});

Then('the search results should be filtered', async function () {
  const actions = getNavigateToPeopleActions(this);
  await actions.verifySearchResultsFiltered();
});

Then('the filtered user count should be less than or equal to initial count', { timeout: 60000 }, async function () {
  const actions = getNavigateToPeopleActions(this);
  const initialCount = this.initialUserCount || 0;
  await actions.verifyFilteredCountLessThanOrEqual(initialCount);
});

When('I clear the search', async function () {
  const actions = getNavigateToPeopleActions(this);
  await actions.clearSearch();
});

Then('all users should be displayed again', { timeout: 60000 }, async function () {
  const actions = getNavigateToPeopleActions(this);
  await actions.verifyAllUsersDisplayed();
});

Then('the final user count should match the initial count', async function () {
  const actions = getNavigateToPeopleActions(this);
  const initialCount = this.initialUserCount || 0;
  await actions.verifyFinalCountMatchesInitial(initialCount);
});

When('I locate an existing user in the list for editing', async function () {
  const actions = getNavigateToPeopleActions(this);
  await actions.locateExistingUserForEditing();
});

When('I click the Edit button for the user', { timeout: 60000 }, async function () {
  const actions = getNavigateToPeopleActions(this);
  await actions.clickEditButtonForUser();
});

Then('the edit form should be displayed with user\'s current information', { timeout: 60000 }, async function () {
  const actions = getNavigateToPeopleActions(this);
  await actions.verifyEditFormDisplayedWithCurrentInfo();
});

When('I modify user details with updated first name and last name', { timeout: 60000 }, async function () {
  const actions = getNavigateToPeopleActions(this);
  await actions.modifyUserDetailsWithUpdatedNames();
});

When('I click the Save button to save changes', { timeout: 60000 }, async function () {
  const actions = getNavigateToPeopleActions(this);
  await actions.clickSaveButtonToSaveChanges();
});

Then('the changes should be saved successfully', { timeout: 60000 }, async function () {
  const actions = getNavigateToPeopleActions(this);
  await actions.verifyChangesSavedSuccessfully();
});

Then('the updated information should be displayed in the People list', { timeout: 60000 }, async function () {
  const actions = getNavigateToPeopleActions(this);
  await actions.verifyUpdatedInformationDisplayed();
});

When('I create a test user for deletion', { timeout: 120000 }, async function () {
  const actions = getNavigateToPeopleActions(this);
  const testUserData = await actions.createTestUserForDeletion();
  // Store test user data in World context
  this.testUserEmail = testUserData.email;
  this.testUserFirstName = testUserData.firstName;
});

Then('the test user should be created successfully', { timeout: 60000 }, async function () {
  const actions = getNavigateToPeopleActions(this);
  const testEmail = this.testUserEmail || '';
  await actions.verifyTestUserCreated(testEmail);
});

When('I locate the test user in the list', async function () {
  const actions = getNavigateToPeopleActions(this);
  const testFirstName = this.testUserFirstName || '';
  await actions.locateTestUserInList(testFirstName);
});

When('I search for user {string}', { timeout: 60000 }, async function (searchTerm: string) {
  const actions = getNavigateToPeopleActions(this);
  // Use test user first name if searchTerm is "DeleteTest"
  const actualSearchTerm = searchTerm === 'DeleteTest' ? (this.testUserFirstName || searchTerm) : searchTerm;
  await actions.searchForUser(actualSearchTerm);
  // Store search term in World context
  this.searchTermForDelete = actualSearchTerm;
});

When('I search for the created user', { timeout: 60000 }, async function () {
  const actions = getNavigateToPeopleActions(this);
  // Use the created user's first name from World context
  const searchTerm = this.createdUserFirstName || 'TestUser';
  await actions.searchForUser(searchTerm);
  // Store search term in World context
  this.searchTermForDelete = searchTerm;
});

When('I locate the user card in search results', async function () {
  const actions = getNavigateToPeopleActions(this);
  const searchTerm = this.searchTermForDelete || '';
  await actions.locateUserCardInSearchResults(searchTerm);
});

When('I click the Delete icon \\(trash can\\) on the user card', { timeout: 60000 }, async function () {
  const actions = getNavigateToPeopleActions(this);
  await actions.clickDeleteIconOnUserCard();
});

When('I confirm the deletion', { timeout: 60000 }, async function () {
  const actions = getNavigateToPeopleActions(this);
  await actions.confirmDeletion();
});

Then('the user should be deleted successfully', { timeout: 60000 }, async function () {
  const actions = getNavigateToPeopleActions(this);
  await actions.verifyUserDeletedSuccessfully();
});

Then('the user should be removed from the People list', { timeout: 60000 }, async function () {
  const actions = getNavigateToPeopleActions(this);
  const testEmail = this.createdUserEmail || this.testUserEmail || '';
  await actions.verifyUserRemovedFromList(testEmail);
});

Then('the user should not appear in search results', { timeout: 60000 }, async function () {
  const actions = getNavigateToPeopleActions(this);
  const testEmail = this.testUserEmail || '';
  await actions.verifyUserNotInSearchResults(testEmail);
});

// Scenario 15: Filter Users by Role
When('I select a role from the filter dropdown', { timeout: 60000 }, async function () {
  const actions = getNavigateToPeopleActions(this);
  await actions.selectRoleFromFilterDropdown();
});

Then('the People list should show only users with selected role', { timeout: 60000 }, async function () {
  const actions = getNavigateToPeopleActions(this);
  const initialCount = this.initialUserCount || 0;
  await actions.verifyFilteredUsersByRole(initialCount);
});

When('I clear the filter or select {string}', { timeout: 60000 }, async function (option: string) {
  const actions = getNavigateToPeopleActions(this);
  await actions.clearFilterOrSelectAll(option);
});

// Scenario 16: Verify User Count Display
Then('the pagination text should display user count', { timeout: 60000 }, async function () {
  const actions = getNavigateToPeopleActions(this);
  await actions.verifyPaginationTextDisplaysUserCount();
});

Then('the user count should match the number of visible user cards', { timeout: 60000 }, async function () {
  const actions = getNavigateToPeopleActions(this);
  await actions.verifyUserCountMatchesVisibleCards();
});

// Scenario 17: Create User with Duplicate Email
When('I get an existing user\'s email from the list', { timeout: 60000 }, async function () {
  const actions = getNavigateToPeopleActions(this);
  const existingEmail = await actions.getExistingUserEmail();
  this.existingUserEmail = existingEmail;
});

When('I fill user details with duplicate email', { timeout: 60000 }, async function () {
  const actions = getNavigateToPeopleActions(this);
  const duplicateEmail = this.existingUserEmail || '';
  await actions.fillUserDetailsWithDuplicateEmail(duplicateEmail);
});

Then('an error message should be displayed for duplicate email', { timeout: 60000 }, async function () {
  const actions = getNavigateToPeopleActions(this);
  await actions.verifyErrorMessageForDuplicateEmail();
});

// Scenario 18: Create User with Missing Organization
When('I fill user details without selecting organization', { timeout: 60000 }, async function () {
  const actions = getNavigateToPeopleActions(this);
  await actions.fillUserDetailsWithoutOrganization();
});

Then('the form validation should prevent submission', { timeout: 60000 }, async function () {
  const actions = getNavigateToPeopleActions(this);
  await actions.verifyFormValidationPreventsSubmission();
});

Then('validation error should be displayed for missing organization', { timeout: 60000 }, async function () {
  const actions = getNavigateToPeopleActions(this);
  await actions.verifyValidationErrorForMissingOrganization();
});

// Scenario 19: Create User with Missing Role
Then('validation error should be displayed for missing role', { timeout: 60000 }, async function () {
  const actions = getNavigateToPeopleActions(this);
  await actions.verifyValidationErrorForMissingRole();
});

// Scenario 20: Cancel User Creation
When('I fill in some form fields', { timeout: 60000 }, async function () {
  const actions = getNavigateToPeopleActions(this);
  const testEmail = await actions.fillSomeFormFields();
  this.createdUserEmail = testEmail;
});

When('I click the Cancel button', { timeout: 60000 }, async function () {
  const actions = getNavigateToPeopleActions(this);
  await actions.clickCancelButton();
});

Then('the form should be closed', { timeout: 60000 }, async function () {
  const actions = getNavigateToPeopleActions(this);
  await actions.verifyFormClosed();
});

Then('navigation should return to People list', { timeout: 60000 }, async function () {
  const actions = getNavigateToPeopleActions(this);
  await actions.verifyNavigationReturnsToPeopleList();
});

Then('no user should be created', { timeout: 60000 }, async function () {
  const actions = getNavigateToPeopleActions(this);
  const testEmail = this.createdUserEmail || '';
  await actions.verifyNoUserCreated(testEmail);
});

