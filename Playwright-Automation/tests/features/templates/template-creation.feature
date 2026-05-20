@allure.epic.Template_Management
@allure.feature.Template_Creation
Feature: Template Creation
  As a user
  I want to create templates from existing ads
  So that I can use them in DaVinci Commerce campaigns

  Background:
    Given I navigate to the login page
    When I enter valid email
    And I enter valid password
    And I click the Sign In button
    Then I should be redirected to the dashboard

  @allure.severity.critical
  @allure.owner.QA_Team
  @sequential @login @templates @critical @smoke @happy-path @parameterized
  Scenario Outline: Happy Path - Create Template from Ad
    Given I navigate to Template Account
    And I navigate to Templates page
    When I click "Create DaVinci Commerce Template" button
    Then Template Configuration accordion should be open by default
    When I click on "Choose Ad" field
    Then "Select Ad" modal should be displayed
    When I enter ad name "<Ad Name>" in "Search Ads" input field
    And ad "<Ad Name>" appears in search results table
    And I click radio button next to ad "<Ad Name>"
    When I click "Ok" button in "Select Ad" modal
    And I handle "Change Template Ad" warning dialog if it appears
    And selected ad name "<Ad Name>" should appear in "Choose Ad" field
    And "Review Source of Product Information" field should be visible and disabled
    And "Choose Product Selection Method" field should show "Fixed Product Selection" as default
    When I select Product Selection Method "<Product Selection Method>"
    And I click "Update" button in Template Configuration section
    Then "Product Selection Method" confirmation modal should appear
    And modal message should show selected method "<Product Selection Method>"
    When I click "Proceed" button in confirmation modal
    And Template Details accordion should open automatically
    And Template Details accordion should be expanded
    And "Selected Ad(s)" field should be disabled and show selected ad name
    And "Ad Format" field should be disabled and show "<Ad Format>"
    And "Ad Sizes" field should be disabled and show "<Ad Sizes>"
    When I enter Template Name "<Template Name>" in Template Details section
    And I select Template Category "<Template Category>"
    And I select Retailer "<Retailer>"
    And I select Inventory Type "<Inventory Type>"
    And I select Creative Style "<Creative Style>"
    And I enter Click-Through URL "<Click-Through URL>"
    And I enter Template Description "<Template Description>"
    And I click "Update" button in Template Details section
    Then "Review Template Attributes" accordion should open automatically
    And "Save Template" button should become enabled
    When I click "Save Template" button
    Then I should be redirected to Templates list page
    And created template "<Template Name>" should appear in templates list

    Examples:
      | Ad Name | Product Selection Method | Template Name | Template Category | Retailer | Inventory Type | Creative Style | Click-Through URL | Template Description | Ad Format | Ad Sizes |
      | Placeholder | Placeholder | Placeholder | Placeholder | Placeholder | Placeholder | Placeholder | Placeholder | Placeholder | Placeholder | Placeholder |
      # Note: Actual values are loaded dynamically from config/test-data/template-creation.ts in step definitions

  @allure.severity.normal
  @sequential @login @templates @ui @search @modal
  Scenario: Search for Ad by Name in Select Ad Modal
    Given I navigate to Template Account
    And I navigate to Templates page
    When I click "Create DaVinci Commerce Template" button
    And I click on "Choose Ad" field
    Then "Select Ad" modal should be displayed
    And modal title "Select Ad" should be visible
    And "Search Ads" input field should be visible in modal
    And "Display 10 Ads" dropdown should be visible in modal
    And ad list table should be visible with columns: Ad Name, Date Created, Date Modified
    When I enter ad name in "Search Ads" input field
    Then search should filter the ad list table
    And matching ads should be displayed in table
    And ad name, Date Created, and Date Modified should be shown for each ad
    And pagination should update based on search results

  @allure.severity.normal
  @sequential @login @templates @ui @selection @modal
  Scenario: Select Ad from Select Ad Modal
    Given I navigate to template creation page
    When I click on "Choose Ad" field
    Then "Select Ad" modal should open
    When I search for an ad by name in "Search Ads" field
    And ad appears in ad list table
    And I click radio button next to desired ad in the table
    Then radio button should be selected
    When I click "Ok" button in modal
    And I handle "Change Template Ad" warning dialog if it appears
    Then "Select Ad" modal should close
    And selected ad name should appear in "Choose Ad" field on template creation page

  @allure.severity.normal
  @sequential @login @templates @validation
  Scenario: Template Creation with Required Fields Only
    Given I navigate to template creation page
    When I click on "Choose Ad" field and select an ad
    And I select Product Selection Method
    And I click "Update" button in Template Configuration section
    And I click "Proceed" in confirmation modal
    Then Template Details accordion should open
    When I enter Template Name
    And I select Template Category
    And I select Retailer
    And I select Inventory Type
    And I select Creative Style
    And I enter Click-Through URL
    And I click "Update" button in Template Details section
    Then "Review Template Attributes" accordion should open
    When I click "Save Template" button
    Then I should be redirected to Templates list page
    And created template should appear in templates list

  @allure.severity.normal
  @sequential @login @templates @validation
  Scenario: Template Creation with All Fields
    Given I navigate to template creation page
    When I click on "Choose Ad" field and select an ad
    And I select Product Selection Method
    And I click "Update" button in Template Configuration section
    And I click "Proceed" in confirmation modal
    Then Template Details accordion should open
    When I enter Template Name
    And I select Template Category
    And I select Retailer
    And I select Inventory Type
    And I select Creative Style
    And I enter Click-Through URL
    And I enter Template Description
    And I click "Update" button in Template Details section
    Then "Review Template Attributes" accordion should open
    When I click "Save Template" button
    Then I should be redirected to Templates list page
    And created template should appear in templates list
    And all entered information should be saved correctly

  @allure.severity.normal
  @sequential @login @templates @validation @negative
  Scenario: Validation - Ad Selection Required
    Given I navigate to template creation page
    When I do NOT select an ad
    And I select Product Selection Method
    And I click "Update" button in Template Configuration section
    Then validation error message should appear
    And error message should indicate ad selection is required
    And form should not be submitted
    And Template Details accordion should not open

  @allure.severity.normal
  @sequential @login @templates @validation @negative @error-banner
  Scenario: Validation - Template Name Required
    Given I navigate to template creation page
    When I click on "Choose Ad" field and select an ad
    And I select Product Selection Method
    And I click "Update" button and confirm modal
    Then Template Details accordion should open
    When I do NOT enter Template Name
    And I fill other required fields
    And I click "Update" button in Template Details section
    Then red error banner should appear at the top of the form
    And error banner should contain warning icon
    And error message text should be "Please provide Template Name"
    And error banner should have "X" button to dismiss
    And form should not be submitted
    And "Review Template Attributes" accordion should not open
    When I click "X" button on error banner
    Then error banner should be dismissed
    When I enter Template Name
    And I click "Update" button again
    Then error banner should not appear
    And "Review Template Attributes" accordion should open

  @allure.severity.normal
  @sequential @login @templates @validation @negative
  Scenario: Validation - Product Selection Method Required
    Given I navigate to template creation page
    When I click on "Choose Ad" field and select an ad
    And I do NOT select Product Selection Method
    And I click "Update" button in Template Configuration section
    Then validation error message should appear
    And error message should indicate product selection method is required
    And form should not be submitted
    And Template Details accordion should not open

  @allure.severity.normal
  @sequential @login @templates @search @negative @modal
  Scenario: Search - Ad Not Found
    Given I navigate to template creation page
    When I click on "Choose Ad" field
    Then "Select Ad" modal should open
    When I enter non-existent ad name in "Search Ads" field
    Then "No results found" or similar message should appear
    And no ads should be displayed in search results table
    And user should be able to search for other ads
    And user should be able to close modal and try again

  @allure.severity.normal
  @sequential @login @templates @search @edge-case @modal
  Scenario: Search - Multiple Ads with Same Name
    Given I navigate to template creation page
    When I click on "Choose Ad" field
    Then "Select Ad" modal should open
    When I enter ad name that matches multiple ads in "Search Ads" field
    Then all matching ads should appear in search results table
    And ad details should be shown to distinguish them
    When I click radio button next to one of the matching ads
    And I click "Ok" button in modal
    Then correct ad should be selected and appear in "Choose Ad" field

  @allure.severity.normal
  @sequential @login @templates @edge-case @negative @modal
  Scenario: Search - Empty Ad List
    Given I navigate to template creation page in account with no ads
    When I click on "Choose Ad" field
    Then "Select Ad" modal should open
    And message indicating no ads available should appear
    And ad list table should be empty or show "No ads found" message
    And user should not be able to proceed without ads
    And "Ok" button should be disabled or modal cannot be closed without selecting an ad

  @allure.severity.normal
  @sequential @login @templates @ui @cancel
  Scenario: Cancel Template Creation
    Given I navigate to template creation page
    When I fill some form fields
    And I click "Cancel" button
    And I confirm cancellation if dialog appears
    Then I should be redirected to Templates list page
    And no template should be created
    And form data should not be saved

  @allure.severity.normal
  @sequential @login @templates @ui @dropdown
  Scenario: Product Selection Method Options
    Given I navigate to template creation page
    Then Template Configuration accordion should be open
    And "Choose Product Selection Method" field should be visible
    And "Fixed Product Selection" should be selected by default
    And "Fixed Product Selection" description should be displayed
    And "Dynamic Product Selection" option should be visible
    And "Dynamic Product Selection" description should be displayed
    When I click on "Dynamic Product Selection" option
    Then option should be selected
    And "Fixed Product Selection" should be deselected

  @allure.severity.normal
  @sequential @login @templates @ui @information @disabled-field
  Scenario: Product Information Source Display - Disabled Field
    Given I navigate to template creation page
    Then Template Configuration accordion should be open
    And "Review Source of Product Information" field should be visible
    And field should be disabled
    And field should not be clickable or editable
    And field should not be focusable or modifiable

  @allure.severity.normal
  @sequential @login @templates @ui @modal
  Scenario: Choose Ad Field Opens Select Ad Modal
    Given I navigate to template creation page
    Then Template Configuration accordion should be open by default
    And "Choose Ad" field should be visible
    When I click on "Choose Ad" field
    Then "Select Ad" modal should open
    And modal should display ad list table
    And user should be able to search and select an ad

  @allure.severity.normal
  @sequential @login @templates @ui @modal @confirmation-dialog
  Scenario: Product Selection Method Confirmation Modal
    Given I navigate to template creation page
    Then Template Configuration accordion should be open
    When I click on "Choose Ad" field and select an ad
    And I select Product Selection Method
    And I click "Update" button in Template Configuration section
    Then "Product Selection Method" confirmation modal should appear
    And modal title should be "Product Selection Method"
    And info icon should be visible
    And confirmation message should be displayed with selected method
    And selected method name should be bolded in message
    And "Cancel" button should be visible
    And "Proceed" button should be visible
    When I click "Proceed" button
    Then modal should close
    And Template Details accordion should open automatically

  @allure.severity.normal
  @sequential @login @templates @ui @modal @cancel
  Scenario: Product Selection Method Confirmation Modal - Cancel
    Given I navigate to template creation page
    Then Template Configuration accordion should be open
    When I select Product Selection Method
    And I click "Update" button
    Then "Product Selection Method" confirmation modal should appear
    When I click "Cancel" button
    Then modal should close
    And Template Details accordion should remain closed
    And Template Configuration section should remain open
    And user should be able to modify selection and try again

  @allure.severity.normal
  @sequential @login @templates @ui @accordion
  Scenario: Template Details Accordion Opens After Update
    Given I navigate to template creation page
    Then Template Configuration accordion should be open
    And Template Details accordion should be closed
    When I select Product Selection Method
    And I click "Update" button in Template Configuration section
    And I click "Proceed" in confirmation modal
    Then Template Details accordion should open automatically
    And Template Details section should be expanded
    And Template Configuration section should remain open
    And pre-filled disabled fields should be visible
    And user should be able to fill Template Details fields

  @allure.severity.normal
  @sequential @login @templates @ui @disabled-field @verification
  Scenario: Template Details - Pre-filled Disabled Fields Verification
    Given I navigate to template creation page
    And I complete Template Configuration
    And I click "Update" button and confirm Product Selection Method modal
    Then Template Details accordion should open
    And "Selected Ad(s)" field should be visible and disabled
    And selected ad name should be displayed correctly
    And "Ad Format" field should be visible and disabled
    And ad format value should be displayed correctly
    And "Ad Sizes" field should be visible and disabled
    And ad sizes value should be displayed correctly
    And all three fields should not be editable or focusable

  @allure.severity.normal
  @sequential @login @templates @ui @form-filling
  Scenario: Template Details - Fill All Required Fields
    Given I navigate to template creation page
    And I complete Template Configuration
    And I click "Update" button and confirm modal
    Then Template Details accordion should be open
    When I enter Template Name
    And I select Template Category from dropdown
    And I select Retailer from dropdown
    And I select Inventory Type from dropdown
    And I select Creative Style from dropdown
    And I enter Click-Through URL
    And I enter Template Description
    Then all required fields should be filled correctly
    And required fields should be marked with asterisk

  @allure.severity.normal
  @sequential @login @templates @ui @accordion @review
  Scenario: Review Template Attributes Accordion Opens After Update
    Given I navigate to template creation page
    And I complete Template Configuration
    And I fill Template Details
    When I click "Update" button in Template Details section
    Then "Review Template Attributes" accordion should open automatically
    And Template Configuration and Template Details sections should remain open
    And "Save Template" button should be enabled

  @allure.severity.normal
  @sequential @login @templates @ui @button-state @validation
  Scenario: Save Template Button Enabled After All Required Fields Filled
    Given I navigate to template creation page
    And I complete Template Configuration
    And I fill Template Details with all required fields
    When I click "Update" button in Template Details section
    Then "Review Template Attributes" accordion should open
    And "Save Template" button should be enabled
    And button should be clickable
    When I click "Save Template" button
    Then I should be redirected to Templates list page
    And created template should appear in templates list

  @allure.severity.normal
  @sequential @login @templates @ui @validation @button-state
  Scenario: Save Template Button Disabled Until All Required Fields Filled
    Given I navigate to template creation page
    Then Template Configuration accordion should be open
    And Template Details accordion should be closed
    And "Save Template" button should be disabled
    When I fill Template Configuration
    And I click "Update" button
    And I click "Proceed" in confirmation modal
    Then Template Details accordion should open
    And "Save Template" button should still be disabled
    When I enter Template Name
    Then "Save Template" button should still be disabled
    When I select Template Category
    And I select Retailer
    And I select Inventory Type
    And I select Creative Style
    And I enter Click-Through URL
    Then "Save Template" button should become enabled
    And button should be clickable

  @allure.severity.normal
  @sequential @login @templates @validation @edge-case
  Scenario: Template Name Validation - Special Characters
    Given I navigate to template creation page
    When I click on "Choose Ad" field and select an ad
    And I select Product Selection Method
    And I click "Update" button and confirm modal
    Then Template Details accordion should open
    When I enter template name with special characters
    And I fill other required fields
    And I click "Update" button in Template Details section
    Then validation should work correctly
    And appropriate message should appear if validation fails

  @allure.severity.normal
  @sequential @login @templates @validation @edge-case
  Scenario: Template Name Validation - Maximum Length
    Given I navigate to template creation page
    When I click on "Choose Ad" field and select an ad
    And I select Product Selection Method
    And I click "Update" button and confirm modal
    Then Template Details accordion should open
    When I enter template name exceeding maximum length
    And character count indicator should be visible if present
    And I fill other required fields
    And I click "Update" button in Template Details section
    Then validation error should appear
    And error message should indicate maximum length exceeded

  @allure.severity.normal
  @sequential @login @templates @validation @negative
  Scenario: Template Name Validation - Duplicate Name
    Given I create a template with name "Test Template 1"
    And I navigate to template creation page again
    When I click on "Choose Ad" field and select an ad
    And I select Product Selection Method
    And I click "Update" button and confirm modal
    Then Template Details accordion should open
    When I enter template name "Test Template 1"
    And I fill other required fields
    And I click "Update" button in Template Details section
    And I click "Save Template" button
    Then validation error should appear
    And error message should indicate duplicate name
    And form submission should be prevented

  @allure.severity.normal
  @sequential @login @templates @validation @negative @asset-source-mapping
  Scenario Outline: Validation - Asset Source Mapping Different Across Ad Units
    Given I navigate to template creation page
    When I click on "Choose Ad" field and search for ad "<Ad Name>"
    And I select the ad from search results
    And I select Product Selection Method "<Product Selection Method>"
    And I click "Update" button and confirm modal
    Then Template Details accordion should open
    When I enter Template Name "<Template Name>"
    And I fill all other required fields
    And I click "Update" button in Template Details section
    Then "Review Template Attributes" accordion should open
    When I click "Save Template" button
    Then error message should appear with text "The asset source mapping is different among the ad units present within the selected ad. Please map the same asset sources across all ad units."
    When I click Ok button on error dialog
    Then user should be routed back to Template Configuration tab
    And form fields should still be populated

    Examples:
      | Ad Name | Template Name | Product Selection Method |
      | Placeholder | Placeholder | Placeholder |
      # Note: Actual values are loaded dynamically from config/test-data/template-creation.ts in step definitions

  @allure.severity.normal
  @sequential @login @templates @verification @list
  Scenario: Verify Template in Templates List
    Given I create a template with known name and details
    Then I should be redirected to Templates list page after Save Template
    And URL pattern should be "/apps/accounts/<account_id>/templates"
    And "DaVinci Templates" tab should be selected
    And templates table should be visible
    And table columns should be displayed: Template Name, Product Selection Method, Date Created, Date Modified, Status, Action
    When I search for created template by name in search bar
    Then template should appear in table rows
    And template name should be displayed correctly
    And Product Selection Method should be displayed correctly
    And Date Created should be displayed
    And Date Modified should be displayed
    And Status should be displayed
    And Action icons should be visible
    And template details should match creation details

  @allure.severity.normal
  @sequential @login @templates @ui @warning-dialog @modal
  Scenario: Change Template Ad Warning Dialog
    Given I navigate to template creation page
    When I click on "Choose Ad" field
    Then "Select Ad" modal should open
    When I search for and select an ad "Ad 1"
    Then ad should be selected and modal should close
    And selected ad name "Ad 1" should appear in "Choose Ad" field
    When I click on "Choose Ad" field again
    Then "Select Ad" modal should open again
    When I search for and select a different ad "Ad 2"
    And I click radio button next to different ad
    And I click Ok button in modal
    Then "Change Template Ad" warning dialog should appear
    And dialog title should be "Change Template Ad"
    And warning icon should be visible
    And warning message text should be displayed
    When I click Ok button on warning dialog
    Then warning dialog should close
    And new ad should be selected
    And previous ad configuration should be lost

  @allure.severity.normal
  @sequential @login @templates @ui @warning-dialog @modal @cancel
  Scenario: Change Template Ad Warning Dialog - Cancel
    Given I navigate to template creation page
    When I click on "Choose Ad" field
    Then "Select Ad" modal should open
    When I search for and select an ad "Ad 1"
    Then ad should be selected
    When I click on "Choose Ad" field again
    And I search for and select a different ad "Ad 2"
    And I click radio button next to different ad
    And I click Ok button in modal
    Then "Change Template Ad" warning dialog should appear
    When I click Cancel button on warning dialog
    Then warning dialog should close
    And previous ad selection should be maintained
    And ad change should be cancelled

  @allure.severity.normal
  @sequential @login @templates @ui @modal @pagination
  Scenario: Select Ad Modal Pagination
    Given I navigate to template creation page
    When I click on "Choose Ad" field
    Then "Select Ad" modal should open
    And modal should display "Showing 1 to 10 of X Ads" where X > 10
    And pagination controls should be visible
    When I click Next button or page number 2
    Then page should change to show next set of ads
    And pagination text should update
    When I click Previous button or page number 1
    Then page should change back to first set of ads
    And pagination text should update
    When I click on a different page number
    Then page should change to show that page's ads
    And pagination text should update correctly

  @allure.severity.normal
  @sequential @login @templates @ui @modal @dropdown
  Scenario: Select Ad Modal Display Options
    Given I navigate to template creation page
    When I click on "Choose Ad" field
    Then "Select Ad" modal should open
    And "Display 10 Ads" dropdown should be visible
    When I click on "Display 10 Ads" dropdown
    Then dropdown options should be displayed
    When I select a different option "Display 20 Ads"
    Then number of ads displayed should change
    And pagination should update based on new display count
    And pagination text should update
    When I select another option "Display 50 Ads"
    Then number of ads displayed should change again
    And pagination should update accordingly

  @allure.severity.normal
  @sequential @login @templates @validation @negative @error-banner @multiple-errors
  Scenario: Validation - Multiple Fields Empty - Shows First Empty Field Error
    Given I navigate to template creation page
    When I click on "Choose Ad" field and select an ad
    And I select Product Selection Method
    And I click "Update" button and confirm modal
    Then Template Details accordion should open
    When I do NOT enter Template Name
    And I do NOT select Template Category
    And I fill other required fields
    And I click "Update" button in Template Details section
    Then red error banner should appear at the top of the form
    And error message text should be "Please provide Template Name"
    And error message should NOT mention Template Category
    And "Review Template Attributes" accordion should not open
    When I enter Template Name
    And I click "Update" button again
    Then red error banner should appear again
    And error message text should be "Please select Template Category"
    And error message should NOT mention Template Name
    When I select Template Category
    And I click "Update" button again
    Then error banner should not appear
    And "Review Template Attributes" accordion should open

  @allure.severity.normal
  @sequential @login @templates @validation @negative @error-banner @ui
  Scenario: Validation - Error Banner Dismissal
    Given I navigate to template creation page
    When I click on "Choose Ad" field and select an ad
    And I select Product Selection Method
    And I click "Update" button and confirm modal
    Then Template Details accordion should open
    When I do NOT enter Template Name
    And I fill other required fields
    And I click "Update" button in Template Details section
    Then red error banner should appear
    And error message should be "Please provide Template Name"
    And "X" button should be visible on error banner
    When I click "X" button on error banner
    Then error banner should be dismissed
    And form fields should remain unchanged
    And "Review Template Attributes" accordion should still not open
    When I enter Template Name
    And I click "Update" button again
    Then error banner should not appear
    And "Review Template Attributes" accordion should open

  @allure.severity.normal
  @sequential @login @templates @validation @negative @error-banner
  Scenario: Validation - Error Banner Field-Specific Messages
    Given I navigate to template creation page
    When I click on "Choose Ad" field and select an ad
    And I select Product Selection Method
    And I click "Update" button and confirm modal
    Then Template Details accordion should open
    When I test Template Name error
    And I test Template Category error
    And I test Click-Through URL error
    And I verify all fields filled correctly
    And I click "Update" button
    Then error banner should not appear
    And "Review Template Attributes" accordion should open

  @allure.severity.normal
  @sequential @login @templates @ui @search @list
  Scenario: Templates List Page - Search Functionality
    Given I navigate to Templates list page
    Then templates table should be visible
    And search bar should be visible with magnifying glass icon
    When I enter template name in search bar
    Then table should filter to show matching templates
    And only matching templates should be displayed
    When I clear search input
    Then all templates should be displayed again

  @allure.severity.normal
  @sequential @login @templates @ui @sorting @list
  Scenario: Templates List Page - Sort by Template Name
    Given I navigate to Templates list page
    Then templates table should be visible
    And "Template Name" column header should have sort arrows
    When I click on "Template Name" column header to sort ascending
    Then templates should be sorted alphabetically A-Z
    When I click on "Template Name" column header again to sort descending
    Then templates should be sorted reverse alphabetically Z-A
    And sort indicator should change direction

  @allure.severity.normal
  @sequential @login @templates @ui @sorting @list
  Scenario: Templates List Page - Sort by Date Created
    Given I navigate to Templates list page
    Then templates table should be visible
    And "Date Created" column header should have sort arrows
    When I click on "Date Created" column header to sort ascending
    Then templates should be sorted by date oldest first
    When I click on "Date Created" column header again to sort descending
    Then templates should be sorted by date newest first
    And sort indicator should change direction

  @allure.severity.normal
  @sequential @login @templates @ui @sorting @list
  Scenario: Templates List Page - Sort by Date Modified
    Given I navigate to Templates list page
    Then templates table should be visible
    And "Date Modified" column header should have sort arrows
    When I click on "Date Modified" column header to sort ascending
    Then templates should be sorted by modification date oldest first
    When I click on "Date Modified" column header again to sort descending
    Then templates should be sorted by modification date newest first
    And sort indicator should change direction

  @allure.severity.normal
  @sequential @login @templates @ui @list @actions
  Scenario: Templates List Page - Action Icons Visibility
    Given I navigate to Templates list page
    Then templates table should be visible
    And at least one template row should exist
    And Action column should be visible
    And action icons should be visible for each template row: edit, copy, view, delete, duplicate
    And icons should be clickable

  @allure.severity.normal
  @sequential @login @templates @ui @tabs @list
  Scenario: Templates List Page - Tab Navigation
    Given I navigate to Templates list page
    Then "DaVinci Templates" tab should be selected by default
    And templates table should show DaVinci templates
    When I click on "DCO Campaigns" tab
    Then "DCO Campaigns" tab should become selected
    And templates table should update to show DCO campaigns
    When I click on "DaVinci Templates" tab again
    Then "DaVinci Templates" tab should become selected
    And templates table should update to show DaVinci templates

  @allure.severity.normal
  @sequential @login @templates @ui @navigation
  Scenario: Templates List Page - Create DaVinci Commerce Template Button
    Given I navigate to Templates list page
    Then "Build a DaVinci Template" card should be visible
    And card should show orange icon
    And card description should be displayed
    And "Create DaVinci Commerce Template" button should be visible
    When I click "Create DaVinci Commerce Template" button
    Then I should be redirected to template creation page
    And URL pattern should be "/apps/accounts/<account_id>/templates/new"
    And template creation form should be displayed

