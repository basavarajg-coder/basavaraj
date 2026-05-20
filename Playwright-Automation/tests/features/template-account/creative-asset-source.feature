Feature: Creative Asset Source
  As a user
  I want to enable/disable Creative Asset Source checkbox
  So that I can configure asset source settings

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
    And I select studio "Dynamic Canvas Studio"
    And I wait for page to load after studio selection

  @sequential @login @asset-source
  Scenario: Enable Creative Asset Source checkbox
    When I enable Creative Asset Source checkbox
    Then Creative Asset Source checkbox should be enabled

  @sequential @login @asset-source
  Scenario: Disable Creative Asset Source checkbox
    When I enable Creative Asset Source checkbox
    And Creative Asset Source checkbox should be enabled
    When I disable Creative Asset Source checkbox
    Then Creative Asset Source checkbox should be disabled

  @sequential @login @asset-source
  Scenario: Toggle Creative Asset Source checkbox
    When I get initial Creative Asset Source checkbox state
    When I toggle Creative Asset Source checkbox
    Then Creative Asset Source checkbox state should be changed

