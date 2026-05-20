Feature: Add Asset Source with Geo Feed
  As a user
  I want to add asset sources with Geo Feed enabled
  So that I can create feeds with location data (Latitude and Longitude)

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

  @sequential @login @critical @smoke @asset-source @feed-mode @geo-feed
  Scenario Outline: Upload File with Geo Feed Enabled
    When I select Feed mode
    And I enable Geo Feed checkbox
    And I fill service name "<serviceName>"
    And I select Feed type
    And I select Google Sheets protocol
    And I fill Google Sheets URL "<googleSheetsUrl>"
    And I click Continue button
    Then Latitude and Longitude columns should be enabled
    When I map columns:
      | Reporting Column  | Asset Group Column | Click Through URL Column | Brand Column  | Product Column  | Category Column  | SubCategory Column  | Product Image Column | Product ID Column | Latitude Column  | Longitude Column  |
      | <reportingColumn> | <assetGroupColumn> | <clickThroughURLColumn>  | <brandColumn> | <productColumn> | <categoryColumn> | <subCategoryColumn> | <productImageColumn> | <productIdColumn> | <latitudeColumn> | <longitudeColumn> |
    And I click Save button
    Then success message should be displayed
    And asset source "<serviceName>" should appear in Asset Sources list

    Examples:
      | serviceName                   | googleSheetsUrl                                                                                      | reportingColumn    | assetGroupColumn | clickThroughURLColumn | brandColumn | productColumn | categoryColumn    | subCategoryColumn      | productImageColumn | productIdColumn | latitudeColumn | longitudeColumn |
      | TestGeoFeedAsset1_<timestamp> | https://docs.google.com/spreadsheets/d/1hrm88l0-I0_rkDuCoDLTJ5VGK9sbzcvxBtcF3YbQu5o/edit?gid=0#gid=0 | Product Category   | Brand            | Clickthrough          | Brand       | Product-Name  | Product Category  | Product SubCategory    | Product-Image      | Product-ID      | Latitude       | Longitude       |

  @sequential @login @asset-source @feed-mode @geo-feed
  Scenario: Geo Feed Toggle - Enable/Disable
    When I select Feed mode
    # Note: After selecting Feed mode, Latitude/Longitude columns may be enabled or disabled depending on default state
    # The test verifies the toggle functionality: enable -> columns enabled, disable -> columns disabled
    When I enable Geo Feed checkbox
    Then Latitude and Longitude columns should be enabled
    When I disable Geo Feed checkbox
    Then Latitude and Longitude columns should be disabled
    When I enable Geo Feed checkbox
    Then Latitude and Longitude columns should be enabled

