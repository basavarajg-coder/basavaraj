Feature: Add Asset Source with Upload Mode
  As a user
  I want to add asset sources by uploading Excel/CSV files
  So that I can create feeds from local files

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

  @sequential @login @critical @smoke @asset-source @upload-mode @sanity
  Scenario Outline: Upload Excel File with Column Mappings
    When I fill service name "<serviceName>"
    And I upload file "<filePath>"
    When I map columns:
      | Reporting Column  | Asset Group Column | Offer Id Column |
      | <reportingColumn> | <assetGroupColumn> | <offerIdColumn> |
    And I click Create & Validate button
    Then success message should be displayed
    And asset source "<serviceName>" should appear in Asset Sources list

    Examples:
      | serviceName                      | filePath                                    | reportingColumn | assetGroupColumn | offerIdColumn |
      | TestUploadAsset1_<timestamp>     | config/test_data/CAS_HYBRID_SHEET.csv       | Reporting Key   | Creative Group   | Offer Id      |

  @sequential @login @asset-source @upload-mode @validation @sanity
  Scenario: Validation Error - Empty Asset Source Name
    # Leave asset source name empty (do not fill it)
    # Do not upload file (file upload would auto-populate the name)
    When I click Create & Validate button
    Then validation error should be displayed for asset source name

  @sequential @login @asset-source @upload-mode @validation @sanity
  Scenario: Validation Error - No File Selected
    When I fill service name "TestValidationAsset"
    And I click Create & Validate button
    Then validation error should be displayed for missing file

