@allure.epic.Davinci_Account
@allure.feature.Davinci_Account_Navigation
Feature: Davinci Account Navigation and Campaigns Page
  As an admin user
  I want to navigate to Davinci Account and manage campaigns
  So that I can access campaign management functionality and verify the Campaigns page displays correctly

  Background:
    Given I navigate to the login page
    When I enter valid email
    And I enter valid password
    And I click the Sign In button
    Then I should be redirected to the dashboard

  @allure.severity.critical
  @allure.owner.QA_Team
  @sequential @login @davinci-account @critical @smoke @regression @navigation
  Scenario: Navigate to Davinci Account from All Accounts Page
    Given I am on the dashboard
    When I navigate to the All Accounts page
    Then the All Accounts page should load successfully
    And account cards should be displayed
    When I search for Davinci Account using account name from config
    And I click the search button
    And I locate Davinci Account card using account ID from config
    And I click highlighted icon on Davinci Account card
    Then I should be navigated to Davinci Account Campaigns page
    And the URL should match pattern "/retailmedia/{accountId}/campaign"

  @allure.severity.critical
  @allure.owner.QA_Team
  @sequential @login @davinci-account @critical @smoke @regression @campaigns
  Scenario: Verify Campaigns Page Loads Successfully
    Given I am on the dashboard
    When I navigate to Davinci Account Campaigns page
    Then the Campaigns page should load successfully
    And the page title "Campaigns" should be displayed
    And breadcrumbs should be displayed correctly
    And the Create Campaign button should be visible
    And the campaign list table should be displayed

  @allure.severity.critical
  @allure.owner.QA_Team
  @sequential @login @davinci-account @critical @smoke @regression @campaigns
  Scenario: Verify Campaign List Table Displays Correctly
    Given I am on the dashboard
    When I navigate to Davinci Account Campaigns page
    Then the Campaigns page should load successfully
    And all table columns should be displayed:
      | Column Name      | Description                    |
      | Campaign Name    | Purple header                  |
      | Media Channel    | Purple header                  |
      | Date Created     | Format: DD/MM/YYYY             |
      | Date Modified    | Sortable with upward arrow     |
      | Status           | Pill-shaped buttons (Draft/purple, Activated/green) |
      | Actions          | Three icons (Edit, Download, Delete) |
    And at least one campaign row should be displayed
    And status tooltips should appear on hover when applicable
    And action icon tooltips should appear on hover:
      | Action   | Tooltip Text                                                                                    |
      | Edit     | Edit Campaign                                                                                   |
      | Download | Download Tag/Creative Assets OR No Tag/Creative Assets available to download. Please activate the Campaign to generate Tag/Creative Assets. |

  @allure.severity.normal
  @allure.owner.QA_Team
  @sequential @login @davinci-account @regression @campaigns
  Scenario Outline: Verify Campaign Status Filters
    Given I am on the dashboard
    When I navigate to Davinci Account Campaigns page
    Then the Campaigns page should load successfully
    And all status filter options should be displayed: Draft, Activated, In-Progress, Failed, Examine, Ended, All
    And the "All" filter should be active by default
    When I click on status filter "<statusFilter>"
    Then filtered results should be displayed for status "<statusFilter>"

    Examples:
      | statusFilter |
      | Draft        |
      | Activated    |
      | In-Progress  |
      | Failed       |
      | Examine      |
      | Ended        |

  @allure.severity.normal
  @allure.owner.QA_Team
  @sequential @login @davinci-account @regression @campaigns
  Scenario Outline: Verify Search Functionality
    Given I am on the dashboard
    When I navigate to Davinci Account Campaigns page
    Then the Campaigns page should load successfully
    And the search input should be visible
    When I enter campaign name "<campaignName>" in search field
    Then filtered results should be displayed for campaign search
    When I clear the campaign search
    Then all campaigns should be displayed again

    Examples:
      | campaignName |
      | testbdk      |

  @allure.severity.normal
  @allure.owner.QA_Team
  @sequential @login @davinci-account @regression @campaigns
  Scenario: Verify Pagination Controls
    Given I am on the dashboard
    When I navigate to Davinci Account Campaigns page
    Then the Campaigns page should load successfully
    And pagination controls should be displayed
    And pagination summary text should show correct count in format "Showing {start} to {end} of {total} Campaigns"
    And pagination format should display page numbers with ellipsis when applicable
    And current page number should be highlighted in purple
    When I click next page button
    Then page number should update
    And different campaigns should be displayed
    When I click previous page button
    Then navigation back should work correctly

  @allure.severity.normal
  @allure.owner.QA_Team
  @sequential @login @davinci-account @regression @navigation
  Scenario: Verify Navigation to Settings
    Given I am on the dashboard
    When I navigate to Davinci Account Campaigns page
    Then the Campaigns page should load successfully
    When I click Settings icon in left sidebar
    Then I should be navigated to Settings page
    And Settings page elements should be displayed

  @allure.severity.normal
  @allure.owner.QA_Team
  @sequential @login @davinci-account @regression @campaigns
  Scenario: Verify Invalid Search Handling
    Given I am on the dashboard
    When I navigate to Davinci Account Campaigns page
    Then the Campaigns page should load successfully
    When I enter non-existent campaign name "NonExistentCampaign12345" in search field
    Then "No data found" message should be displayed

