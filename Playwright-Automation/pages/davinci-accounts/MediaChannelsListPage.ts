/**
 * ============================================================================
 * MEDIA CHANNELS LIST PAGE OBJECT
 * ============================================================================
 * Page Object for the Media Channels list page.
 * 
 * Browser Validation:
 * - Selectors validated via discovery script execution
 * ============================================================================
 */

import { Page } from '@playwright/test';
import { BasePage } from '../../src/framework/base-page';

export class MediaChannelsListPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  /**
   * Wait for Media Channels list page to load
   */
  async waitForPageLoad(): Promise<void> {
    this.log('Wait for Media Channels list page to load');
    await this.page.waitForLoadState('domcontentloaded', { timeout: 30000 });
    await this.page.waitForTimeout(2000); // Wait for page to fully render
    
    // Wait for page title or Add button to be visible (try multiple strategies)
    let pageLoaded = false;
    
    // Strategy 1: Check for "Media Channels" text
    try {
      const mediaChannelsText = this.page.getByText('Media Channels', { exact: false });
      await mediaChannelsText.waitFor({ state: 'visible', timeout: 10000 });
      pageLoaded = true;
      this.log('✅ Media Channels page loaded - found "Media Channels" text');
    } catch (error) {
      // Strategy 2: Check for Add button
      try {
        const addButton = this.page.getByRole('button', { name: /add media channel/i });
        await addButton.waitFor({ state: 'visible', timeout: 10000 });
        pageLoaded = true;
        this.log('✅ Media Channels page loaded - found Add button');
      } catch (error2) {
        // Strategy 3: Check for heading
        try {
          const heading = this.page.locator('h1, h2, h3').filter({ hasText: /media channels/i });
          await heading.waitFor({ state: 'visible', timeout: 10000 });
          pageLoaded = true;
          this.log('✅ Media Channels page loaded - found heading');
        } catch (error3) {
          // Strategy 4: Check URL
          const currentUrl = this.page.url();
          if (currentUrl.includes('/retailmedia/mediachannels')) {
            pageLoaded = true;
            this.log('✅ Media Channels page loaded - URL matches');
          }
        }
      }
    }
    
    if (!pageLoaded) {
      this.log('⚠️ Could not verify Media Channels page loaded, but continuing...');
    }
    
    await this.page.waitForTimeout(1000);
  }

  /**
   * Click "+ Add Media Channel" button
   */
  async clickAddMediaChannelButton(): Promise<void> {
    this.log('Click "+ Add Media Channel" button');
    const addButton = this.page.getByRole('button', { name: /add media channel/i });
    await addButton.waitFor({ state: 'visible', timeout: 25000 });
    await addButton.click();
    await this.page.waitForTimeout(2000);
  }

  /**
   * Verify Media Channels list page is displayed
   */
  async verifyPageDisplayed(): Promise<void> {
    this.log('Verify Media Channels list page is displayed');
    await this.page.getByText('Media Channels', { exact: false }).waitFor({ state: 'visible', timeout: 10000 });
  }

  /**
   * Verify media channel appears in the table
   * Based on screenshot: 
   * - Channel names are in divs with id pattern: id="mediaChannelName-{channelName}"
   * - Structure: div#mediaChannelName-{name} with class="sc-hlLBRy edlVMn" or similar
   * - Table structure uses divs (not HTML table), with grid/flex layout
   */
  async verifyMediaChannelInList(channelName: string): Promise<void> {
    this.log('Verify media channel in table', channelName);
    
    // Wait for page to load
    await this.page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
    await this.page.waitForTimeout(3000); // Wait longer for table to render
    
    // Strategy 1: Find by id pattern (most reliable from screenshot)
    // id="mediaChannelName-{channelName}"
    try {
      const channelDiv = this.page.locator(`div[id^="mediaChannelName-"]`).filter({ hasText: new RegExp(channelName, 'i') });
      await channelDiv.waitFor({ state: 'visible', timeout: 15000 });
      this.log(`✅ Found media channel "${channelName}" using id pattern`);
      return;
    } catch (error) {
      this.log(`⚠️ Strategy 1 failed: ${error}`);
    }
    
    // Strategy 2: Find by class and text (sc-hlLBRy or similar classes)
    try {
      const channelDiv = this.page.locator('div[class*="hlLBRy"], div[class*="edlVMn"]').filter({ hasText: new RegExp(channelName, 'i') });
      await channelDiv.waitFor({ state: 'visible', timeout: 15000 });
      this.log(`✅ Found media channel "${channelName}" using class selector`);
      return;
    } catch (error) {
      this.log(`⚠️ Strategy 2 failed: ${error}`);
    }
    
    // Strategy 3: Find by data-tooltip-content attribute (from screenshot)
    try {
      const channelDiv = this.page.locator(`div[data-tooltip-content="${channelName}"]`).or(
        this.page.locator(`div[data-tooltip-content*="${channelName}"]`)
      );
      await channelDiv.waitFor({ state: 'visible', timeout: 15000 });
      this.log(`✅ Found media channel "${channelName}" using data-tooltip-content`);
      return;
    } catch (error) {
      this.log(`⚠️ Strategy 3 failed: ${error}`);
    }
    
    // Strategy 4: Find by text in any div (fallback)
    try {
      const channelDiv = this.page.locator('div').filter({ hasText: new RegExp(`^${channelName}$`, 'i') }).first();
      await channelDiv.waitFor({ state: 'visible', timeout: 15000 });
      this.log(`✅ Found media channel "${channelName}" using text match`);
      return;
    } catch (error) {
      this.log(`⚠️ Strategy 4 failed: ${error}`);
    }
    
    // Strategy 5: Find by partial text match (in case of formatting differences)
    try {
      // Extract key words from channel name (remove timestamp if present)
      const words = channelName.split(' ').filter(w => w.length > 3);
      if (words.length > 0) {
        const firstWord: string = words[0] || '';
        if (firstWord) {
          const channelDiv = this.page.locator('div').filter({ hasText: new RegExp(firstWord, 'i') });
          const count = await channelDiv.count();
          this.log(`Found ${count} divs matching "${firstWord}"`);
          
          // Check each div to see if it contains the full channel name
          for (let i = 0; i < count; i++) {
            const div = channelDiv.nth(i);
            const text = await div.textContent().catch(() => '') || '';
            if (text && new RegExp(channelName, 'i').test(text)) {
              this.log(`✅ Found media channel "${channelName}" using partial match`);
              return;
            }
          }
        }
      }
    } catch (error) {
      this.log(`⚠️ Strategy 5 failed: ${error}`);
    }
    
    // Strategy 6: Find by getByText (last resort)
    try {
      const channelText = this.page.getByText(channelName, { exact: false });
      await channelText.waitFor({ state: 'visible', timeout: 15000 });
      this.log(`✅ Found media channel "${channelName}" using getByText`);
      return;
    } catch (error) {
      this.log(`⚠️ Strategy 6 failed: ${error}`);
    }
    
    throw new Error(`Media channel "${channelName}" not found in the table`);
  }

  /**
   * Verify success message is displayed
   */
  async verifySuccessMessage(): Promise<void> {
    this.log('Verify success message is displayed');
    const successMessage = this.page.locator('text=/Success.*Media Channel created successfully/i').or(
      this.page.getByRole('alert').filter({ hasText: /success/i })
    );
    await successMessage.waitFor({ state: 'visible', timeout: 10000 });
  }
}

