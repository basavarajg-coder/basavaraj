@agentic-template-builder @davinci-account @sequential @login
Feature: Generate new Agentic Template
  As a user, I want to navigate to Retail Media campaign page for a specific account and generate new Agentic Template using the Template Library

  Background:
    Given I navigate to the login page
    When I enter the username for "ishanparnami"
    And I enter the password for "ishanparnami"
    And I click the Sign In button
    Then I should be on the DaVinci Commerce platform home page
    Then I open the DaVinci Commerce product "Commerce Media Campaign Manager"
    When I search CMCM accounts for "AutomationDavinci"
    And I open the advertiser card "AutomationDavinci"
    Then I should be on the Retail Media campaigns page
    When I click on create new campaign button
    Then Template Library page should open

  @agentic-template-builder @brand-brief-sanity-check
  Scenario Outline: Generate template with Agentic AI for retailer <retailer_scenario>
    And I click on Generate Template with Agentic AI
    And I ensure the GenAI request panel is visible
    And I open the Brand Brief tab
    And I upload the brand brief file
    And I select retailer scenario "meijer-offsite"
    And I capture the workflow request id for "brand brief"
    And I click Generate template
    And I wait for template generation to complete
    Then I select template out of three options
    And I click on customise button in bottom right corner
    And I click on customize template tab
    And I preview all dimensions
    Then I close the Agentic template tab

@agentic-template-builder @website-url-sanity-check @sanity
Scenario Outline: Generate template with Agentic AI for retailer <retailer_scenario> using website url <website_url>
    And I click on Generate Template with Agentic AI
    And I ensure the GenAI request panel is visible
    And I open the website url tab
    And I enter the website url "https://www.jbl.com/"
    And I select retailer scenario "tesco-onsite"
    And I capture the workflow request id for "website url"
    And I click Generate template
    And I wait for template generation to complete
    Then I select template out of three options
    And I click on customise button in bottom right corner
    And I click on customize template tab
    And I preview all dimensions
    Then I close the Agentic template tab

@agentic-template-builder @designFile-PDF-sanity-check 
# Design File PDF only supports along with Brand Brief/website url not alone
Scenario Outline: Generate template with Agentic AI for retailer <retailer_scenario>
    And I click on Generate Template with Agentic AI
    And I ensure the GenAI request panel is visible
    And I open the design file tab
    And I upload the design file "AuroBrew.pdf"
    And I open the Brand Brief tab
    And I upload the brand brief file
    And I select retailer scenario "target-onsite"
    And I capture the workflow request id for "design file"
    And I click Generate template
    And I wait for template generation to complete
    Then I select template out of three options
    And I click on customise button in bottom right corner
    And I click on customize template tab
    And I preview all dimensions
    Then I close the Agentic template tab

@agentic-template-builder @designFile-PSD-sanity-check
# Design File PSD supports along with Brand Brief/website url and alone both
Scenario Outline: Generate template with Agentic AI for retailer <retailer_scenario>
    And I click on Generate Template with Agentic AI
    And I ensure the GenAI request panel is visible
    And I open the design file tab
    And I upload the design file "Offsite_300x250"
    And I select retailer scenario "walmart-offsite"
    And I capture the workflow request id for "design file"
    And I click Generate template
    And I wait for template generation to complete
    Then I select template out of three options
    And I click on customise button in bottom right corner
    And I click on customize template tab
    And I preview all dimensions
    Then I close the Agentic template tab

@agentic-template-builder @designFile-IMG-sanity-check
# Design File Image supports along with Brand Brief/website url and alone both
Scenario Outline: Generate template with Agentic AI for retailer <retailer_scenario>
    And I click on Generate Template with Agentic AI
    And I ensure the GenAI request panel is visible
    And I open the design file tab
    And I upload the design file "DBL-300x600"
    And I select retailer scenario "amazon-onsite"
    And I capture the workflow request id for "design file"
    And I click Generate template
    And I wait for template generation to complete
    Then I select template out of three options
    And I click on customise button in bottom right corner
    And I click on customize template tab
    And I preview all dimensions
    Then I close the Agentic template tab
