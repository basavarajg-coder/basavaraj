@sequential @login @critical @smoke @html-ad @uyoa @single-size
Feature: Create UYOA HTML Ad with Single Ad Size

  As a user
  I want to create UYOA (Upload Your Own Assets) HTML ads with a single ad size
  So that I can create ads with dynamic asset mapping for any HTML master

  Background:
    Given I navigate to the login page
    When I enter valid email
    And I enter valid password
    And I click the Sign In button
    Then I should be on the DaVinci Commerce platform home page
    Then I open the DaVinci Commerce product "Commerce Content Studio"
    Then I search and enter the "Template" account in Commerce Content Studio platform
    And I navigate to Ads page

  @uyoa @html-ad @single-size @sanity
  Scenario Outline: Create UYOA HTML Ad with Single Size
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
    And I configure transformations from test data key "<testDataKey>" if provided
    When I click Map Asset button
    And I verify Map Assets modal is open
    And I map static fields from test data key "<testDataKey>"
    And I map all dynamic assets from test data key "<testDataKey>"
    And I save asset mappings
    And I click Add New IAB Banner Unit button
    And I click Save and Exit button
    Then the ad should appear in the ads table
    When I delete the created ad from the ads table

    Examples:
      | testDataKey     |
      | Ad1             |
      | Ad2             |

  @uyoa @html-ad @single-size @ad-creation
  Scenario Outline: Create UYOA HTML Ad with Single Size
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
    And I configure transformations from test data key "<testDataKey>" if provided
    When I click Map Asset button
    And I verify Map Assets modal is open
    And I map static fields from test data key "<testDataKey>"
    And I map all dynamic assets from test data key "<testDataKey>"
    And I save asset mappings
    And I click Add New IAB Banner Unit button
    And I click Save and Exit button
    Then the ad should appear in the ads table

    Examples:
      | testDataKey     |
      | Ad1             |
      | Ad2             |

  @uyoa @html-ad @single-size @sanity @transformations
  Scenario Outline: Create UYOA HTML Ad with Single Size with transformations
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
      | testDataKey            |
      | Ad3withTransformations |
  
  @uyoa @html-ad @single-size @ad-creation @transformations
  Scenario Outline: Create UYOA HTML Ad with Single Size with transformations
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
      | testDataKey            |
      | Ad3withTransformations |