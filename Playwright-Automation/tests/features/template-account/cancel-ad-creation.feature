Feature: Cancel Ad Creation
  As a user
  I want to cancel ad creation
  So that I can return to the Ads page

  Background:
    Given I navigate to the login page
    When I enter valid email
    And I enter valid password
    And I click the Sign In button
    Then I should be redirected to the dashboard
    Given I am on the dashboard
    When I navigate to Template Account
    And I navigate to Ads page
    And I click Create new Ad button

  @sequential @login @navigation
  Scenario: Cancel ad creation and return to Ads page
    When I click Cancel button
    Then I should be on Ads page
    And URL should not contain "/ads/new"

