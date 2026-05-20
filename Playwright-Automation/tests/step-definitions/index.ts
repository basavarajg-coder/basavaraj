/**
 * ============================================================================
 * STEP DEFINITIONS INDEX
 * ============================================================================
 * This file imports all step definitions for Cucumber BDD tests.
 * 
 * Cucumber will automatically discover and load these step definitions
 * when running feature files.
 * ============================================================================
 */

// Import all hooks first (they run before/after scenarios)
import './hooks/browser.hooks';

// Import all step definitions
// Cucumber will automatically discover and load these files
import './common/navigation.steps';
import './common/assertions.steps';
import '../Auth/step-definitions/login/login.steps';

// Note: Additional step definitions will be imported here as we migrate features
// import './people/people.steps';
// import './managing-accounts/accounts.steps';
// import './asset-sources/asset-sources.steps';
// import './ads/ads.steps';
// import './template-account/template-account.steps';

