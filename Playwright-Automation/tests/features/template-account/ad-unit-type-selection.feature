Feature: Ad Unit Type Selection
  As a user
  I want to select ad unit types
  So that I can create different types of advertisements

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

  @sequential @login @ad-unit-type @smoke
  Scenario: Show Banner as default selection
    Then Banner ad unit type should be selected
    And URL should contain "/banner/"

  @sequential @login @ad-unit-type @parameterized
  Scenario Outline: Select ad unit type
    When I select ad unit type "<adUnitType>"
    Then "<adUnitType>" ad unit type should be selected
    And URL should contain "<adUnitType>"

    Examples:
      | adUnitType |
      | Banner     |
      | Video      |
      | Mobile     |
      | Social     |
      | Native     |

