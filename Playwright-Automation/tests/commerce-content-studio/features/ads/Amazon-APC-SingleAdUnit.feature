@sequential @login @critical @smoke @html-ad @amazon-apc @single-ad-unit
Feature: Create Amazon APC HTML Ad with Single Ad Unit

  As a user
  I want to create Amazon APC HTML ads with a single ad unit
  So that I can validate the single–ad-unit flow alongside UYOA-style steps

  Background:
    Given I navigate to the login page
    When I enter valid email
    And I enter valid password
    And I click the Sign In button
    Then I should be on the DaVinci Commerce platform home page
    Then I open the DaVinci Commerce product "Commerce Content Studio"
    Then I search and enter the "Template" account in Commerce Content Studio platform
    And I navigate to Ads page

  @amazon-apc @html-ad @single-ad-unit @sanity 
  Scenario Outline: Create Amazon APC HTML Ad with Single Ad Unit
    When I click Create new Ad button
    And I handle draft modal if it appears
    And I navigate to Create Ad page
    And I select Banner ad unit type
    And I select Dynamic Canvas Studio
    And I select Upload from Local option
    And I select ad unit type from test data key "<testDataKey>" if provided
    And I upload HTML file from test data key "<testDataKey>"
    And I dismiss the creative master file size warning if it appears
    And I set ad name from test data key "<testDataKey>" with unique value
    And I set asset source name from test data key "<testDataKey>" with unique value
    And I add asset source table columns and set their names from test data key "<testDataKey>" if provided
    When I click Map Asset button
    And I verify Map Assets modal is open
    And I map static fields from test data key "<testDataKey>"
    And I map all dynamic assets from test data key "<testDataKey>"
    And I save asset mappings
    And I configure transformations from test data key "<testDataKey>" if provided
    And I click Add New IAB Banner Unit button
    And I click Save and Exit button
    Then the ad should appear in the ads table
    When I delete the created ad from the ads table

    Examples:
      | testDataKey           |
      | Ad1Integrated         |

  @amazon-apc @html-ad @single-ad-unit @ad-creation
  Scenario Outline: Create Amazon APC HTML Ad with Single Ad Unit
    When I click Create new Ad button
    And I handle draft modal if it appears
    And I navigate to Create Ad page
    And I select Banner ad unit type
    And I select Dynamic Canvas Studio
    And I select Upload from Local option
    And I select ad unit type from test data key "<testDataKey>" if provided
    And I upload HTML file from test data key "<testDataKey>"
    And I dismiss the creative master file size warning if it appears
    And I set ad name from test data key "<testDataKey>" with unique value
    And I set asset source name from test data key "<testDataKey>" with unique value
    And I add asset source table columns and set their names from test data key "<testDataKey>" if provided
    When I click Map Asset button
    And I verify Map Assets modal is open
    And I map static fields from test data key "<testDataKey>"
    And I map all dynamic assets from test data key "<testDataKey>"
    And I save asset mappings
    And I configure transformations from test data key "<testDataKey>" if provided
    And I click Add New IAB Banner Unit button
    And I click Save and Exit button
    Then the ad should appear in the ads table

    Examples:
      | testDataKey           |
      | Ad1Integrated         |



  @amazon-apc @html-ad @single-ad-unit @sanity @transformations
  Scenario Outline: Create Amazon APC HTML Ad with Single Ad Unit with transformations
    When I click Create new Ad button
    And I handle draft modal if it appears
    And I navigate to Create Ad page
    And I select Banner ad unit type
    And I select Dynamic Canvas Studio
    And I select Upload from Local option
    And I select ad unit type from test data key "<testDataKey>" if provided
    And I upload HTML file from test data key "<testDataKey>"
    And I dismiss the creative master file size warning if it appears
    And I set ad name from test data key "<testDataKey>" with unique value
    And I set asset source name from test data key "<testDataKey>" with unique value
    And I add asset source table columns and set their names from test data key "<testDataKey>" if provided
    When I click Map Asset button
    And I verify Map Assets modal is open
    And I map static fields from test data key "<testDataKey>"
    And I map all dynamic assets from test data key "<testDataKey>"
    And I save asset mappings
    And I configure transformations from test data key "<testDataKey>" if provided
    And I click Add New IAB Banner Unit button
    And I click Save and Exit button
    Then the ad should appear in the ads table
    When I delete the created ad from the ads table

    Examples:
      | testDataKey                      |
      | Ad2IntegratedwithTransformations |

  @amazon-apc @html-ad @single-ad-unit @ad-creation @transformations
  Scenario Outline: Create Amazon APC HTML Ad with Single Ad Unit with transformations
    When I click Create new Ad button
    And I handle draft modal if it appears
    And I navigate to Create Ad page
    And I select Banner ad unit type
    And I select Dynamic Canvas Studio
    And I select Upload from Local option
    And I select ad unit type from test data key "<testDataKey>" if provided
    And I upload HTML file from test data key "<testDataKey>"
    And I dismiss the creative master file size warning if it appears
    And I set ad name from test data key "<testDataKey>" with unique value
    And I set asset source name from test data key "<testDataKey>" with unique value
    And I add asset source table columns and set their names from test data key "<testDataKey>" if provided
    When I click Map Asset button
    And I verify Map Assets modal is open
    And I map static fields from test data key "<testDataKey>"
    And I map all dynamic assets from test data key "<testDataKey>"
    And I save asset mappings
    And I configure transformations from test data key "<testDataKey>" if provided
    And I click Add New IAB Banner Unit button
    And I click Save and Exit button
    Then the ad should appear in the ads table

    Examples:
      | testDataKey                      |
      | Ad2IntegratedwithTransformations |
