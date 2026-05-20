//Transformations image assets:- smartResize, smartFill, zoomAndPan, backgroundRemoval, generativeFill
//text assets:- scaleToFit, crop, verticalAlign
//backgroundFill: 'Solid'
//dynamic: false or true  default true if you want any asset to make non dynamic use this key in transformation
//settingsTab: column or row
//assetType: image or text

export interface AssetMapping {
  assetName: string;
  columnName: string;
}

export interface StaticFieldMapping {
  staticFieldName: string;
  columnName?: string;
}

export interface AssetSourceExtraColumnRename {
  existingName: string;
  newName: string;
}

export type AssetSettingsTab = 'column' | 'row';

export interface AssetTransformationEntry {
  assetName: string;
  assetType: 'image' | 'text';
  dynamic?: boolean;
  settingsTab?: AssetSettingsTab;
  transformations?: string[];
  backgroundFill?: string;
}

export interface UYOAHTMLAdTestData {
  filePath: string;
  adUnitType?: string;
  adName: string;
  assetSourceName: string;
  assetMappings: AssetMapping[];
  staticFieldMappings?: StaticFieldMapping[];
  transformation?: AssetTransformationEntry[];
  assetSourceExtraColumnRenames?: AssetSourceExtraColumnRename[];
}

const data: Record<string, UYOAHTMLAdTestData> = {
  Ad1: {
    filePath: 'config/resources/Ads/Single_AdUnit_Ad/HTML/300x250.zip',
    adUnitType: 'IAB Medium Rectangle (300x250)',
    adName: 'UYOA | Ad1 | NonIntegrated',
    assetSourceName: 'Ad1UYOA',
    assetMappings: [
      { assetName: 'jvxoffer_content_img', columnName: 'jvxoffer_content_img' },
      { assetName: 'jvxoffer_retail_logo', columnName: 'jvxoffer_retail_logo' },
      { assetName: 'jvxoffer_cta', columnName: 'jvxoffer_cta' },
      { assetName: 'jvxoffer_cta.color', columnName: 'jvxoffer_cta_color' },
    ],
    staticFieldMappings: [
      { staticFieldName: 'Creative Name', columnName: 'Creative Name' },
      { staticFieldName: 'Creative Group', columnName: 'Creative Group' },
      { staticFieldName: 'Reporting Key', columnName: 'Reporting Key' },
    ],
  },
  Ad2: {
    filePath: 'config/resources/Ads/Single_AdUnit_Ad/HTML/krogerNoncarousel_160x600.zip',
    adName: 'UYOA | Ad2 | NonIntegrated',
    assetSourceName: 'Ad2UYOA',
    assetMappings: [
      { assetName: 'jvxoffer_product_img', columnName: 'jvxoffer_product_img' },
      { assetName: 'jvxoffer_retail_img', columnName: 'jvxoffer_retail_img' },
      { assetName: 'jvxoffer_product_name', columnName: 'jvxoffer_product_name' },
      { assetName: 'jvxoffer_product_name.color', columnName: 'jvxoffer_product_name_color' },
      { assetName: 'jvxoffer_product_price', columnName: 'jvxoffer_product_price' },
      { assetName: 'jvxoffer_product_price.color', columnName: 'jvxoffer_product_price_color' },
      { assetName: 'jvxoffer_cta', columnName: 'jvxoffer_cta' },
      { assetName: 'jvxoffer_cta.color', columnName: 'jvxoffer_cta_color' },
    ],
  },
  Ad3withTransformations: {
    filePath: 'config/resources/Ads/Single_AdUnit_Ad/HTML/krogerNoncarousel_160x600.zip',
    adName: 'UYOA | Ad3 | with Transformations',
    assetSourceName: 'Ad3UYOA',
    assetMappings: [
      { assetName: 'jvxoffer_product_img', columnName: 'jvxoffer_product_img' },
      { assetName: 'jvxoffer_retail_img', columnName: 'jvxoffer_retail_img' },
      { assetName: 'jvxoffer_product_name', columnName: 'jvxoffer_product_name' },
      { assetName: 'jvxoffer_product_name.color', columnName: 'jvxoffer_product_name_color' },
      { assetName: 'jvxoffer_product_price', columnName: 'jvxoffer_product_price' },
      { assetName: 'jvxoffer_product_price.color', columnName: 'jvxoffer_product_price_color' },
      { assetName: 'jvxoffer_cta', columnName: 'jvxoffer_cta' },
      { assetName: 'jvxoffer_cta.color', columnName: 'jvxoffer_cta_color' },
    ],
    transformation: [
      {
        assetName: 'jvxoffer_product_img',
        assetType: 'image',
        settingsTab: 'column',
        transformations: ['backgroundRemoval'],
      },
      {
        assetName: 'jvxoffer_retail_img',
        assetType: 'image',
        settingsTab: 'column',
        transformations: ['smartFill'],
        backgroundFill: 'Solid'
      },
      {
        assetName: 'jvxoffer_cta',
        assetType: 'text',
        settingsTab: 'column',
        transformations: ['scaleToFit'],
      },
    ],
  },
  Ad1Integrated: {
    filePath: 'config/resources/Ads/Single_AdUnit_Ad/HTML/300x250.zip',
    adUnitType: 'IAB Medium Rectangle (300x250)',
    adName: 'APC | Integrated',
    assetSourceName: 'APC1',
    assetMappings: [
      { assetName: 'jvxoffer_content_img', columnName: 'Product-Image' },
      { assetName: 'jvxoffer_retail_logo', columnName: 'jvxoffer_retail_logo' },
      { assetName: 'jvxoffer_cta', columnName: 'jvxoffer_cta' },
      { assetName: 'jvxoffer_cta.color', columnName: 'jvxoffer_cta_color' },
    ],
    staticFieldMappings: [
      { staticFieldName: 'Creative Name', columnName: 'Creative Name' },
      { staticFieldName: 'Creative Group', columnName: 'Creative Group' },
      { staticFieldName: 'Reporting Key', columnName: 'Reporting Key' },
    ],
    assetSourceExtraColumnRenames: [
      { existingName: 'New Column 1', newName: 'Product-Image' },
      { existingName: 'New Column 2', newName: 'Product-Name' },
      { existingName: 'New Column 3', newName: 'Product-ID' },
    ],
  },

  Ad2IntegratedwithTransformations: {
    filePath: 'config/resources/Ads/Single_AdUnit_Ad/HTML/krogerNoncarousel_160x600.zip',
    adName: 'APC | Integrated | with Transformations',
    assetSourceName: 'APC2',
    assetMappings: [
      { assetName: 'jvxoffer_product_img', columnName: 'Product-Image' },
      { assetName: 'jvxoffer_retail_img', columnName: 'jvxoffer_retail_img' },
      { assetName: 'jvxoffer_product_name', columnName: 'Product-Name' },
      { assetName: 'jvxoffer_product_name.color', columnName: 'jvxoffer_product_name_color' },
      { assetName: 'jvxoffer_product_price', columnName: 'jvxoffer_product_price' },
      { assetName: 'jvxoffer_product_price.color', columnName: 'jvxoffer_product_price_color' },
      { assetName: 'jvxoffer_cta', columnName: 'jvxoffer_cta' },
      { assetName: 'jvxoffer_cta.color', columnName: 'jvxoffer_cta_color' },
    ],
    transformation: [
      {
        assetName: 'jvxoffer_product_img',
        assetType: 'image',
        settingsTab: 'column',
        transformations: ['backgroundRemoval'],
      },
      {
        assetName: 'jvxoffer_retail_img',
        assetType: 'image',
        settingsTab: 'column',
        transformations: ['smartResize'],
        backgroundFill: 'Solid'
      },
      {
        assetName: 'jvxoffer_cta',
        assetType: 'text',
        settingsTab: 'column',
        transformations: ['scaleToFit', 'verticalAlign'],
      },
    ],
    assetSourceExtraColumnRenames: [
      { existingName: 'New Column 1', newName: 'Product-Image' },
      { existingName: 'New Column 2', newName: 'Product-Name' },
      { existingName: 'New Column 3', newName: 'Product ID' },
    ],
  },
};

export function getUYOAHTMLAdTestData(key: string): UYOAHTMLAdTestData {
  const testData = data[key];
  if (!testData) {
    throw new Error(`UYOA test data not found: ${key}. Keys: ${Object.keys(data).join(', ')}`);
  }
  return testData;
}

export function getAssetMappingsAsRecord(key: string): Record<string, string> {
  const testData = getUYOAHTMLAdTestData(key);
  const base = Object.fromEntries(testData.assetMappings.map((m) => [m.assetName, m.columnName]));
  const nonDynamicAssets = new Set(
    (testData.transformation ?? [])
      .filter((e) => e.dynamic === false)
      .map((e) => e.assetName)
  );
  if (nonDynamicAssets.size === 0) return base;
  return Object.fromEntries(
    Object.entries(base).filter(([assetName]) => !nonDynamicAssets.has(assetName))
  );
}

const staticDefaults: Record<string, string> = {
  'Creative Name': 'Creative Name',
  'Creative Group': 'Creative Group',
  'Reporting Key': 'Reporting Key',
};

export function getStaticFieldMappingsAsRecord(key: string): Record<string, string> {
  const testData = getUYOAHTMLAdTestData(key);
  const out = { ...staticDefaults };
  if (testData.staticFieldMappings) {
    for (const m of testData.staticFieldMappings) {
      if (m.columnName) out[m.staticFieldName] = m.columnName;
    }
  }
  return out;
}

export function uniqueSuffix(): string {
  return `${Date.now()}`;
}

