@allure.epic.BrandStore_Studio
@allure.feature.BrandStore_Creation
Feature: BrandStore Creation - Step 1 BrandStore Basics
  As a BrandStore Builder
  I want to fill in the BrandStore Basics form
  So that I can configure and launch a new Agentic BrandStore

  Background:
    Given I navigate to the login page
    When I enter the username for "soumya"
    And I enter the password for "soumya"
    And I click the Sign In button
    Then I should be on the DaVinci Commerce platform home page
    Then I open the DaVinci Commerce product "BrandStore Studio"
    Then I should be on the BrandStore Studio All Accounts page
    And I search for account "BrandStore Automation"
    And I click on account "BrandStore Automation"
    Then I should be on the BrandStore Automation account dashboard

  @sequential @login @critical @brandstore-basics @smoke
  @allure.severity.critical
  @allure.owner.QA_Team
  Scenario: Happy Path - Fill all BrandStore Basics fields and proceed to Step 2
    Given I click on "Generate your new Agentic BrandStore"
    Then I validate all the below brandstore builder steps are present
    When I enter a random name in the "What is your BrandStore called?" field
    And I open the Industry dropdown
    When I select "Personal Care & Household" from the Industry dropdown
    And I open the Category dropdown
    When I select "Personal Care Products" from the Category dropdown
    And I open the Behavior Style dropdown
    When I select "Friendly & Conversational" from the Behavior Style dropdown
    And I open the Purpose dropdown
    And I select the following purposes
      | Brand Awareness                       |
      | Product Comparison                    |
      | Help Users Find Retailers / Stores    |
    And I enter "https://davincicommerce.ai/" in the Brand Website field
    And I enter "quality cookware products and desire to bring good cooking home" in the Describe your BrandStore field
    And I click the Continue button on BrandStore Basics
    Then I should be navigated to Tools and UI step

  @sequential @login @regression @brandstore-basics 
  @allure.severity.normal
  Scenario: Verify Industry dropdown contains all expected options
    Given I click on "Generate your new Agentic BrandStore"
    When I open the Industry dropdown
    Then the Industry dropdown should contain exactly 9 options
    And the Industry dropdown should contain the following options
      | Food & Beverage             |
      | Personal Care & Household   |
      | Beauty & Cosmetics          |
      | Healthcare                  |
      | Consumer Electronics        |
      | Sports & Apparel            |
      | Furniture & Home            |
      | Automotive                  |
      | Toys & Games                |

  @sequential @login @regression @brandstore-basics 
  @allure.severity.normal
  Scenario Outline: Verify Category dropdown loads correct values for Personal Care and Household
    Given I click on "Generate your new Agentic BrandStore"
    When I open the Industry dropdown
    And I select "Personal Care & Household" from the Industry dropdown
    And I open the Category dropdown
    Then the Category dropdown should contain exactly 6 options
    And the Category dropdown should contain the following options
      | Personal Care Products      |
      | Home Care & Cleaning        |
      | Paper Products              |
      | Laundry Products            |
      | Air Care & Fresheners       |
      | Other                       |

  @sequential @login @regression @brandstore-basics
  @allure.severity.normal
  Scenario: Verify Behavior Style dropdown contains all expected options
    Given I click on "Generate your new Agentic BrandStore"
    When I open the Behavior Style dropdown
    Then the Behavior Style dropdown should contain exactly 5 options
    And the Behavior Style dropdown should contain the following options
      | Friendly & Conversational   |
      | Professional & Formal       |
      | Fast & Direct               |
      | Educational & Detailed      |
      | Creative & Explorative      |

  @sequential @login @regression @brandstore-basics 
  @allure.severity.normal
  Scenario: Verify Purpose dropdown supports multi-select
    Given I click on "Generate your new Agentic BrandStore"
    When I open the Purpose dropdown
    And I select the following purposes
      | Brand Awareness                       |
      | Product Comparison                    |
      | Help Users Find Retailers / Stores    |
    Then all 3 selected purposes should be visible as selected

  @sequential @login @regression @brandstore-basics 
  @allure.severity.normal
  Scenario: Negative - Continue button blocked when BrandStore name is empty
    Given I click on "Generate your new Agentic BrandStore"
    When I leave the "What is your BrandStore called?" field empty
    And I open the Industry dropdown
    And I select "Personal Care & Household" from the Industry dropdown
    And I open the Category dropdown
    And I select "Personal Care Products" from the Category dropdown
    And I open the Behavior Style dropdown
    And I select "Friendly & Conversational" from the Behavior Style dropdown
    And I click the Continue button on BrandStore Basics
    Then I should see a validation error for the BrandStore name field
    And I should remain on Step 1 BrandStore Basics
