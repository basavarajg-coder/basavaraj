import { When, Then } from '@cucumber/cucumber';
import { AgenticTemplateBuilderActions } from '../../../actions/Accounts/Campaigns/agenticTemplateBuilder.action';

// --- Scenario: Generate template with Agentic AI using brand brief file---
When('I click on Generate Template with Agentic AI', { timeout: 15000 }, async function (this: any) {
  const actions = new AgenticTemplateBuilderActions(this.page, this.context);
  await actions.clickGenerateTemplateAI();
});

When('I ensure the GenAI request panel is visible', { timeout: 15000 }, async function (this: any) {
  const actions = new AgenticTemplateBuilderActions(this.page, this.context);
  await actions.ensureGenAIRequestPanel();
});

When('I open the Brand Brief tab', { timeout: 10000 }, async function (this: any) {
  const actions = new AgenticTemplateBuilderActions(this.page, this.context);
  await actions.openBrandBriefTab();
});

When('I upload the brand brief file', { timeout: 15000 }, async function (this: any) {
  const actions = new AgenticTemplateBuilderActions(this.page, this.context);
  await actions.uploadBrandBriefFile();
});

When('I select retailer scenario {string}', { timeout: 25000 }, async function (this: any, scenario: string) {
  const actions = new AgenticTemplateBuilderActions(this.page, this.context);
  await actions.selectRetailerScenario(scenario);
});

When('I capture the workflow request id for {string}', { timeout: 5000 }, async function (this: any, flowType: string) {
  const actions = new AgenticTemplateBuilderActions(this.page, this.context);
  (this as any)._requestIdPromise = actions.captureWorkflowRequestId(flowType.trim());
});

When('I click Generate template', { timeout: 15000 }, async function (this: any) {
  const actions = new AgenticTemplateBuilderActions(this.page, this.context);
  await actions.clickGenerateTemplate();
});

When('I wait for template generation to complete', { timeout: 21 * 60 * 1000 }, async function (this: any) {
  const requestIdPromise = (this as any)._requestIdPromise;
  if (!requestIdPromise) throw new Error('Workflow request id was not captured. Ensure "I start capturing the workflow request id" runs before "I click Generate template".');
  const actions = new AgenticTemplateBuilderActions(this.page, this.context);
  const requestId = await requestIdPromise;
  await actions.pollWorkflowStatus(requestId);
});

Then('I select template out of three options', { timeout: 15000 }, async function (this: any) {
  const actions = new AgenticTemplateBuilderActions(this.page, this.context);
  await actions.selectRandomGeneratedTemplate();
});

When('I click on customise button in bottom right corner', { timeout: 15000 }, async function (this: any) {
  const actions = new AgenticTemplateBuilderActions(this.page, this.context);
  await actions.clickCustomize();
});

When('I click on customize template tab', { timeout: 15000 }, async function (this: any) {
  const actions = new AgenticTemplateBuilderActions(this.page, this.context);
  await actions.clickCustomizeTemplateTab();
});

When('I preview all dimensions', { timeout: 180000 }, async function (this: any) {
  const actions = new AgenticTemplateBuilderActions(this.page, this.context);
  await actions.previewAllDimensions();
});

Then('I close the Agentic template tab', { timeout: 15000 }, async function (this: any) {
  const actions = new AgenticTemplateBuilderActions(this.page, this.context);
  await actions.closeAgenticTemplateTab();
});

// --- Scenario: Generate template with Agentic AI using website url---
When('I open the website url tab', { timeout: 15000 }, async function (this: any) {
  const actions = new AgenticTemplateBuilderActions(this.page, this.context);
  await actions.openWebsiteUrlTab();
});

When('I enter the website url {string}', { timeout: 15000 }, async function (this: any, websiteUrl: string) {
  const actions = new AgenticTemplateBuilderActions(this.page, this.context);
  await actions.enterWebsiteUrl(websiteUrl);
});

// --- Scenario: Generate template with Agentic AI using design file---
When('I open the design file tab', { timeout: 15000 }, async function (this: any) {
  const actions = new AgenticTemplateBuilderActions(this.page, this.context);
  await actions.openDesignFileTab();
});

When('I upload the design file {string}', { timeout: 15000 }, async function (this: any, pdf: string) {
  const actions = new AgenticTemplateBuilderActions(this.page, this.context);
  await actions.uploadDesignFile(pdf);
});
