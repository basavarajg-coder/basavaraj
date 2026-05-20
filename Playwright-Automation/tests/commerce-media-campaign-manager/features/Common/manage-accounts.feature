@cmcm-accounts @sequential @login
Feature: Commerce Media Campaign Manager — advertisers accountsPage
  As a user with access to Retail Media
  I want to search and open accounts from the advertisers accountsPage
  So that I can manage campaigns for the right advertiser

  Background:
    Given I navigate to the login page
    When I enter the username for "ishanparnami"
    And I enter the password for "ishanparnami"
    And I click the Sign In button
    Then I should be on the DaVinci Commerce platform home page
    Then I open the DaVinci Commerce product "Commerce Media Campaign Manager"

  @smoke @critical @accounts
  Scenario: Commerce Media Campaign Manager (CMCM) accounts accountsPage loads
    Given I am on the Commerce Media Campaign Manager accounts accountsPage
    Then the CMCM accounts accountsPage should load successfully

  @smoke @critical @accounts
  Scenario Outline: Search shows matching advertiser card
    Given I am on the Commerce Media Campaign Manager accounts accountsPage
    Then the CMCM accounts accountsPage should load successfully
    When I search CMCM accounts for "DaVinciAccount"
    Then advertiser card "DaVinciAccount" should be visible

  @smoke @critical @accounts
  Scenario Outline: Open advertiser from card reaches Retail Media campaigns
    Given I am on the Commerce Media Campaign Manager accounts accountsPage
    Then the CMCM accounts accountsPage should load successfully
    When I search CMCM accounts for "AutomationDavinci"
    And I open the advertiser card "AutomationDavinci"
    Then I should be on the Retail Media campaigns page

