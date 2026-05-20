@allure.epic.Campaign_Management
@allure.feature.Campaign_Creation_Hybrid_Template
Feature: Campaign Creation with Hybrid Template
  As a user
  I want to create a campaign in Davinci Account by selecting a Hybrid template
  So that I can launch commerce media campaigns using Hybrid Display Template creatives

  Background:
    Given I navigate to the login page
    When I enter valid email
    And I enter valid password
    And I click the Sign In button
    Then I should be redirected to the dashboard

  @allure.severity.critical
  @allure.owner.QA_Team
  @sequential @login @davinci-account @campaign-creation @hybrid @critical @smoke @clone
  Scenario: Create NonIntegrated Hybrid campaign by selecting NonInteg media channel having Tag and creative generation
    Given I am on the dashboard of Template Library page
    When I click "create campaign" button
    And I search for Hybrid template from test data
    And I select the Hybrid template from test data
    And I select Media Channel from test data
    And I enter the campaign name from test data
    And I click "save & continue" button
    And I create ad groups from test data
    And I click clone icon button of the  adgroup
    And I enter ad group name and ID for all created ad groups
    And I select creative variant for Default ad group
    And I click "update" button
    And I click "generate Preview" button
    And I wait for previews to load
    And I click "activate campaign" button
    And Campaign should be created successfully
    And I should see the campaign in the campaigns listing page
