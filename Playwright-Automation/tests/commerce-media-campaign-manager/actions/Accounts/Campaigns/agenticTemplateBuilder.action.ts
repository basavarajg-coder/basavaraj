import { Page, BrowserContext } from 'playwright';
import * as path from 'path';
import { AgenticTemplateBuilderPage } from '../../../../../pages/agenticTemplateBuilder/agenticTemplateBuilder';
import { getEnvConfig } from '../../../../../src/utils/env-helper';

function getFullPath(relativePath: string): string {
  return path.join(process.cwd(), relativePath);
}
const BRAND_BRIEF_PATH = 'config/resources/Template-generation-Assets/BrandBrief/Johnnie_Black_Ruby_Brief.pdf';

const DESIGN_FILE_PATH = {
  // PDF
  'AuroBrew.pdf': 'config/resources/Template-generation-Assets/DesignFile/PDF/AuroBrew.pdf',
  // PSD
  'Offsite_300x250': 'config/resources/Template-generation-Assets/DesignFile/PSD/Offsite_300x250.psd',
  // Image
  'DBL-300x600': 'config/resources/Template-generation-Assets/DesignFile/Image/DBL-300x600.png',
  'RRS-300x600': 'config/resources/Template-generation-Assets/DesignFile/Image/RRS-300x600.jpg',
}

const RETAILER_SCENARIO_TEST_IDS: Record<string, string> = {
  'amazon-onsite': 'amazon-onsite',
  'amazon-offsite': 'amazon-offsite',
  'walmart-offsite': 'walmart-offsite',
  'meijer-offsite': 'meijer-offsite',
  'target-onsite': 'target-onsite',
  'target-offsite': 'target-offsite',
  'tesco-onsite': 'tesco-onsite',
  'tesco-offsite': 'tesco-offsite',
  'hp-onsite': 'hp-onsite',
  'hp-offsite': 'hp-offsite',
};

const DIMENSION_PREVIEW_WAIT_MS = 15000;

export class AgenticTemplateBuilderActions {
  private page: Page;
  private context: BrowserContext | undefined;
  private readonly env = getEnvConfig();
  private readonly agenticPage: AgenticTemplateBuilderPage;

  constructor(page: Page, context?: BrowserContext) {
    this.page = page;
    this.context = context;
    this.agenticPage = new AgenticTemplateBuilderPage(page);
  }

  async clickGenerateTemplateAI(): Promise<void> {
    try {
      await this.agenticPage.generateTemplatesWithGenAIButton.click();
    } catch (e) {
      throw new Error(
        'Click Generate Template with Agentic AI failed: ' + (e instanceof Error ? e.message : String(e))
      );
    }
  }

  async ensureGenAIRequestPanel(): Promise<void> {
    try {
      const visible = await this.agenticPage.createNewGenAIRequestButton.isVisible().catch(() => false);
      if (!visible) {
        await this.agenticPage.showActiveGenAIRequestsIcon.click();
        await this.page.waitForTimeout(1000);
        await this.agenticPage.createNewGenAIRequestButton.click();
        await this.page.waitForTimeout(1000);
      }
    } catch (e) {
      throw new Error(
        'Ensure GenAI request panel failed: ' + (e instanceof Error ? e.message : String(e))
      );
    }
  }

  async openBrandBriefTab(): Promise<void> {
    try {
      await this.agenticPage.brandBriefTab.waitFor({ state: 'visible', timeout: 15000 });
      await this.agenticPage.brandBriefTab.click();
    } catch (e) {
      throw new Error(
        'Open Brand Brief tab failed: ' + (e instanceof Error ? e.message : String(e))
      );
    }
  }

  async uploadBrandBriefFile(): Promise<void> {
    try {
      await this.agenticPage.brandBriefFileInput.setInputFiles(getFullPath(BRAND_BRIEF_PATH));
    } catch (e) {
      throw new Error(
        'Upload brand brief file failed: ' + (e instanceof Error ? e.message : String(e))
      );
    }
  }

  async selectRetailerScenario(scenario: string): Promise<void> {
    try {
      const testId = RETAILER_SCENARIO_TEST_IDS[scenario] ?? scenario;
      if (!testId) {
        throw new Error(`Retailer scenario testId not found for: ${scenario}`);
      }
      await this.agenticPage.getRetailerScenarioOption(testId).waitFor({ state: 'visible', timeout: 20000 });
      await this.agenticPage.getRetailerScenarioOption(testId).click();
    } catch (e) {
      const originalMessage = e instanceof Error ? e.message : String(e);
      const isElementNotFound =
      /timeout|Timeout|waiting for|not found|not visible/i.test(originalMessage);
      const hint = isElementNotFound
      ? `Retailer "${scenario}" is not added for this organization. Please add the retailer from the admin portal. `
      : '';
      throw new Error(
        `Select retailer scenario failed: ${hint}${originalMessage}`.trim()
      );
    }
  }

  async clickGenerateTemplate(): Promise<void> {
    try {
      await this.agenticPage.generateGenAITemplateButton.click();
    } catch (e) {
      throw new Error(
        'Click Generate template button failed: ' + (e instanceof Error ? e.message : String(e))
      );
    }
  }

  /**
   * Decides which tmplGenAI API path to wait for based on flow type from the feature step.
   * - brand brief → sync-flow-upload
   * - website url → sync-flow
   * - design file (PDF+BrandBrief, PSD alone, Image alone) → design-brief
   */
  private static getTmplGenApiPathForFlow(flowType: string): string {
    const normalized = flowType.replace(/\s+/g, '').toLowerCase();
    if (normalized === 'brandbrief') return 'sync-flow-upload';
    if (normalized === 'websiteurl') return 'sync-flow';
    if (normalized === 'designfile') return 'design-brief';
    throw new Error(
      `Unknown flow type "${flowType}". Use "brand brief", "website url", or "design file".`
    );
  }

  /**
   * Account id for tmplGenAI calls must match the **current** Retail Media account (URL),
   * not only `davinciAccountId` in env.
   */
  private resolveAccountIdForTmplGenApi(): string {
    const fromPage = this.page.url().match(/\/retailmedia\/(\d+)\//)?.[1];
    const fromEnv = (this.env as { davinciAccountId?: string }).davinciAccountId;
    const accountId = fromPage ?? fromEnv;
    if (!accountId) {
      throw new Error(
        'Cannot resolve Retail Media account id: page URL has no /retailmedia/{id}/ and davinciAccountId is unset in env'
      );
    }
    return accountId;
  }

  /**
   * Returns a promise that resolves with requestId when POST response is received.
   * flowType: "brand brief" | "website url" | "design file" (passed from feature step).
   * Call before clickGenerateTemplate().
   */
  async captureWorkflowRequestId(flowType: string): Promise<string> {
    const accountId = this.resolveAccountIdForTmplGenApi();
    const apiPath = AgenticTemplateBuilderActions.getTmplGenApiPathForFlow(flowType);
    const pathToMatch = `/v2/accounts/${accountId}/tmplGenAI/${apiPath}`;
    const waitForResponseTimeoutMs = 3 * 60 * 1000; // 3 minutes
    return this.page
      .waitForResponse(
        (res) => res.request().method() === 'POST' && res.url().includes(pathToMatch),
        { timeout: waitForResponseTimeoutMs }
      )
      .then(async (res) => {
        const body = (await res.json().catch(() => ({}))) as Record<string, unknown>;
        const requestId = (body as { requestId?: string }).requestId;
        if (!requestId) {
          throw new Error(`Template generation failed: no requestId in ${apiPath} response`);
        }
        return requestId;
      })
      .catch((e) => {
        throw new Error(e instanceof Error ? e.message : String(e));
      });
  }

  /* API request to get workflow status -- https://session-apis.<env>.jivox.com/v2/accounts/<accountId>/tmplGenAI/workflow-status/<requestId> */
  private getWorkflowStatusApiOrigin(): string {
    const pageOrigin = new URL(this.page.url()).origin;
    const url = new URL(pageOrigin);
    const host = url.hostname;
    if (host.includes('.app.')) {
      const parts = host.split('.');
      const domainSuffix = parts.slice(2).join('.'); // e.g. qa5.jivox.com
      url.hostname = `session-apis.${domainSuffix}`;
    }
    return url.origin;
  }

  async pollWorkflowStatus(requestId: string): Promise<void> {
    const accountId = this.resolveAccountIdForTmplGenApi();
    const apiOrigin = this.getWorkflowStatusApiOrigin();
    const url = `${apiOrigin}/v2/accounts/${accountId}/tmplGenAI/workflow-status/${requestId}`;
    const pollIntervalMs = 30000; // 30 seconds
    /* Safety timeout: must be under step timeout (21 min); design+BrandBrief can be 15–20 min */
    const maxWaitMs = 20 * 60 * 1000; // 20 minutes
    const start = Date.now();
    const requestContext = this.context ?? this.page.context();
    for (;;) {
      if (Date.now() - start > maxWaitMs) {
        throw new Error('Template generation failed: polling timed out');
      }
      try {
        const res = await requestContext.request.get(url);
        const body = (await res.json().catch(() => ({}))) as Record<string, unknown>;
        const rawStatus = (body?.status as string | undefined) ?? (body?.data as Record<string, unknown>)?.status as string | undefined;
        const status = typeof rawStatus === 'string' ? rawStatus.trim().toLowerCase() : '';
        if (status === 'failed' || status === 'error') {
          const msg = (body?.message as string | undefined) ?? (body?.data as Record<string, unknown>)?.message as string | undefined;
          throw new Error('Template generation failed' + (msg ? `: ${msg}` : ''));
        }
        if (status === 'success' || status === 'completed') {
          return;
        }
      } catch (e) {
        if (e instanceof Error && e.message.startsWith('Template generation failed')) throw e;
        // network error, retry
      }
      await this.page.waitForTimeout(pollIntervalMs);
    }
  }

  async selectRandomGeneratedTemplate(): Promise<void> {
    try {
      const index = Math.floor(Math.random() * 3) as 0 | 1 | 2;
      await this.agenticPage.getGenAITemplateOption(index).click();
    } catch (e) {
      throw new Error(
        'Select random generated template failed: ' + (e instanceof Error ? e.message : String(e))
      );
    }
  }

  async clickCustomize(): Promise<void> {
    try {
      await this.agenticPage.customizeButton.click();
    } catch (e) {
      throw new Error(
        'Click Customize failed: ' + (e instanceof Error ? e.message : String(e))
      );
    }
  }

  async clickCustomizeTemplateTab(): Promise<void> {
    try {
      await this.agenticPage.customizeTemplateTab.click();
    } catch (e) {
      throw new Error(
        'Click Customize template tab failed: ' + (e instanceof Error ? e.message : String(e))
      );
    }
  }

  async clickDimensionOptionToPreview(dimensionOption: string): Promise<void> {
    try {
      const dimensionOptionLocator = this.agenticPage.getDimensionOptionToPreview(dimensionOption);
      await dimensionOptionLocator.waitFor({ state: 'visible', timeout: 15000 });
      await dimensionOptionLocator.scrollIntoViewIfNeeded();
      await dimensionOptionLocator.click();
      await this.page.waitForTimeout(DIMENSION_PREVIEW_WAIT_MS);
    } catch (e) {
      throw new Error(
        'Click Dimension option to preview failed: ' + (e instanceof Error ? e.message : String(e))
      );
    }
  }

  /** Wait for default dimension (300x250) to preview, then navigate each dimension with ~16s wait per dimension. */
  async previewAllDimensions(): Promise<void> {
    await this.page.waitForTimeout(DIMENSION_PREVIEW_WAIT_MS);
    const dimensions = ['300x600', '160x600', '728x90', '320x50'];
    for (const dimension of dimensions) {
      await this.clickDimensionOptionToPreview(dimension);
    }
  }

  async closeAgenticTemplateTab(): Promise<void> {
    try {
      await this.agenticPage.closeAgenticTemplateTabButton.waitFor({ state: 'visible', timeout: 15000 });
      await this.agenticPage.closeAgenticTemplateTabButton.click();
    } catch (e) {
      throw new Error(
        'Close Agentic template tab failed: ' + (e instanceof Error ? e.message : String(e))
      );
    }
  }
  
  // --- Scenario: Generate template with Agentic AI using website url---
  async openWebsiteUrlTab(): Promise<void> {
    try {
      await this.agenticPage.websiteUrlTab.waitFor({ state: 'visible', timeout: 15000 });
      await this.agenticPage.websiteUrlTab.click();
    } catch (e) {
      throw new Error(
        'Open Website URL tab failed: ' + (e instanceof Error ? e.message : String(e))
      );
    }
  }

  async enterWebsiteUrl(url: string): Promise<void> {
    try {
      await this.agenticPage.websiteUrlInput.fill(url);
    } catch (e) {
      throw new Error(
        'Enter Website URL failed: ' + (e instanceof Error ? e.message : String(e))
      );
    }
  }

  // --- Scenario: Generate template with Agentic AI using design file PDF ---
  async openDesignFileTab(): Promise<void> {
    try {
      await this.agenticPage.designFileTab.waitFor({ state: 'visible', timeout: 15000 });
      await this.agenticPage.designFileTab.click();
    } catch (e) {
      throw new Error(
        'Open Design File tab failed: ' + (e instanceof Error ? e.message : String(e))
      );
    }
  }

  // --- Scenario: Generate template with Agentic AI using design file ---
  async uploadDesignFile(fileName: string): Promise<void> {
    const key = (fileName ?? '').trim();
    if (!key) {
      throw new Error(
        'Upload Design File failed: fileName is empty. Use an Examples column (e.g. pdf, psd, image) that matches DESIGN_FILE_PATH keys.'
      );
    }
    const relativePath = DESIGN_FILE_PATH[key as keyof typeof DESIGN_FILE_PATH];
    if (typeof relativePath !== 'string') {
      const known = Object.keys(DESIGN_FILE_PATH).join(', ');
      throw new Error(
        `Upload Design File "${key}" failed: no path defined. Known keys: ${known}. Check feature Examples column matches (e.g. Design-Brief.pdf, Offsite_300x250, DBL-300x600).`
      );
    }
    try {
      await this.agenticPage.designFileInput.setInputFiles(getFullPath(relativePath));
    } catch (e) {
      throw new Error(
        'Upload Design File ' + key + ' failed: ' + (e instanceof Error ? e.message : String(e))
      );
    }
  }
}
