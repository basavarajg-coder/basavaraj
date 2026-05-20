@allure.epic.DaVinci_Commerce
@allure.feature.Media_Channel_Creation
Feature: Media Channel Creation
  As a DaVinci Commerce user
  I want to create media channels for campaign execution
  So that I can connect my account to external advertising platforms (DSPs)

  Background:
    Given I navigate to the login page
    When I enter valid email
    And I enter valid password
    And I click the Sign In button
    Then I should be redirected to the dashboard

  @sequential @login @media-channels @media-channel-creation @happy-path @critical @smoke @non-integrated @allure.severity.critical @sanity
  Scenario: Create Non-Integrated Media Channel with minimum required fields
    Given I am logged in to DaVinci Commerce platform
    And I navigate to DaVinci Account (Campaigns page)
    And I click "All Advertisers" in the breadcrumb
    When I navigate to Media Channels section
    And I click "+ Add Media Channel" button
    And I enter a unique media channel name "Test Non-Integrated Channel"
    And I select media channel type "Off-site"
    And I select ad server "amazonads Amazon" from dropdown
    And I select "Creative Generation" for campaign activation
    And I click "Save Media Channel" button
    Then the media channel should be created successfully
    And the media channel should appear in the media channels table

  @sequential @login @media-channels @media-channel-creation @happy-path @critical @smoke @integrated @trade-desk-auth @allure.severity.critical @sanity
  Scenario: Create Integrated Media Channel with The Trade Desk authentication
    Given I am logged in to DaVinci Commerce platform
    And I navigate to DaVinci Account (Campaigns page)
    And I click "All Advertisers" in the breadcrumb
    When I navigate to Media Channels section
    And I click "+ Add Media Channel" button
    And I enter a unique media channel name "Test Integrated TTD Channel"
    And I select media channel type "Off-site"
    And I select ad server "The Trade Desk" from dropdown
    And Step 4 changes to "Integrate The Trade Desk Account (Optional)"
    And I toggle the integration switch to ON
    And I enter access token "TEST_TTD_ACCESS_TOKEN" in the Access Token field
    And I click "Verify" button
    And the access token is verified successfully
    And I click "Save Media Channel" button
    Then the media channel should be created successfully
    And the media channel should appear in the media channels table with integration enabled

  @sequential @login @media-channels @media-channel-creation @negative @validation @required-fields @media-channel-name @allure.severity.normal @sanity
  Scenario: Create Media Channel without Media Channel Name
    Given I am logged in to DaVinci Commerce platform
    And I navigate to DaVinci Account (Campaigns page)
    And I click "All Advertisers" in the breadcrumb
    When I navigate to Media Channels section
    And I click "+ Add Media Channel" button
    And I leave Media Channel Name field empty
    And I select media channel type "Off-site"
    And I select ad server "amazonads Amazon" from dropdown
    And I select "Creative Generation" for campaign activation
    And I click "Save Media Channel" button
    Then I should see a red error message box with text "Error Please enter a Media Channel name."
    And the media channel should not be created
    And I should remain on the media channel creation form

  @sequential @login @media-channels @media-channel-creation @happy-path @default-selection @campaign-activation @allure.severity.normal @sanity
  Scenario: Create Media Channel with default Tag Generation selection
    Given I am logged in to DaVinci Commerce platform
    And I navigate to DaVinci Account (Campaigns page)
    And I click "All Advertisers" in the breadcrumb
    When I navigate to Media Channels section
    And I click "+ Add Media Channel" button
    And I enter a unique media channel name "Test Channel With Default Activation"
    And I select media channel type "Off-site"
    And I select ad server "amazonads Amazon" from dropdown
    And I verify "Tag Generation" is selected by default for campaign activation
    And I do NOT explicitly select any campaign activation option
    And I click "Save Media Channel" button
    Then the media channel should be created successfully
    And the media channel should appear in the media channels table

  @sequential @login @media-channels @media-channel-creation @negative @validation @duplicate-name @allure.severity.normal @sanity
  Scenario Outline: Create Media Channel with duplicate name
    Given I am logged in to DaVinci Commerce platform
    And a media channel with name from test data already exists
    And I navigate to DaVinci Account (Campaigns page)
    And I click "All Advertisers" in the breadcrumb
    When I navigate to Media Channels section
    And I click "+ Add Media Channel" button
    And I enter duplicate media channel name from test data
    And I select media channel type from test data
    And I select ad server from test data dropdown
    And I select campaign activation from test data
    And I click "Save Media Channel" button
    And the media channel should not be created
    And I should remain on the media channel creation form

    Examples:
      | testDataIndex |
      | 0             |
      | 1             |

  @sequential @login @media-channels @media-channel-creation @negative @cancel @allure.severity.minor @sanity
  Scenario: Cancel Media Channel creation
    Given I am logged in to DaVinci Commerce platform
    And I navigate to DaVinci Account (Campaigns page)
    And I click "All Advertisers" in the breadcrumb
    When I navigate to Media Channels section
    And I click "+ Add Media Channel" button
    And I enter media channel name "Test Cancel Channel"
    And I select media channel type "Off-site"
    And I select ad server "amazonads Amazon" from dropdown
    And I click "X Cancel" button
    Then I should be returned to media channels list
    And no changes should be saved

  @sequential @login @media-channels @media-channel-creation @parameterized @channel-types @allure.severity.normal @sanity
  Scenario Outline: Create Media Channel with different channel types
    Given I am logged in to DaVinci Commerce platform
    And I navigate to DaVinci Account (Campaigns page)
    And I click "All Advertisers" in the breadcrumb
    When I navigate to Media Channels section
    And I click "+ Add Media Channel" button
    And I enter a unique media channel name "<channelName>"
    And I select media channel type "<channelType>"
    And I select ad server "<adServer>" from dropdown
    And I select "<activationOption>" for campaign activation
    And I click "Save Media Channel" button
    Then the media channel should be created successfully
    And the media channel should appear in the media channels table with type "<channelType>"

    Examples:
      | channelName              | channelType   | adServer            | activationOption    |
      | Test Off-site Channel    | Off-site      | amazonads Amazon    | Creative Generation |
      | Test Off-site Channel      | Off-site       | Google Ad Manager   | Tag Generation      |
      | Test In-store DOOH Channel | In-store/DOOH | amazonads Amazon    | Tag Generation      |
      | Test Social Channel      | Social         | Meta                | Tag Generation      |

  @sequential @login @media-channels @media-channel-creation @parameterized @ad-servers @non-integrated @allure.severity.normal @sanity
  Scenario Outline: Create Non-Integrated Media Channel with different ad servers
    Given I am logged in to DaVinci Commerce platform
    And I navigate to DaVinci Account (Campaigns page)
    And I click "All Advertisers" in the breadcrumb
    When I navigate to Media Channels section
    And I click "+ Add Media Channel" button
    And I enter a unique media channel name "<channelName>"
    And I select media channel type "<channelType>"
    And I select ad server "<adServer>" from dropdown
    And I select "<activationOption>" for campaign activation
    And I click "Save Media Channel" button
    Then the media channel should be created successfully
    And the media channel should appear in the media channels table with ad server "<adServer>"

    Examples:
      | channelName              | channelType | adServer            | activationOption    |
      | Test Amazon Non-Int      | Off-site    | amazonads Amazon    | Creative Generation |
      | Test Google Non-Int      | Off-site    | Google Ad Manager   | Tag Generation      |
      | Test TTD Non-Int         | Off-site    | The Trade Desk      | Tag Generation      |

