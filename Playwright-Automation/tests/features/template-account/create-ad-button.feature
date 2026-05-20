Feature: Create Ad Button
  As a user
  I want to click Create new Ad button
  So that I can create a new advertisement

  Background:
    Given I navigate to the login page
    When I enter valid email
    And I enter valid password
    And I click the Sign In button
    Then I should be redirected to the dashboard
    Given I am on the dashboard
    When I navigate to Template Account
    And I navigate to Ads page

  @sequential @login @critical @smoke
  Scenario: Click Create new Ad button and navigate to ad creation page
    When I click Create new Ad button
    Then I should be on Create Ad page
    And Banner ad unit type should be selected

