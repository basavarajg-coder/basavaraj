import { When, Then } from '@cucumber/cucumber';
import { HTMLAdCreationActions } from '../../actions/ads/html-ad-creation.actions';


function getHTMLAdCreationActions(world: any): HTMLAdCreationActions {
  if (!world.page) {
    throw new Error('Page is not available in world context');
  }
  return new HTMLAdCreationActions(world.page);
}

When('I navigate to Ads page', { timeout: 60000 }, async function () {
  if(this.skipLogin) return;
  const actions = getHTMLAdCreationActions(this);
  await actions.navigateToAdsPage();
});

When('I handle draft modal if it appears', { timeout: 60000 }, async function () {
  const actions = getHTMLAdCreationActions(this);
  await actions.handleDraftModal();
});

When('I navigate to Create Ad page', { timeout: 60000 }, async function () {
  const actions = getHTMLAdCreationActions(this);
  await actions.navigateToCreateAdPage();
});

When('I select Banner ad unit type', { timeout: 60000 }, async function () {
  const actions = getHTMLAdCreationActions(this);
  await actions.selectBannerAdUnitType();
});

When('I select Dynamic Canvas Studio', { timeout: 60000 }, async function () {
  const actions = getHTMLAdCreationActions(this);
  await actions.selectDynamicCanvasStudio();
});

// UYOA-specific steps
// When('I verify Creative Asset Source is OFF for UYOA', { timeout: 15000 }, async function () {
//   const actions = getHTMLAdCreationActions(this);
//   await actions.verifyCreativeAssetSourceOffForUYOA();
// });

// When('I dismiss file size warning if it appears', { timeout: 25000 }, async function () {
//   const actions = getHTMLAdCreationActions(this);
//   await actions.dismissFileSizeWarningIfAppears();
// });

// When('I select Upload from Local in Select Creative Master modal', { timeout: 15000 }, async function () {
//   const actions = getHTMLAdCreationActions(this);
//   await actions.selectUploadFromLocalInSelectCreativeMasterModal();
// });

When('I upload HTML file {string} for ad size {string}', { timeout: 120000 }, async function (sizeFilePath: string, adUnitType: string) {
  const actions = getHTMLAdCreationActions(this);
  await actions.uploadHTMLFile(sizeFilePath, adUnitType);
});

When('I save asset mappings', { timeout: 60000 }, async function () {
  const actions = getHTMLAdCreationActions(this);
  await actions.saveAssetMappings();
});

Then('ad configuration page should be loaded', { timeout: 60000 }, async function () {
  const actions = getHTMLAdCreationActions(this);
  await actions.verifyAdConfigurationPageLoaded();
});

Then('I verify Map Assets modal is open', { timeout: 60000 }, async function () {
  const actions = getHTMLAdCreationActions(this);
  await actions.verifyMapAssetsModalOpen();
});

When('I select Upload from Local option', { timeout: 60000 }, async function () {
  const actions = getHTMLAdCreationActions(this);
  await actions.selectUploadFromLocalOption();
});

When('I select ad unit type from test data key {string} if provided', { timeout: 60000 }, async function (testDataKey: string) {
  const actions = getHTMLAdCreationActions(this);
  await actions.selectAdUnitTypeFromTestDataIfProvided(testDataKey);
});

When('I upload HTML file from test data key {string}', { timeout: 120000 }, async function (testDataKey: string) {
  const actions = getHTMLAdCreationActions(this);
  await actions.uploadHTMLFileFromTestDataKey(testDataKey);
});

When('I dismiss the creative master file size warning if it appears', { timeout: 30000 }, async function () {
  const actions = getHTMLAdCreationActions(this);
  await actions.dismissCreativeMasterFileSizeWarningIfPresent();
});

When('I set ad name from test data key {string} with unique value', { timeout: 60000 }, async function (testDataKey: string) {
  const actions = getHTMLAdCreationActions(this);
  const adName = await actions.setAdNameFromTestDataWithUnique(testDataKey);
  (this as any).uyoaAdName = adName;
});

When('I set asset source name from test data key {string} with unique value', { timeout: 60000 }, async function (testDataKey: string) {
  const actions = getHTMLAdCreationActions(this);
  await actions.setAssetSourceNameFromTestDataWithUnique(testDataKey);
});

When('I add asset source table columns and set their names from test data key {string} if provided', { timeout: 120000 }, async function (testDataKey: string) {
  const actions = getHTMLAdCreationActions(this);
  await actions.addAssetSourceTableColumnsAndSetNamesFromTestDataIfProvided(testDataKey);
});

When('I configure transformations from test data key {string} if provided', { timeout: 120000 }, async function (testDataKey: string) {
  const actions = getHTMLAdCreationActions(this);
  await actions.configureTransformationsFromTestDataKeyIfProvided(testDataKey);
});

When('I open Select Asset Source dropdown', { timeout: 60000 }, async function () {
  const actions = getHTMLAdCreationActions(this);
  await actions.openSelectAssetSourceDropdown();
});

When('I search for asset source from test data key {string}', { timeout: 60000 }, async function (testDataKey: string) {
  const actions = getHTMLAdCreationActions(this);
  await actions.searchForAssetSourceFromTestDataKey(testDataKey);
});

When('I select the asset source from the dropdown using test data key {string}', { timeout: 60000 }, async function (testDataKey: string) {
  const actions = getHTMLAdCreationActions(this);
  await actions.selectAssetSourceFromDropdownUsingTestDataKey(testDataKey);
});

When('I click Map Asset button', { timeout: 60000 }, async function () {
  const actions = getHTMLAdCreationActions(this);
  await actions.clickMapAssetButton();
});

When('I map static fields from test data key {string}', { timeout: 60000 }, async function (testDataKey: string) {
  const actions = getHTMLAdCreationActions(this);
  await actions.mapStaticFieldsFromTestDataKey(testDataKey);
});

When('I map all dynamic assets from test data key {string}', { timeout: 60000 }, async function (testDataKey: string) {
  const actions = getHTMLAdCreationActions(this);
  await actions.mapAllDynamicAssetsFromTestDataKey(testDataKey);
});

When('I click Add New IAB Banner Unit button', { timeout: 60000 }, async function () {
  const actions = getHTMLAdCreationActions(this);
  await actions.clickAddNewIABBannerUnitButton();
});

When('I click Save and Exit button', { timeout: 60000 }, async function () {
  const actions = getHTMLAdCreationActions(this);
  await actions.clickSaveAndExitButton();
});

Then('the ad should appear in the ads table', { timeout: 15000 }, async function () {
  const actions = getHTMLAdCreationActions(this);
  const adName = (this as any).uyoaAdName;
  if (!adName) throw new Error('Ad name not set; run "I set ad name from test data key ... with unique value" first.');
  await actions.verifyAdAppearsInTable(adName);
});

When('I delete the created ad from the ads table', { timeout: 60000 }, async function () {
  const actions = getHTMLAdCreationActions(this);
  const adName = (this as any).uyoaAdName;
  if (!adName) throw new Error('Ad name not set; run "I set ad name from test data key ... with unique value" first.');
  await actions.deleteAdFromAdsTableByName(adName);
});

