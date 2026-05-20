# UYOA Display Template Test Cases
# Based on: test-plans/templates/test-plan-uyoa-display-template.md
# Reference: https://docs.jivox.com/davinci-commerce-ai/upload-your-own-assets--uyoa--display-template

@sequential @login @uyoa @critical @smoke
Feature: Upload Your Own Assets (UYOA) Display Template
  As a template account user
  I want to create display templates using my own uploaded assets (UYOA)
  So that I can run campaigns with custom creatives without product/offer feeds

  Background:
    Given I navigate to the login page
    When I enter valid email
    And I enter valid password
    And I click the Sign In button
    Then I should be redirected to the dashboard
    #Given I am on the dashboard
    When I navigate to Template Account
    And I navigate to Ads page

  # ---------------------------------------------------------------------------
  # Step 2: Ad Creation Workflow (UYOA) - Happy Path
  # ---------------------------------------------------------------------------

  @uyoa @ad-creation @happy-path @smoke @banner @allure.severity.critical
  Scenario Outline: UYOA - Create Banner Ad Happy Path
    # Navigate and handle draft
    When I click Create new Ad button
    And I handle draft modal if it appears
    And I navigate to Create Ad page
    # UYOA: Banner + Dynamic Canvas Studio only (not Creative Design Studio)
    And I select Banner ad unit type
    And I select Dynamic Canvas Studio
    # UYOA: Verify Creative Asset Source is OFF before upload
    And I verify Creative Asset Source is OFF for UYOA
    # Upload from Local - master ZIP
    And I upload HTML file "<sizeFilePath>" for ad size "<adUnitType>"
    And I dismiss file size warning if it appears
    And I verify assets are parsed and displayed
    # Map Assets modal (Connect/Map icon)
    When I click Connect/Map icon button to open Map Assets modal
    And I verify Map Assets modal is open
    And I map static fields with mappings:
      | Static Field Name      | Asset Source Column |
      | Creative Name          | Creative Name        |
      | Creative Group         | Creative Group       |
      | Reporting Key          | Reporting Key        |
    And I map all dynamic assets with mappings:
      | Creative Asset Name | Asset Source Column |
      | Productimage        | Product Image       |
      | BrandLogo           | Brand Logo          |
      | RetailerLogo        | Retailer Logo       |
      | ProductName         | Product Name        |
      | CTACopy             | CTA Copy            |
      | product-name-color  | Product Name Color  |
      | CTACopy.color       | CTA Copy Color      |
    And I save asset mappings
    And I verify asset mappings are saved
    And I fill ad name with "<adName>"
    When I click Save Ad button
    And I verify ad is saved successfully
    Then I should see success message for ad creation

    Examples:
      | sizeFilePath                                | adUnitType                    | adName                    |
      | config/test_data/html-ads/ad1/300x250.zip   | IAB Medium Rectangle (300x250) | UYOA Ad 300x250           |
      | config/test_data/html-ads/ad1/728x90 3.zip  | IAB Leaderboard (728x90)        | UYOA Ad 728x90            |

  # ---------------------------------------------------------------------------
  # UYOA Critical: Creative Asset Source must be OFF
  # ---------------------------------------------------------------------------

 