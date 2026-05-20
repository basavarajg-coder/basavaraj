import { Page, Locator } from 'playwright';

export class AgenticTemplateBuilderPage {
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  get generateTemplatesWithGenAIButton(): Locator {
    return this.page.getByTestId('generate-templates-with-genAI');
  }

  get showActiveGenAIRequestsIcon(): Locator {
    return this.page.getByTestId('show-active-genai-requests');
  }

  get createNewGenAIRequestButton(): Locator {
    return this.page.getByTestId('create-new-genai-request');
  }

  get brandBriefTab(): Locator {
    return this.page.locator('[id="Brand Brief"]');
  }

  get websiteUrlTab(): Locator {
    return this.page.locator('[id="Website URL"]');
  }

  get designFileTab(): Locator {
    return this.page.locator('[id="Design File"]');
  }


  /** Actual file input (hidden); the visible element with data-testid="brand-brief" is the "Choose File" button. */
  get brandBriefFileInput(): Locator {
    const button = this.page.getByTestId('brand-brief');
    return button.locator('..').locator('input[type="file"]').first();
  }

  getRetailerScenarioOption(testId: string): Locator {
    return this.page.getByTestId(testId);
  }

  get generateGenAITemplateButton(): Locator {
    return this.page.getByTestId('generate-genai-template');
  }

  get stopButton(): Locator {
    return this.page.locator('button.stopButton');
  }

  getGenAITemplateOption(index: 0 | 1 | 2): Locator {
    return this.page.getByTestId(`genai-template-${index}`);
  }

  get customizeButton(): Locator {
    return this.page.getByTestId('genai-customize');
  }

  get customizeTemplateTab(): Locator {
    return this.page.getByTestId('customise-template-tab');
  }

  /** DOM: data-testid="template-gen-adsize-300x250" etc (data-test-container="template-gen-ad-sizes"). */
  getDimensionOptionToPreview(dimensionOption: string): Locator {
    return this.page.getByTestId(`template-gen-adsize-${dimensionOption}`);
  }

  get closeAgenticTemplateTabButton(): Locator {
    return this.page.getByTestId('genai-collapse-window');
  }

  get websiteUrlInput(): Locator {
    return this.page.getByTestId('website-url');
  }

  get designFileInput(): Locator {
    const button = this.page.getByTestId('design-file');
    return button.locator('..').locator('input[type="file"]').first();
  }
}
