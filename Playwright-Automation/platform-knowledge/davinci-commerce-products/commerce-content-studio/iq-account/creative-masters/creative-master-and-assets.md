> **IQ account:** Same concepts as **Template account**. **Edit the Template copy first** to avoid drift: `platform-knowledge/davinci-commerce-products/commerce-content-studio/template-account/creative-masters/creative-master-and-assets.md`

---

# Creative Master, Assets, Creative Variations, and Personalized Dynamic Creative Workflow

## Overview

This document covers the fundamental concepts for creating ads in Jivox IQ: **Creative Master**, **Assets**, **Creative Variations**, and the **Personalized Dynamic Creative Visual Workflow**. Understanding these concepts is essential for creating effective, personalized, and dynamic advertising creatives.

## 1. What is a Creative Master

### Definition

A **Creative Master** is the foundational template or blueprint for creating dynamic advertising creatives. It serves as the base structure that defines:

- The overall layout and design of the ad
- Placeholders for dynamic content (assets)
- Rules and logic for personalization
- Structure for generating multiple creative variations

### Key Characteristics

**Template Structure:**

- Defines the visual layout and design framework
- Contains placeholders for dynamic content
- Specifies rules for content placement and personalization
- Acts as a reusable blueprint for multiple ad variations

**Dynamic Content Integration:**

- Contains placeholders where assets will be dynamically inserted
- Defines how assets should be displayed
- Specifies asset placement rules and constraints
- Enables personalization based on user data or product feeds

**Reusability:**

- One Creative Master can generate multiple creative variations
- Can be used across different campaigns
- Allows for consistent branding while enabling personalization
- Reduces design effort by reusing the master structure

### Multiple Creative Masters

**Concept:**

- Multiple Creative Masters can be created and used within a single campaign or across multiple campaigns
- Each Creative Master can have its own design, layout, and personalization rules
- Multiple Creative Masters enable A/B testing of different ad designs and structures
- Different Creative Masters can target different user segments, products, or campaign objectives

**Use Cases:**

- **A/B Testing**: Create multiple Creative Masters with different designs to test which performs better
- **Multi-Format Campaigns**: Use different Creative Masters for different ad formats (banner, video, native, etc.)
- **Segment Targeting**: Use different Creative Masters for different user segments or demographics
- **Product Categories**: Use different Creative Masters for different product categories or brands
- **Campaign Objectives**: Use different Creative Masters optimized for different campaign goals (awareness, conversion, engagement)

**Benefits:**

- **Flexibility**: Test and optimize multiple ad designs simultaneously
- **Diversification**: Reduce risk by not relying on a single Creative Master
- **Targeting**: Tailor Creative Masters to specific audiences or contexts
- **Performance Optimization**: Compare performance across different Creative Masters and scale the best performers

**Management:**

- Multiple Creative Masters can be managed within Template Account
- Each Creative Master can be configured independently
- Creative Masters can be organized by category, campaign, or purpose
- Performance metrics can be tracked separately for each Creative Master

**Workflow with Multiple Creative Masters:**

1. Create multiple Creative Masters with different designs or structures
2. Configure asset sources for each Creative Master (can share or use different sources)
3. Generate Creative Variations from each Creative Master
4. Deploy variations from multiple Creative Masters to campaigns
5. Monitor and compare performance across Creative Masters
6. Optimize by scaling high-performing Creative Masters and retiring low performers

### Purpose

**Primary Functions:**

1. **Template Definition**: Provides the base structure for ad creatives
2. **Asset Integration**: Defines where and how assets are placed
3. **Personalization Framework**: Enables dynamic content insertion
4. **Variation Generation**: Allows creation of multiple ad variations from one master

**Use Cases:**

- Create a single design template that can be personalized for different users
- Generate multiple ad variations from one master design
- Maintain consistent branding while enabling dynamic content
- Reduce design and development time for ad creation

### Relationship with Assets

**Asset Integration:**

- Creative Master contains placeholders for assets
- Assets are dynamically inserted into Creative Master placeholders
- Asset selection can be based on user data, product feeds, or other criteria
- Multiple assets can be used within a single Creative Master

**Asset Types:**

- Images (product images, logos, backgrounds)
- Text (product names, descriptions, prices)
- Videos (product videos, promotional content)
- Other media assets as needed

### Relationship with Creative Variations

**Variation Generation:**

- Creative Master is used to generate Creative Variations
- Each variation uses different assets or configurations
- Variations maintain the same base structure from the master
- Multiple variations can be created from one Creative Master

**Variation Types:**

- Different product variations
- Different user segment variations
- Different campaign variations
- Different time-based variations

## 2. What are Assets

### Definition

**Assets** are the individual media elements (images, text, videos, etc.) that are used to populate Creative Masters and create personalized, dynamic advertising creatives. Assets are the building blocks that make ads dynamic and personalized.

### Key Characteristics

**Media Elements:**

- Images (product photos, logos, backgrounds, banners)
- Text (product names, descriptions, prices, headlines)
- Videos (product videos, promotional content, animations)
- Other media types as supported by the platform

**Dynamic Content:**

- Assets can be dynamically selected based on user data
- Assets can be pulled from product feeds or data sources
- Assets can be personalized for different user segments
- Assets can be updated in real-time based on inventory or other factors

**Organization:**

- Assets are organized in asset libraries or repositories
- Assets can be tagged and categorized
- Assets can be searched and filtered
- Assets can be managed through asset sources (feeds)

### Asset Sources

**Types of Asset Sources:**

1. **File Upload**: Direct upload of CSV/Excel files containing asset information
2. **External Sources**:
   - HTTP endpoints
   - SharePoint
   - Google Sheets/Drive
   - Amazon S3
   - FTP/SFTP servers

**Asset Source Configuration:**

- Asset sources are configured in Template Account
- Asset sources provide data feeds for assets
- Asset sources can be refreshed manually or on a schedule
- Asset sources map product data to assets (images, text, etc.)

**Asset Source Data Structure:**

- Product ID
- Product Name
- Product Image URL
- Product Price
- Product Description
- Category, Brand, and other attributes
- Custom fields as needed

### Asset Usage in Creative Master

**Placeholder Integration:**

- Assets are inserted into Creative Master placeholders
- Asset selection can be based on:
  - Product data from feeds
  - User data or segments
  - Campaign parameters
  - Time-based rules
  - Geographic location

**Dynamic Selection:**

- Assets are selected dynamically at ad serving time
- Selection logic can be based on multiple criteria
- Assets can be personalized for individual users
- Assets can be optimized based on performance

### Asset Management

**Upload and Organization:**

- Assets can be uploaded directly to the platform
- Assets can be organized in folders or categories
- Assets can be tagged with metadata
- Assets can be searched and filtered

**Asset Library:**

- Central repository for all assets
- Supports multiple asset types
- Enables asset reuse across campaigns
- Provides asset versioning and management

## 3. What are Creative Variations

### Definition

**Creative Variations** are the different versions of an ad that are generated from a single Creative Master by using different assets, configurations, or personalization rules. Each variation maintains the same base structure from the Creative Master but displays different content.

### Key Characteristics

**Variation Generation:**

- Generated from a single Creative Master
- Uses different assets or configurations
- Maintains consistent base structure and design
- Enables A/B testing and optimization

**Content Differences:**

- Different product images
- Different product information (name, price, description)
- Different user-specific content
- Different campaign-specific messaging

**Personalization:**

- Variations can be personalized for different user segments
- Variations can be based on user behavior or preferences
- Variations can be optimized for different audiences
- Variations can be dynamically generated at ad serving time

### Relationship with Creative Master

**Master-Variation Relationship:**

- Creative Master defines the structure
- Creative Variations are instances of the master with different content
- Multiple variations can be created from one master
- Variations inherit the master's design and layout

**Variation Types:**

1. **Product Variations**: Different products displayed in the same ad structure
2. **User Segment Variations**: Different content for different user segments
3. **Campaign Variations**: Different messaging for different campaigns
4. **Time-Based Variations**: Different content based on time or date
5. **Geographic Variations**: Different content for different locations

### Use Cases

**A/B Testing:**

- Test different product images
- Test different headlines or descriptions
- Test different layouts or designs
- Optimize based on performance metrics

**Personalization:**

- Show products relevant to user interests
- Display personalized pricing or offers
- Customize messaging for user segments
- Adapt content based on user behavior

**Campaign Optimization:**

- Generate multiple variations for testing
- Optimize variations based on performance
- Scale successful variations
- Retire underperforming variations

## 4. Personalized Dynamic Creative Visual Workflow

### Overview

The **Personalized Dynamic Creative Visual Workflow** is the process of creating personalized, dynamic advertising creatives that adapt to individual users, products, or contexts. This workflow combines Creative Masters, Assets, and Creative Variations to deliver highly personalized ad experiences.

### Workflow Steps

#### Step 1: Create Creative Master

**Actions:**

1. Design the base ad structure and layout
2. Define placeholders for dynamic content
3. Configure personalization rules
4. Set up asset integration points
5. Define variation generation logic

**Output:**

- Creative Master template ready for asset integration
- Placeholders defined for dynamic content
- Personalization rules configured

#### Step 2: Configure Asset Sources

**Actions:**

1. Set up asset sources (feeds) in Template Account
2. Configure data source connections (HTTP, SharePoint, Google Sheets, S3, FTP, SFTP)
3. Map product data to assets
4. Configure refresh schedules
5. Test asset source connections

**Output:**

- Asset sources configured and connected
- Product data mapped to assets
- Asset feeds ready for use

#### Step 3: Map Assets to Creative Master

**Actions:**

1. Link asset sources to Creative Master placeholders
2. Configure asset selection rules
3. Set up personalization logic
4. Define asset display rules
5. Configure fallback assets

**Output:**

- Assets mapped to Creative Master placeholders
- Asset selection rules configured
- Personalization logic defined

#### Step 4: Generate Creative Variations

**Actions:**

1. Create variations based on product data
2. Generate user segment variations
3. Create campaign-specific variations
4. Set up time-based variations
5. Configure geographic variations

**Output:**

- Multiple Creative Variations generated
- Variations ready for testing and deployment
- Variations configured for personalization

#### Step 5: Test and Optimize

**Actions:**

1. Preview Creative Variations
2. Test personalization logic
3. Validate asset integration
4. Run A/B tests
5. Monitor performance metrics

**Output:**

- Variations tested and validated
- Performance data collected
- Optimization opportunities identified

#### Step 6: Deploy and Monitor

**Actions:**

1. Deploy Creative Variations to campaigns
2. Monitor ad serving and performance
3. Track personalization effectiveness
4. Optimize based on performance data
5. Update variations as needed

**Output:**

- Variations deployed and active
- Performance monitoring in place
- Optimization process established

### Visual Workflow Diagram

```
Template Account
    │
    ├── Create Creative Master
    │   ├── Design base structure
    │   ├── Define placeholders
    │   └── Configure personalization rules
    │
    ├── Configure Asset Sources (Feeds)
    │   ├── Upload CSV/Excel files
    │   ├── Configure external sources
    │   └── Map product data to assets
    │
    └── Map Assets to Creative Master
        ├── Link asset sources to placeholders
        ├── Configure asset selection rules
        └── Set up personalization logic
            │
            ▼
    Generate Creative Variations
        ├── Product variations
        ├── User segment variations
        ├── Campaign variations
        └── Time/geographic variations
            │
            ▼
    Test and Optimize
        ├── Preview variations
        ├── Test personalization
        └── Run A/B tests
            │
            ▼
    Deploy to Davinci Account
        ├── Use in campaigns
        ├── Monitor performance
        └── Optimize continuously
```

### Personalization Logic

**User-Based Personalization:**

- Show products based on user interests
- Display personalized pricing or offers
- Customize messaging for user segments
- Adapt content based on user behavior

**Product-Based Personalization:**

- Display relevant products from feeds
- Show product information dynamically
- Update product images and details
- Personalize based on product attributes

**Context-Based Personalization:**

- Adapt content based on time of day
- Customize for geographic location
- Adjust for device type
- Personalize based on campaign context

### Dynamic Content Rules

**Asset Selection Rules:**

- Select assets based on product data
- Choose assets based on user segments
- Pick assets based on campaign parameters
- Use fallback assets when primary assets unavailable

**Display Rules:**

- Show/hide elements based on conditions
- Adjust layout based on content
- Format text based on data
- Optimize images based on context

## Integration with Template Account and Davinci Account

### Template Account Role

**Creative Master Creation:**

- Creative Masters are created in Template Account
- Asset sources (feeds) are configured in Template Account
- Assets are mapped to Creative Masters in Template Account
- Creative Variations are generated in Template Account

**Template Account Workflow:**

1. Create Creative Master
2. Configure Asset Sources (Feeds)
3. Map Assets to Creative Master
4. Generate Creative Variations
5. Make variations available for Davinci Account

### Davinci Account Role

**Campaign Integration:**

- Creative Variations from Template Account are used in Davinci Account campaigns
- Variations are selected during campaign creation
- Variations are deployed through campaigns
- Campaign performance is monitored and optimized

**Davinci Account Workflow:**

1. Select Creative Variations from Template Account
2. Configure campaign settings
3. Deploy variations to campaigns
4. Monitor campaign performance
5. Optimize based on results

## Testing Considerations

### Test Scenarios

1. **Creative Master Creation:**
   - Test creating Creative Master with different layouts
   - Test defining placeholders for dynamic content
   - Test configuring personalization rules
   - Test asset integration points
   - Test creating multiple Creative Masters
   - Test managing multiple Creative Masters in Template Account

2. **Asset Source Configuration:**
   - Test uploading CSV/Excel files as asset sources
   - Test configuring external data sources (HTTP, SharePoint, Google Sheets, S3, FTP, SFTP)
   - Test mapping product data to assets
   - Test asset source refresh and updates

3. **Asset Mapping:**
   - Test linking asset sources to Creative Master placeholders
   - Test configuring asset selection rules
   - Test setting up personalization logic
   - Test fallback asset configuration

4. **Creative Variation Generation:**
   - Test generating product variations
   - Test creating user segment variations
   - Test generating campaign-specific variations
   - Test time-based and geographic variations

5. **Personalization Testing:**
   - Test user-based personalization
   - Test product-based personalization
   - Test context-based personalization
   - Test dynamic content rules

6. **Workflow Integration:**
   - Test Creative Master creation in Template Account
   - Test Asset Source configuration in Template Account
   - Test Creative Variation usage in Davinci Account
   - Test end-to-end workflow from Template Account to Davinci Account

7. **Multiple Creative Masters:**
   - Test creating multiple Creative Masters with different designs
   - Test using multiple Creative Masters in a single campaign
   - Test A/B testing with multiple Creative Masters
   - Test comparing performance across multiple Creative Masters
   - Test managing and organizing multiple Creative Masters
   - Test deploying variations from multiple Creative Masters
   - Test optimizing campaigns with multiple Creative Masters

### Parameterized Testing Opportunities

- **Creative Master Types**: Test with different Creative Master layouts and structures
- **Multiple Creative Masters**: Test using multiple Creative Masters in a single campaign or across campaigns
- **Creative Master Combinations**: Test different combinations of Creative Masters for A/B testing
- **Asset Source Types**: Test with different asset source configurations (file upload, external sources)
- **Asset Types**: Test with different asset types (images, text, videos)
- **Variation Types**: Test with different variation types (product, user segment, campaign, time-based, geographic)
- **Personalization Rules**: Test with different personalization logic and rules
- **Campaign Configurations**: Test with different campaign settings and parameters

### Cross-Account Testing

- **Template Account → Davinci Account**: Test Creative Variation flow from Template Account to Davinci Account
- **Asset Source Availability**: Verify asset sources configured in Template Account are available in Davinci Account
- **Creative Variation Usage**: Test using Creative Variations in Davinci Account campaigns
- **End-to-End Workflow**: Test complete workflow from Creative Master creation to campaign deployment

## Related Features

- Template Account
- Davinci Account
- Asset Source Management
- Campaign Management
- Ad Creation
- Template Management
- Product Feed Management

## Documentation References

- [What is a Creative Master](https://docs.jivox.com/jivox-documentation/what-is-a-creative-master)
- [What are Assets](https://docs.jivox.com/jivox-documentation/what-are-assets)
- [What are Creative Variations](https://docs.jivox.com/jivox-documentation/what-are-creative-variations)
- [Personalized Dynamic Creative Visual Workflow](https://docs.jivox.com/jivox-documentation/personalized-dynamic-creative-visual-workflow)
- [Multiple Creative Masters](https://docs.jivox.com/jivox-documentation/multiple-creative-masters)

## Source

Documentation URLs:

- https://docs.jivox.com/jivox-documentation/what-is-a-creative-master
- https://docs.jivox.com/jivox-documentation/what-are-assets
- https://docs.jivox.com/jivox-documentation/what-are-creative-variations
- https://docs.jivox.com/jivox-documentation/personalized-dynamic-creative-visual-workflow
- https://docs.jivox.com/jivox-documentation/multiple-creative-masters

Last Updated: 2025-12-02
