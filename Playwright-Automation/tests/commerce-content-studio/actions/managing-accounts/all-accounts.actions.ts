import { Page, Locator } from 'playwright';
import { AllAccountsPage } from '../../../../pages/accounts/AllAccountsPage';
import { getEnvConfig } from '../../../../src/utils/env-helper';

export interface AccountCard {
  name: string;
  locator: Locator;
}

export class AllAccountsActions {
  private p: AllAccountsPage;

  constructor(private page: Page) {
    this.p = new AllAccountsPage(page);
  }

  async navigateToAllAccountsViaUI(): Promise<void> {
    await this.p.accountsMenu().click();
    await this.page.waitForTimeout(1000);
    try {
      const link = this.p.allAccountsLink();
      await link.waitFor({ state: 'visible', timeout: 5000 });
      await link.click({ force: true });
      await this.page.waitForTimeout(2000);
    } catch {
      const origin = this.page.url().split('/').slice(0, 3).join('/');
      await this.page.goto(`${origin}/accounts/allaccounts`, { waitUntil: 'domcontentloaded', timeout: 30000 });
      await this.page.waitForTimeout(2000);
    }
  }

  private async clickAccountTitle(name: string): Promise<void> {
    const link = this.p.accountCardTitle(name);
    await link.waitFor({ state: 'visible', timeout: 15000 });
    await link.click();
    await this.page.waitForTimeout(2000);
  }

  async searchAndClickAccount(accountName: string): Promise<void> {
    const name = accountName.trim();
    await this.searchAccount(name);
    await this.page.waitForTimeout(1000);
    await this.clickAccountTitle(name);
  }

  async searchAndClickDavinciAccount(): Promise<Page | null> {
    const envConfig = getEnvConfig();
    const davinciAccountName = String((envConfig as { davinciAccountName?: string }).davinciAccountName ?? 'Vivek CTA');

    await this.searchAccount(davinciAccountName);
    await this.page.waitForTimeout(1500);

    let accountCard: Locator | null = null;
    try {
      const row = this.p.accountCardRow(davinciAccountName);
      await row.waitFor({ state: 'visible', timeout: 10000 });
      accountCard = row;
    } catch {
      accountCard = null;
    }

    if (!accountCard) {
      const allCards = await this.getAccountCards();
      const match = allCards.find(
        (c) =>
          c.name.toLowerCase().includes(davinciAccountName.toLowerCase()) ||
          davinciAccountName.toLowerCase().includes(c.name.toLowerCase())
      );
      if (match) {
        accountCard = match.locator;
      } else {
        accountCard = this.page.locator('.flip-container').filter({ hasText: new RegExp(davinciAccountName, 'i') }).first();
        await accountCard.waitFor({ state: 'visible', timeout: 10000 });
      }
    }

    if (!accountCard) {
      throw new Error(`Could not find Davinci account card for name ${davinciAccountName}`);
    }

    const tryOpenNewTab = async (clickTarget: Locator): Promise<Page | null> => {
      const pagePromise = this.page.context().waitForEvent('page', { timeout: 10000 });
      await clickTarget.click({ timeout: 5000 });
      const newPage = await pagePromise.catch(() => null);
      if (newPage) {
        await newPage.waitForLoadState('domcontentloaded', { timeout: 30000 });
        return newPage;
      }
      return null;
    };

    const clickables = accountCard.locator('button, a, [role="button"]').filter({
      hasNot: this.page.locator('[class*="heart"], [class*="trash"], [class*="pencil"], [class*="person"], [class*="favourite"]'),
    });
    const n = await clickables.count();
    if (n >= 2) {
      const newPage = await tryOpenNewTab(clickables.nth(1));
      if (newPage) return newPage;
    }

    const svgs = accountCard.locator('svg').filter({
      hasNot: this.page.locator('[class*="heart"], [class*="trash"], [class*="pencil"], [class*="person"]'),
    });
    const sn = await svgs.count();
    if (sn >= 2) {
      const newPage = await tryOpenNewTab(svgs.nth(1));
      if (newPage) return newPage;
    }

    const pagePromise = this.page.context().waitForEvent('page', { timeout: 5000 }).catch(() => null);
    await accountCard.click();
    const newPage = await pagePromise;
    if (newPage) {
      await newPage.waitForLoadState('domcontentloaded', { timeout: 30000 });
      return newPage;
    }
    try {
      await this.page.waitForURL((url: URL) => !url.pathname.includes('/accounts/allaccounts'), { timeout: 10000 });
    } catch {
      /* same tab */
    }
    await this.page.waitForTimeout(3000);
    return null;
  }

  async navigateToAllAccounts(baseUrl: string): Promise<void> {
    if (this.page.isClosed()) throw new Error('Page was closed before navigation');
    let cleanUrl = baseUrl.replace('/login.html', '').replace(/\/$/, '');
    if (!cleanUrl.startsWith('http')) cleanUrl = `https://${cleanUrl}`;
    const allAccountsUrl = `${cleanUrl}/accounts/allaccounts`;
    await this.page.goto(allAccountsUrl, { waitUntil: 'domcontentloaded', timeout: 30000 });
    if (this.page.isClosed()) throw new Error('Page was closed after navigation');
    await this.page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {});
    await this.waitForPageLoad();
  }

  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded', { timeout: 30000 });
    try {
      await this.p.searchField().waitFor({ state: 'visible', timeout: 20000 });
    } catch {
      try {
        await this.p.accountTitleLinks().first().waitFor({ state: 'visible', timeout: 20000 });
      } catch {
        try {
          await this.p.accountCardsGrid().waitFor({ state: 'visible', timeout: 20000 });
        } catch {
          await this.p.mainContent().waitFor({ state: 'visible', timeout: 10000 }).catch(() => {});
        }
      }
    }
    await this.page.waitForTimeout(1000);
  }

  async searchAccount(accountName: string): Promise<void> {
    const field = this.p.searchField();
    await field.waitFor({ state: 'visible', timeout: 15000 });
    await field.fill(accountName);
    await field.press('Enter');
    await this.page.waitForLoadState('domcontentloaded', { timeout: 10000 }).catch(() => {});
  }

  async openAdvancedSearch(): Promise<void> {
    try {
      const btn = this.p.filterButton();
      await btn.waitFor({ state: 'visible', timeout: 10000 });
      await btn.click();
      await this.page.waitForTimeout(1500);
    } catch {
      try {
        const alt = this.page.getByRole('button').nth(0);
        await alt.waitFor({ state: 'visible', timeout: 5000 });
        await alt.click();
        await this.page.waitForTimeout(1500);
      } catch {
        /* may already be open */
      }
    }
  }

  async searchByBrand(brandName: string, skipOpenAdvancedSearch = false): Promise<void> {
    if (!skipOpenAdvancedSearch) await this.openAdvancedSearch();
    await this.page.waitForTimeout(2000);
    await this.p.brandNameField().waitFor({ state: 'visible', timeout: 10000 });
    await this.p.brandNameField().fill(brandName);
    await this.p.advancedPanelSearchButton().waitFor({ state: 'visible', timeout: 5000 });
    await this.p.advancedPanelSearchButton().click();
    await this.page.waitForTimeout(2000);
  }

  async searchByOrganization(orgName: string, skipOpenAdvancedSearch = false): Promise<void> {
    if (!skipOpenAdvancedSearch) await this.openAdvancedSearch();
    await this.page.waitForTimeout(3000);
    try {
      await this.p.advancedSearchHeading().waitFor({ state: 'visible', timeout: 5000 });
    } catch {
      /* */
    }
    await this.p.organizationNameField().waitFor({ state: 'visible', timeout: 15000 });
    await this.p.organizationNameField().fill(orgName);
    await this.p.advancedPanelSearchButton().waitFor({ state: 'visible', timeout: 5000 });
    await this.p.advancedPanelSearchButton().click();
    await this.page.waitForTimeout(2000);
  }

  async toggleShowDeletedAccounts(skipOpenAdvancedSearch = false): Promise<void> {
    if (!skipOpenAdvancedSearch) await this.openAdvancedSearch();
    await this.page.waitForTimeout(2000);
    const label = this.p.showDeletedAccountsText();
    await label.waitFor({ state: 'visible', timeout: 5000 });
    let toggled = false;
    try {
      await label.click({ timeout: 2000 });
      toggled = true;
    } catch {
      const container = label.locator('..').or(label.locator('../..'));
      const candidates = [
        container.locator('input[type="checkbox"]'),
        container.locator('[role="switch"]'),
        container.locator('button'),
        container.locator('[class*="toggle" i]'),
        container.locator('[class*="switch" i]'),
        container.locator('div[tabindex]'),
      ];
      for (const loc of candidates) {
        const c = await loc.count();
        if (c > 0 && (await loc.first().isVisible().catch(() => false))) {
          await loc.first().click();
          toggled = true;
          break;
        }
      }
    }
    if (!toggled) {
      const boxes = this.page.locator('input[type="checkbox"]');
      const count = await boxes.count();
      for (let i = 0; i < count; i++) {
        const cb = boxes.nth(i);
        if (await cb.isVisible().catch(() => false)) {
          await cb.click();
          toggled = true;
          break;
        }
      }
    }
    if (!toggled) {
      await this.p.showDeletedAccountsField().waitFor({ state: 'visible', timeout: 5000 });
      await this.p.showDeletedAccountsField().click();
      toggled = true;
    }
    if (!toggled) throw new Error('Show Deleted Accounts toggle not found.');
    await this.page.waitForTimeout(500);
  }

  /**
   * Builds account cards from `a.acc-title` links: uses `.flip-container` as the card root when present.
   */
  private async cardsFromAccTitleLinks(links: Locator): Promise<AccountCard[]> {
    const n = await links.count().catch(() => 0);
    const out: AccountCard[] = [];
    const limit = Math.min(n, 30);

    for (let i = 0; i < limit; i++) {
      const link = links.nth(i);
      if (!(await link.isVisible().catch(() => false))) continue;

      const name = ((await link.textContent()) ?? '').trim();
      if (!name) continue;

      const flip = this.page.locator('.flip-container').filter({ has: link }).first();
      const cardRoot = (await flip.count()) > 0 ? flip : link;
      out.push({ name, locator: cardRoot });
    }

    return out;
  }

  async getAccountCards(): Promise<AccountCard[]> {
    if (this.page.isClosed()) return [];

    let cards = await this.cardsFromAccTitleLinks(this.p.accountTitleLinks());
    if (cards.length > 0) return cards;

    try {
      await this.p.accountCardsGrid().waitFor({ state: 'visible', timeout: 20000 });
    } catch {
      return [];
    }

    cards = await this.cardsFromAccTitleLinks(this.p.accountCardsGrid().locator('a.acc-title'));
    if (cards.length > 0) return cards;

    await this.p.rowgroup().waitFor({ state: 'visible', timeout: 5000 }).catch(() => {});
    return this.cardsFromAccTitleLinks(this.p.rowgroup().locator('a.acc-title'));
  }

  async clickAccountCard(accountName: string): Promise<void> {
    const cards = await this.getAccountCards();
    const target = cards.find((c) => c.name.includes(accountName));
    if (!target) throw new Error(`Account card with name "${accountName}" not found`);
    await target.locator.click();
    await this.page.waitForTimeout(1000);
  }

  async hoverPeopleIcon(accountName: string): Promise<boolean> {
    if (this.page.isClosed()) return false;
    const cards = await this.getAccountCards();
    const target = cards.find((c) => c.name.includes(accountName) || accountName.includes(c.name));
    if (!target) return false;
    let ok = false;
    try {
      const icon = target.locator.locator('[aria-label*="people" i], [aria-label*="People" i], [aria-label*="user" i], [aria-label*="User" i]').first();
      await icon.waitFor({ state: 'visible', timeout: 3000 });
      await icon.hover();
      ok = true;
    } catch {
      /* */
    }
    if (!ok && !this.page.isClosed()) {
      try {
        const icon = target.locator.locator('svg, [class*="people" i], [class*="user" i]').first();
        await icon.waitFor({ state: 'visible', timeout: 3000 });
        await icon.hover();
        ok = true;
      } catch {
        /* */
      }
    }
    if (!ok && !this.page.isClosed()) {
      try {
        const anyClick = target.locator.locator('button, [role="button"], svg, a').first();
        await anyClick.waitFor({ state: 'visible', timeout: 2000 });
        await anyClick.hover();
        ok = true;
      } catch {
        return false;
      }
    }
    if (!this.page.isClosed() && ok) await this.page.waitForTimeout(1000).catch(() => {});
    return ok;
  }

  async getInheritedPermissionsCount(accountName: string): Promise<number> {
    const hovered = await this.hoverPeopleIcon(accountName);
    if (!hovered) return 0;
    let tooltipText = '';
    try {
      const t = this.page.locator('[role="tooltip"]').filter({ hasText: /\d+/ }).first();
      await t.waitFor({ state: 'visible', timeout: 5000 });
      tooltipText = (await t.textContent()) ?? '';
    } catch {
      /* */
    }
    if (!tooltipText.trim()) {
      try {
        const t = this.page.locator('[class*="tooltip"], [class*="popover"]').filter({ hasText: /\d+/ }).first();
        await t.waitFor({ state: 'visible', timeout: 5000 });
        tooltipText = (await t.textContent()) ?? '';
      } catch {
        /* */
      }
    }
    if (!tooltipText.trim()) {
      try {
        const t = this.page.locator('div, span').filter({ hasText: /\d+/ }).first();
        await t.waitFor({ state: 'visible', timeout: 3000 });
        tooltipText = (await t.textContent()) ?? '';
      } catch {
        /* */
      }
    }
    const m = tooltipText.match(/\d+/);
    return m ? parseInt(m[0], 10) : 0;
  }

  async clickFavouriteAccount(accountName: string): Promise<void> {
    const cards = await this.getAccountCards();
    const target = cards.find((c) => c.name.includes(accountName) || accountName.includes(c.name));
    if (!target) throw new Error(`Account card with name "${accountName}" not found`);
    let clicked = false;
    try {
      const heart = target.locator
        .locator('[aria-label*="favourite" i], [aria-label*="heart" i]')
        .or(target.locator.locator('svg').first())
        .or(target.locator.locator('button, [role="button"]').filter({ has: this.page.locator('svg') }).first());
      await heart.waitFor({ state: 'visible', timeout: 5000 });
      await heart.click();
      clicked = true;
    } catch {
      /* */
    }
    if (!clicked) {
      try {
        const actions = target.locator.locator('> generic').last();
        const first = actions.locator('> generic, button, [role="button"]').first();
        await first.click();
        clicked = true;
      } catch {
        /* */
      }
    }
    if (!clicked) {
      const svgs = target.locator.locator('svg');
      if ((await svgs.count()) > 0) {
        await svgs.first().click();
        clicked = true;
      }
    }
    if (!clicked) {
      const buttons = target.locator.locator('button, [role="button"], svg, [class*="icon" i]');
      if ((await buttons.count()) > 0) {
        await buttons.first().click();
        clicked = true;
      }
    }
    await this.page.waitForTimeout(clicked ? 1000 : 500);
  }

  async clickDeleteAccount(accountName: string): Promise<void> {
    const cards = await this.getAccountCards();
    const target = cards.find((c) => c.name.includes(accountName) || accountName.includes(c.name));
    if (!target) throw new Error(`Account card with name "${accountName}" not found`);
    let clicked = false;
    try {
      const trash = target.locator.locator('[aria-label*="delete" i], [aria-label*="trash" i]').or(
        target.locator.locator('svg').filter({ hasText: /trash|delete/i }).first()
      );
      await trash.waitFor({ state: 'visible', timeout: 5000 });
      await trash.click();
      clicked = true;
    } catch {
      /* */
    }
    if (!clicked) {
      const buttons = target.locator.locator('button, [role="button"], svg, [class*="icon" i]');
      const cnt = await buttons.count();
      if (cnt >= 2) {
        await buttons.nth(1).click();
        clicked = true;
      } else if (cnt === 1) {
        await buttons.first().click();
        clicked = true;
      }
    }
    if (!clicked) {
      const del = target.locator.locator('button, [role="button"]').filter({ hasText: /delete|trash/i });
      await del.waitFor({ state: 'visible', timeout: 5000 });
      await del.click();
      clicked = true;
    }
    if (!clicked) throw new Error(`Delete button not found for account "${accountName}"`);
    await this.page.waitForTimeout(1000);
  }

  async isAccountVisible(accountName: string): Promise<boolean> {
    const cards = await this.getAccountCards();
    return cards.some((c) => c.name.includes(accountName));
  }

  async getErrorMessage(): Promise<string> {
    if (this.page.isClosed()) return '';
    await this.page.waitForTimeout(2000);
    try {
      await this.p.errorMessageText().waitFor({ state: 'visible', timeout: 5000 });
      const text = await this.p.errorMessageText().textContent();
      if (text?.trim()) return text.trim();
    } catch {
      /* */
    }
    try {
      await this.p.alertRole().waitFor({ state: 'visible', timeout: 5000 });
      const text = await this.p.alertRole().textContent();
      if (text?.trim()) return text.trim();
    } catch {
      /* */
    }
    try {
      await this.p.errorClassMessage().waitFor({ state: 'visible', timeout: 5000 });
      const text = await this.p.errorClassMessage().textContent();
      if (text?.trim()) return text.trim();
    } catch {
      /* */
    }
    return '';
  }

  async assertAccountCardsVisible(): Promise<void> {
    await this.waitForAccountCards();
    const cards = await this.getAccountCards();
    if (cards.length === 0) {
      throw new Error(`No account cards displayed. URL: ${this.page.url()}`);
    }
  }

  async assertMatchingAccountShown(partialName: string): Promise<void> {
    const term = partialName?.trim() ?? '';
    if (!term) throw new Error('No search term set');
    await this.waitForAccountCards();
    await this.page.waitForTimeout(2000);
    if (await this.isAccountVisible(term)) return;
    const err = (await this.getErrorMessage()).trim();
    if (err) {
      throw new Error(`Unexpected error while expecting matches for "${term}": ${err}`);
    }
    throw new Error(`No account card matching "${term}". URL: ${this.page.url()}`);
  }

  async waitForAccountCards(): Promise<void> {
    if (this.page.isClosed()) throw new Error('Page was closed before waiting for account cards');
    await this.page.waitForLoadState('domcontentloaded', { timeout: 30000 }).catch(() => {
      if (this.page.isClosed()) throw new Error('Page was closed while waiting for page load');
    });
    try {
      await this.p.accountTitleLinks().first().waitFor({ state: 'visible', timeout: 25000 });
      await this.page.waitForTimeout(1000);
      return;
    } catch {
      if (this.page.isClosed()) throw new Error('Page was closed while waiting for account cards');
    }
    let gridFound = false;
    try {
      await this.p.accountCardsGrid().waitFor({ state: 'visible', timeout: 30000 });
      gridFound = true;
    } catch {
      if (this.page.isClosed()) throw new Error('Page was closed while waiting for grid');
    }
    if (!gridFound && !this.page.isClosed()) {
      try {
        await this.page.getByRole('grid').waitFor({ state: 'visible', timeout: 20000 });
        gridFound = true;
      } catch {
        /* */
      }
    }
    if (!gridFound && !this.page.isClosed()) {
      await this.p.gridOrTableFallback().waitFor({ state: 'visible', timeout: 20000 }).catch(() => {});
    }
    if (!this.page.isClosed()) {
      await this.p.rowgroup().waitFor({ state: 'visible', timeout: 10000 }).catch(() => {});
    }
    if (this.page.isClosed()) return;
    await this.page.waitForTimeout(2000);
  }
}
