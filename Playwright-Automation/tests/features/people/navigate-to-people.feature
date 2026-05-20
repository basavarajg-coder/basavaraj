@allure.epic.User_Management
@allure.feature.People_Section
Feature: People Section Management
  As an admin user
  I want to navigate to the People section
  So that I can manage user profiles and access

  Background:
    Given I navigate to the login page
    When I enter valid email
    And I enter valid password
    And I click the Sign In button
    Then I should be redirected to the dashboard

  @allure.severity.critical
  @allure.owner.QA_Team
  @sequential @login @people @critical @sanity
  Scenario: Navigate to People Section
    Given I am on the dashboard
    When I navigate to the People section
    Then the People management page should load successfully
    And the People section should be visible in left navigation
    And the page should display user list

  @allure.severity.normal
  @sequential @login @people @sanity
  Scenario: View People List
    Given I am on the dashboard
    When I navigate to the People section
    Then the People page should load successfully
    And the user list should be displayed
    And the list should contain at least one user
    And the list should show user information

  @allure.severity.normal
  @sequential @login @people @sanity
  Scenario: Navigate to Generate API Key Section
    Given I am on the dashboard
    When I navigate to the Generate API Key section
    Then the Generate API Key page should load successfully
    And the URL should contain "/people/generatekey"

  @allure.severity.critical
  @allure.owner.QA_Team
  @sequential @login @people @critical
  Scenario Outline: Create New User with different roles
    Given I am on the dashboard
    When I navigate to the People section
    And I navigate to Add New Person page
    And I fill user details with email "vivekkumar.jha+testuser_<timestamp>@jivox.com", first name "TestUser<timestamp>", last name "TestLastName", role "<role>", and organization "<from-config>"
    And I click the Add Person button
    Then I should see the create user success popup message "Person created successfully"
    And the user should be created successfully
    When I search for the created user
    And I locate the user card in search results
    And I click the Delete icon (trash can) on the user card
    And I confirm the deletion
    Then the user should be deleted successfully
    And the user should be removed from the People list
    
    Examples:
      | role                    |
      | Retail admin            |
      | Admin                   |
      | Advertiser              |
      | Analyst                 |
      | Campaign Builder        |
      | Clone-User              |
      | Creative Designer       |
      | Member                  |
      | API-Role                |
      | Retail admin, Admin     |
      | Admin, Advertiser      |
      | Analyst, Campaign Builder|
      | API-Role, Admin         |

  @allure.severity.normal
  @sequential @login @people @negative @sanity
  Scenario: Create User with Invalid Email
    Given I am on the dashboard
    When I navigate to the People section
    And I navigate to Add New Person page
    And I fill user details with invalid email "invalid-email", first name "TestUser", last name "TestLastName", role "Retail admin", and organization "<from-config>"
    And I click the Add Person button
    Then the form should remain open with error indication
    And an error message should be displayed for invalid email
    And the user should not be created

  @allure.severity.normal
  @sequential @login @people @sanity
  Scenario: Generate API Key
    Given I am on the dashboard
    When I navigate to the Generate API Key section
    And I click the Generate Key button
    Then the API key should be generated successfully
    And the API key should be displayed

  @allure.severity.normal
  @sequential @login @people @negative @sanity
  Scenario: Create User with Missing Required Fields
    Given I am on the dashboard
    When I navigate to the People section
    And I navigate to Add New Person page
    And I click the Add Person button without filling required fields
    Then the form should remain open with validation errors
    And validation errors should be displayed for required fields
    And the user should not be created

  @allure.severity.normal
  @sequential @login @people @sanity
  Scenario: Search for User in People List
    Given I am on the dashboard
    When I navigate to the People section
    And I locate the search input field
    And I get the initial user count
    When I enter search term "vivekkumar" in the search field
    Then the search results should be filtered
    And the filtered user count should be less than or equal to initial count
    When I clear the search
    Then all users should be displayed again
    And the final user count should match the initial count

  @allure.severity.normal
  @sequential @login @people @admin @sanity
  Scenario: Edit User Details
    Given I am on the dashboard
    When I navigate to the People section
    And I locate an existing user in the list for editing
    And I click the Edit button for the user
    Then the edit form should be displayed with user's current information
    When I modify user details with updated first name and last name
    And I click the Save button to save changes
    Then the changes should be saved successfully
    And the updated information should be displayed in the People list

  @allure.severity.normal
  @sequential @login @people @sanity
  Scenario: Filter Users by Role
    Given I am on the dashboard
    When I navigate to the People section
    And I get the initial user count
    When I select a role from the filter dropdown
    Then the People list should show only users with selected role
    When I clear the filter or select "All"
    Then all users should be displayed again

  @allure.severity.minor
  @sequential @login @people @sanity
  Scenario: Verify User Count Display
    Given I am on the dashboard
    When I navigate to the People section
    Then the pagination text should display user count
    And the user count should match the number of visible user cards

  @allure.severity.normal
  @sequential @login @people @negative @sanity
  Scenario: Create User with Duplicate Email
    Given I am on the dashboard
    When I navigate to the People section
    And I get an existing user's email from the list
    And I navigate to Add New Person page
    And I fill user details with duplicate email
    And I click the Add Person button
    Then an error message should be displayed for duplicate email
    And the form should remain open with error indication
    And the user should not be created

  @allure.severity.normal
  @sequential @login @people @negative @sanity
  Scenario: Create User with Missing Organization
    Given I am on the dashboard
    When I navigate to the People section
    And I navigate to Add New Person page
    And I fill user details without selecting organization
    And I click the Add Person button
    Then the form validation should prevent submission
    And validation error should be displayed for missing organization
    And the user should not be created

  @allure.severity.minor
  @sequential @login @people @sanity
  Scenario: Cancel User Creation
    Given I am on the dashboard
    When I navigate to the People section
    And I navigate to Add New Person page
    And I fill in some form fields
    When I click the Cancel button
    Then the form should be closed
    And navigation should return to People list
    And no user should be created


