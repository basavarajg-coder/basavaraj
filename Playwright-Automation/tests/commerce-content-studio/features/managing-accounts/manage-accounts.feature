Feature: Managing Accounts
  As an admin user
  I want to manage accounts
  So that I can create, search, and manage account information

  Background:
    Given I navigate to the login page
    When I enter valid email
    And I enter valid password
    And I click the Sign In button
    Then I should be on the DaVinci Commerce platform home page
    Then I open the DaVinci Commerce product "Commerce Content Studio"

  @sequential @login @accounts @critical @sanity
  Scenario Outline: All Accounts Page - Basic Search
    Given I am on the All Accounts Page
    Then the All Accounts page should load successfully
    And account cards should be displayed
    When I search for account by name "<accountName>"
    Then matching accounts should be displayed

    Examples:
      | accountName |
      | Template    |

  @sequential @login @accounts @critical @sanity
  Scenario Outline: All Accounts Page - Search Error Handling
    Given I am on the All Accounts Page
    Then the All Accounts page should load successfully
    And account cards should be displayed
    When I search for account by name "<nonExistentAccount>"
    Then an error message should be displayed for no results found

    Examples:
      | nonExistentAccount        |
      | NonExistentAccount12345   |

  @sequential @login @accounts @critical @sanity
  Scenario: All Accounts Page - Account Card Display
    Given I am on the All Accounts Page
    Then the All Accounts page should load successfully
    And account cards should be displayed
    And account names should be visible on each card
    When I hover over People icon on an account card
    Then user count with Inherited Permissions should be displayed

  @sequential @login @accounts @critical @sanity
  Scenario: All Accounts Page - Access Account via Card
    Given I am on the All Accounts Page
    Then the All Accounts page should load successfully
    And account cards should be displayed
    When I click on account name on a card
    Then navigation to account page should be successful

  @sequential @login @accounts @critical @sanity
  Scenario: All Accounts Page - Favourite Account
    Given I am on the All Accounts Page
    Then the All Accounts page should load successfully
    And account cards should be displayed
    When I click Favourite Account option on an account card
    Then the account should be added to favourites
    And favourite status should be visible

  @sequential @login @accounts @critical @admin @sanity
  Scenario: All Accounts Page - Delete Account
    Given I am on the All Accounts Page
    Then the All Accounts page should load successfully
    And account cards should be displayed
    When I click Delete Account option on an account card
    And I confirm deletion
    Then the account should be deleted successfully

  @sequential @login @accounts @critical @admin @sanity
  Scenario Outline: Add New Account - Standard Account (Required Fields Only)
    Given I am on the All Accounts Page
    When I click on Add New Account button
    Then the Add New Account form should be visible
    When I fill account name "<accountName>"
    And I select organization "<organization>"
    And I select brand from dropdown
    And I select brand data from dropdown
    And I click Add Account button
    Then success message "Account created successfully" should be displayed
    When I navigate to the All Accounts page
    Then the All Accounts page should load successfully
    And account "<accountName>" should appear in the account list

    Examples:
      | accountName                     | organization      |
      | TestAccount<timestamp>          | <from-config>     |