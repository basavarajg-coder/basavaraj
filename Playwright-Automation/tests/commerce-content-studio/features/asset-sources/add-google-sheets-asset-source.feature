Feature: Add Asset Source with Google Sheets
  As a user
  I want to add asset sources using Google Sheets
  So that I can create feeds for campaign creation

  Background:
    Given I navigate to the login page
    When I enter valid email
    And I enter valid password
    And I click the Sign In button
    Then I should be on the DaVinci Commerce platform home page
    Then I open the DaVinci Commerce product "Commerce Content Studio"
    Then I search and enter the "Template" account in Commerce Content Studio platform
    And I navigate to Assets menu
    And I click Add Asset Source button
    Then the Add Asset Source form should be visible

  @sequential @login @critical @smoke @asset-source @google-sheets @sanity
  Scenario Outline: Successfully Add Asset Source with Google Sheets (Happy Path)
    When I fill service name "<serviceName>"
    And I select Feed type
    And I select Google Sheets protocol
    And I fill Google Sheets URL "<googleSheetsUrl>"
    And I click Continue button
    When I map columns:
      | Reporting Column        | Asset Group Column | Click Through URL Column | Brand Column  | Product Column  | Category Column  | SubCategory Column  | Product Image Column | Product ID Column |
      | <reportingColumn>       | <assetGroupColumn> | <clickThroughURLColumn>  | <brandColumn> | <productColumn> | <categoryColumn> | <subCategoryColumn> | <productImageColumn> | <productIdColumn> |
    And I click Save button
    Then success message should be displayed
    And asset source "<serviceName>" should appear in Asset Sources list

    Examples:
      | serviceName                     | googleSheetsUrl                                                                                         | reportingColumn    | assetGroupColumn      | clickThroughURLColumn | brandColumn  | productColumn  | categoryColumn   | subCategoryColumn   | productImageColumn | productIdColumn |
      | TestAsset1_<timestamp>          | https://docs.google.com/spreadsheets/d/1hrm88l0-I0_rkDuCoDLTJ5VGK9sbzcvxBtcF3YbQu5o/edit?gid=0#gid=0    | Product Category   | Brand                 | Clickthrough          |    Brand     | Product-Name   | Product Category | Product SubCategory | Product-Image      | Product-ID      |

  @sequential @login @asset-source @google-sheets @sanity
  Scenario Outline: Add Asset Source with Required Fields Only
    When I fill service name "<serviceName>"
    And I select Feed type
    And I select Google Sheets protocol
    And I fill Google Sheets URL "<googleSheetsUrl>"
    And I click Continue button
    When I map columns:
      | Reporting Column |
      | <reportingColumn> |
    And I click Save button
    Then success message should be displayed
    And asset source "<serviceName>" should appear in Asset Sources list

    Examples:
      | serviceName                    | googleSheetsUrl                                                                                       | reportingColumn  |
      | TestAsset_Minimal_<timestamp>   | https://docs.google.com/spreadsheets/d/1hrm88l0-I0_rkDuCoDLTJ5VGK9sbzcvxBtcF3YbQu5o/edit?gid=0#gid=0 | Product Category |

  @sequential @login @negative @validation @asset-source @sanity
  Scenario Outline: Validation Error - Empty Service Name
    When I select Feed type
    And I select Google Sheets protocol
    And I fill Google Sheets URL "<googleSheetsUrl>"
    And I click Continue button
    Then validation error should be displayed for service name

    Examples:
      | googleSheetsUrl                                                                                      |
      | https://docs.google.com/spreadsheets/d/1hrm88l0-I0_rkDuCoDLTJ5VGK9sbzcvxBtcF3YbQu5o/edit?gid=0#gid=0 |

  @sequential @login @negative @validation @asset-source @sanity
  Scenario: Validation Error - Empty Google Sheets URL
    When I fill service name "TestAsset_NoURL"
    And I select Feed type
    And I select Google Sheets protocol
    And I click Continue button
    Then validation error should be displayed for Google Sheets URL

  @sequential @login @negative @validation @asset-source @sanity
  Scenario: Validation Error - Invalid Google Sheets URL Format
    When I fill service name "TestAsset_InvalidURL"
    And I select Feed type
    And I select Google Sheets protocol
    And I fill Google Sheets URL "https://example.com/invalid-url"
    And I click Continue button
    Then validation error should be displayed for invalid Google Sheets URL format

