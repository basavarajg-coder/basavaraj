Feature: Template Account Ads Page Navigation
  As a user
  I want to navigate to Template Account Ads page
  So that I can view and manage advertisements

  Background:
    Given I navigate to the login page
    When I enter valid email
    And I enter valid password
    And I click the Sign In button
    Then I should be redirected to the dashboard
    Given I am on the dashboard
    When I navigate to Template Account

  @sequential @login @navigation @smoke
  Scenario: Navigate to Template Account Ads page
    When I navigate to Ads page
    Then I should be on Ads page
    And page heading should contain "advertisement"
    And Create Ad button should be visible

  @sequential @login @ui @smoke
  Scenario: Display all UI elements on Ads page
    When I navigate to Ads page
    Then page heading should be displayed
    And page description should be displayed
    And Create Ad button should be visible
    And ads list should be loaded

