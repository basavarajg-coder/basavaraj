@allure.epic.Commerce_Media_Campaign_Manager
@allure.feature.Creating_DaVinci_Accounts
@cmcm-accounts @sequential @login @admin @davinci-account
Feature: Creating DaVinci Commerce Accounts
  As an admin user
  I want to create DaVinci Commerce (Campaign Manager) advertiser accounts
  So that advertisers can manage and execute retail media campaigns

  # Doc: https://docs.davincicommerce.ai/commerce-media-campaign-manager/Creating-DaVinci-Accounts
  # Test plan: test-plans/commerce-media-campaign-manager/test-plan-creating-davinci-accounts.md
  # Test cases: test-plans/commerce-media-campaign-manager/test-cases-creating-davinci-accounts.md
  # Account type on the form is labeled "Campaign Manager" (DaVinci Commerce advertiser account).

  Background:
    Given I navigate to the login page
    When I enter valid email
    And I enter valid password
    And I click the Sign In button
    And I scroll the page completely to reveal the Agree button
    And I click the Agree button
    Then I should be on the DaVinci Commerce platform home page
    And I open the DaVinci Commerce product "Commerce Content Studio"

  @allure.severity.critical
  @allure.owner.QA_Team
  @critical @smoke @regression
  Scenario: TC-DAV-ACC-001 Admin creates a DaVinci Commerce account with required fields
    Given I am on the All Accounts Page
    When I click on Add New Account button
    Then the Add New Account form should be visible
    When I select account type "Campaign Manager"
    And I fill advertiser account name "AutoDaVinci<timestamp>"
    And I select retailer "<from-config>"
    And I click Add DaVinci Commerce Account button
    Then success message for DaVinci account creation should be displayed
    When I open the DaVinci Commerce product "Commerce Media Campaign Manager"
    Then the created DaVinci account should appear in Commerce Media Campaign Manager

   @allure.severity.critical
  @allure.owner.QA_Team
  @critical @smoke @regression @navigation
  Scenario: TC-DAV-ACC-003 Open DaVinci Commerce campaigns from newly created account
    Given I am on the All Accounts Page
    When I click on Add New Account button
    Then the Add New Account form should be visible
    When I select account type "Campaign Manager"
    And I fill advertiser account name "AutoDaVinciNav<timestamp>"
    And I select retailer "<from-config>"
    And I click Add DaVinci Commerce Account button
    Then success message for DaVinci account creation should be displayed
    When I open the DaVinci Commerce product "Commerce Media Campaign Manager"
    And I open DaVinci Commerce for the created advertiser account
    Then I should be on the Retail Media campaigns page

  @allure.severity.normal
  @allure.owner.QA_Team
  @regression
  Scenario: TC-DAV-ACC-005 Cancel does not create a DaVinci Commerce account
    Given I am on the All Accounts Page
    When I click on Add New Account button
    Then the Add New Account form should be visible
    When I select account type "Campaign Manager"
    And I fill advertiser account name "AutoDaVinciCancel<timestamp>"
    And I select retailer "<from-config>"
    And I click Cancel on the Add New Account form
    When I open the DaVinci Commerce product "Commerce Media Campaign Manager"
    Then the created advertiser account should not appear in Commerce Media Campaign Manager

  @allure.severity.normal
  @allure.owner.QA_Team
  @negative @regression
  Scenario: TC-DAV-ACC-006 Validation when required fields are empty
    Given I am on the Add New Account page for DaVinci Commerce
    When I select account type "Campaign Manager"
    And I click Add DaVinci Commerce Account button
    Then required field validation should be displayed on Add New Account form

  @allure.severity.normal
  @allure.owner.QA_Team
  @negative @regression
  Scenario: TC-DAV-ACC-007 Validation when Advertiser Account Name is missing
    Given I am on the Add New Account page for DaVinci Commerce
    When I select account type "Campaign Manager"
    And I select retailer "<from-config>"
    And I click Add DaVinci Commerce Account button
    Then required field validation should be displayed on Add New Account form

  @allure.severity.normal
  @allure.owner.QA_Team
  @negative @regression
  Scenario: TC-DAV-ACC-008 Validation when Select Retailer is missing
    Given I am on the Add New Account page for DaVinci Commerce
    When I select account type "Campaign Manager"
    And I fill advertiser account name "AutoDaVinciNoRetailer<timestamp>"
    And I click Add DaVinci Commerce Account button
    Then required field validation should be displayed on Add New Account form

  @allure.severity.normal
  @allure.owner.QA_Team
  @regression
  Scenario: TC-DAV-ACC-009 Account type switches form between Content Studio and Campaign Manager
    Given I am on the Add New Account page for DaVinci Commerce
    When I select account type "Content Studio"
    Then Content Studio account form fields should be visible
    When I select account type "Campaign Manager"
    Then Campaign Manager account form fields should be visible

