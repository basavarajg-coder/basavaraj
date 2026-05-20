Feature: Studio Selection
  As a user
  I want to select a studio
  So that I can create advertisements using different studios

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

  @sequential @login @studio @critical @parameterized
  Scenario Outline: Select Studio
    When I verify studio "<studio>" is visible
    And I select studio "<studio>"
    Then studio selection should be successful

    Examples:
      | studio                      |
      | Dynamic Canvas Studio       |
      | Creative Design Studio      |

