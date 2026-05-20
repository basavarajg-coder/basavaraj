Feature: Ads List Functionality
  As a user
  I want to interact with the ads list
  So that I can search, view, and manage advertisements

  Background:
    Given I navigate to the login page
    When I enter valid email
    And I enter valid password
    And I click the Sign In button
    Then I should be redirected to the dashboard
    Given I am on the dashboard
    When I navigate to Template Account
    And I navigate to Ads page
    And ads list should be loaded

  @sequential @login @search @ads-list
  Scenario: Search for ads
    When I search for ads with term "test"
    Then search should be executed

  @sequential @login @ads-list @smoke
  Scenario: Display ads list
    Then ads list should be accessible
    And if ads exist, list should show ad information

  @sequential @login @ads-list
  Scenario: Get ad count
    When I get ad count
    Then ad count should be a number
    And ad count should be greater than or equal to zero

  @sequential @login @display-options @ads-list
  Scenario: Change display options
    When I change display options to "20" items per page
    Then display options should be updated

