# Test Plan: Media Channel Creation

## Test Type

**UI Tests** - Tests will be placed in `features/davinci-accounts/` folder

## Feature Name

**Media Channel Creation**

## Overview

This test plan covers comprehensive testing of media channel creation functionality in DaVinci Commerce platform. Media channels connect DaVinci Commerce accounts to external advertising platforms (DSPs) and are essential for campaign execution.

**Key Flow:**

1. Login to DaVinci Commerce platform
2. Navigate to DaVinci Account (shows Campaigns page with breadcrumb "All Advertisers >> [Account] >> Campaign")
3. Click on "All Advertisers" in the breadcrumb
4. Navigate to Media Channels section (from All Advertisers view)
5. Click "+ Add Media Channel" button
6. Fill in media channel configuration (name, type, ad server)
7. Optionally authenticate with The Trade Desk (Integrated) or skip (Non-Integrated)
8. Configure campaign activation behavior
9. Optionally configure S3 export location
10. Save the media channel

**Two Types of Media Channels:**

1. **Integrated Media Channel**: Created with DSP authentication
   - **The Trade Desk Integration**:
     - Step 4 changes to "Integrate The Trade Desk Account (Optional)"
     - Enter Access Token in text input field
     - Toggle switch to enable/disable integration (purple toggle)
     - Click "Verify" button to verify access token
     - Campaign activation options become radio buttons (select one: Creative Generation OR Tag Generation)
     - Enables direct publishing to The Trade Desk

2. **Non-Integrated Media Channel**: Created without DSP authentication
   - **For The Trade Desk**: Toggle switch is OFF, or Access Token is not entered/verified
   - Campaign activation options are checkboxes (can select one or both: Creative Generation AND/OR Tag Generation)
   - Campaigns must be exported and uploaded manually

**Important Notes:**

- Integration behavior depends on the selected Ad Server (DSP)
- The Trade Desk uses Access Token authentication (in-page form)
- Integration results in radio buttons for campaign activation
- Non-integrated channels always use checkboxes for campaign activation

## Preconditions / Test Data

### Environment Configuration

**CRITICAL:** Tests are designed to run across ALL environments (qa1, qa2, qa3, qa4, qa5, etc.)

- **Environment:** Determined by `TEST_ENV` environment variable (defaults to `qa3`)
- **Base URL:** Use `loadEnvironmentConfig(envName).baseUrl` from `src/framework/env-loader.ts`
- **Credentials:** From `config/environments/<env>.ts`
  - Username: Use `envConfig.credentials.username`
  - Password: Use `envConfig.credentials.password`
- **DaVinci Account ID:** Use `envConfig.davinciAccountId` from environment config (if available)
- **Organization:** Each environment has multiple organizations (retailers) with vanity URLs
  - Each organization acts as a separate application instance

**Environment Selection:**

- Set `TEST_ENV` environment variable: `TEST_ENV=qa5 npm run test:cucumber`
- Defaults to `qa3` if not specified
- Tests automatically use environment-specific configuration

### Test Data Requirements

**CRITICAL:** Test data is environment-specific. Media channel names MUST be unique - cannot reuse names.

**Test Data Source:** `config/test-data/media-channel-creation.ts`

**Loading Test Data:**

```typescript
import {
  getMediaChannelTestData,
  getMediaChannelConfigurations,
  getMediaChannelConfigurationsByIntegration,
  generateUniqueMediaChannelName,
  getAvailableAdServers,
  getAvailableChannelTypes,
} from "config/test-data/media-channel-creation";

// Get all test data for current environment
const testData = getMediaChannelTestData();

// Get all configurations (array of configuration objects)
const allConfigurations = getMediaChannelConfigurations();

// Get configurations filtered by integration type
const integratedConfigs = getMediaChannelConfigurationsByIntegration(
  undefined,
  true
);
const nonIntegratedConfigs = getMediaChannelConfigurationsByIntegration(
  undefined,
  false
);

// Use a specific configuration object
const config = allConfigurations[0]; // Get first configuration
const channelName = generateUniqueMediaChannelName(config.channelNamePrefix);
const channelType = config.channelType;
const adServer = config.adServer;
const isIntegrated = config.isIntegrated;
const integrationMethod = config.integrationMethod; // 'amazon-ads' or 'trade-desk' (if integrated)
const campaignActivation = config.campaignActivation; // Array: ["Creative Generation"] or ["Tag Generation"] or both
const accessToken = config.accessToken; // Only if isIntegrated is true and integrationMethod is 'trade-desk'

// Get available ad servers for parameterized testing
const adServers = getAvailableAdServers();

// Get available channel types for parameterized testing
const channelTypes = getAvailableChannelTypes();
```

**Test Data Structure:**

**CRITICAL:** Test data is now structured as an **array of configuration objects**. Each configuration object contains ALL settings needed to create one media channel.

**Configuration Object Structure:**

Each configuration object (`MediaChannelConfig`) contains:

- **channelNamePrefix:** Prefix for generating unique names (e.g., "QA3 Media Channel Non-Integrated")
  - Used with `generateUniqueMediaChannelName()` to create unique channel names
  - **CRITICAL:** Media channel names cannot be reused - must be unique for each test

- **channelType:** Radio button selection (select one)
  - Options: "Off-site", "Social", "On-site", "In-store/DOOH"
  - Stored in each configuration object

- **adServer:** Dropdown selection
  - Options: "amazonads Amazon", "The Trade Desk", "Google Ad Manager", "PromoteIQ PromoteIQ", etc.
  - Stored in each configuration object

- **isIntegrated:** Boolean flag
  - `true`: Integrated media channel (requires authentication)
  - `false`: Non-Integrated media channel (no authentication)

- **integrationMethod:** String (only required if `isIntegrated` is `true`)
  - `'amazon-ads'`: Follow Amazon Ads OAuth flow (new tab redirect)
    - Click "Sign In with Amazon ads" button
    - Redirects to new tab for Amazon authorization
    - User must click "Allow" on Amazon authorization page
    - After authentication: Shows "Authenticated" status in green
  - `'trade-desk'`: Follow The Trade Desk Access Token flow (in-page form)
    - Step 4 changes to "Integrate The Trade Desk Account (Optional)"
    - Enter Access Token in text input field
    - Toggle switch to enable integration (turn ON)
    - Click "Verify" button to verify access token
    - After verification: Integration is enabled

- **campaignActivation:** Array of strings
  - **For Non-Integrated (`isIntegrated: false`):** Can select one or both
    - `["Creative Generation"]` - Select only Creative Generation
    - `["Tag Generation"]` - Select only Tag Generation
    - `["Creative Generation", "Tag Generation"]` - Select both (checkboxes)
  - **For Integrated (`isIntegrated: true`):** Must select only one
    - `["Creative Generation"]` - Select only Creative Generation (radio button)
    - `["Tag Generation"]` - Select only Tag Generation (radio button)
    - **CRITICAL:** Array must contain only ONE option for integrated channels

- **accessToken:** String (only required if `isIntegrated` is `true` and `integrationMethod` is `'trade-desk'`)
  - The Trade Desk access token for integration
  - Used when verifying The Trade Desk integration

- **s3Export:** Object (optional)
  - Service Name: Text input
  - Root Directory for Cloud Service: Text input
  - Access Key: Masked input (with eye icon to reveal/hide)
  - Secret Key: Masked input (with eye icon to reveal/hide)

**Example Configuration Objects:**

```typescript
// Non-Integrated Media Channel - Amazon Ads - One activation option
{
  channelNamePrefix: "QA3 Media Channel Non-Integrated",
  channelType: "Off-site",
  adServer: "amazonads Amazon",
  isIntegrated: false,
  campaignActivation: ["Creative Generation"]
}

// Non-Integrated Media Channel - Amazon Ads - Both activation options
{
  channelNamePrefix: "QA3 Media Channel Non-Integrated",
  channelType: "Off-site",
  adServer: "amazonads Amazon",
  isIntegrated: false,
  campaignActivation: ["Creative Generation", "Tag Generation"]
}

// Integrated Media Channel - Amazon Ads - One activation option (radio button)
{
  channelNamePrefix: "QA3 Media Channel Integrated",
  channelType: "Off-site",
  adServer: "amazonads Amazon",
  isIntegrated: true,
  integrationMethod: "amazon-ads",
  campaignActivation: ["Creative Generation"] // Only one option for integrated
}

// Integrated Media Channel - The Trade Desk - One activation option (radio button)
{
  channelNamePrefix: "QA3 Media Channel Integrated",
  channelType: "On-site",
  adServer: "The Trade Desk",
  isIntegrated: true,
  integrationMethod: "trade-desk",
  accessToken: "TODO", // The Trade Desk access token
  campaignActivation: ["Tag Generation"] // Only one option for integrated
}
```

**Environment-Specific Test Data:**

- **QA3:** Test data stored in `testDataByEnvironment.qa3`
- **QA4:** Test data stored in `testDataByEnvironment.qa4`
- **QA5:** Test data stored in `testDataByEnvironment.qa5`
- Add more environments as needed

### Session Management

- **CRITICAL:** Platform uses server-side session storage
- Same credentials CANNOT be used from multiple browsers simultaneously
- Tests with login MUST run sequentially (`@sequential`, `@login` tags)
- Use primary `credentials` from environment config (NOT credentialsPool) for sequential tests

## Cross-Feature Impact Analysis

### Features Affected by Media Channel Creation

1. **Campaign Creation:**
   - Media channels must be created before campaigns can be launched
   - Created media channels appear in campaign creation form
   - Campaigns use media channels for execution
   - **Verification Scenario:** Verify created media channel appears in campaign creation media channel dropdown

2. **Media Channel Syncing:**
   - Created media channels can be synced to DaVinci Commerce accounts
   - Media channels are synced in Settings → Media Channel Setting
   - **Verification Scenario:** Verify created media channel appears in sync dropdown in Settings

3. **Campaign Management:**
   - Campaigns display media channel information
   - Campaign list can be filtered by media channel
   - **Verification Scenario:** Verify campaign list filter by media channel works with newly created channel

4. **Settings Page:**
   - Media Channel Setting section displays synced channels
   - **Verification Scenario:** Verify Settings page Media Channel Setting section displays correctly after channel creation

### Verification Scenarios for Affected Features

**Scenario:** Verify Media Channel Appears in Campaign Creation After Creation

- **Purpose:** Ensure created media channel is available for campaign creation
- **Steps:**
  1. Create media channel (Integrated or Non-Integrated)
  2. Navigate to DaVinci Commerce account (Campaigns page)
  3. Navigate to campaign creation
  4. Verify media channel appears in media channel selection dropdown
- **Tags:** `@verification`, `@cross-feature`, `@campaign-creation`

**Scenario:** Verify Media Channel Appears in Sync Dropdown After Creation

- **Purpose:** Ensure created media channel can be synced to accounts
- **Steps:**
  1. Create media channel
  2. Navigate to Settings → Media Channel Setting
  3. Click + icon to add media channel
  4. Verify created media channel appears in sync dropdown
- **Tags:** `@verification`, `@cross-feature`, `@media-channel-sync`

**Scenario:** Verify Campaign List Filter by Media Channel Works with New Channel

- **Purpose:** Ensure campaigns can be filtered by newly created media channel
- **Steps:**
  1. Create media channel
  2. Sync media channel to account (if needed)
  3. Create campaign with new media channel
  4. Navigate to campaign list
  5. Filter by new media channel
  6. Verify campaign appears in filtered list
- **Tags:** `@verification`, `@cross-feature`, `@campaign-management`

## Test Scenarios

### 1. Happy Path: Create Non-Integrated Media Channel (Minimum Required Fields)

**Scenario:** User should be able to create a Non-Integrated media channel with minimum required fields

**Purpose:** Test basic media channel creation without DSP authentication

**Steps:**

1. Given I am logged in to DaVinci Commerce platform
2. And I navigate to DaVinci Account (Campaigns page)
3. And I click "All Advertisers" in the breadcrumb
4. When I navigate to Media Channels section
5. And I click "+ Add Media Channel" button
6. And I enter a unique media channel name "{channelName}"
7. And I select media channel type "{channelType}" (e.g., "Off-site")
8. And I select ad server "{adServer}" from dropdown (e.g., "amazonads Amazon")
9. And I select "{activationOption}" for campaign activation (checkbox - can select one or both)
10. And I click "Save Media Channel" button
11. Then the media channel should be created successfully
12. 13. And the media channel should appear in the media channels table

**Test Data:**

- Use configuration object from `getMediaChannelConfigurationsByIntegration(undefined, false)` (non-integrated)
- Example:
  ```typescript
  const config = getMediaChannelConfigurationsByIntegration(
    undefined,
    false
  )[0];
  const channelName = generateUniqueMediaChannelName(config.channelNamePrefix);
  const channelType = config.channelType;
  const adServer = config.adServer;
  const campaignActivation = config.campaignActivation; // Array: can be one or both for non-integrated
  ```

**Tags:** `@sequential`, `@login`, `@media-channels`, `@media-channel-creation`, `@happy-path`, `@critical`, `@smoke`, `@non-integrated`

**Assertions:**

- Media channel creation form is displayed
- All required fields are present
- Media channel is saved successfully
- Success message is displayed
- Media channel appears in list with correct name, type, and ad server

### 2. Happy Path: Create Integrated Media Channel (With The Trade Desk Authentication)

**Scenario:** User should be able to create an Integrated media channel with The Trade Desk authentication

**Purpose:** Test media channel creation with The Trade Desk access token authentication (Integrated type)

**Steps:**

1. Given I am logged in to DaVinci Commerce platform
2. And I navigate to DaVinci Account (Campaigns page)
3. And I click "All Advertisers" in the breadcrumb
4. When I navigate to Media Channels section
5. And I click "+ Add Media Channel" button
6. And I enter a unique media channel name "{channelName}"
7. And I select media channel type "{channelType}"
8. And I select ad server "{adServer}" from dropdown (e.g., "The Trade Desk")
9. And Step 4 changes to "Integrate The Trade Desk Account (Optional)"
10. And I enter access token "{accessToken}" in the Access Token field
11. And I toggle the integration switch to ON
12. And I click "Verify" button
13. And the access token is verified successfully
14. And I select "{activationOption}" for campaign activation (radio button - select one)
15. And I click "Save Media Channel" button
16. Then the media channel should be created successfully
17. 18. And the media channel should appear in the media channels table with integration enabled

**Test Data:**

- Use configuration object from `getMediaChannelConfigurationsByIntegration(undefined, true)` filtered by `integrationMethod: 'trade-desk'`
- Example:
  ```typescript
  const configs = getMediaChannelConfigurationsByIntegration(undefined, true);
  const config = configs.find(
    (c) =>
      c.integrationMethod === "trade-desk" && c.adServer === "The Trade Desk"
  )[0];
  const channelName = generateUniqueMediaChannelName(config.channelNamePrefix);
  const channelType = config.channelType;
  const adServer = config.adServer;
  const accessToken = config.accessToken; // The Trade Desk access token
  const campaignActivation = config.campaignActivation; // Array: must contain only one option for integrated
  ```

**Tags:** `@sequential`, `@login`, `@media-channels`, `@media-channel-creation`, `@happy-path`, `@critical`, `@smoke`, `@integrated`, `@trade-desk-auth`

**Assertions:**

- Media channel creation form is displayed
- Step 4 shows "Integrate The Trade Desk Account (Optional)" (not "Sign In with Amazon ads")
- Access Token input field is present
- Toggle switch is present and can be toggled
- "Verify" button is clickable
- After verification, integration is enabled
- Campaign activation options are radio buttons (mutually exclusive)
- Media channel is saved successfully
- Success message is displayed
- Media channel appears in list with integration enabled

**Special Handling:**

- Step 4 UI changes based on selected ad server
- Access token verification may show success/error message
- Toggle switch must be ON for integration to be active

### 3. Happy Path: Create Media Channel with S3 Export Configuration

**Scenario:** User should be able to create a media channel with S3 export location configured

**Purpose:** Test media channel creation with optional S3 export configuration

**Steps:**

1. Given I am logged in to DaVinci Commerce platform
2. And I navigate to DaVinci Account (Campaigns page)
3. And I click "All Advertisers" in the breadcrumb
4. When I navigate to Media Channels section
5. And I click "+ Add Media Channel" button
6. And I enter a unique media channel name "{channelName}"
7. And I select media channel type "{channelType}"
8. And I select ad server "{adServer}" from dropdown
9. And I select "{activationOption}" for campaign activation
10. And I enter S3 service name "{s3ServiceName}"
11. And I enter S3 root directory "{s3RootDirectory}"
12. And I enter S3 access key "{s3AccessKey}"
13. And I enter S3 secret key "{s3SecretKey}"
14. And I click "Save Media Channel" button
15. Then the media channel should be created successfully
16. 17. And the media channel should appear in the media channels table

**Test Data:**

- Use any configuration object from `getMediaChannelConfigurations()` and add S3 export configuration
- Example:
  ```typescript
  const config = getMediaChannelConfigurations()[0];
  const channelName = generateUniqueMediaChannelName(config.channelNamePrefix);
  const channelType = config.channelType;
  const adServer = config.adServer;
  const campaignActivation = config.campaignActivation;
  const s3Export = config.s3Export; // Optional: Service Name, Root Directory, Access Key, Secret Key
  ```

**Tags:** `@sequential`, `@login`, `@media-channels`, `@media-channel-creation`, `@happy-path`, `@s3-export`, `@optional-fields`

**Assertions:**

- S3 export section is displayed
- All S3 fields are present (Service Name, Root Directory, Access Key, Secret Key)
- Access Key and Secret Key are masked (show asterisks)
- Eye icon is present to reveal/hide masked fields
- Media channel is saved successfully with S3 configuration
- Success message is displayed

### 4. Parameterized: Create Media Channel with Different Channel Types

**Scenario Outline:** User should be able to create media channels with different channel types

**Purpose:** Test media channel creation with all available channel type options (parameterized)

**Steps:**

1. Given I am logged in to DaVinci Commerce platform
2. And I navigate to DaVinci Account (Campaigns page)
3. And I click "All Advertisers" in the breadcrumb
4. When I navigate to Media Channels section
5. And I click "+ Add Media Channel" button
6. And I enter a unique media channel name "{channelName}"
7. And I select media channel type "{channelType}"
8. And I select ad server "{adServer}" from dropdown
9. And I select "{activationOption}" for campaign activation
10. And I click "Save Media Channel" button
11. Then the media channel should be created successfully
12. 13. And the media channel should appear in the media channels table with type "{channelType}"

**Examples:**

| channelName   | channelType   | adServer            | activationOption    |
| ------------- | ------------- | ------------------- | ------------------- |
| {uniqueName1} | Off-site      | amazonads Amazon    | Creative Generation |
| {uniqueName2} | Social        | Google Ad Manager   | Tag Generation      |
| {uniqueName3} | On-site       | PromoteIQ PromoteIQ | Creative Generation |
| {uniqueName4} | In-store/DOOH | amazonads Amazon    | Tag Generation      |

**Note:** channelName values should be generated dynamically using `generateUniqueMediaChannelName()` for each example

**Tags:** `@sequential`, `@login`, `@media-channels`, `@media-channel-creation`, `@happy-path`, `@parameterized`, `@channel-types`

**Assertions:**

- All channel type radio buttons are present
- Only one channel type can be selected at a time
- Selected channel type is saved correctly
- Media channel appears in list with correct type

### 5. Parameterized: Create Media Channel with Different Ad Servers (Non-Integrated)

**Scenario Outline:** User should be able to create Non-Integrated media channels with different ad servers

**Purpose:** Test Non-Integrated media channel creation with all available ad server options (parameterized)

**Steps:**

1. Given I am logged in to DaVinci Commerce platform
2. And I navigate to DaVinci Account (Campaigns page)
3. And I click "All Advertisers" in the breadcrumb
4. When I navigate to Media Channels section
5. And I click "+ Add Media Channel" button
6. And I enter a unique media channel name "{channelName}"
7. And I select media channel type "{channelType}"
8. And I select ad server "{adServer}" from dropdown
9. And I verify integration is NOT enabled (toggle is OFF or "Sign In" button not clicked)
10. And I select "{activationOption}" for campaign activation (checkbox - can select one or both)
11. And I click "Save Media Channel" button
12. Then the media channel should be created successfully
13. 14. And the media channel should appear in the media channels table with ad server "{adServer}"

**Examples:**

| channelName   | channelType | adServer            | activationOption    |
| ------------- | ----------- | ------------------- | ------------------- |
| {uniqueName1} | Off-site    | amazonads Amazon    | Creative Generation |
| {uniqueName2} | Off-site    | Google Ad Manager   | Tag Generation      |
| {uniqueName3} | Off-site    | PromoteIQ PromoteIQ | Creative Generation |
| {uniqueName4} | Off-site    | The Trade Desk      | Tag Generation      |

**Note:**

- channelName values should be generated dynamically using `generateUniqueMediaChannelName()` for each example
- adServer values should come from `getAvailableAdServers()` function (environment-specific)
- integrationType: "non-integrated" for all examples
- Campaign activation options are checkboxes (can select one or both)

**Tags:** `@sequential`, `@login`, `@media-channels`, `@media-channel-creation`, `@happy-path`, `@parameterized`, `@ad-servers`, `@non-integrated`

**Assertions:**

- Ad server dropdown is searchable
- All available ad servers are present in dropdown
- Selected ad server is saved correctly
- Integration is NOT enabled (Non-Integrated)
- Campaign activation options are checkboxes
- Media channel appears in list with correct ad server

### 5a. Parameterized: Create Media Channel Using Configuration Objects

**Scenario Outline:** User should be able to create media channels using pre-configured test data objects

**Purpose:** Comprehensive parameterized test using configuration objects from test data array

**Steps:**

1. Given I am logged in to DaVinci Commerce platform
2. And I navigate to DaVinci Account (Campaigns page)
3. And I click "All Advertisers" in the breadcrumb
4. When I navigate to Media Channels section
5. And I click "+ Add Media Channel" button
6. And I enter a unique media channel name "{channelName}"
7. And I select media channel type "{channelType}"
8. And I select ad server "{adServer}" from dropdown
9. And I configure integration based on configuration (isIntegrated: {isIntegrated}, integrationMethod: {integrationMethod})
10. And I select campaign activation options "{campaignActivation}"
11. And I click "Save Media Channel" button
12. Then the media channel should be created successfully
13. 14. And the media channel should appear in the media channels table

**Examples:**

| channelName   | channelType   | adServer            | isIntegrated | integrationMethod | campaignActivation                 |
| ------------- | ------------- | ------------------- | ------------ | ----------------- | ---------------------------------- |
| {uniqueName1} | Off-site      | amazonads Amazon    | false        |                   | Creative Generation                |
| {uniqueName2} | Off-site      | amazonads Amazon    | false        |                   | Tag Generation                     |
| {uniqueName3} | Off-site      | amazonads Amazon    | false        |                   | Creative Generation,Tag Generation |
| {uniqueName6} | Social        | Google Ad Manager   | false        |                   | Creative Generation                |
| {uniqueName7} | On-site       | The Trade Desk      | false        |                   | Tag Generation                     |
| {uniqueName8} | On-site       | The Trade Desk      | true         | trade-desk        | Creative Generation                |
| {uniqueName9} | In-store/DOOH | PromoteIQ PromoteIQ | false        |                   | Tag Generation                     |

**Note:**

- channelName values should be generated dynamically using `generateUniqueMediaChannelName()` for each example
- Examples should be generated from `getMediaChannelConfigurations()` array
- For `isIntegrated: true` with `integrationMethod: 'trade-desk'`: Enter access token, toggle ON, click Verify
- For `isIntegrated: false`: Skip authentication (toggle OFF or don't click Sign In)
- Campaign activation:
  - For `isIntegrated: true`: Radio buttons (select one from array)
  - For `isIntegrated: false`: Checkboxes (can select one or both from array)

**Implementation Pattern:**

```typescript
// Get all configurations
const configs = getMediaChannelConfigurations();

// Use each configuration in Examples table
configs.forEach((config, index) => {
  const channelName = generateUniqueMediaChannelName(config.channelNamePrefix);
  // Use config.channelType, config.adServer, config.isIntegrated, etc.
});
```

**Tags:** `@sequential`, `@login`, `@media-channels`, `@media-channel-creation`, `@happy-path`, `@parameterized`, `@comprehensive`, `@configuration-objects`

**Assertions:**

- All configurations work correctly
- Integration behavior matches `isIntegrated` and `integrationMethod`
- Campaign activation UI matches integration status (radio buttons for integrated, checkboxes for non-integrated)
- Media channel is saved successfully

### 6. Negative: Create Media Channel with Duplicate Name

**Scenario:** User should not be able to create a media channel with a duplicate name

**Purpose:** Test validation for unique media channel names

**Steps:**

1. Given I am logged in to DaVinci Commerce platform
2. And a media channel with name "{existingChannelName}" already exists
3. And I navigate to DaVinci Account (Campaigns page)
4. And I click "All Advertisers" in the breadcrumb
5. When I navigate to Media Channels section
6. And I click "+ Add Media Channel" button
7. And I enter media channel name "{existingChannelName}" (duplicate)
8. And I select media channel type "{channelType}"
9. And I select ad server "{adServer}" from dropdown
10. And I select "{activationOption}" for campaign activation
11. And I click "Save Media Channel" button
12. And the media channel should not be created
13. And I should remain on the media channel creation form

**Test Data:**

- Test data comes from test data configuration (scenario-specific examples)
- existingChannelName: From test data
- channelType: From test data
- adServer: From test data
- activationOption: From test data

**Tags:** `@sequential`, `@login`, `@media-channels`, `@media-channel-creation`, `@negative`, `@validation`, `@duplicate-name`

**Assertions:**

- Media channel is not created
- Form remains on creation page

### 7a. Negative: Create Media Channel Without Media Channel Name

**Scenario:** User should not be able to create a media channel without entering a media channel name

**Purpose:** Test validation for required Media Channel Name field

**Steps:**

1. Given I am logged in to DaVinci Commerce platform
2. And I navigate to DaVinci Account (Campaigns page)
3. And I click "All Advertisers" in the breadcrumb
4. When I navigate to Media Channels section
5. And I click "+ Add Media Channel" button
6. And I leave Media Channel Name field empty
7. And I select media channel type "{channelType}"
8. And I select ad server "{adServer}" from dropdown
9. And I select "{activationOption}" for campaign activation
10. And I click "Save Media Channel" button
11. Then I should see a red error message box with text "Error Please enter a Media Channel name."
12. And the media channel should not be created
13. And I should remain on the media channel creation form

**Test Data:**

- channelType: "Off-site"
- adServer: From test data
- activationOption: "Creative Generation"

**Tags:** `@sequential`, `@login`, `@media-channels`, `@media-channel-creation`, `@negative`, `@validation`, `@required-fields`, `@media-channel-name`

**Assertions:**

- Error message appears in red rectangular box at top-center of form
- Error message text: "Error Please enter a Media Channel name."
- Error box contains exclamation mark icon on the left
- Error box contains close "X" button on the right
- Error message is clear and actionable
- Form remains on creation page
- Media channel is not created

### 7b. Happy Path: Create Media Channel with Default Tag Generation Selection

**Scenario:** User should be able to create a media channel with Tag Generation selected by default

**Purpose:** Verify that Tag Generation is selected by default for campaign activation and media channel can be created successfully without explicitly selecting an option

**Steps:**

1. Given I am logged in to DaVinci Commerce platform
2. And I navigate to DaVinci Account (Campaigns page)
3. And I click "All Advertisers" in the breadcrumb
4. When I navigate to Media Channels section
5. And I click "+ Add Media Channel" button
6. And I enter a unique media channel name "{channelName}"
7. And I select media channel type "{channelType}"
8. And I select ad server "{adServer}" from dropdown
9. And I verify "Tag Generation" is selected by default for campaign activation
10. And I do NOT explicitly select any campaign activation option
11. And I click "Save Media Channel" button
12. Then the media channel should be created successfully
13. And the media channel should appear in the media channels table

**Test Data:**

- channelName: Generated using `generateUniqueMediaChannelName(testData.channelNamePrefix)`
- channelType: "Off-site"
- adServer: From test data

**Tags:** `@sequential`, `@login`, `@media-channels`, `@media-channel-creation`, `@happy-path`, `@default-selection`, `@campaign-activation`

**Assertions:**

- Tag Generation checkbox/radio is selected by default when form loads
- Tag Generation cannot be deselected (it's always selected)
- Media channel can be created successfully with default Tag Generation selection
- Success message is displayed
- Media channel appears in the media channels table
- No error message appears (because Tag Generation is selected by default)

**Important Notes:**

- **Tag Generation is selected by default** and cannot be deselected
- This scenario verifies that users can create media channels without explicitly selecting campaign activation (since Tag Generation is pre-selected)
- This is a happy path scenario, not a negative validation scenario

### 7c. Negative: Create Media Channel Without All Required Fields

**Scenario:** User should not be able to create a media channel without all required fields

**Purpose:** Test validation for all required fields (name, type, ad server, activation option)

**Steps:**

1. Given I am logged in to DaVinci Commerce platform
2. And I navigate to DaVinci Account (Campaigns page)
3. And I click "All Advertisers" in the breadcrumb
4. When I navigate to Media Channels section
5. And I click "+ Add Media Channel" button
6. And I click "Save Media Channel" button without filling any required fields
7. Then I should see validation error messages for required fields
8. And the media channel should not be created

**Tags:** `@sequential`, `@login`, `@media-channels`, `@media-channel-creation`, `@negative`, `@validation`, `@required-fields`

**Assertions:**

- Validation errors are displayed for:
  - Media Channel Name: "Error Please enter a Media Channel name." (if empty)
  - Campaign Activation: "Error Please select what should happen on campaign activation." (if not selected)
- Error messages appear in red rectangular boxes with exclamation mark icons
- Error boxes have close "X" buttons
- "Save Media Channel" button may be disabled until all required fields are filled
- Error messages are clear and indicate which fields are required

### 8. Negative: Cancel Media Channel Creation

**Scenario:** User should be able to cancel media channel creation

**Purpose:** Test cancel functionality to discard form and return to media channels list

**Steps:**

1. Given I am logged in to DaVinci Commerce platform
2. And I navigate to DaVinci Account (Campaigns page)
3. And I click "All Advertisers" in the breadcrumb
4. When I navigate to Media Channels section
5. And I click "+ Add Media Channel" button
6. And I enter media channel name "{channelName}"
7. And I select media channel type "{channelType}"
8. And I select ad server "{adServer}" from dropdown
9. And I click "X Cancel" button
10. Then I should be returned to media channels list
11. And the media channel should not be created
12. And no changes should be saved

**Test Data:**

- channelName: Any test name
- channelType: "Off-site"
- adServer: From test data

**Tags:** `@sequential`, `@login`, `@media-channels`, `@media-channel-creation`, `@negative`, `@cancel`

**Assertions:**

- Cancel button is present and clickable
- Clicking cancel returns to media channels list
- No media channel is created
- Form data is discarded

### 9. Edge Case: Create Media Channel with Both Campaign Activation Options (Non-Integrated)

**Scenario:** User should be able to select both Creative Generation and Tag Generation for Non-Integrated channels

**Purpose:** Test checkbox behavior for Non-Integrated media channels (can select both options)

**Steps:**

1. Given I am logged in to DaVinci Commerce platform
2. And I navigate to DaVinci Account (Campaigns page)
3. And I click "All Advertisers" in the breadcrumb
4. When I navigate to Media Channels section
5. And I click "+ Add Media Channel" button
6. And I enter a unique media channel name "{channelName}"
7. And I select media channel type "{channelType}"
8. And I select ad server "{adServer}" from dropdown
9. And I verify integration is NOT enabled
10. And I select "Creative Generation" checkbox
11. And I select "Tag Generation" checkbox
12. And I click "Save Media Channel" button
13. Then the media channel should be created successfully
14. And both activation options should be saved

**Test Data:**

- channelName: Generated using `generateUniqueMediaChannelName(testData.channelNamePrefix)`
- channelType: "Off-site"
- adServer: From test data

**Tags:** `@sequential`, `@login`, `@media-channels`, `@media-channel-creation`, `@edge-case`, `@non-integrated`, `@both-activation-options`

**Assertions:**

- Campaign activation options are checkboxes (not authenticated)
- Both checkboxes can be selected simultaneously
- Media channel is saved with both options selected
- Success message is displayed

### 10. Edge Case: Create Media Channel with S3 Export and Verify Masked Fields

**Scenario:** User should be able to reveal/hide S3 access key and secret key

**Purpose:** Test eye icon functionality for revealing/hiding masked S3 credentials

**Steps:**

1. Given I am logged in to DaVinci Commerce platform
2. And I navigate to DaVinci Account (Campaigns page)
3. And I click "All Advertisers" in the breadcrumb
4. When I navigate to Media Channels section
5. And I click "+ Add Media Channel" button
6. And I enter a unique media channel name "{channelName}"
7. And I select media channel type "{channelType}"
8. And I select ad server "{adServer}" from dropdown
9. And I select "{activationOption}" for campaign activation
10. And I enter S3 access key "{s3AccessKey}"
11. And I enter S3 secret key "{s3SecretKey}"
12. Then access key and secret key should be masked (show asterisks)
13. When I click eye icon for access key
14. Then access key should be revealed (show actual value)
15. When I click eye icon for access key again
16. Then access key should be masked again
17. When I click eye icon for secret key
18. Then secret key should be revealed (show actual value)
19. When I click eye icon for secret key again
20. Then secret key should be masked again

**Test Data:**

- channelName: Generated using `generateUniqueMediaChannelName(testData.channelNamePrefix)`
- channelType: "Off-site"
- adServer: From test data
- activationOption: "Creative Generation"
- s3AccessKey: From test data
- s3SecretKey: From test data

**Tags:** `@sequential`, `@login`, `@media-channels`, `@media-channel-creation`, `@edge-case`, `@s3-export`, `@masked-fields`, `@ui-interaction`

**Assertions:**

- Access key and secret key are masked by default (show asterisks)
- Eye icons are present for both fields
- Clicking eye icon reveals the actual value
- Clicking eye icon again masks the value
- Reveal/hide functionality works independently for each field

## Verification Scenarios (Cross-Feature)

### 13. Verification: Verify Media Channel Appears in Campaign Creation

**Scenario:** Created media channel should appear in campaign creation media channel dropdown

**Purpose:** Verify cross-feature integration - media channels are available for campaign creation

**Steps:**

1. Given I am logged in to DaVinci Commerce platform
2. And I have created a media channel with name "{channelName}"
3. When I navigate to DaVinci Commerce account
4. And I navigate to campaign creation page
5. And I look for media channel selection dropdown
6. Then the created media channel "{channelName}" should appear in the dropdown

**Test Data:**

- channelName: Name of previously created media channel

**Tags:** `@sequential`, `@login`, `@media-channels`, `@verification`, `@cross-feature`, `@campaign-creation`

**Assertions:**

- Media channel appears in campaign creation dropdown
- Media channel name is correct
- Media channel can be selected for campaign creation

### 14. Verification: Verify Media Channel Appears in Sync Dropdown

**Scenario:** Created media channel should appear in Settings sync dropdown

**Purpose:** Verify cross-feature integration - media channels can be synced to accounts

**Steps:**

1. Given I am logged in to DaVinci Commerce platform
2. And I have created a media channel with name "{channelName}"
3. When I navigate to DaVinci Commerce account Settings
4. And I scroll to Media Channel Setting section
5. And I click + icon to add media channel
6. Then the created media channel "{channelName}" should appear in the sync dropdown

**Test Data:**

- channelName: Name of previously created media channel

**Tags:** `@sequential`, `@login`, `@media-channels`, `@verification`, `@cross-feature`, `@media-channel-sync`

**Assertions:**

- Media channel appears in sync dropdown
- Media channel name is correct
- Media channel can be selected for syncing

## Parameterized Testing Analysis

### Scenarios Requiring Parameterization

1. **Channel Types (Scenario 4):**
   - **Reason:** Multiple channel type options (Off-site, Social, On-site, In-store/DOOH)
   - **Approach:** Use Scenario Outline with Examples table
   - **Test Data:** From `getAvailableChannelTypes()` function

2. **Ad Servers (Scenario 5):**
   - **Reason:** Multiple ad server options (can be many, varies by environment)
   - **Approach:** Use Scenario Outline with Examples table
   - **Test Data:** From `getAvailableAdServers()` function (environment-specific)

3. **Comprehensive Combinations (Scenario 5a):**
   - **Reason:** Need to test all combinations of channel types × ad servers × integration types
   - **Approach:** Use Scenario Outline with Examples table covering all combinations
   - **Test Data:**
     - Channel types from `getAvailableChannelTypes()`
     - Ad servers from `getAvailableAdServers()`
     - Integration types: "integrated" or "non-integrated"
   - **Coverage:** Ensures every channel type works with every ad server in both integrated and non-integrated modes

4. **Campaign Activation Options:**
   - **Reason:** Different behavior for Integrated (radio) vs Non-Integrated (checkbox)
   - **Approach:** Separate scenarios for Integrated and Non-Integrated, or include in comprehensive scenario
   - **Test Data:** From test data structure with `integrationType` field

### Scenarios NOT Requiring Parameterization

- Basic happy path scenarios (test one complete flow)
- Negative/validation scenarios (test specific error cases)
- Edge cases (test specific behaviors)
- Verification scenarios (test cross-feature integration)

## Execution Strategy

### Sequential Execution (Required)

- **All media channel creation tests MUST run sequentially** (mode: 'serial')
- **Reason:**
  - Platform uses server-side session storage
  - Media channel names must be unique (cannot reuse)
  - Tests may create channels that affect other tests
- **Tag:** `@sequential` and `@login` for all tests
- **Configuration:** `test.describe.configure({ mode: 'serial' })`

### Test Execution Order

1. Happy path scenarios first (Non-Integrated, then Integrated)
2. Parameterized scenarios (channel types, ad servers)
3. Negative/validation scenarios
4. Edge cases
5. Verification scenarios (cross-feature)

### Test Isolation

- **CRITICAL:** Each test MUST use unique media channel name
- Use `generateUniqueMediaChannelName()` for every test
- Do not reuse channel names across tests
- Clean up created channels if needed (or use unique names to avoid conflicts)

## Tags to Assign

### Execution Tags

- `@sequential` - All tests (sequential execution required)
- `@login` - All tests (login required)

### Feature Tags

- `@media-channels` - All tests (media channel feature)
- `@media-channel-creation` - All tests (specific to media channel creation)

### Type Tags

- `@integrated` - Integrated media channel tests (with DSP authentication)
- `@non-integrated` - Non-Integrated media channel tests (without authentication)
- `@trade-desk-auth` - Tests involving The Trade Desk authentication
- `@integration-types` - Tests covering different integration types

### Priority Tags

- `@critical` - Happy path scenarios
- `@smoke` - Happy path scenarios
- `@regression` - All scenarios

### Test Type Tags

- `@happy-path` - Happy path scenarios
- `@negative` - Negative/validation scenarios
- `@edge-case` - Edge case scenarios
- `@verification` - Verification scenarios
- `@cross-feature` - Cross-feature verification scenarios
- `@parameterized` - Parameterized test scenarios

### Functional Tags

- `@channel-types` - Channel type variations
- `@ad-servers` - Ad server variations
- `@s3-export` - S3 export configuration tests
- `@authentication-removal` - Authentication removal tests
- `@ui-behavior` - UI behavior change tests
- `@masked-fields` - Masked field reveal/hide tests
- `@required-fields` - Required field validation tests
- `@duplicate-name` - Duplicate name validation tests
- `@cancel` - Cancel action tests

## File Structure to Create

```
tests/
  features/
    davinci-accounts/
      media-channel-creation.feature          # Feature file with all scenarios

tests/
  step-definitions/
    davinci-accounts/
      media-channel-creation.steps.ts         # Step definitions

tests/
  actions/
    davinci-accounts/
      media-channel-creation.actions.ts        # Action methods

pages/
  davinci-accounts/
    MediaChannelCreationPage.ts                # Page object for media channel creation
    MediaChannelsListPage.ts                   # Page object for media channels list (if needed)
```

## Elements to Discover

### Media Channels List Page Elements

**Page Structure:**

- URL Pattern: `/retailmedia/mediachannels`
- Left sidebar navigation (Users, Settings, Help icons)
- Main content area with media channels list

**Key Elements:**

1. **"+ Add Media Channel" Button**
   - Location: Top right of media channels list
   - Type: Button
   - Text: "+ Add Media Channel"
   - Selector Strategy: `page.getByRole('button', { name: /add media channel/i })`

2. **Media Channels List/Table**
   - Location: Main content area
   - Type: Table or list
   - Columns: Name, Type, Ad Server, Status, Actions
   - Selector Strategy: `page.locator('table')` or `page.getByRole('table')`

3. **Breadcrumb Navigation (On Campaigns Page)**
   - Location: Top of main content area, below browser header
   - Format: "All Advertisers >> [Account Name] >> Campaign"
   - "All Advertisers" is clickable/highlighted (may be in a box or highlighted)
   - Current section ("Campaign") is highlighted in purple
   - Selector Strategy:
     - Breadcrumb container: `page.locator('text=/All Advertisers.*Campaign/i')`
     - "All Advertisers" link: `page.getByText('All Advertisers').first()` or `page.locator('text=/All Advertisers/i').first()`
   - **CRITICAL:** Clicking "All Advertisers" navigates to All Advertisers view, from where Media Channels can be accessed

4. **Error Message Box**
   - Location: Top-center of the form (when validation fails)
   - Type: Red rectangular alert box
   - Contains:
     - Exclamation mark icon (left side)
     - Error text (center)
     - Close "X" button (right side)
   - Error Messages:
     - "Error Please enter a Media Channel name." (when name is empty)
     - "Error Please select what should happen on campaign activation." (when activation not selected)
   - Selector Strategy: `page.locator('text=/Error.*/i')` or `page.getByRole('alert')`
   - Behavior: Dismissible by clicking "X" button
   - Form remains on creation page when error is displayed

5. **Media Channels Table**
   - Location: Main content area on "Active Media Channels" list page
   - Type: Table with columns: Media Channel Name, DSP, Media Channel Type, Status, Actions
   - Structure: HTML table or role="table"
   - Selector Strategy: `page.locator('table').locator('tr').filter({ hasText: channelName })`
   - Behavior: Displays all created media channels
   - Verification: After successful creation, verify channel appears in table row with correct name

6. **Navigation Elements**
   - Left sidebar icons (Users, Settings, Help)
   - Back navigation link (if present)
   - Breadcrumb navigation

### Media Channel Creation Form Elements

**Form Structure:**

- Multi-step form with numbered sections
- Each step has information icon (?)
- Action buttons at bottom (Cancel, Save)

**Step 1: Enter Media Channel Name**

1. **Media Channel Name Input**
   - Location: Step 1 section
   - Type: Text input
   - Label: "Step 1: Enter Media Channel Name"
   - Selector Strategy: `page.getByLabel(/media channel name/i)` or `page.locator('input[placeholder*="Media Channel Name"]')`

**Step 2: Choose Media Channel Type** 2. **Channel Type Radio Buttons**

- Location: Step 2 section
- Type: Radio buttons
- Options: "Off-site", "Social", "On-site", "In-store/DOOH"
- Default: "Off-site" (selected)
- Selector Strategy: `page.getByRole('radio', { name: 'Off-site' })` (for each option)

**Step 3: Select Ad-Server (DSP)** 3. **Ad Server Dropdown**

- Location: Step 3 section
- Type: React Select dropdown (searchable)
- Label: "DSP or Ad-server"
- Options: "amazonads Amazon", "Google Ad Manager", "PromoteIQ PromoteIQ", etc.
- Selector Strategy: `page.getByLabel(/dsp|ad-server/i)` or React Select locator

4. **Informational Text**
   - Location: Below ad server dropdown
   - Type: Text (may appear for certain ad servers)
   - Example: "Amazon DSP can support both on-site and off-site inventory..."

**Step 4: Integration (Optional) - Behavior Changes Based on Ad Server**

**For The Trade Desk:** 5. **Step 4 Title (The Trade Desk)**

- Location: Step 4 section
- Text: "Integrate The Trade Desk Account (Optional)"
- Selector Strategy: `page.getByText(/integrate.*trade desk/i)`

6. **Access Token Input Field**
   - Location: Step 4 section
   - Type: Text input
   - Placeholder: "Enter Access Token"
   - Selector Strategy: `page.getByPlaceholder(/access token/i)` or `page.getByLabel(/access token/i)`

7. **Integration Toggle Switch**
   - Location: Step 4 section, next to Access Token field
   - Type: Toggle switch
   - State: ON (purple) or OFF (gray)
   - Purpose: Enable/disable The Trade Desk integration
   - Selector Strategy: `page.locator('[role="switch"]')` or `page.locator('input[type="checkbox"]')` (if toggle is checkbox-based)

8. **Verify Button**
   - Location: Step 4 section, below Access Token field
   - Type: Button
   - Text: "Verify"
   - Purpose: Verify the access token
   - Selector Strategy: `page.getByRole('button', { name: 'Verify' })`

**Note:** Step 4 UI changes dynamically based on selected Ad Server:

- "The Trade Desk" → Shows "Integrate The Trade Desk Account" with Access Token field and toggle
- Other ad servers → May show different integration options or no integration option

**Step 5: Choose What Happens on Campaign Activation** 8. **Campaign Activation Options (Checkboxes - Non-Integrated)**

- Location: Step 5 section
- Type: Checkboxes (when not authenticated)
- Options: "Creative Generation", "Tag Generation"
- **Default Selection:** "Tag Generation" is selected by default and cannot be deselected
- Selector Strategy: `page.getByRole('checkbox', { name: 'Creative Generation' })`
- **Important:** Tag Generation checkbox is always checked by default and cannot be unchecked

9. **Campaign Activation Options (Radio Buttons - Integrated)**
   - Location: Step 5 section
   - Type: Radio buttons (when authenticated)
   - Options: "Creative Generation", "Tag Generation"
   - **Default Selection:** "Tag Generation" is selected by default and cannot be deselected
   - Selector Strategy: `page.getByRole('radio', { name: 'Creative Generation' })`
   - **Important:** Tag Generation radio button is always selected by default and cannot be deselected

10. **Informational Text**
    - Location: Below activation options
    - Type: Text (may appear for Amazon DSP)
    - Example: "For Amazon DSP, when Tags (or Third Party Display Creatives) are used..."

**Step 6: Configure Export Location (Optional)** 11. **Service Name Input** - Location: Step 6 section, Row 1 - Type: Text input - Placeholder: "Service Name" - Selector Strategy: `page.getByPlaceholder('Service Name')`

12. **Root Directory Input**
    - Location: Step 6 section, Row 1
    - Type: Text input
    - Placeholder: "Root Directory for Cloud Service"
    - Selector Strategy: `page.getByPlaceholder(/root directory/i)`

13. **Access Key Input**
    - Location: Step 6 section, Row 2
    - Type: Masked text input (password type)
    - Placeholder: "Access Key"
    - Masked: Shows asterisks
    - Selector Strategy: `page.getByPlaceholder(/access key/i)` or `page.locator('input[type="password"]').first()`

14. **Secret Key Input**
    - Location: Step 6 section, Row 2
    - Type: Masked text input (password type)
    - Placeholder: "Secret Key"
    - Masked: Shows asterisks
    - Selector Strategy: `page.getByPlaceholder(/secret key/i)` or `page.locator('input[type="password"]').last()`

15. **Eye Icons (Reveal/Hide)**
    - Location: Next to Access Key and Secret Key inputs
    - Type: Icon button
    - Purpose: Reveal/hide masked values
    - Selector Strategy: `page.locator('[class*="eye"]')` or icon-based locator

**Action Buttons** 16. **Cancel Button** - Location: Bottom right of form - Type: Button - Text: "X Cancel" - Color: Gray - Selector Strategy: `page.getByRole('button', { name: /cancel/i })`

17. **Save Media Channel Button**
    - Location: Bottom right of form
    - Type: Button
    - Text: "Save Media Channel"
    - Color: Purple
    - Icon: Floppy disk icon
    - Selector Strategy: `page.getByRole('button', { name: /save media channel/i })`

**Navigation Elements** 18. **Back Navigation Link** - Location: Top left of form - Type: Link - Text: "< Create Media Channel" - Selector Strategy: `page.getByRole('link', { name: /create media channel/i })`

## Special Handling Requirements

### Dynamic Name Generation

**CRITICAL:** Media channel names must be unique

**Implementation:**

- Always use `generateUniqueMediaChannelName()` function
- Generate new name for each test
- Never reuse channel names
- Include timestamp in name for uniqueness

### Authentication State Detection

**Implementation:**

- Check if "Authenticated" status is visible
- If visible: Campaign activation options are radio buttons
- If not visible: Campaign activation options are checkboxes
- Handle UI state changes dynamically

### React Select Dropdown Handling

**Implementation:**

- Ad Server dropdown is React Select component
- May require special handling (click to open, type to search, select option)
- Use existing React Select helper methods if available
- Fallback to direct input if needed

## Notes

- **Media Channel Names:** MUST be unique - cannot reuse names. Always use `generateUniqueMediaChannelName()`.
- **UI State Changes:** Campaign activation options change from checkboxes to radio buttons when authenticated (for The Trade Desk integration).
- **Campaign Activation Default:** Tag Generation is selected by default and cannot be deselected. This means users can create media channels without explicitly selecting a campaign activation option.
- **S3 Export:** Optional - all fields are optional in Step 6.
- **Environment-Specific:** Ad servers may vary by environment - use `getAvailableAdServers()` function.
- **Channel Types:** Fixed options (Off-site, Social, On-site, In-store/DOOH) - use radio buttons.
- **Test Isolation:** Each test must use unique channel name to avoid conflicts.

## Source References

- Platform Knowledge: `platform-knowledge/features/davinci-account.md` (Media Channel Creation section)
- Official Documentation: https://docs.jivox.com/davinci-commerce-ai/creating-and-syncing-media-channels
- Test Data: `config/test-data/media-channel-creation.ts`
