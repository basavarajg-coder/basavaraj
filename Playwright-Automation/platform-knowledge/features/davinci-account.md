# Davinci Account - Jivox IQ Platform

## Overview

**DaVinci Commerce** is a **self-service campaign activation platform** that enables advertisers and agencies to launch personalized Retail Media Campaigns in under five minutes. It combines **generative AI**, pre-approved creative templates, and integrations with **retailers' product feeds and DSPs** (Demand-Side Platforms) to simplify the creative production and media buying process.

DaVinci Commerce is part of the broader **Jivox IQ Platform**, which powers end-to-end creative automation, personalization, and campaign execution across display, video, social, and more. Built for speed and scale, DaVinci Commerce is ideal for Commerce Media, where brand consistency, retailer-specific compliance, and product-level personalization are critical.

Davinci Account is the **campaign management and execution hub** for an organization in Jivox IQ. It allows users to create campaigns across multiple media channels using templates that were created in the Template Account. Davinci Account is where campaign creation, execution, and management happens.

## Key Characteristics

### Purpose

Davinci Account serves as the **campaign execution layer** that:

- Creates campaigns using templates from Template Account
- Manages campaigns across multiple media channels
- Executes and monitors campaign performance
- Handles campaign lifecycle management

### Relationship with Template Account

- **Template Dependency**: Davinci Account **uses templates** created in Template Account
- **Template Selection**: Users select templates from Template Account when creating campaigns
- **Template Reusability**: Templates from Template Account can be used in multiple campaigns
- **One-Way Flow**: Templates flow from Template Account → Davinci Account → Campaigns

## Davinci Account Features

### 1. Create Campaigns

**Functionality**:

- Build new advertising campaigns
- Configure campaign settings
- Set campaign parameters
- Define campaign objectives

**Use Case**:

- Create campaigns for different marketing objectives
- Set up campaigns for different products or services
- Configure campaigns for different target audiences

**Template Integration**:

- Select templates from Template Account during campaign creation
- Use templates as the foundation for campaign creatives
- Apply template configurations to campaigns

### 2. Multi-Channel Campaign Management

**Functionality**:

- Create campaigns across **multiple media channels**
- Configure channel-specific settings
- Manage channel distribution
- Monitor channel performance

**Media Channels Supported**:

- Multiple media channels can be configured per campaign
- Each channel can have specific settings
- Campaigns can span across different channels simultaneously

**Use Case**:

- Launch campaigns across multiple advertising platforms
- Manage unified campaigns across different channels
- Coordinate campaign execution across media channels

### 3. Template Usage

**Functionality**:

- Access templates created in Template Account
- Select templates for campaign creation
- Apply template configurations to campaigns
- Use template assets in campaigns

**Template Selection Process**:

1. Navigate to Davinci Account
2. Start campaign creation
3. Select template from Template Account
4. Configure campaign using template
5. Launch campaign

**Use Case**:

- Reuse templates across multiple campaigns
- Maintain consistency across campaigns
- Leverage pre-configured templates for faster campaign setup

### 4. Campaign Execution and Management

**Functionality**:

- Launch campaigns
- Monitor campaign performance
- Manage active campaigns
- Update campaign settings
- Pause or stop campaigns

**Use Case**:

- Execute campaigns across media channels
- Monitor campaign metrics
- Adjust campaigns based on performance
- Manage campaign lifecycle

## Davinci Account Workflow

### Typical Workflow

1. **Access Davinci Account**
   - Navigate to "All Account" from dashboard
   - Select Davinci Account from account list
   - Access Davinci Account features

2. **Create Campaign**
   - Start new campaign creation
   - Select template from Template Account
   - Configure campaign settings
   - Set up media channels

3. **Configure Multi-Channel Settings**
   - Select media channels for campaign
   - Configure channel-specific settings
   - Set channel distribution
   - Define channel parameters

4. **Launch Campaign**
   - Review campaign configuration
   - Launch campaign across selected channels
   - Monitor campaign execution

5. **Manage Campaign**
   - Monitor campaign performance
   - Update campaign settings as needed
   - Adjust channel distribution
   - Pause or stop campaigns when needed

### Campaign Creation Flow

```
Davinci Account
    │
    │ (user creates campaign)
    │
    ├── Select Template (from Template Account)
    │
    ├── Configure Campaign Settings
    │
    ├── Select Media Channels
    │
    ├── Configure Channel Settings
    │
    └── Launch Campaign
         │
         ▼
    Campaign Execution
    (across multiple media channels)
```

## Relationship with Template Account

### Template Flow

```
Template Account
    │
    │ (creates and manages templates)
    │
    ├── Template 1
    ├── Template 2
    └── Template N
    │
    │ (templates available for selection)
    │
    ▼
Davinci Account
    │
    │ (selects and uses templates)
    │
    ├── Campaign 1 (uses Template 1)
    ├── Campaign 2 (uses Template 2)
    └── Campaign N (uses Template N)
    │
    │ (campaigns execute across media channels)
    │
    ▼
Multi-Channel Campaign Execution
```

### Key Points

- **Template Dependency**: Davinci Account depends on Template Account for templates
- **Template Selection**: Users must select templates from Template Account when creating campaigns
- **Template Reusability**: Same template can be used in multiple campaigns
- **Campaign Execution**: Davinci Account executes campaigns using templates across media channels

## User Onboarding

### Sign-In Process

Access to DaVinci Commerce is provided by the Jivox team during onboarding.

**Process**:

1. You will receive a **welcome email** containing your login credentials for the DaVinci Commerce platform
2. Upon **first login**, you'll be prompted to **change your password** to secure your account
3. Once signed in, you'll be directed to the appropriate dashboard based on your account type

**Support**: If you haven't received your login credentials or face any issues accessing the platform, please contact your assigned Jivox Customer Success Manager or email support@jivox.com

### Advertiser Account Onboarding

#### Advertiser Dashboard View

Once you log in with a **DaVinci Commerce Advertiser Account**, you'll be able to view and manage all campaigns associated with your account from the **Advertiser Dashboard**.

**Dashboard Features**:

- This is the starting screen for Advertiser Account users
- Each card on this page represents a different **advertiser instance** with its associated **campaign count**
- Cards display advertiser information and provide quick access to campaign management

#### Media Channels

**Requirement**: Each advertiser must connect **at least one media channel** before launching campaigns.

**Setup Steps**:

1. Go to **Settings → Media Channel Setting**
2. Click **"+" Add Media Channel**
3. Choose the channel (e.g., Amazon REC / Amazon CreativeGen)
4. Link it to a specific **Advertiser Account and Marketplace** (e.g., amazon.com)

**Reference**: See "Creating & Syncing Media Channels" for detailed setup instructions.

#### Campaigns Section

This is the **Campaigns tab**, where you can view, create, and manage campaigns.

**Features**:

- Use the **Create Campaign** button to initiate a new campaign
- Each campaign displays:
  - Media channel
  - Creation and modification dates
  - Available actions (edit, download, delete)

**Reference**: See "ADSP Standard Display Activation" and related documentation for step-by-step campaign setup.

#### Settings Section

Navigate to the **Settings tab** to configure:

1. **Campaign Approval Setting**
   - Define whether campaign activation requires approver review

2. **Product Feed Setting**
   - Advertisers can integrate product feeds via:
     - Amazon Seller Marketplace
     - Retailer-specific product catalogs (if applicable)
   - **Reference**: See "Adding a feed" for detailed steps

3. **Media Channel Setting**
   - Connect and configure media channels
   - Link channels to specific Advertiser Accounts and Marketplaces
   - **Reference**: See "Creating & Syncing Media Channels" for detailed setup

### Retailer Account Onboarding

#### Platform Overview & Navigation

Once you log in to the Jivox platform with a **Template Account**, you will land on the **Accounts dashboard** (as shown in the image below). This page shows all accounts you have access to.

**Dashboard Features**:

- Each tile represents a **different account**, showing:
  - Account name
  - User count
  - Creation date
  - Organization
- To enter a specific **DaVinci Commerce account**, click the **"Go to DaVinci Commerce"** icon (highlighted tooltip in the image)
- This action will take you directly to the **campaign execution environment** for that account
- You can also use the **search bar** or browse through **Recently Accessed** and **All tabs** to find the account you need

## Navigation

### Accessing Davinci Account

1. **From All Accounts Page**:
   - Navigate to **"Accounts"** in the left navigation sidebar
   - Click **"All Accounts"** from the Accounts submenu
   - You will see the All Accounts page with account cards displayed
   - **Locate the Davinci Account card** you want to access
   - **Click on the highlighted icon** (arrow icon) on the Davinci Account card
   - This icon is typically highlighted/prominent on the account card
   - Clicking this icon will navigate you directly to the DaVinci Commerce account environment
   - The icon is usually an arrow or navigation icon that appears on the account card

2. **From Dashboard**:
   - Click "Account" in left navigation
   - Select "All Account"
   - Find and select Davinci Account from account list
   - Click the highlighted icon on the account card to access the account

3. **From Template Account Dashboard** (Retailer):
   - Click the **"Go to DaVinci Commerce"** icon on the account tile
   - This takes you directly to the campaign execution environment

4. **Account Identification**:
   - Davinci Account is listed in "All Account" view
   - Account name identifies it as Davinci Account
   - Can be searched and filtered in account list
   - Template Account shows "Go to Jivox" icon (single icon)
   - DaVinci Account shows **highlighted arrow/navigation icon** on the account card
   - The highlighted icon on the account card is the primary way to navigate to the DaVinci account

### Davinci Account Interface

- **Campaign Management Section**: Create and manage campaigns
- **Template Selection**: Access templates from Template Account
- **Media Channel Configuration**: Configure multi-channel settings
- **Campaign Execution**: Launch and monitor campaigns
- **Settings Section**: Configure campaign approval, product feeds, and media channels

### Account Card Navigation

**On the All Accounts Page**:

- Each account is displayed as a **card** with account information
- Account cards show:
  - Account name (in purple text)
  - Organization name
  - Creation date
  - People count
  - Action icons (like, delete, edit, add person)
- **To navigate to a DaVinci Account**:
  - Locate the DaVinci Account card on the All Accounts page
  - **Click on the highlighted icon** (arrow/navigation icon) on the account card
  - This highlighted icon is the primary navigation method to access the DaVinci account
  - The icon is typically prominent and visually distinct on the card
  - Clicking this icon takes you directly to the DaVinci Commerce account environment

## DaVinci Account Screen (After Navigation)

### Overview

When you click the highlighted icon on the DaVinci Account card, you are navigated to the **Campaigns page** of the DaVinci Account. This is the main interface for managing campaigns within the selected DaVinci Commerce account.

### URL Pattern

The URL follows the pattern: `/retailmedia/{accountId}/campaign` (e.g., `/retailmedia/13127/campaign`)

### Page Layout

#### 1. Browser Header

- Standard browser controls (back, forward, refresh, address bar)
- User profile information displayed (e.g., "VQ VivekU5244 QA5RMAU5244")
- Multiple browser tabs may be open

#### 2. Left Navigation Sidebar

- **Jivox Logo**: Purple stylized 'V' logo at the top
- **Navigation Icons** (vertical list):
  - **Purple megaphone/speaker icon** (Campaigns) - Active/selected item
  - Bar chart or document icon
  - Gear/cog icon (Settings)
  - Question mark icon (Help/Support)
- The active section is highlighted in purple

#### 3. Main Content Area - Campaigns Page

**Breadcrumbs**:

- Navigation path displayed at the top (e.g., "All Advertisers >> Vivek kumar jha >> Campaign")
- Current section ("Campaign") is highlighted in purple

**Page Header**:

- **Page Title**: "Campaigns" displayed in large, bold text
- **Create Campaign Button**: Prominent purple button with plus icon and text "Create Campaign" located on the right side, above the campaign list

**Campaign Status Filters**:

- Row of text links for filtering campaigns by status:
  - "Draft"
  - "Activated"
  - "In-Progress"
  - "Failed"
  - "Examine"
  - "Ended"
  - "All" (currently active filter, underlined)

**Search and Filter Controls**:

- **Search Input**: Text field labeled "Search" with magnifying glass icon
- **Filter Dropdown**: "Filter by Media Channel" dropdown menu

**Campaign List Table**:

- Table displaying all campaigns with the following columns:
  - **Campaign Name** (column header in purple text)
    - Examples: "Tesgcjhsdfbcjk", "sbt-check-1", "sbt-check-adsp", "jgdsdvbajshd", "new campaign4"
  - **Media Channel** (column header in purple text)
    - Examples: "17DecAPCSBTMC", "21stFeb | walmart | Offsite | GAM | TG | MC"
  - **Date Created**
    - Format: "DD/MM/YYYY" (e.g., "24/09/2025", "14/05/2025", "11/04/2025")
  - **Date Modified**
    - Format: "DD/MM/YYYY" (e.g., "24/09/2025", "14/05/2025", "11/04/2025")
    - Column header has an upward arrow indicating sorting capability
  - **Status**
    - Displayed as pill-shaped buttons with color coding:
      - **"Draft"**: Purple pill
      - **"Activated"**: Green pill
      - **"In-Progress"**: (color to be confirmed via browser observation)
      - **"Failed"**: (color to be confirmed via browser observation)
      - **"Examine"**: (color to be confirmed via browser observation)
      - **"Ended"**: (color to be confirmed via browser observation)
    - Status can be empty (shows tooltip when hovered)
    - Tooltip for empty status: "No Tag/Creative Assets available to download. Please activate the Campaign to generate Tag/Creative Assets."
  - **Actions**
    - Three small grey icons for each campaign:
      - **Pencil icon** (Edit) - Tooltip: "Edit Campaign"
      - **Downward arrow icon** (Download) - Tooltip: "Download Tag/Creative Assets"
      - **Trash can icon** (Delete)
    - **Note**: Copy icon is not visible in the Campaigns table - only Edit, Download, and Delete actions are available

**Pagination and Summary**:

- **Bottom Left**: Dropdown to select number of campaigns to display (e.g., "5 Display Campaigns")
- **Pagination Controls**: Navigation buttons with page numbers (e.g., "< 1 2 3 4 5 6 7 ... 33 >")
  - Left arrow "<" and right arrow ">" for navigation
  - Ellipsis "..." indicates more pages when there are many pages
  - Current page number is highlighted in purple
- **Bottom Right**: Summary text showing current view (e.g., "Showing 1 to 5 of 163 Campaigns")
  - Format: "Showing {start} to {end} of {total} Campaigns"

#### 4. Footer

- Copyright notice: "© Jivox, 2007 - 2026. All rights reserved."

### Key Features

- **Campaign Management**: View all campaigns in a table format with sorting and filtering capabilities
- **Quick Actions**: Create new campaigns, edit, download, or delete existing campaigns
- **Status Filtering**: Filter campaigns by their current status
- **Search Functionality**: Search campaigns by name
- **Media Channel Filtering**: Filter campaigns by media channel
- **Pagination**: Navigate through large lists of campaigns

### Navigation Flow

```
All Accounts Page
    │
    │ (click highlighted icon on DaVinci Account card)
    │
    ▼
DaVinci Account - Campaigns Page
    │
    ├── Campaigns Tab (default view)
    │   ├── Campaign list table
    │   ├── Create Campaign button
    │   ├── Status filters
    │   ├── Search and filter controls
    │   └── Action icons (edit, download, copy, delete)
    │
    ├── Settings Tab (via left sidebar gear icon)
    │   ├── Campaign Approval Settings
    │   ├── Product Feed Settings
    │   └── Media Channel Settings
    │
    └── Other navigation options (via left sidebar)
```

### Important Notes

- The Campaigns page is the **default landing page** after navigating to a DaVinci Account
- The URL contains the account ID in the path (`/retailmedia/{accountId}/campaign`)
- Campaign status is displayed as colored pill-shaped buttons
- All table column headers with purple text are clickable for sorting
- The "Create Campaign" button is the primary action to start creating new campaigns
- Multiple campaigns can be managed from this single interface

## Creating a New Davinci Account

### Overview

Users can create a new DaVinci Commerce account directly from the Jivox IQ platform interface. This process allows administrators to set up new advertiser accounts for campaign management. Multiple DaVinci Commerce accounts can be created within a retailer organization.

**Source**: [Official Documentation - Creating DaVinci Commerce Accounts](https://docs.jivox.com/davinci-commerce-ai/Creating-DaVinci-Accounts)

### Prerequisites

- User must be logged in as an **admin user**
- Admin user must have access to the retailer organization

### Official Steps to Create a New DaVinci Commerce Account

According to the official Jivox documentation, follow these steps:

1. **Step 1: Login as Admin and Navigate to Add New Account**:
   - Login as an **admin user**
   - Select the **'Add New Account'** button on the top right corner
   - This button is available from the All Accounts page
   - You will be directed to the `/accounts/newaccount` page

2. **Step 2: Select Account Type**:
   - On the "Add New Account" form, locate the **"Select Account Type\*"** section
   - Two radio button options are available:
     - **"Jivox IQ"** (for standard accounts)
     - **"DaVinci Commerce"** (for DaVinci Commerce accounts)
   - **Select 'DaVinci Commerce' under Select Account Type**
   - Both options have a question mark icon (?) for help text

3. **Step 3: Enter Account Name**:
   - Locate the **"Advertiser Account Name \*"** field (marked as required with asterisk)
   - Enter a **suitable name** under 'Advertiser Account Name'
   - The field has a person icon and placeholder text "Advertiser Account Name \*"

4. **Step 4: Select Retailer Organization**:
   - Locate the **"Select Retailer"** dropdown field
   - Click the dropdown to open the selection menu
   - **Select the Retailer Organization's name** under which you would like to create this new DaVinci Commerce account
   - The selected organization will be displayed below the dropdown

5. **Step 5: Complete Account Creation**:
   - Review all entered information
   - Click on **'Add DaVinci Commerce Account'** to complete the creation of the new DaVinci Commerce account
   - Or click **"× Cancel"** (grey button) to cancel the operation

### Form Fields Summary

| Field                       | Type          | Required | Description                                    |
| --------------------------- | ------------- | -------- | ---------------------------------------------- |
| Account Type                | Radio Button  | Yes      | Select "DaVinci Commerce" (official label)     |
| Advertiser Account Name     | Text Input    | Yes      | Enter a suitable account name                  |
| Select Retailer             | Dropdown      | Yes      | Select the Retailer Organization from dropdown |
| Link GCM Advertiser Account | Toggle Switch | No       | Optional GCM account linking (if applicable)   |

### Important Notes

- All fields marked with asterisk (\*) are **required**
- The form displays "\*Required Information" text at the top right
- Account type selection determines which fields are displayed
- The "Select Retailer" dropdown shows available organizations
- Success message appears after successful account creation
- Multiple DaVinci Commerce accounts can be created within a single retailer organization

## Adding People to a DaVinci Commerce Account

### Overview

After creating a new DaVinci Commerce account, you can add users to the account with appropriate roles and permissions. This allows team members to access and manage campaigns within the account.

**Source**: [Official Documentation - Creating DaVinci Commerce Accounts](https://docs.jivox.com/davinci-commerce-ai/Creating-DaVinci-Accounts)

### Prerequisites

- **Only an admin user can add people to a DaVinci Commerce account**
- The DaVinci Commerce account must already be created
- Admin user must have access to the account

### Steps to Add People

1. **Locate the Account**:
   - Navigate to the All Accounts page
   - Find the newly created DaVinci Commerce account card

2. **Access Add People Feature**:
   - Click on the **'Add People' icon** on the DaVinci Commerce account card
   - The icon is typically visible on the account card in the All Accounts view

3. **Enter User Information**:
   - Type in the **user email address** in the provided input field
   - Select the **user role** from the dropdown menu
   - Available roles depend on the organization's configuration

4. **Complete the Addition**:
   - Review the entered information
   - Submit to add the user to the account
   - The user will receive access based on their assigned role

### User Roles and Permissions

- Different user roles have different permissions within a DaVinci Commerce account
- For detailed information about user roles and permissions, refer to the **User Role** documentation
- Role selection determines what actions the user can perform within the account

### Important Notes

- **Admin-only action**: Only admin users can add people to DaVinci Commerce accounts
- User roles determine access levels and permissions
- Users must have valid email addresses
- Multiple users can be added to a single DaVinci Commerce account
- Users can be assigned different roles based on their responsibilities

### Related Documentation

- **User Roles**: See the User Role documentation for detailed information about available roles and their permissions
- **Media Channels**: After creating an account and adding people, you may need to set up media channels. See "Creating & Syncing Media Channels" section below for detailed setup instructions

## Creating & Syncing Media Channels

### Overview

Media channels are essential for campaign execution in DaVinci Commerce. Each advertiser must connect at least one media channel before launching campaigns. Media channels connect your DaVinci Commerce account to external advertising platforms (DSPs - Demand-Side Platforms) where campaigns will be executed.

**Source**: [Official Documentation - Creating & Syncing Media Channels](https://docs.jivox.com/davinci-commerce-ai/creating-and-syncing-media-channels)

### Prerequisites

- DaVinci Commerce account must be created
- User must have access to the DaVinci Commerce account
- Admin or appropriate permissions to configure media channels

## Creation of Media Channel

### Overview

Media channels are created at the platform level and can then be synced to specific DaVinci Commerce accounts. This allows for centralized management and reuse across multiple accounts.

### Steps to Create a New Media Channel

1. **Navigate to DaVinci Account**:
   - Login to DaVinci Commerce platform
   - Navigate to DaVinci Account (shows Campaigns page)
   - URL Pattern: `/retailmedia/{accountId}/campaign`
   - Page displays breadcrumb: "All Advertisers >> [Account Name] >> Campaign"

2. **Click "All Advertisers" in Breadcrumb**:
   - Click on **"All Advertisers"** in the breadcrumb navigation
   - "All Advertisers" is clickable/highlighted in the breadcrumb
   - This navigates to All Advertisers view

3. **Navigate to Media Channels Section**:
   - From All Advertisers view, navigate to **'Media Channels'** section
   - The Media Channels section is accessible via:
     - Left sidebar navigation (Media Channels icon/link)
     - Navigation menu
     - Direct URL: `/retailmedia/mediachannels` (platform-level)

4. **Initiate Media Channel Creation**:
   - Select **'+ Add Media Channel'** button
   - This opens the "Create Media Channel" section/form

5. **Configure Media Channel Settings**:

   **Step 1: Enter Media Channel Name**
   - Enter a descriptive name for the media channel
   - This name will be used to identify the channel in your account

   **Step 2: Choose Media Channel Type**
   - Select the type of media channel from radio button options
   - Available types:
     - **Off-site**
     - **Social**
     - **On-site**
     - **In-store/DOOH**
   - Only one type can be selected at a time (radio button behavior)

   **Step 3: Select Ad-Server (DSP) from the Dropdown**
   - Choose the specific Ad-Server or DSP platform from the dropdown menu
   - This is a searchable dropdown with multiple options
   - Available options include (but not limited to):
     - **amazonads Amazon** (supports OAuth integration)
     - **The Trade Desk** (supports Access Token integration)
     - **Google Ad Manager**
     - **PromoteIQ PromoteIQ**
   - The dropdown can contain many more options depending on platform configuration
   - **Note:** Integration options in Step 4 change based on selected ad server
   - Informational text may appear below dropdown (e.g., "Amazon DSP can support both on-site and off-site inventory. This can be configured for the campaigns during the campaign setup.")

   **Step 4: Integration (Optional) - Behavior Changes Based on Ad Server**

   **For Amazon Ads (when "amazonads Amazon" is selected):**
   - **Button Label**: "Sign In with Amazon ads" (with refresh/sync icon)
   - **Behavior**: Clicking this button opens a new tab/window for Amazon authentication
   - **Authentication Flow**:
     - Redirects to Amazon authorization page
     - User must click "Allow" to grant access to "Jivox LWA Profile for Ads DSP"
     - After successful authentication, returns to media channel creation form
   - **Post-Authentication State**:
     - Button changes to show "Authenticated" status in green color with checkmark icon
     - Trash can icon appears to remove authentication
     - This creates an **Integrated** media channel type
   - **Non-Authenticated State**:
     - Button remains as "Sign In with Amazon ads"
     - This creates a **Non-Integrated** media channel type
   - **Important**: This step is optional - media channels can be created without Amazon Ads authentication

   **For The Trade Desk (when "The Trade Desk" is selected):**
   - **Step Title Changes**: Step 4 title changes to "Integrate The Trade Desk Account (Optional)"
   - **Access Token Input Field**:
     - Text input field with placeholder "Enter Access Token"
     - User enters The Trade Desk access token
   - **Toggle Switch**:
     - Purple toggle switch next to Access Token field
     - Toggle ON: Enables integration
     - Toggle OFF: Disables integration (Non-Integrated)
   - **Verify Button**:
     - Button labeled "Verify"
     - Click to verify the access token
     - Shows success/error message after verification
   - **Post-Verification State** (when toggle is ON and token is verified):
     - Integration is enabled
     - This creates an **Integrated** media channel type
   - **Non-Integrated State**:
     - Toggle switch is OFF, or Access Token is not entered/verified
     - This creates a **Non-Integrated** media channel type
   - **Important**: This step is optional - media channels can be created without The Trade Desk integration

   **For Other Ad Servers:**
   - Step 4 may show different integration options or no integration option
   - Behavior depends on the selected ad server's capabilities

   **Step 5: Choose What Happens on Campaign Activation**
   - **Behavior Changes Based on Authentication Status**:

     **When Authenticated (Integrated Media Channel)**:
     - Options appear as **radio buttons** (mutually exclusive - select one only)
     - Available options:
       - **Creative Generation** (radio button)
       - **Tag Generation** (radio button) - **SELECTED BY DEFAULT AND CANNOT BE DESELECTED**
     - **Important**: Tag Generation is selected by default and cannot be deselected
     - Informational text may appear: "For Amazon DSP, when Tags (or Third Party Display Creatives) are used, Responsive E-commerce format creatives cannot be used. Certain audiences (Contextual, Custom, Lookalike, etc.) and inventories are not supported by Amazon DSP for this creative format. Please select Creative Generation if you want to use REC or Standard Creatives and/or such audience targeting."

     **When Not Authenticated (Non-Integrated Media Channel)**:
     - Options appear as **checkboxes** (can select one or both)
     - Available options:
       - **Creative Generation** (checkbox)
       - **Tag Generation** (checkbox) - **CHECKED BY DEFAULT AND CANNOT BE UNCHECKED**
     - **Important**: Tag Generation is checked by default and cannot be unchecked
     - User can select either one option or both options
     - Since Tag Generation is always checked, users can create media channels without explicitly selecting an option

   **Step 6: Configure Export Location (Optional)**
   - This section contains four input fields arranged in two rows:
     - **Row 1:**
       - **Service Name**: Text input with placeholder "Service Name"
       - **Root Directory for Cloud Service**: Text input with placeholder "Root Directory for Cloud Service"
     - **Row 2:**
       - **Access Key**: Masked input (shows asterisks) with eye icon to reveal/hide content
       - **Secret Key**: Masked input (shows asterisks) with eye icon to reveal/hide content
   - If no S3 location is configured, the creatives will be available to download from the "DaVinci Commerce" account
   - This is useful for automated workflows and integration with other systems

6. **Save the Media Channel**:
   - Review all configuration settings
   - Click **"Save Media Channel"** button (purple button with floppy disk icon)
   - **Validation Errors** (if required fields are missing):
     - **Missing Media Channel Name**: Red error box appears with text "Error Please enter a Media Channel name."
       - Error box contains exclamation mark icon on the left
       - Error box contains close "X" button on the right
       - Error box appears at top-center of the form
     - **Missing Campaign Activation Selection**: Red error box appears with text "Error Please select what should happen on campaign activation."
       - Error box contains exclamation mark icon on the left
       - Error box contains close "X" button on the right
       - Error box appears at top-center of the form
   - **Success Message** (after successful creation):
     - Green success message box appears with text "Success Media Channel created successfully."
     - Success box contains white checkmark icon on the left
     - Success box contains close "X" button on the right
     - Success message appears centered near the top of the page
     - User is redirected to "Active Media Channels" list page
   - The media channel is now available for syncing to DaVinci Commerce accounts

### Media Channel Types

**Two Types of Media Channels:**

1. **Integrated Media Channel**:
   - Created when user authenticates with a DSP (Amazon Ads or The Trade Desk)
   - **Amazon Ads Integration**:
     - User clicks "Sign In with Amazon ads" button
     - Authentication redirects to new tab/window for Amazon authorization
     - After successful authentication:
       - Shows "Authenticated" status in green with checkmark
       - Campaign Activation options become radio buttons (select one: Creative Generation OR Tag Generation)
     - Enables direct publishing to Amazon DSP account
   - **The Trade Desk Integration**:
     - User enters Access Token in text input field
     - User toggles integration switch to ON
     - User clicks "Verify" button to verify access token
     - After successful verification:
       - Integration is enabled
       - Campaign Activation options become radio buttons (select one: Creative Generation OR Tag Generation)
     - Enables direct publishing to The Trade Desk
   - **Common Behavior for Integrated Channels**:
     - Campaign Activation options are radio buttons (mutually exclusive)
     - Enables direct publishing to the selected DSP
     - Provides seamless integration with the advertising platform

2. **Non-Integrated Media Channel**:
   - Created without DSP authentication
   - **For Amazon Ads**: "Sign In with Amazon ads" button is NOT clicked
   - **For The Trade Desk**: Toggle switch is OFF, or Access Token is not entered/verified
   - Campaign Activation options are checkboxes (can select one or both: Creative Generation AND/OR Tag Generation)
   - Campaigns must be exported and uploaded manually
   - More flexible configuration options

### Media Channel Configuration Options

| Configuration Option         | Type            | Required | Description                                                                       |
| ---------------------------- | --------------- | -------- | --------------------------------------------------------------------------------- |
| Media Channel Name           | Text Input      | Yes      | Descriptive name for the channel (MUST be unique - cannot reuse names)            |
| Media Channel Type           | Radio Buttons   | Yes      | Type: Off-site, Social, On-site, In-store/DOOH (select one)                       |
| Ad-Server (DSP)              | Dropdown        | Yes      | Select from available DSPs (e.g., amazonads Amazon, Google Ad Manager, PromoteIQ) |
| Amazon Ads Sign-in           | Authentication  | No       | Optional - creates Integrated vs Non-Integrated channel type                      |
| Campaign Activation Behavior | Radio/Checkbox  | Yes      | Creative Generation and/or Tag Generation (behavior depends on authentication)    |
| Export Location (S3)         | Multiple Inputs | No       | Service Name, Root Directory, Access Key, Secret Key (all optional)               |

### UI Elements and Form Structure

**Form Layout:**

- Multi-step form with clear section headers
- Each step has an information icon (?) for help text
- Steps are clearly numbered and separated
- Action buttons at bottom: "X Cancel" (gray) and "Save Media Channel" (purple with floppy disk icon)

**Navigation:**

- URL Pattern: `/retailmedia/mediachannels`
- Left sidebar navigation with icons (Users, Settings, Help)
- Back navigation: "< Create Media Channel" link at top of form

### Validation and Error Messages

**Required Field Validation:**

1. **Media Channel Name** (Required):
   - If empty when clicking "Save Media Channel":
     - Error message: "Error Please enter a Media Channel name."
     - Displayed in red rectangular box at top-center of form
     - Contains exclamation mark icon and close "X" button
     - Media channel is not created

2. **Campaign Activation Selection** (Required):
   - **Tag Generation is selected by default** and cannot be deselected
   - Since Tag Generation is always selected, users can create media channels without explicitly selecting an option
   - If Tag Generation were somehow not selected (should not happen), error message would appear: "Error Please select what should happen on campaign activation."
   - Error appears in red rectangular box at top-center of form (if validation fails)
   - Media channel is not created only if no option is selected (but Tag Generation is always selected by default)

3. **Media Channel Type** (Required):
   - Must select one of: Off-site, Social, On-site, or In-store/DOOH
   - Validation may occur on save

4. **Ad Server (DSP)** (Required):
   - Must select an ad server from dropdown
   - Validation may occur on save

**Success Message:**

- After successful media channel creation:
  - Success message: "Success Media Channel created successfully."
  - Displayed in green rectangular box centered near top of page
  - Contains white checkmark icon on the left
  - Contains close "X" button on the right
  - User is redirected to "Active Media Channels" list page
  - Created media channel appears in the list

**Error Message Format:**

- All error messages appear in red rectangular boxes
- Position: Top-center of the form
- Contains:
  - Exclamation mark icon (left side)
  - Error text (center)
  - Close "X" button (right side)
- Error messages are dismissible by clicking the "X" button
- Form remains on creation page when errors occur

**Success Message Format:**

- Success message appears in green rectangular box
- Position: Centered near top of page (on list page after redirect)
- Contains:
  - White checkmark icon (left side)
  - Success text (center)
  - Close "X" button (right side)
- Success message is dismissible by clicking the "X" button

### Important Notes

- Media channels are created at the platform level and can be reused across multiple accounts
- At least one media channel must be configured before campaigns can be launched
- S3 export location is optional - if not configured, creatives are available for download from the account
- Amazon Ads sign-in enables direct publishing but is not required for campaign creation
- All required fields must be filled before media channel can be saved
- Error messages are displayed immediately when validation fails

## Syncing Media Channel to DaVinci Commerce Account

### Overview

After creating a media channel at the platform level, you need to sync it to your specific DaVinci Commerce account. This process links the media channel to your account and makes it available for campaign creation.

### Steps to Sync a Media Channel

1. **Navigate to Settings**:
   - Click on **'Settings'** from the left panel in the specific DaVinci Commerce account
   - Scroll down to the **'Media Channel Setting'** section

2. **Add Media Channel to Account**:
   - Click on the **+ icon** next to the 'Media Channel Setting' section
   - This opens a dialog or form to select and configure the media channel

3. **Select Media Channel and Account**:
   - Select the **Media Channel** from available options (channels created at platform level)
   - Select the **Account** (Advertiser Account) to save the new media channel in your DaVinci Commerce account
   - Link it to a specific **Advertiser Account and Marketplace** (e.g., amazon.com)

4. **Save Configuration**:
   - Review the selected media channel and account mapping
   - Save the configuration to complete the sync
   - The media channel is now available in your DaVinci Commerce account for campaign creation

### Sync Process Summary

```
Platform Level
    │
    │ (Create Media Channel)
    │
    ├── Media Channel 1
    ├── Media Channel 2
    └── Media Channel N
    │
    │ (Sync to Account)
    │
    ▼
DaVinci Commerce Account
    │
    ├── Media Channel Setting
    │   ├── Synced Channel 1 → Advertiser Account A → Marketplace X
    │   ├── Synced Channel 2 → Advertiser Account B → Marketplace Y
    │   └── Synced Channel N → Advertiser Account C → Marketplace Z
    │
    ▼
Campaign Creation
    (Uses synced media channels)
```

### Important Notes

- Media channels must be created at the platform level before they can be synced to accounts
- Multiple media channels can be synced to a single DaVinci Commerce account
- Each synced channel is linked to a specific Advertiser Account and Marketplace
- Media channels can be reused across multiple DaVinci Commerce accounts
- The sync process links the platform-level channel to account-specific configurations

### Access Path

**Settings Location**:

- Navigate to DaVinci Commerce Account
- Click **Settings** from left navigation panel
- Scroll to **Media Channel Setting** section
- Use **+ icon** to add/sync media channels

### Related Features

- **Campaign Creation**: Synced media channels appear as options when creating campaigns
- **Campaign Management**: Media channel information is displayed in campaign lists and details
- **Export Configuration**: S3 export settings configured during channel creation apply to synced channels

## Testing Considerations

### Media Channel Test Scenarios

1. **Media Channel Creation**:
   - Test creating new media channels with different types
   - Test all configuration options (required and optional)
   - Test Amazon Ads sign-in integration
   - Test S3 export location configuration

2. **Media Channel Syncing**:
   - Test syncing media channels to DaVinci Commerce accounts
   - Test linking channels to different Advertiser Accounts and Marketplaces
   - Test multiple channel syncs to the same account
   - Test channel availability after sync

3. **Campaign Integration with Media Channels**:
   - Test campaign creation with synced media channels
   - Test campaign activation behavior based on channel configuration
   - Test creative export/download based on S3 configuration
   - Test campaign publishing to DSPs via synced channels

4. **Configuration Validation**:
   - Test required field validation
   - Test optional field behavior
   - Test error handling for invalid configurations
   - Test channel deletion and impact on campaigns

### General Test Scenarios

1. **Campaign Creation**:
   - Test creating new campaigns
   - Test campaign configuration
   - Test campaign settings
   - Test campaign parameters

2. **Template Selection**:
   - Test selecting templates from Template Account
   - Test template availability
   - Test template application to campaigns
   - Test template usage in campaign creation

3. **Multi-Channel Configuration**:
   - Test selecting multiple media channels
   - Test channel-specific configuration
   - Test channel distribution settings
   - Test multi-channel campaign setup

4. **Campaign Execution**:
   - Test launching campaigns
   - Test campaign execution across channels
   - Test campaign monitoring
   - Test campaign management

5. **Campaign Management**:
   - Test updating campaign settings
   - Test pausing campaigns
   - Test stopping campaigns
   - Test campaign lifecycle management

### Parameterized Testing Opportunities

- **Template Variations**: Test with different templates from Template Account
- **Media Channels**: Test with different media channel combinations
- **Campaign Types**: Test with different campaign types
- **Campaign Configurations**: Test with different campaign settings

### Cross-Account Testing

- **Template Account → Davinci Account**: Test template flow
- **Template Selection**: Verify templates are selectable in Davinci Account
- **Template Usage**: Test using templates in campaign creation
- **Campaign Execution**: Test campaign execution with templates

## Platform-Specific Details

### QA3 Environment

- **Organization**: IshanQA3 (example)
- **Davinci Account**: Available in organization
- **Account Type**: Davinci Account (distinct from Template Account)
- **Access**: Available in "All Account" view

### Account Structure

- **Davinci Account per Organization**: Each organization has Davinci Account for campaign management
- **Template Dependency**: Davinci Account requires Template Account for templates
- **Campaign Execution**: Davinci Account is where campaigns are created and executed

## Account Types

DaVinci Commerce supports **two types of user accounts** based on the role in the ecosystem:

### 1. Jivox IQ Template Account (Retailer Account)

**Purpose**: This account is primarily used by **retailers** to establish brand-compliant creative workflows and templates for downstream use by advertisers.

**Key Capabilities**:

- Acts as the **operating system** for a retailer's creative framework within Jivox
- Enables setup of **pre-approved** Creative Templates aligned to retailer guidelines
- Links templates to:
  - Retailer's **product feed/catalog**
  - Decisioning Logic
  - Templates can be used to power dynamic creatives delivered via connected DSPs (e.g., Amazon DSP, CitrusAd)

**Important Note**: **One** IQ Template Account **exists per retailer/client organization**

**Identification**: The highlighted "Go to Jivox" card, marked with the single icon, is an example of an IQ Template Account. Upon selecting the single icon, the subsequent view displays the IQ Template Account interface.

### 2. DaVinci Commerce Advertiser Account

**Purpose**: This account is used by **advertisers and agencies** to create, manage, and execute campaigns using templates from the Template Account.

**Key Capabilities**:

- Access to pre-approved templates from Template Account
- Campaign creation and management
- Multi-channel campaign execution
- Integration with media channels and DSPs
- Product feed integration (Amazon Seller Marketplace or Retailer-specific product catalogs)

## Focus Areas

Davinci Commerce AI supports two primary focus areas:

### 1. Retailer-Focused

- Designed for retailers managing their own advertising campaigns
- Retailer-specific features and workflows
- Retailer-optimized campaign management

### 2. Advertiser-Focused

- Designed for advertisers creating and managing campaigns
- Advertiser-specific features and workflows
- Advertiser-optimized campaign management

### 3. Admin Role (Request-Only Access)

- Special admin role with request-only access
- Limited administrative capabilities
- Request/approval workflow for administrative actions

**Note:** See `davinci-commerce-ai-focus-areas.md` for detailed information about focus areas.

## Related Features

- Organization Structure
- Template Account
- Campaign Management
- Multi-Channel Campaign Management
- Template Management
- Media Channel Configuration
- Davinci Commerce AI Focus Areas (Retailer-Focused, Advertiser-Focused)

## Source

Based on platform exploration and user-provided information:

- Environment: QA3
- Organization: IshanQA3 (example)
- Date: 2025-12-01

## Test Automation Learnings

### Navigation Patterns

#### Davinci Account Navigation from All Accounts Page

**Process**:

1. Navigate to All Accounts page (`/accounts/allaccounts`)
2. Search for Davinci Account using account name from config (`qa3Env.davinciAccountName`)
3. Click search button (second button, index 1)
4. Locate Davinci Account card using account ID from config (`qa3Env.davinciAccountId`)
5. Click highlighted icon (arrow/navigation icon) on the account card
6. **Important**: The icon opens in a **new tab** - test must handle tab switching

**URL Pattern**: `/retailmedia/{accountId}/campaign`

**Locator Strategy**:

- Account card: `page.locator('[id="${davinciAccountId}"]')` (primary)
- Highlighted icon: Multiple strategies (header icons, SVG with arrow classes, `data-testid="icon"`)
- New tab handling: `page.context().waitForEvent('page')` to detect and switch to new tab

### Campaigns Page Elements and Locators

#### Page Title

- **Locator Priority**: `getByRole('heading', { name: 'Campaigns', exact: true })` → `getByText('Campaigns', { exact: true })`
- **Fallback**: `page.locator('h1, h2, h3').filter({ hasText: /^Campaigns$/i })`

#### Breadcrumbs

- **Locator**: `page.locator('text=/All Advertisers.*Campaign/i')`
- **Format**: "All Advertisers >> [Account Name] >> Campaign"

#### Create Campaign Button

- **Locator**: `page.getByRole('button', { name: 'Create Campaign' })`

#### Campaign List Table

- **Table Locator Priority**:
  1. `page.getByText('Campaign Name')` (find header, then locate table)
  2. `page.locator('table').first()`
  3. `page.locator('[role="table"]').first()`
  4. `page.locator('[role="grid"]').first()`
- **Column Headers**: Use `getByText()` for column names (Campaign Name, Media Channel, Date Created, Date Modified, Status, Actions)
- **Campaign Rows**: `tbody tr` or `div[class*="JUNGg"], div[class*="grid"]` with row structure
- **Campaign Name Extraction**:
  - Strategy 1: `data-tooltip-content` attribute on first column
  - Strategy 2: Text content of first column (extract first word or text before newline)

#### Status Column

- **Status Pills**: `div[class*="bbyqPJ"]` (Draft/purple), `div[class*="gwJJam"]` (Activated/green)
- **Status Colors**:
  - Draft: Purple pill (`rgb(204, 0, 204)` or similar)
  - Activated: Green pill
  - In-Progress: Blue pill
- **Status Tooltip**: Check for `title` or `aria-label` attributes, or dynamically added `<div>` elements with tooltip classes

#### Action Icons

- **Edit Icon**: `<i>` tag with classes `editIcon`, `fa-pen` (FontAwesome)
- **Download Icon**: `<i>` tag with classes `downloadIcon`, `fa-download` (FontAwesome)
- **Delete Icon**: `<i>` tag with classes `deleteIcon`, `fa-trash-can` (FontAwesome)
- **Tooltip Detection**:
  - Check `title` and `aria-label` attributes first
  - Hover and look for dynamically added `<div>` elements with classes like `sc-gYbzsP kLRmuC` or `data-placement` attributes
  - Fallback: Hover on parent `<span>` if direct icon hover fails due to pointer event interception
- **Download Tooltip Messages**:
  - Enabled: "Download Tag/Creative Assets"
  - Disabled: "No Tag/Creative Assets available to download. Please activate the Campaign to generate Tag/Creative Assets."

#### Status Filters

- **Locator**: `span.filter` or `span[class*="filter"]`
- **Active Filter**: `span.filter.active` or `span[class*="active"]` with `aria-selected="true"`
- **Filter Options**: Draft, Activated, In-Progress, Failed, Examine, Ended, All
- **Default Active**: "All" filter is active by default (underlined)

#### Search Input

- **Locator Priority**:
  1. `page.getByPlaceholder('Search')`
  2. `page.getByRole('textbox', { name: 'Search' })`
  3. `page.getByLabel('Search')`
  4. `page.locator('input[placeholder="Search"]')` or `input[class*="ewZtNN"]`
- **No Data Found Message**:
  - **Message Text**: "No data found" (exact match)
  - **Locator Priority**:
    1. `page.getByText('No data found', { exact: true })`
    2. `page.getByText(/no data found/i)`
    3. `page.locator('div.hnQfax, div[class*="hnQfax"]')` (class-based from DOM inspection)
    4. Pattern-based: `/no.*data|no.*results|no.*campaigns/i`
  - **Element**: `<div>` with class `hnQfax` (or `sc-knEsKG hnQfax`)
  - **Styling**: `font-size: 1.4rem`, `color: rgb(102, 102, 102)`, `text-align: center`

#### Pagination Controls

- **Summary Text**: `page.getByText(/Showing \d+ to \d+ of \d+ Campaigns/i)`
- **Format**: "Showing {start} to {end} of {total} Campaigns"
- **Page Numbers**: `span.page` or `span[class*="page"]`
- **Active Page**: `span.page.active` with purple background (`rgb(204, 0, 204)`)
- **Navigation Arrows**:
  - Previous: `i.angleLeft` or `i[class*="chevron-left"]` with `data-testid="icon"`
  - Next: `i.angleRight` or `i[class*="chevron-right"]` with `data-testid="icon"`
- **Ellipsis**: `page.getByText('...')` (indicates more pages)

#### Settings Navigation

- **Settings Link**: `page.getByRole('link', { name: 'Settings', exact: true })`
- **Fallback Locators**:
  1. `page.getByText('Settings')` with href filter
  2. `page.locator('a[href*="/settings"]')`
  3. Icon with `data-testid="icon"` and `fa-gears` class
- **Settings Icon**: `<i>` tag with classes `fa-light fa-gears` and `data-testid="icon"`
- **Settings URL Pattern**: `/retailmedia/{accountId}/settings`
- **Settings Page Elements**: Campaign Approval Settings, Product Feed Settings, Media Channel Settings

### Locator Strategy Best Practices

**Priority Order** (Playwright Preferred):

1. `getByTestId()` - If `data-testid` attributes exist
2. `getByRole()` - For semantic HTML elements (button, link, heading, textbox)
3. `getByLabel()` - For form inputs with labels
4. `getByText()` - For text content
5. Scoped CSS - Last resort, use stable class patterns

**Avoid**:

- XPath selectors
- Brittle CSS selectors (auto-generated class names like `sc-xyz123`)
- Overly specific selectors that break with minor UI changes

**Tooltip Verification**:

- Check static attributes first (`title`, `aria-label`)
- Hover and wait for dynamically added tooltip elements
- Handle pointer event interception by parent elements
- Be lenient: Icon presence is more critical than tooltip text

**Table/Grid Verification**:

- Use multiple fallback strategies for table detection
- Allow for empty tables (0 rows is acceptable)
- Extract data from first column using `data-tooltip-content` or text content
- Handle dynamic loading with appropriate timeouts

### Environment Configuration

**Required Config Values**:

- `davinciAccountId`: Account ID for direct navigation (e.g., "14787" for qa3, "13712" for qa4)
- `davinciAccountName`: Account name for search (e.g., "Vivek CTA" for qa3, "Abhishek_RMA_ScaleUp" for qa4)

**Environment-Specific URLs**:

- QA3: `https://ishan-dzw7562.app.qa3.jivox.com`
- QA4: `https://abhishekkp-mei3861.app.qa4.jivox.com`

### Test Implementation Patterns

**Navigation Handler Pattern**:

- Use `target-url.ts` for intelligent navigation
- Direct URL navigation when auth exists
- UI-based navigation (All Accounts → search → click icon) when auth doesn't exist
- Handle new tab opening for Davinci Account navigation

**Validation Logging**:

- Use `logStatusValidation()` for status checks
- Use `logLocatorVerification()` for locator verification
- Use `logValueValidation()` for value comparisons
- Include page URL in all validation logs

**Skip Login Pattern**:

- Check `skipLogin` flag in step definitions
- Skip UI navigation if already on target page
- Prevent redundant navigation when auth state exists

**Source References**:

- https://docs.jivox.com/davinci-commerce-ai/Creating-DaVinci-Accounts (Official Documentation - Creating DaVinci Commerce Accounts)
- https://docs.jivox.com/davinci-commerce-ai/creating-and-syncing-media-channels (Official Documentation - Creating & Syncing Media Channels)
- https://docs.jivox.com/davinci-commerce-ai/basic-knowledge
- https://docs.jivox.com/davinci-commerce-ai/user-onboarding-advertisers
- https://docs.jivox.com/davinci-commerce-ai/user-onboardingpn1
- https://docs.jivox.com/davinci-commerce-ai/retailer-focused
- https://docs.jivox.com/davinci-commerce-ai/advertiser-focused
- https://docs.jivox.com/davinci-commerce-ai/advertiser-focusedjtk

**Test Implementation References**:

- Test Plan: `test-plans/davinci-accounts/test-plan-davinci-account-navigation.md`
- Feature File: `tests/features/davinci-accounts/davinci-account-navigation.feature`
- Page Object: `pages/davinci-accounts/DavinciCampaignsPage.ts`
- Actions: `tests/actions/davinci-accounts/davinci-account-navigation.actions.ts`
- Step Definitions: `tests/step-definitions/davinci-accounts/davinci-account-navigation.steps.ts`

Last Updated: 2026-01-08

**Latest Update (2026-01-08)**: Updated with official documentation from:

- https://docs.jivox.com/davinci-commerce-ai/Creating-DaVinci-Accounts, including:
  - Official step-by-step process for creating DaVinci Commerce accounts
  - Detailed instructions for adding people to DaVinci Commerce accounts
  - Admin user requirements and permissions
  - User role and permissions references
- https://docs.jivox.com/davinci-commerce-ai/creating-and-syncing-media-channels, including:
  - Complete guide for creating media channels at platform level
  - Step-by-step instructions for syncing media channels to DaVinci Commerce accounts
  - Media channel configuration options (name, type, DSP selection, Amazon Ads sign-in, S3 export)
  - Campaign activation behavior configuration
  - Media channel sync process and account linking
