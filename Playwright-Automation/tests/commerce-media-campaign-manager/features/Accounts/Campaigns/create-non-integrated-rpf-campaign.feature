@davinci @campaign-creation @non-integrated-rpf @sequential @login @smoke @p0
Feature: DaVinci Non-Integrated RPF Campaign Creation
  As a retail admin user
  I want to create Non-Integrated RPF campaigns in DaVinci Commerce
  So that I can run dynamic product ads using retailer product feeds

  Background:
    Given I navigate to the login page
    When I enter valid email
    And I enter valid password
    And I click the Sign In button
    Then I should be redirected to the dashboard
   
  @happy-path @NonIntegratedTagGeneration_RPF @davincisanity
  Scenario: Create Non-NonIntegratedTagGeneration_RPF Campaign with Multiple Ad Groups
   Given I am on the DaVinci campaign page
    When I click "Create Campaign" button
    And I search for template from test data
    And I select the template by image
    And I select media channel from test data
    And I enter the campaign name
    And I click "Save & Continue" button
    And I enter the ad group name from test data
    And I enter the ad group ID from test data
    And I select products from test data for "AdGroup1"
    And I select default products from test data for "defaultAG"
    And I click on "Update" button
    And I click "Generate Preview" button
    #And I select the ad format
    And I click "Activate Campaign" button
    Then the campaign should be created successfully
    And I should see the campaign in the campaigns list
   
  @validation @negative @davincisanity
  Scenario: Validate product selection is Required
    Given I am on the DaVinci campaign page
    When I click "Create Campaign" button
    And I search for template from test data
    And I select the template by image
    And I select media channel from test data
    And I enter the campaign name
    And I click "Save & Continue" button
    And I enter the ad group name from test data
    And I enter the ad group ID from test data
    And I do not select any products
    And I click "Update" button
    Then I should see a validation error for product selection
