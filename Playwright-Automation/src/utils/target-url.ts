/**
 * Resolves where to navigate after restoring auth, based on scenario tags.
 * - @asset-source: open Ads URL, then UI → Assets (manage assets).
 * - @davinci-account: open campaigns URL, then optional verify.
 * - Everything else: direct URL from tags (or dashboard).
 */

import { Page } from 'playwright';
import { getEnvConfig } from './env-helper';
import { ManageAssetSourcePage } from '../../pages/assets/ManageAssetSourcePage';
import { verifyAuth } from './auth-state';

interface Pickle {
  tags: ReadonlyArray<{ name: string }>;
  name: string;
}

export interface NavigationStrategy {
  type: 'direct' | 'indirect';
  primaryUrl: string;
  /** Extra UI step after primary goto (if any) */
  afterGoto?: 'assets-from-ads' | 'davinci-campaigns';
}

type EnvSlice = { baseUrl: string; templateAccountId: string; davinciAccountId?: string };

function readEnv(): EnvSlice {
  const env = getEnvConfig() as { baseUrl: string } & {
    templateAccountId?: string;
    davinciAccountId?: string;
  };
  return {
    baseUrl: env.baseUrl,
    templateAccountId: env.templateAccountId ?? '14771',
    davinciAccountId: env.davinciAccountId,
  };
}

function tagNames(scenario: Pickle): string[] {
  return scenario.tags.map((t) => t.name.toLowerCase());
}

/** Ads / ad-creation scenarios */
function isAdsScenario(tags: string[]): boolean {
  return tags.some(
    (t) =>
      t === '@ads' ||
      t === '@ad-creation' ||
      t === '@html-ad' ||
      t === '@happy-path' ||
      t === '@navigation' ||
      t === '@ui' ||
      t === '@ads-list' ||
      t === '@ad-unit-type' ||
      t === '@studio' ||
      t === '@creative-master' ||
      t === '@critical' ||
      t.includes('ad')
  );
}

function isAssetSourceScenario(tags: string[]): boolean {
  return tags.some((t) => t === '@asset-source' || t.includes('asset'));
}

function isPeopleScenario(tags: string[]): boolean {
  return tags.some((t) => t === '@people' || t.includes('people'));
}

function isDavinciScenario(tags: string[]): boolean {
  return tags.some((t) => t === '@davinci-account' || t.includes('davinci'));
}

function isCmcmAdvertisersHubScenario(tags: string[]): boolean {
  return tags.some((t) => t === '@cmcm-accounts');
}

function isAccountsScenario(tags: string[]): boolean {
  if (isCmcmAdvertisersHubScenario(tags)) return false;
  return tags.some((t) => t === '@accounts' || (t.includes('account') && !t.includes('davinci')));
}

function isTemplatesScenario(tags: string[]): boolean {
  return tags.some((t) => t === '@templates' || t === '@template');
}

function isTemplateAccountDashboard(tags: string[]): boolean {
  return tags.some((t) => t === '@template-account');
}

function recordPageLoadMs(ms: number): void {
  try {
    const { trackPageLoadTime } = require('../step-definitions/hooks/browser.hooks');
    if (typeof trackPageLoadTime === 'function') trackPageLoadTime(ms);
  } catch {
    /* optional */
  }
}

async function gotoPrimary(page: Page, url: string): Promise<void> {
  const start = Date.now();
  await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
  recordPageLoadMs(Date.now() - start);
}

async function openAssetsFromAdsPage(page: Page): Promise<void> {
  try {
    const manage = new ManageAssetSourcePage(page);
    const assets = manage.assetsSidebarButton();
    await assets.waitFor({ state: 'visible', timeout: 15000 });
    await assets.click();
    await page.waitForTimeout(2000);
    const url = page.url();
    if (url.includes('/assets') || url.includes('manageAssets')) {
      console.log(`[target-url] Assets page: ${url}`);
    } else {
      console.log(`[target-url] Continue on ${url} — background steps may open Assets`);
    }
  } catch (e) {
    console.log(`[target-url] Assets UI nav failed: ${e} — scenario may open Assets later`);
  }
}

async function verifyDavinciCampaignsPage(page: Page): Promise<void> {
  await page.waitForTimeout(2000);
  const url = page.url();
  if (url.includes('/retailmedia/') && url.includes('/campaign')) {
    const ok = await verifyAuth(page);
    console.log(ok ? '[target-url] Davinci campaigns + auth OK' : '[target-url] On campaigns but auth unclear');
  } else {
    console.log('[target-url] Not on campaigns URL — steps may navigate via UI');
  }
}

/**
 * Target URL string (e.g. hooks that only need the path).
 * Order of checks matches historical behavior — do not reorder lightly.
 */
export function getTargetUrlFromTags(scenario: Pickle): string {
  const { baseUrl, templateAccountId, davinciAccountId } = readEnv();
  const tags = tagNames(scenario);
  console.log(`[target-url] tags: ${tags.join(', ')}`);

  if (isAdsScenario(tags)) {
    return `${baseUrl}/apps/accounts/${templateAccountId}/ads`;
  }
  if (isAssetSourceScenario(tags)) {
    return `${baseUrl}/apps/accounts/${templateAccountId}/ads`;
  }
  if (isPeopleScenario(tags)) {
    return `${baseUrl}/people/allpeople`;
  }
  if (isDavinciScenario(tags) && davinciAccountId) {
    return `${baseUrl}/retailmedia/${davinciAccountId}/campaign`;
  }
  if (isCmcmAdvertisersHubScenario(tags)) {
    return `${baseUrl}/retailmedia/advertisers`;
  }
  if (isAccountsScenario(tags)) {
    return `${baseUrl}/accounts/allaccounts`;
  }
  if (isTemplatesScenario(tags)) {
    return `${baseUrl}/apps/accounts/${templateAccountId}/templates`;
  }
  if (isTemplateAccountDashboard(tags)) {
    return `${baseUrl}/apps/accounts/${templateAccountId}`;
  }
  return `${baseUrl}/dashboard`;
}

export function getNavigationStrategy(scenario: Pickle): NavigationStrategy {
  const { baseUrl, templateAccountId, davinciAccountId } = readEnv();
  const tags = tagNames(scenario);

  if (isAssetSourceScenario(tags)) {
    return {
      type: 'indirect',
      primaryUrl: `${baseUrl}/apps/accounts/${templateAccountId}/ads`,
      afterGoto: 'assets-from-ads',
    };
  }

  if (isDavinciScenario(tags) && davinciAccountId) {
    return {
      type: 'indirect',
      primaryUrl: `${baseUrl}/retailmedia/${davinciAccountId}/campaign`,
      afterGoto: 'davinci-campaigns',
    };
  }

  if (isCmcmAdvertisersHubScenario(tags)) {
    return { type: 'direct', primaryUrl: `${baseUrl}/retailmedia/advertisers` };
  }

  if (tags.some((t) => t === '@accounts' && !t.includes('davinci'))) {
    return { type: 'direct', primaryUrl: `${baseUrl}/accounts/allaccounts` };
  }

  if (isTemplatesScenario(tags)) {
    return {
      type: 'direct',
      primaryUrl: `${baseUrl}/apps/accounts/${templateAccountId}/templates`,
    };
  }

  if (isPeopleScenario(tags)) {
    return { type: 'direct', primaryUrl: `${baseUrl}/people/allpeople` };
  }

  return {
    type: 'direct',
    primaryUrl: getTargetUrlFromTags(scenario),
  };
}

export async function navigateToTargetPage(page: Page, scenario: Pickle): Promise<void> {
  const strategy = getNavigationStrategy(scenario);
  console.log(`[target-url] ${strategy.type} → ${strategy.primaryUrl}`);

  await gotoPrimary(page, strategy.primaryUrl);
  await page.waitForTimeout(2000);

  if (strategy.afterGoto === 'assets-from-ads') {
    await openAssetsFromAdsPage(page);
  } else if (strategy.afterGoto === 'davinci-campaigns') {
    await verifyDavinciCampaignsPage(page);
  }
}
