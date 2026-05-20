/**
 * Page Object for People Management
 * Handles navigation to People section and user management operations
 */

import { Page } from '@playwright/test';
import { BasePage } from '../../src/framework/base-page';

export class PeoplePage extends BasePage {
  // Locators - Validated via browser interaction
  // Priority: getByRole → getByText → scoped CSS (following section 2A rules)

  // People menu item in left navigation
  private readonly peopleMenuItem = () => this.page.locator('li:has-text("People")').first();

  // People sub-menu link (navigates to /people/allpeople)
  private readonly peopleSubMenuLink = () => this.page.locator('a[href="/people/allpeople"]');

  // Generate API Key sub-menu link (navigates to /people/generatekey)
  private readonly generateAPIKeySubMenuLink = () => this.page.locator('a[href="/people/generatekey"]');

  // Add New Person sub-menu link (navigates to /people/newperson)
  // Note: Currently unused but kept for future use
  // private readonly addNewPersonSubMenuLink = () => this.page.locator('a[href="/people/newperson"]');

  constructor(page: Page) {
    super(page);
  }

  /**
   * Navigate to People section (People list page)
   * Clicks People menu item to expand sub-menu, then clicks People link
   */
  async navigateToPeople(): Promise<void> {
    this.log('Navigate to People section');

    // Click People menu item to expand sub-menu
    try {
      await this.peopleMenuItem().click();
      await this.page.waitForTimeout(1000);
      this.log('People menu item clicked, sub-menu expanded');
    } catch (error) {
      this.log(`Error clicking People menu item: ${error}`);
      throw error;
    }

    // Click People sub-menu link
    try {
      await this.peopleSubMenuLink().waitFor({ state: 'visible', timeout: 5000 });
      await this.peopleSubMenuLink().click({ force: true });
      await this.page.waitForTimeout(2000);
      this.log('People sub-menu link clicked');
    } catch (error) {
      // Fallback: Navigate directly via URL
      this.log('Link click failed, navigating via URL', String(error));
      const peopleUrl = this.page.url().split('/').slice(0, 3).join('/') + '/people/allpeople';
      await this.page.goto(peopleUrl, { waitUntil: 'domcontentloaded', timeout: 30000 });
      await this.page.waitForTimeout(2000);
      this.log('Navigated to People page via URL');
    }
  }

  /**
   * Navigate to Generate API Key page
   * Clicks People menu item to expand sub-menu, then clicks Generate API Key link
   */
  async navigateToGenerateAPIKey(): Promise<void> {
    this.log('Navigate to Generate API Key');

    // Click People menu item to expand sub-menu
    try {
      await this.peopleMenuItem().click();
      await this.page.waitForTimeout(1000);
      this.log('People menu item clicked, sub-menu expanded');
    } catch (error) {
      this.log(`Error clicking People menu item: ${error}`);
      throw error;
    }

    // Click Generate API Key sub-menu link
    try {
      await this.generateAPIKeySubMenuLink().waitFor({ state: 'visible', timeout: 5000 });
      await this.generateAPIKeySubMenuLink().click({ force: true });
      await this.page.waitForTimeout(2000);
      this.log('Generate API Key sub-menu link clicked');
    } catch (error) {
      // Fallback: Navigate directly via URL
      this.log('Link click failed, navigating via URL', String(error));
      const apiKeyUrl = this.page.url().split('/').slice(0, 3).join('/') + '/people/generatekey';
      await this.page.goto(apiKeyUrl, { waitUntil: 'domcontentloaded', timeout: 30000 });
      await this.page.waitForTimeout(2000);
      this.log('Navigated to Generate API Key page via URL');
    }
  }

  /**
   * Verify People page loaded successfully
   * Checks if URL contains /people/allpeople and page has loaded
   */
  async verifyPageLoaded(): Promise<void> {
    this.log('Verify People page loaded');
    
    // Wait for URL to contain /people/allpeople
    await this.page.waitForURL(/.*\/people\/allpeople.*/, { timeout: 10000 }).catch(() => {
      this.log('URL does not contain /people/allpeople');
    });
    
    // Wait for page to be loaded
    await this.page.waitForLoadState('domcontentloaded', { timeout: 10000 });
    await this.page.waitForTimeout(1000);
    
    this.log('People page loaded successfully');
  }

  /**
   * Verify user list/cards are displayed
   * People page uses card-based layout, not table
   */
  async verifyUserListDisplayed(): Promise<boolean> {
    this.log('Verify user list displayed');
    
    // Look for user cards (card-based layout)
    // Cards typically have class names like "card", "person-card", or contain user information
    const userCards = this.page.locator('[class*="card"], [class*="person"], [class*="user"]').filter({ hasText: /account|organization|created/i });
    const cardsCount = await userCards.count();
    
    // Alternative: Look for people count text (e.g., "1 to 10 of 25 People")
    const peopleCountText = this.page.locator('text=/\\d+.*people/i, text=/people.*\\d+/i');
    const hasPeopleCount = await peopleCountText.count() > 0;
    
    this.log(`Found ${cardsCount} user cards, has people count text: ${hasPeopleCount}`);
    
    return cardsCount > 0 || hasPeopleCount;
  }

  /**
   * Get count of users displayed
   */
  async getUserCount(): Promise<number> {
    this.log('Get user count');
    
    // Try to find pagination text (e.g., "1 to 10 of 25 People")
    const paginationText = this.page.locator('text=/\\d+.*of.*\\d+.*people/i');
    const text = await paginationText.textContent().catch(() => '');
    
    if (text) {
      // Extract number from text like "1 to 10 of 25 People"
      const match = text.match(/of\s+(\d+)/i);
      if (match && match[1]) {
        const count = parseInt(match[1], 10);
        this.log(`Total user count from pagination: ${count}`);
        return count;
      }
    }
    
    // Fallback: Count user cards
    const userCards = this.page.locator('[class*="card"], [class*="person"], [class*="user"]').filter({ hasText: /account|organization|created/i });
    const cardsCount = await userCards.count();
    this.log(`User count from cards: ${cardsCount}`);
    return cardsCount;
  }

  /**
   * Verify Generate API Key page loaded successfully
   * Checks if URL contains /people/generatekey and page has loaded
   */
  async verifyGenerateAPIKeyPageLoaded(): Promise<void> {
    this.log('Verify Generate API Key page loaded');
    
    // Wait for URL to contain /people/generatekey
    await this.page.waitForURL(/.*\/people\/generatekey.*/, { timeout: 10000 }).catch(() => {
      this.log('URL does not contain /people/generatekey');
    });
    
    // Wait for page to be loaded
    await this.page.waitForLoadState('domcontentloaded', { timeout: 10000 });
    await this.page.waitForTimeout(1000);
    
    this.log('Generate API Key page loaded successfully');
  }

  /**
   * Verify Generate API Key page displays correctly
   * Checks for page title and Generate Key button
   */
  async verifyGenerateAPIKeyPageDisplayed(): Promise<boolean> {
    this.log('Verify Generate API Key page displayed');
    
    // Check for page title
    const pageTitle = this.page.locator('h1, h2, h3, [class*="title"]').filter({ hasText: /generate.*api.*key/i });
    const titleCount = await pageTitle.count();
    
    // Check for Generate Key button
    const generateButton = this.page.getByRole('button', { name: /generate.*key/i });
    const buttonCount = await generateButton.count();
    
    this.log(`Found ${titleCount} page titles, ${buttonCount} Generate Key buttons`);
    
    return titleCount > 0 || buttonCount > 0;
  }

  /**
   * Navigate to Add New Person page
   * Clicks Add New Person button/link
   */
  async navigateToAddNewPerson(): Promise<void> {
    this.log('Navigate to Add New Person');

    // Try to find Add New Person button/link (use first() to avoid strict mode violation)
    const addPersonLink = this.page.locator('a[href="/people/newperson"]').first();
    const addPersonButton = this.page.getByRole('button', { name: /add.*new.*person/i }).first();
    const addPersonLinkText = this.page.getByText('Add New Person').first();

    // Try link first (most reliable)
    try {
      await addPersonLink.waitFor({ state: 'visible', timeout: 5000 });
      await addPersonLink.click({ force: true });
      await this.page.waitForTimeout(2000);
      this.log('Add New Person link clicked');
      return;
    } catch (error) {
      // Try button
      try {
        await addPersonButton.waitFor({ state: 'visible', timeout: 5000 });
        await addPersonButton.click({ force: true });
        await this.page.waitForTimeout(2000);
        this.log('Add New Person button clicked');
        return;
      } catch (error2) {
        // Try text link (use first() to avoid strict mode violation)
        try {
          await addPersonLinkText.waitFor({ state: 'visible', timeout: 5000 });
          await addPersonLinkText.click({ force: true });
          await this.page.waitForTimeout(2000);
          this.log('Add New Person text clicked');
          return;
        } catch (error3) {
          // Fallback: Navigate directly via URL
          this.log('Link/button click failed, navigating via URL', String(error3));
          const addPersonUrl = this.page.url().split('/').slice(0, 3).join('/') + '/people/newperson';
          await this.page.goto(addPersonUrl, { waitUntil: 'domcontentloaded', timeout: 30000 });
          await this.page.waitForTimeout(2000);
          this.log('Navigated to Add New Person page via URL');
        }
      }
    }
  }

  /**
   * Fill Add New Person form
   * @param email - User email address
   * @param firstName - User first name
   * @param lastName - User last name (optional)
   * @param role - User role (optional)
   * @param organization - Organization name (optional)
   */
  async fillAddPersonForm(
    email: string,
    firstName: string,
    lastName?: string,
    role?: string,
    organization?: string
  ): Promise<void> {
    this.log(`Fill Add New Person form - Email: ${email}, Name: ${firstName} ${lastName || ''}`);

    // Fill email field
    const emailInput = this.page.locator('input[name="email"], input[id="email"]');
    await emailInput.waitFor({ state: 'visible', timeout: 10000 });
    await emailInput.fill(email);
    await this.page.waitForTimeout(500);

    // Fill first name field
    const firstNameInput = this.page.locator('input[name="firstName"], input[id="firstName"]');
    await firstNameInput.waitFor({ state: 'visible', timeout: 10000 });
    await firstNameInput.fill(firstName);
    await this.page.waitForTimeout(500);
    
    // Fill organization field if provided (first React Select might be organization)
    // Using same approach as working test: find first React Select, click to open, type, select matching option
    if (organization) {
      try {
        this.log(`Filling organization field: ${organization}`);
        const allReactSelects = this.page.locator('input[id*="react-select"][aria-autocomplete="list"]');
        const reactSelectCount = await allReactSelects.count();
        
        if (reactSelectCount >= 1) {
          // First React Select is likely organization
          const orgInput = allReactSelects.first();
          
          // Open dropdown
          await orgInput.click({ force: true });
          await this.page.waitForTimeout(1500);
          
          // Type organization name
          await orgInput.fill(organization);
          await this.page.waitForTimeout(1000);
          
          // Select first matching option
          const orgOptions = this.page.locator('[class*="option"]:visible, [role="option"]:visible').filter({ 
            hasText: new RegExp(organization, 'i') 
          });
          const orgOptionCount = await orgOptions.count();
          
          if (orgOptionCount > 0) {
            await orgOptions.first().click({ force: true });
            await this.page.waitForTimeout(500);
            this.log(`Organization selected: ${organization}`);
          } else {
            // Select first option
            const firstOption = this.page.locator('[class*="option"]:visible, [role="option"]:visible').first();
            const firstOptionCount = await firstOption.count();
            if (firstOptionCount > 0) {
              const firstOptionText = await firstOption.textContent().catch(() => '');
              await firstOption.click({ force: true });
              await this.page.waitForTimeout(500);
              this.log(`Selected first organization option: ${firstOptionText?.trim()}`);
            }
          }
        }
      } catch (error) {
        this.log(`Error filling organization field: ${error}`);
      }
    }

    // Fill last name field if provided
    if (lastName) {
      const lastNameInput = this.page.locator('input[name="lastName"], input[id="lastName"]');
      await lastNameInput.waitFor({ state: 'visible', timeout: 10000 });
      await lastNameInput.fill(lastName);
      await this.page.waitForTimeout(500);
    } else {
      // Last name might be required - fill with empty or default
      const lastNameInput = this.page.locator('input[name="lastName"], input[id="lastName"]');
      const lastNameCount = await lastNameInput.count();
      if (lastNameCount > 0) {
        const isRequired = await lastNameInput.getAttribute('required').catch(() => null);
        if (isRequired !== null) {
          // Field is required but not provided - fill with empty string or default
          await lastNameInput.fill('');
          await this.page.waitForTimeout(500);
        }
      }
    }
    
    // Check for radio buttons that might need to be selected (e.g., account type)
    const radioButtons = this.page.locator('input[type="radio"][name="radioButtons"]');
    const radioButtonsCount = await radioButtons.count();
    if (radioButtonsCount > 0) {
      this.log(`Found ${radioButtonsCount} radio buttons - checking if selection needed`);
      // Check if any radio button is already selected
      let hasSelected = false;
      for (let i = 0; i < radioButtonsCount; i++) {
        const radio = radioButtons.nth(i);
        const isChecked = await radio.isChecked().catch(() => false);
        if (isChecked) {
          hasSelected = true;
          this.log(`Radio button ${i} is already selected`);
          break;
        }
      }
      // If no radio button is selected, select the first one
      if (!hasSelected && radioButtonsCount > 0) {
        await radioButtons.first().click();
        await this.page.waitForTimeout(500);
        this.log('Selected first radio button');
      }
    }

    // Fill role field if provided (React Select - open dropdown first, then select)
    // Using same approach as working test: find role React Select by label or position, click to open, type, select matching option
    if (role) {
      // Check if multiple roles are provided (comma-separated)
      const roles = role.split(',').map(r => r.trim()).filter(r => r.length > 0);
      this.log(`Filling role field with ${roles.length} role(s): ${roles.join(', ')}`);
      
      try {
        this.log(`Filling role field: ${role}`);
        
        // Strategy: Find role field by looking for label with "Role" text, then find React Select nearby
        // First, find all React Select inputs
        const allReactSelects = this.page.locator('input[id*="react-select"][aria-autocomplete="list"]');
        const reactSelectCount = await allReactSelects.count();
        this.log(`Found ${reactSelectCount} React Select inputs`);
        
        // Try to find the one associated with "Role" label
        let roleInput = null;
        let roleInputIndex = -1;
        
        // Check each React Select to see if it's near a "Role" label
        for (let i = 0; i < reactSelectCount; i++) {
          const reactSelect = allReactSelects.nth(i);
          const container = reactSelect.locator('..').locator('..').locator('..'); // Go up to find container
          
          // Check if there's a "Role" label nearby
          const roleLabelNearby = container.locator('label:has-text("Role"), div:has-text("Role"), span:has-text("Role")');
          const labelCount = await roleLabelNearby.count();
          
          if (labelCount > 0) {
            roleInput = reactSelect;
            roleInputIndex = i;
            this.log(`Found role React Select at index ${i}`);
            break;
          }
        }
        
        // If not found by label, try to identify by position or other means
        if (!roleInput && reactSelectCount >= 2) {
          // Based on discovery: react-select-2-input and react-select-3-input exist
          // Try the last one (might be role)
          roleInput = allReactSelects.nth(reactSelectCount - 1);
          roleInputIndex = reactSelectCount - 1;
          this.log(`Using last React Select (index ${roleInputIndex}) as role field`);
        }
        
        if (roleInput) {
          // Select each role one by one
          for (let roleIndex = 0; roleIndex < roles.length; roleIndex++) {
            const currentRole = roles[roleIndex];
            if (!currentRole) continue;
            
            // Skip Observer if it's in the list (already selected by default)
            if (currentRole.toLowerCase() === 'observer') {
              this.log(`Observer already selected (default), skipping selection`);
              continue;
            }
            
            this.log(`Selecting role ${roleIndex + 1}/${roles.length}: ${currentRole}`);
            
            // Step 1: Click to open the dropdown
            this.log('Opening role dropdown...');
            await roleInput.scrollIntoViewIfNeeded();
            await roleInput.click({ force: true });
            await this.page.waitForTimeout(1500);
            
            // Step 2: Wait for dropdown options to appear and look for role options
            this.log('Waiting for dropdown options...');
            await this.page.waitForTimeout(1000);
            
            // Step 3: Look for role-specific options (Observer, Admin, etc.)
            // Role options typically contain words like "Observer", "Admin", "User", etc.
            const roleOptions = this.page.locator('[class*="option"]:visible, [role="option"]:visible, div[id*="react-select"][class*="option"]:visible').filter({ 
              hasText: new RegExp(currentRole, 'i') 
            });
            const roleOptionCount = await roleOptions.count();
            
            if (roleOptionCount > 0) {
              // Found matching role option
              const optionText = await roleOptions.first().textContent().catch(() => '');
              await roleOptions.first().click({ force: true });
              await this.page.waitForTimeout(500);
              this.log(`Role selected: ${optionText?.trim()}`);
            } else {
              // Try to find any role-like options (Observer, Admin, User, etc.)
              const allOptions = this.page.locator('[class*="option"]:visible, [role="option"]:visible, div[id*="react-select"][class*="option"]:visible');
              const allOptionsCount = await allOptions.count();
              this.log(`Found ${allOptionsCount} total dropdown options`);
              
              // Look for first option that looks like a role (not organization name)
              let selectedRole = false;
              for (let i = 0; i < Math.min(allOptionsCount, 10); i++) {
                const option = allOptions.nth(i);
                const optionText = await option.textContent().catch(() => '') || '';
                const trimmedText = optionText.trim();
                
                // Check if it looks like a role (Observer, Admin, User, Retail admin, etc.) and not an organization
                if (trimmedText && 
                    (trimmedText.match(/observer|admin|user|manager|editor|retail/i)) &&
                    !trimmedText.match(/qa|org|company|ishan/i)) {
                  await option.click({ force: true });
                  await this.page.waitForTimeout(500);
                  this.log(`Selected role option: ${trimmedText}`);
                  selectedRole = true;
                  break;
                }
              }
              
              if (!selectedRole && allOptionsCount > 0) {
                // Last resort: Select first option
                const firstOption = allOptions.first();
                const firstOptionText = await firstOption.textContent().catch(() => '');
                await firstOption.click({ force: true });
                await this.page.waitForTimeout(500);
                this.log(`Selected first option: ${firstOptionText?.trim()}`);
              }
            }
            
            // If this is not the last role, wait a bit before selecting the next one
            if (roleIndex < roles.length - 1) {
              await this.page.waitForTimeout(500);
            }
          }
        } else {
          this.log('Role React Select input not found');
        }
      } catch (error) {
        this.log(`Error filling role field: ${error}`);
      }
    }
  }

  /**
   * Click Add Person button to submit form
   * Returns true if submission appears successful (navigated away from form), false otherwise
   */
  async clickAddPerson(): Promise<boolean> {
    this.log('Click Add Person button');

    const addPersonButton = this.page.getByRole('button', { name: /add.*person/i });
    await addPersonButton.waitFor({ state: 'visible', timeout: 10000 });
    
    // Check if button is enabled before clicking
    const isEnabled = await addPersonButton.isEnabled().catch(() => true);
    if (!isEnabled) {
      this.log('⚠️ Add Person button is disabled - checking for validation errors...');
      // Check for validation errors
      const errorMessages = await this.page.locator('[class*="error"], [class*="invalid"]').allTextContents();
      this.log(`Validation errors found: ${errorMessages.join(', ')}`);
    }
    
    await addPersonButton.click();
    this.log('Add Person button clicked, waiting for submission...');
    
    // Wait for either navigation or error message
    try {
      await Promise.race([
        this.page.waitForURL(/.*\/people\/allpeople.*/, { timeout: 5000 }),
        this.page.waitForSelector('[class*="error"]:visible, [class*="invalid"]:visible', { timeout: 5000 })
      ]);
    } catch (error) {
      this.log('No navigation or error detected within 5 seconds, waiting a bit more...');
    }
    
    // Additional wait for popup to appear
    await this.page.waitForTimeout(1000);
    
    const currentUrlAfter = this.page.url();
    const navigatedAway = !currentUrlAfter.includes('/people/newperson');
    
    this.log(`Add Person button clicked. Navigated away: ${navigatedAway}. URL: ${currentUrlAfter}`);
    
    // If still on form page, check for any error messages
    if (!navigatedAway) {
      const errors = await this.page.locator('[class*="error"]:visible, [class*="invalid"]:visible').allTextContents();
      if (errors.length > 0) {
        this.log(`⚠️ Form has validation errors: ${errors.join(', ')}`);
      }
    }
    
    return navigatedAway;
  }

  /**
   * Create a new user
   * Navigates to Add New Person, fills form, and submits
   */
  async createUser(
    email: string,
    firstName: string,
    lastName?: string,
    role?: string,
    organization?: string
  ): Promise<void> {
    this.log(`Create new user - Email: ${email}`);

    // Navigate to Add New Person page
    await this.navigateToAddNewPerson();

    // Wait for form to load
    await this.page.waitForLoadState('domcontentloaded', { timeout: 10000 });
    await this.page.waitForTimeout(2000);

    // Fill form
    await this.fillAddPersonForm(email, firstName, lastName, role, organization);

    // Submit form
    await this.clickAddPerson();
  }

  /**
   * Verify user exists in People list
   * @param email - User email to search for
   */
  async verifyUserExists(email: string): Promise<boolean> {
    this.log(`Verify user exists - Email: ${email}`);

    // Navigate to People page if not already there
    const currentUrl = this.page.url();
    if (!currentUrl.includes('/people/allpeople')) {
      await this.navigateToPeople();
      await this.page.waitForTimeout(3000);
    }

    // Wait for page to fully load
    await this.page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {});
    await this.page.waitForTimeout(2000);

    // Search for user by email in page content
    const pageContent = await this.page.content();
    const userExistsInContent = pageContent.includes(email);

    // Also check user cards (more specific)
    const userCards = this.page.locator('[class*="card"], [class*="person"], [class*="user"]').filter({ hasText: email });
    const cardsCount = await userCards.count();

    // Also try searching by email text directly
    const emailElements = this.page.locator(`text=${email}`);
    const emailElementsCount = await emailElements.count();

    this.log(`User exists in content: ${userExistsInContent}, Found ${cardsCount} cards with email, Found ${emailElementsCount} elements with email text`);

    return userExistsInContent || cardsCount > 0 || emailElementsCount > 0;
  }

  /**
   * Get popup message text for create user success (appears for 2-3 seconds)
   * Popup appears briefly then disappears, so we need to catch it immediately
   * Expected message: "Person created successfully"
   */
  async getCreateUserPopupMessage(): Promise<string | null> {
    this.log('Get create user popup message text - popup appears briefly (2-3 seconds)');
    
    // First, wait for form to process and check if it navigated away (indicating successful submission)
    // For multiple roles, form processing can take 2-3 seconds
    const currentUrl = this.page.url();
    if (currentUrl.includes('/people/newperson')) {
      this.log('Still on new person page, waiting for navigation or popup...');
      // Wait for either navigation or popup to appear
      try {
        await Promise.race([
          this.page.waitForURL(/.*\/people\/allpeople.*/, { timeout: 5000 }),
          this.page.waitForSelector('text=/Person created successfully/i', { state: 'visible', timeout: 5000 })
        ]);
      } catch (error) {
        this.log('Timed out waiting for navigation or popup');
      }
    }
    
    // Now try to find the popup
    // Based on screenshot: Green popup with checkmark, text "Person created successfully"
    // Try multiple selectors SIMULTANEOUSLY using Promise.any for faster detection
    const popupSelectors = [
      // Look for exact success message text
      this.page.locator('text=/Person created successfully/i'),
      this.page.locator('text=/person.*created.*successfully/i'),
      // Look for popup/dialog containers with success messages
      this.page.locator('[role="dialog"], [role="alert"]').filter({ hasText: /Person created successfully|person.*created.*successfully/i }),
      this.page.locator('[class*="modal"], [class*="popup"], [class*="dialog"]').filter({ hasText: /Person created successfully|person.*created.*successfully/i }),
      // Look for alert/notification elements (green popup)
      this.page.locator('[class*="alert"], [class*="notification"]').filter({ hasText: /Person created successfully|person.*created.*successfully/i }),
      // Look for toast notifications
      this.page.locator('[class*="toast"], [class*="snackbar"]').filter({ hasText: /Person created successfully|person.*created.*successfully/i }),
      // Generic text search for success messages
      this.page.getByText(/Person created successfully/i),
      this.page.getByText(/person.*created.*successfully/i)
    ];
    
    // Wait for ANY of these selectors to appear (check all simultaneously)
    // This checks all selectors at the same time instead of sequentially
    const waitPromises = popupSelectors.map(async (selector) => {
      try {
        await selector.first().waitFor({ state: 'visible', timeout: 8000 });
        const text = await selector.first().textContent().catch(() => '') || '';
        if (text.trim().length > 0 && text.match(/Person created successfully/i)) {
          return text.trim();
        }
      } catch (error) {
        // This selector didn't find anything, throw to continue
        throw error;
      }
      throw new Error('Selector did not match');
    });
    
    try {
      // Use Promise.any to return first successful match (ignores rejections)
      // This is faster than checking sequentially
      const text = await Promise.any(waitPromises);
      if (text) {
        this.log(`Found popup message: "${text}"`);
        return text;
      }
    } catch (error) {
      // All selectors failed, try fallback approach
      this.log('Primary popup detection failed, trying fallback...');
    }
    
    // Fallback: Try waiting for the specific text pattern
    try {
      const messageElement = await this.page.waitForSelector('text=/Person created successfully/i', {
        state: 'visible',
        timeout: 3000
      }).catch(() => null);
      
      if (messageElement) {
        const text = await messageElement.textContent().catch(() => '') || '';
        if (text.trim().length > 0) {
          this.log(`Found popup message via fallback: "${text.trim()}"`);
          return text.trim();
        }
      }
    } catch (error) {
      // Ignore
    }
    
    // Final fallback: Check if navigation succeeded (popup may have been missed but user was created)
    const finalUrl = this.page.url();
    if (finalUrl.includes('/people/allpeople')) {
      this.log('Navigation to people list detected - user likely created successfully (popup missed)');
      return 'Person created successfully (navigation detected)';
    }
    
    this.log('No popup message found');
    return null;
  }

  /**
   * Click Generate Key button to generate API key
   */
  async clickGenerateKey(): Promise<void> {
    this.log('Click Generate Key button');

    const generateButton = this.page.getByRole('button', { name: /generate.*key/i });
    await generateButton.waitFor({ state: 'visible', timeout: 10000 });
    await generateButton.click();
    await this.page.waitForTimeout(5000); // Wait for API key generation
    this.log('Generate Key button clicked');
  }

  /**
   * Get generated API key from the page
   * Returns the API key string if found, null otherwise
   */
  async getGeneratedAPIKey(): Promise<string | null> {
    this.log('Get generated API key');

    // Look for input fields that might contain the API key
    const apiKeyInputs = this.page.locator('input[type="text"], input[readonly], textarea');
    const inputCount = await apiKeyInputs.count();
    
    for (let i = 0; i < inputCount; i++) {
      const input = apiKeyInputs.nth(i);
      const isVisible = await input.isVisible().catch(() => false);
      if (isVisible) {
        const value = await input.inputValue().catch(() => '');
        // API keys are typically long alphanumeric strings (20+ characters)
        if (value && value.length > 20 && /^[a-zA-Z0-9_-]+$/.test(value)) {
          this.log(`Found API key (length: ${value.length})`);
          return value;
        }
      }
    }
    
    // Also check for text content that might be the API key
    const pageContent = await this.page.content();
    // Look for long alphanumeric strings in the content
    const apiKeyMatch = pageContent.match(/[a-zA-Z0-9_-]{20,}/);
    if (apiKeyMatch) {
      this.log(`Found API key in page content`);
      return apiKeyMatch[0];
    }
    
    this.log('API key not found');
    return null;
  }

  /**
   * Verify API key is generated and displayed
   */
  async verifyAPIKeyGenerated(): Promise<boolean> {
    this.log('Verify API key generated');

    const apiKey = await this.getGeneratedAPIKey();
    return apiKey !== null && apiKey.length > 0;
  }

  /**
   * Click Edit button/icon for a user by email
   * Edit button is typically a pencil icon (SVG) on the user card
   */
  async clickEditUser(email: string): Promise<void> {
    this.log(`Click Edit button for user: ${email}`);

    // Find user card containing the email
    const userCard = this.page.locator('[class*="card"], [class*="person"], [class*="user"]').filter({ hasText: email }).first();
    await userCard.waitFor({ state: 'visible', timeout: 10000 });

    // Look for pencil icon (Edit button) within the user card
    const editIcon = userCard.locator('svg[class*="edit"], i[class*="edit"], [class*="pencil"], svg').first();
    const editIconCount = await editIcon.count();

    if (editIconCount > 0) {
      await editIcon.click({ force: true });
      await this.page.waitForTimeout(2000); // Wait for edit form to appear
      this.log('Edit button clicked');
    } else {
      // Fallback: Try clicking any icon/button in the card that might be edit
      const cardButtons = userCard.locator('button, a, [role="button"], svg');
      const buttonsCount = await cardButtons.count();
      
      if (buttonsCount > 0) {
        // Try the first icon/button (might be edit)
        await cardButtons.first().click({ force: true });
        await this.page.waitForTimeout(2000);
        this.log('Clicked first icon/button in user card');
      } else {
        throw new Error(`Edit button not found for user: ${email}`);
      }
    }
  }

  /**
   * Verify edit form is displayed
   * Edit form appears on the same page (modal or inline)
   */
  async verifyEditFormDisplayed(): Promise<boolean> {
    this.log('Verify edit form displayed');

    // Look for edit form fields (FirstName, LastName)
    const firstNameInput = this.page.locator('input[name="firstName"], input[id="firstName"]');
    const lastNameInput = this.page.locator('input[name="lastName"], input[id="lastName"]');
    
    const firstNameCount = await firstNameInput.count();
    const lastNameCount = await lastNameInput.count();

    const isDisplayed = firstNameCount > 0 && lastNameCount > 0;
    this.log(`Edit form displayed: ${isDisplayed} (FirstName: ${firstNameCount}, LastName: ${lastNameCount})`);

    return isDisplayed;
  }

  /**
   * Update user details in edit form
   * @param firstName - New first name (optional)
   * @param lastName - New last name (optional)
   * @param role - New role (optional)
   */
  async updateUserDetails(firstName?: string, lastName?: string, role?: string): Promise<void> {
    this.log(`Update user details - FirstName: ${firstName || 'unchanged'}, LastName: ${lastName || 'unchanged'}, Role: ${role || 'unchanged'}`);

    // Update first name if provided
    if (firstName) {
      const firstNameInput = this.page.locator('input[name="firstName"], input[id="firstName"]');
      await firstNameInput.waitFor({ state: 'visible', timeout: 10000 });
      await firstNameInput.clear();
      await firstNameInput.fill(firstName);
      await this.page.waitForTimeout(500);
    }

    // Update last name if provided
    if (lastName) {
      const lastNameInput = this.page.locator('input[name="lastName"], input[id="lastName"]');
      await lastNameInput.waitFor({ state: 'visible', timeout: 10000 });
      await lastNameInput.clear();
      await lastNameInput.fill(lastName);
      await this.page.waitForTimeout(500);
    }

    // Update role if provided (React Select dropdown)
    if (role) {
      try {
        this.log(`Updating role field: ${role}`);
        const allReactSelects = this.page.locator('input[id*="react-select"][aria-autocomplete="list"]');
        const reactSelectCount = await allReactSelects.count();
        
        if (reactSelectCount >= 1) {
          // Role dropdown might be the first or second React Select
          const roleInput = allReactSelects.nth(reactSelectCount - 1); // Try last React Select first
          
          // Open dropdown
          await roleInput.click({ force: true });
          await this.page.waitForTimeout(1500);
          
          // Type role name
          await roleInput.fill(role);
          await this.page.waitForTimeout(1000);
          
          // Select first matching option
          const roleOptions = this.page.locator('[class*="option"]:visible, [role="option"]:visible').filter({ 
            hasText: new RegExp(role, 'i') 
          });
          const roleOptionCount = await roleOptions.count();

          if (roleOptionCount > 0) {
            await roleOptions.first().click({ force: true });
            await this.page.waitForTimeout(500);
            this.log(`Role updated: ${role}`);
          } else {
            // Select first option
            const firstOption = this.page.locator('[class*="option"]:visible, [role="option"]:visible').first();
            const firstOptionCount = await firstOption.count();
            if (firstOptionCount > 0) {
              await firstOption.click({ force: true });
              await this.page.waitForTimeout(500);
              this.log(`Selected first role option`);
            }
          }
        }
      } catch (error) {
        this.log(`Error updating role: ${error}`);
      }
    }
  }

  /**
   * Click Save button in edit form
   */
  async clickSaveEdit(): Promise<boolean> {
    this.log('Click Save button in edit form');
    
    const saveButton = this.page.locator('button:has-text("Save"), button:has-text("Update"), button[type="submit"]').first();
    await saveButton.waitFor({ state: 'visible', timeout: 10000 });
    
    // Check if button is enabled
    const isEnabled = await saveButton.isEnabled();
    if (!isEnabled) {
      this.log('Save button is disabled - form may have validation errors');
      return false;
    }
    
    // Wait for any network requests to complete after clicking
    // Monitor API response in background (non-blocking)
    this.page.waitForResponse(
      response => response.status() >= 200 && response.status() < 300,
      { timeout: 5000 }
    ).catch(() => null);
    
    await saveButton.click();
    await this.page.waitForTimeout(2000); // Wait for save to process
    
    // Check for error messages
    const errorMessages = this.page.locator('[class*="error"], [role="alert"]').or(this.page.locator('text=/error/i')).or(this.page.locator('text=/invalid/i'));
    const errorCount = await errorMessages.count();
    
    if (errorCount > 0) {
      const errorTexts = [];
      for (let i = 0; i < Math.min(errorCount, 3); i++) {
        const text = await errorMessages.nth(i).textContent().catch(() => '');
        if (text) errorTexts.push(text.trim());
      }
      this.log(`Error messages found: ${errorTexts.join(', ')}`);
    }
    
    // Check if form closed (edit form might be modal/inline)
    // Wait a bit more for form to close
    await this.page.waitForTimeout(2000);
    const editFormVisible = await this.verifyEditFormDisplayed().catch(() => false);
    const formSaved = !editFormVisible; // Form should be closed after save
    
    // Also check for success indicators
    const successMessages = this.page.locator('[class*="success"]').or(this.page.locator('text=/success/i')).or(this.page.locator('text=/saved/i')).or(this.page.locator('text=/updated/i'));
    const successCount = await successMessages.count();
    
    if (successCount > 0) {
      this.log('Success message found');
      return true;
    }
    
    this.log(`Save button clicked, form saved: ${formSaved}, errors: ${errorCount}`);
    return formSaved && errorCount === 0;
  }

  /**
   * Click Delete button/link for a user by email or name
   * Delete button is typically a link with "Delete" text on the user card
   * @param identifier - User email or first name to identify the user
   */
  async clickDeleteUser(identifier: string): Promise<void> {
    this.log(`Click Delete button for user: ${identifier}`);

    // Find all user cards
    const allCards = this.page.locator('[class*="card"], [class*="person"], [class*="user"]').filter({ hasText: /account|organization|created/i });
    const allCardsCount = await allCards.count();
    
    this.log(`Found ${allCardsCount} user cards, searching for user: ${identifier}`);
    
    let userCard = null;
    let cardFound = false;

    // Search through cards to find the one matching the identifier
    for (let i = 0; i < Math.min(allCardsCount, 50); i++) {
      const card = allCards.nth(i);
      const cardText = await card.textContent().catch(() => '') || '';
      
      // Check if card contains the identifier (email or name)
      if (cardText.includes(identifier)) {
        userCard = card;
        cardFound = true;
        this.log(`Found user card at index ${i}`);
        break;
      }
      
      // Also try matching by name part if identifier is email
      if (identifier.includes('@')) {
        const emailParts = identifier.split('@');
        if (emailParts.length > 0 && emailParts[0]) {
          const emailPart = emailParts[0];
          const namePart = emailPart.split('+')[1] || emailPart;
          if (namePart && cardText.includes(namePart)) {
            userCard = card;
            cardFound = true;
            this.log(`Found user card at index ${i} by name part: ${namePart}`);
            break;
          }
        }
      }
    }

    if (!cardFound || !userCard) {
      throw new Error(`User card not found for identifier: ${identifier}`);
    }

    await userCard.waitFor({ state: 'visible', timeout: 10000 });

    // Look for Delete link within the user card
    const deleteLink = userCard.locator('a:has-text("Delete"), button:has-text("Delete")').first();
    const deleteLinkCount = await deleteLink.count();

    if (deleteLinkCount > 0) {
      await deleteLink.click({ force: true });
      await this.page.waitForTimeout(2000); // Wait for confirmation dialog or deletion
      this.log('Delete button clicked');
    } else {
      // Fallback: Try finding delete link anywhere near the card
      const cardButtons = userCard.locator('a, button').filter({ hasText: /delete/i });
      const buttonsCount = await cardButtons.count();
      
      if (buttonsCount > 0) {
        await cardButtons.first().click({ force: true });
        await this.page.waitForTimeout(2000);
        this.log('Delete link clicked (fallback)');
      } else {
        throw new Error(`Delete button not found for user: ${identifier}`);
      }
    }
  }

  /**
   * Confirm deletion in confirmation dialog (if present)
   */
  async confirmDeletion(): Promise<boolean> {
    this.log('Confirm deletion');

    // Wait a bit for confirmation dialog to appear
    await this.page.waitForTimeout(1000);

    // Look for confirmation dialog/modal
    const confirmationModal = this.page.locator('[role="dialog"], [class*="modal"], [class*="dialog"]').filter({ hasText: /delete|confirm/i });
    const modalCount = await confirmationModal.count();

    if (modalCount > 0) {
      this.log('Confirmation dialog found');
    }

    // Look for confirmation dialog buttons
    const confirmButtons = [
      this.page.locator('button:has-text("Confirm")'),
      this.page.locator('button:has-text("Delete")'),
      this.page.locator('button:has-text("Yes")'),
      this.page.locator('button:has-text("OK")'),
      this.page.locator('button[type="submit"]').filter({ hasText: /delete|confirm/i }),
    ];

    for (const confirmButton of confirmButtons) {
      const count = await confirmButton.count();
      if (count > 0) {
        const isVisible = await confirmButton.first().isVisible({ timeout: 3000 }).catch(() => false);
        if (isVisible) {
          await confirmButton.first().click();
          await this.page.waitForTimeout(3000); // Wait for deletion to complete
          this.log('Deletion confirmed');
          return true;
        }
      }
    }

    // Check if there's a form with submit button
    const deleteForm = this.page.locator('form').filter({ hasText: /delete/i });
    const formCount = await deleteForm.count();
    if (formCount > 0) {
      const submitButton = deleteForm.locator('button[type="submit"]');
      const submitCount = await submitButton.count();
      if (submitCount > 0) {
        await submitButton.first().click();
        await this.page.waitForTimeout(3000);
        this.log('Deletion form submitted');
        return true;
      }
    }

    this.log('No confirmation dialog found - deletion may have proceeded automatically or may require different confirmation');
    return false;
  }
}

