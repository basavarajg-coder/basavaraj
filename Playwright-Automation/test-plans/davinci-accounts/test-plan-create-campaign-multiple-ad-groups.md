# Test Plan: DaVinci Campaign Creation - Multiple Ad Groups with Product Selection

**Feature:** DaVinci Campaign Creation with Multiple Ad Groups  
**Environment:** QA3  
**Priority:** P0 (Critical)  
**Test Type:** End-to-End, Smoke  
**Created:** 2026-02-11  
**Status:** Draft  

---

## 1. Feature Overview

### 1.1 Description
This test plan covers the complete campaign creation workflow in DaVinci Commerce for Non-Integrated Retailer Product Feed (RPF) campaigns with multiple ad groups and product selections.

### 1.2 User Story
```gherkin
As a retail admin user
I want to create Non-Integrated RPF campaigns with multiple ad groups
So that I can run dynamic product ads with different product sets per ad group
```

### 1.3 Business Value
- Enables retailers to create targeted product campaigns
- Supports multiple ad groups with different product selections
- Allows campaign activation and immediate deployment

---

## 2. Test Scope

### 2.1 In Scope
- ✅ User authentication and session management
- ✅ Account search and navigation
- ✅ Template selection (PSD_Hybrid_NonIntegrated)
- ✅ Media channel configuration (tagGen_GAM)
- ✅ Campaign naming and basic setup
- ✅ Multiple ad group creation
- ✅ Product selection across multiple dropdowns (3+ products per ad group)
- ✅ Campaign preview generation
- ✅ Campaign activation
- ✅ Status verification

### 2.2 Out of Scope
- Campaign editing after creation
- Campaign deletion/archiving
- Advanced template configurations
- Integration with external ad servers (covered separately)
- Performance/load testing

---

## 3. Test Scenarios

### 3.1 Happy Path Scenarios

#### **Scenario 1: Create Campaign with Multiple Ad Groups and Products**
**Priority:** P0 - Critical  
**Tags:** @smoke, @happy-path, @davinci, @campaign-creation

**Preconditions:**
- User has retail admin credentials
- Account "RMA Acount2" (ID: 14248) exists in QA3
- Template "PSD_Hybrid_NonIntegrated" is available
- Media channel "tagGen_GAM" is configured
- Products are available in the product feed:
  - Nesquik Chocolate Powder
  - Nescafe Gold Decaf Espresso
  - NESCAFE CLASICO Colombia
  - Nesquik Hot Chocolate Drink

**Test Data:**
| Field | Value |
|-------|-------|
| Account Name | RMA Acount2 |
| Account ID | 14248 |
| Template | PSD_Hybrid_NonIntegrated |
| Media Channel | tagGen_GAM |
| Campaign Name | Campaign_{timestamp} |
| Ad Group 1 Name | AdGroup1 |
| Ad Group 1 ID | AdGroupId1 |
| Ad Group 1 Products | Nesquik Chocolate Powder, Nescafe Gold Decaf Espresso, NESCAFE CLASICO Colombia |
| Ad Group 2 Products | Nesquik Hot Chocolate Drink |
| Default Ad Group Products | (Product from third dropdown) |

**Test Steps:**

1. **Authentication**
   - Navigate to login page
   - Enter email: `soumya+retailadmin@jivox.com`
   - Enter password: `Company@123`
   - Click "Sign in" button
   - **Expected:** Login successful, dashboard loads

2. **Session Management**
   - If session conflict detected
   - Click "Terminate the other session"
   - **Expected:** Other session terminated, user remains logged in

3. **Account Navigation**
   - Click "Accounts" menu
   - Click "All Accounts" link
   - **Expected:** All Accounts page loads with search bar

4. **Account Search**
   - Click search textbox
   - Enter "RMA Acount2"
   - Press Enter
   - **Expected:** Account card for "RMA Acount2" appears in results

5. **Open Account**
   - Click account card (ID: 14248)
   - **Expected:** New tab opens with DaVinci campaign page

6. **Initiate Campaign Creation**
   - Click "+ Create Campaign" button
   - **Expected:** Campaign creation modal/page opens

7. **Template Selection**
   - Click template search textbox
   - Enter "PSD_Hybrid_NonIntegrated"
   - Click template image/card
   - **Expected:** Template selected, template preview visible

8. **Media Channel Configuration**
   - Click "Select Media Channel" dropdown
   - Click "tagGen_GAM" option
   - **Expected:** Media channel selected and displayed

9. **Campaign Details**
   - Click "Enter Campaign Name" textbox
   - Enter campaign name (e.g., "asdf" or dynamic name)
   - Click "Save & Continue" button
   - **Expected:** Navigate to Ad Group configuration page

10. **Ad Group 1 Configuration**
    - Click "Enter Ad Group Name" textbox
    - Enter "AdGroup1"
    - Click "Enter Ad Group ID" textbox
    - Enter "AdGroupId1"
    - **Expected:** Ad group fields populated

11. **Product Selection - Ad Group 1 (First Dropdown)**
    - Click "Select Product" dropdown (first occurrence)
    - Check "Nesquik Chocolate Powder" checkbox
    - Click "Nescafe Gold Decaf Espresso" checkbox
    - Check "NESCAFE CLASICO Colombia" checkbox
    - Close dropdown (click elsewhere or ESC)
    - **Expected:** 3 products selected for first dropdown

12. **Product Selection - Ad Group 2 (Second Dropdown)**
    - Click second product dropdown
    - Click "Select Product" text
    - Check "Nesquik Hot Chocolate Drink" checkbox
    - Close dropdown
    - **Expected:** 1 product selected for second dropdown

13. **Product Selection - Default Ad Group (Third Dropdown)**
    - Click third product dropdown (brittle selector)
    - Select a product
    - **Expected:** Product selected for default ad group

14. **Save Ad Group Configuration**
    - Click "Update" button
    - **Expected:** Ad group configuration saved, proceed to preview

15. **Generate Preview**
    - Click "Generate Preview" button
    - Wait for preview generation
    - **Expected:** Campaign preview displayed with all ad groups

16. **Activate Campaign**
    - Click "Activate Campaign" button
    - Wait for activation process
    - **Expected:** Campaign activated successfully

17. **Verify Campaign Status**
    - Navigate to campaign list page (or verify auto-redirect)
    - Locate newly created campaign
    - Verify "Activated" status appears
    - **Expected:** Campaign shows "Activated" status

**Expected Final Result:**
✅ Campaign created successfully  
✅ Multiple ad groups configured with different products  
✅ Campaign activated  
✅ Status shows "Activated" in campaign list  

---

### 3.2 Negative Scenarios

#### **Scenario 2: Campaign Creation Without Selecting Products**
**Priority:** P1  
**Tags:** @negative, @validation

**Test Steps:**
- Follow steps 1-10 from Scenario 1
- Skip product selection (steps 11-13)
- Click "Update" button
- **Expected:** Validation error: "Products are required for ad groups"

#### **Scenario 3: Campaign Creation Without Media Channel**
**Priority:** P1  
**Tags:** @negative, @validation

**Test Steps:**
- Follow steps 1-7 from Scenario 1
- Skip media channel selection (step 8)
- Try to click "Save & Continue"
- **Expected:** Button disabled OR validation error displayed

#### **Scenario 4: Duplicate Campaign Name**
**Priority:** P2  
**Tags:** @negative, @validation

**Test Steps:**
- Create first campaign with name "TestCampaign"
- Attempt to create second campaign with same name "TestCampaign"
- **Expected:** Validation error: "Campaign name already exists"

#### **Scenario 5: Session Timeout During Creation**
**Priority:** P2  
**Tags:** @negative, @edge-case

**Test Steps:**
- Start campaign creation
- Wait for session timeout (leave idle 15+ minutes)
- Try to continue with configuration
- **Expected:** Redirect to login OR session renewal prompt

---

## 4. Critical UI Elements & Selectors

### 4.1 Semantic Selectors (Stable ✅)
```typescript
// Login
- getByRole('textbox', { name: 'Password' })
- getByRole('button', { name: 'Sign in' })

// Session Management
- getByRole('button', { name: 'Terminate the other session' })

// Navigation
- getByText('Accounts', { exact: true })
- getByRole('link', { name: 'All Accounts' })
- getByRole('textbox', { name: 'Search for Accounts' })

// Campaign Creation
- getByRole('button', { name: '+ Create Campaign' })
- getByRole('textbox', { name: 'Search templates...' })
- getByRole('img', { name: 'PSD_Hybrid_NonIntegrated' })
- getByTestId('dropdown-menu')
- getByRole('textbox', { name: 'Enter Campaign Name' })
- getByRole('button', { name: ' Save & Continue' })

// Ad Group Configuration
- getByRole('textbox', { name: 'Enter Ad Group Name' })
- getByRole('textbox', { name: 'Enter Ad Group ID' })
- getByRole('listitem').filter({ hasText: 'Product Name' })
- getByRole('checkbox')
- getByRole('button', { name: ' Update' })
- getByRole('button', { name: 'Generate Preview' })
- getByRole('button', { name: ' Activate Campaign' })
```

### 4.2 Brittle Selectors (Requires Discovery ⚠️)
```typescript
// ⚠️ CRITICAL: Account Card ID Locator
locator('[id="14248"]').first()
// Issue: Hard-coded account ID, not reusable
// Recommendation: Use data-testid or aria-label

// ⚠️ CRITICAL: Third Product Dropdown (SUPER BRITTLE!)
locator('.sc-bcXHqe.cudaxy').first()
// Issue: Styled component classes, changes with each build
// Severity: HIGH - Will break frequently

// ⚠️ CRITICAL: Complex Nested Selector (AVOID!)
locator('.sc-cnPReB.VtGzR > .sc-ileqoI > .sc-fpRgNi.foOOIT > .sc-kMJsQO > .sc-gswNZR.sc-ljyFIh > .sc-ZqFbI > div > div > div > .sc-gswNZR > div:nth-child(3)')
// Issue: 13+ nested classes, extremely brittle
// Severity: CRITICAL - Will break immediately
// Action: MUST replace with semantic selector
```

### 4.3 Discovery Required
| Element | Current Selector | Priority | Replacement Needed |
|---------|-----------------|----------|-------------------|
| Account Card | `[id="14248"]` | P0 | ✅ YES - Use `data-testid` or `aria-label` |
| Product Dropdown 3 | `.sc-bcXHqe.cudaxy` | P0 | ✅ YES - Use `data-testid="product-dropdown-default"` |
| Complex Nested Element | 13+ nested classes | P0 | ✅ YES - Use semantic role or testid |
| Session Termination Button | Semantic ✅ | P1 | ❌ No - Already good |
| Product Checkboxes | Semantic ✅ | P2 | ❌ No - Already good |

---

## 5. Test Data Management

### 5.1 Environment Configuration (qa3.ts)
```typescript
davinciAccountId: "14248",
davinciAccountName: "RMA Acount2",
campaignData: {
  templateName: "PSD_Hybrid_NonIntegrated",
  adServer: "tagGen_GAM",
  campaignName: `Campaign_${Date.now()}`,
  adGroups: [
    {
      name: "AdGroup1",
      id: "AdGroupId1",
      products: [
        "Nesquik Chocolate Powder",
        "Nescafe Gold Decaf Espresso",
        "NESCAFE CLASICO Colombia"
      ]
    },
    {
      name: "AdGroup2",
      id: "AdGroupId2",
      products: ["Nesquik Hot Chocolate Drink"]
    },
    {
      name: "defaultAG",
      id: "defaultAGId",
      products: ["(Third dropdown product)"]
    }
  ]
}
```

### 5.2 Dynamic Data
- Campaign names should include timestamp to ensure uniqueness
- Ad Group IDs should be unique per campaign
- Product availability should be verified before test execution

---

## 6. Execution Strategy

### 6.1 Test Execution Order
1. **Login & Session Management** (Pre-requisite)
2. **Scenario 1: Happy Path** (Must pass for others to run)
3. **Scenario 2-5: Negative Tests** (Can run independently)

### 6.2 Environment Requirements
- **Environment:** QA3
- **Browser:** Chrome (primary), Firefox (secondary)
- **Viewport:** 1920x1080 (desktop)
- **Network:** Stable connection required
- **Test Isolation:** Each test should create unique campaign names

### 6.3 Test Execution Time
- **Scenario 1 (Happy Path):** ~3-4 minutes
- **Negative Scenarios:** ~1-2 minutes each
- **Total Estimated Time:** ~10-15 minutes for full suite

---

## 7. Success Criteria

### 7.1 Acceptance Criteria
- ✅ User can successfully log in and handle session conflicts
- ✅ User can search and navigate to DaVinci account
- ✅ User can select template and configure media channel
- ✅ User can create campaign with custom name
- ✅ User can configure multiple ad groups with different product sets
- ✅ User can select 3+ products for first ad group
- ✅ User can select different products for second ad group
- ✅ User can select products for default ad group
- ✅ User can generate campaign preview
- ✅ User can activate campaign
- ✅ Campaign status shows "Activated" after creation

### 7.2 Pass/Fail Criteria
- **Pass:** All steps complete without errors, campaign activated successfully
- **Fail:** Any validation error, system error, or incorrect campaign status

---

## 8. Risks & Dependencies

### 8.1 High-Risk Areas
| Risk | Impact | Mitigation |
|------|--------|-----------|
| Brittle styled component selectors | HIGH | Discovery phase to replace with semantic selectors |
| Session management conflicts | MEDIUM | Add robust session handling logic |
| Product feed availability | MEDIUM | Verify products exist before test execution |
| New tab handling complexity | MEDIUM | Use robust page promise handling |

### 8.2 Dependencies
- ✅ QA3 environment must be accessible
- ✅ Account "RMA Acount2" (14248) must exist
- ✅ Template "PSD_Hybrid_NonIntegrated" must be available
- ✅ Products must be in product feed
- ✅ Media channel "tagGen_GAM" must be configured

---

## 9. Recommendations

### 9.1 Critical Actions Required BEFORE Test Implementation

1. **🚨 HEALER PHASE REQUIRED**
   - Run discovery script to identify semantic selectors for:
     - Third product dropdown (`.sc-bcXHqe.cudaxy`)
     - Complex nested element (13+ classes)
   - Document findings in knowledge system
   - Create accessibility improvement request for dev team

2. **Session Management Enhancement**
   - Add dedicated step for "Terminate other session" handling
   - Make it conditional (only if dialog appears)

3. **Product Selection Logic**
   - Create reusable method for product selection across multiple dropdowns
   - Support dynamic product lists from test data

4. **Verification Enhancement**
   - Add explicit wait for "Activated" status
   - Verify campaign appears in campaign list
   - Optionally verify campaign details are saved correctly

### 9.2 Test Automation Architecture
```
Feature File (Gherkin)
    ↓
Step Definitions (Glue Code)
    ↓
Actions Layer (Business Logic)
    ↓
Page Objects (UI Locators)
```

---

## 10. Next Steps

1. ✅ **Generate Feature File** → `create-campaign-multiple-ad-groups.feature`
2. ✅ **Run Discovery Phase** → Replace brittle selectors
3. ✅ **Create Step Definitions** → Implement Gherkin steps
4. ✅ **Create Actions Class** → `campaign-creation-multi-adgroup.actions.ts`
5. ✅ **Update Page Object** → Add missing locators to `CampaignCreationPage.ts`
6. ✅ **Update Environment Config** → Add multi-ad-group test data
7. ⏳ **Execute & Debug** → Run on QA3, fix issues
8. ⏳ **Code Review** → Review with team
9. ⏳ **Merge to Main** → Deploy to CI/CD pipeline

---

## 11. Known Issues & Workarounds

### Issue 1: Third Product Dropdown - No Semantic Selector
**Severity:** CRITICAL  
**Current Selector:** `.sc-bcXHqe.cudaxy.first()`  
**Impact:** Test will break on every deployment  
**Workaround:** Use brittle selector temporarily, escalate to dev team  
**Permanent Fix:** Add `data-testid="product-dropdown-default"` to element  

### Issue 2: Complex Nested Element Selector
**Severity:** CRITICAL  
**Current Selector:** 13+ nested styled component classes  
**Impact:** Unmaintainable, will break frequently  
**Workaround:** None - avoid using this selector  
**Permanent Fix:** Discovery required to find semantic alternative  

### Issue 3: Hard-coded Account ID
**Severity:** MEDIUM  
**Current Selector:** `[id="14248"]`  
**Impact:** Not reusable for other accounts  
**Workaround:** Parameterize account ID from env config  
**Permanent Fix:** Working as designed, use env config  

---

## 12. Appendix

### 12.1 Related Documents
- Knowledge: `platform-knowledge/features/davinci-campaign-creation.md`
- Selectors: `knowledge/selectors/davinci-campaign-selectors.json`
- Page Object: `pages/davinci-accounts/CampaignCreationPage.ts`
- Actions: `tests/actions/davinci-accounts/campaign-creation.actions.ts`

### 12.2 Reference Links
- [Playwright Documentation](https://playwright.dev/)
- [Cucumber Best Practices](https://cucumber.io/docs/guides/)
- [Page Object Model](https://martinfowler.com/bliki/PageObject.html)

---

**Document Version:** 1.0  
**Last Updated:** 2026-02-11  
**Author:** AI Test Automation Assistant  
**Reviewers:** [Pending]  
**Approval Status:** Draft
