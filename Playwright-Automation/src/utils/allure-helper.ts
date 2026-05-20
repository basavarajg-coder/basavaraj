/**
 * ============================================================================
 * ALLURE HELPER UTILITY
 * ============================================================================
 * Helper functions for Allure reporting integration.
 * 
 * Provides functions to:
 * - Attach artifacts (screenshots, videos, traces, logs)
 * - Add metadata (labels, links, descriptions)
 * - Add environment information
 * - Create custom steps
 * ============================================================================
 */

import { Page } from 'playwright';
import * as fs from 'fs';
import * as path from 'path';
import { AllureRuntime, AllureTest, AllureStep, Status, ContentType } from 'allure-js-commons';

// Global Allure runtime instance (initialized once)
//Allure Runtime is the engine that creates and manages Allure report data while tests are running.
// It is responsible for:
// Creating test result files
// Writing steps, attachments, logs
// Managing test lifecycle (start → steps → end)

let allureRuntime: AllureRuntime | null = null;
let currentTest: AllureTest | null = null;

/**
 * Initialize Allure runtime
 * Should be called once at the start of test execution
 */
export function initializeAllure(): void {
  if (!AllureRuntime) return;
  
  if (!allureRuntime) {
    const resultsDir = path.join(process.cwd(), 'reports/allure-results');
    
    // Create results directory if it doesn't exist
    ensureAllureResultsDir();
    
    try {
      allureRuntime = new AllureRuntime({ resultsDir });
    } catch (error) {
      console.warn(`Failed to initialize Allure runtime: ${error}`);
    }
  }
}

/**
 * Ensure reports/allure-results directory exists
 * This is a helper function to ensure directory exists before attaching files
 */
export function ensureAllureResultsDir(): void {
  const resultsDir = path.join(process.cwd(), 'reports/allure-results');
  
  // Remove if it's a file (shouldn't happen, but handle it)
  if (fs.existsSync(resultsDir) && !fs.statSync(resultsDir).isDirectory()) {
    fs.unlinkSync(resultsDir);
  }
  
  // Create directory if it doesn't exist
  if (!fs.existsSync(resultsDir)) {
    fs.mkdirSync(resultsDir, { recursive: true });
  }
}

/**
 * Get or create current Allure test instance
 */
function getCurrentTest(): AllureTest | null {
  if (!allureRuntime) {
    initializeAllure();
  }
  return currentTest || null;
}

/**
 * Set current Allure test instance
 * Called from hooks when scenario starts
 */
export function setCurrentTest(test: AllureTest | null): void {
  currentTest = test;
}

/**
 * Attach screenshot to Allure report
 * @param page - Playwright Page object
 * @param name - Attachment name
 */
export async function attachScreenshot(page: Page, name: string): Promise<void> {
  try {
    if (!ContentType) return; // Allure not available
    
    // Ensure directory exists
    ensureAllureResultsDir();
    
    const screenshot = await page.screenshot({ fullPage: true });
    
    // Save to reports/allure-results directory (allure-cucumberjs will pick it up)
    const resultsDir = path.join(process.cwd(), 'reports/allure-results');
    const attachmentPath = path.join(resultsDir, `${Date.now()}-${name.replace(/[^a-z0-9]/gi, '_')}.png`);
    fs.writeFileSync(attachmentPath, screenshot as Buffer);
    
    // Note: allure-cucumberjs will automatically pick up files in reports/allure-results directory
  } catch (error) {
    console.warn(`Failed to attach screenshot: ${error}`);
  }
}

/**
 * Attach screenshot from file path
 * @param filePath - Path to screenshot file
 * @param name - Attachment name
 */
export function attachScreenshotFromFile(filePath: string, name: string): void {
  try {
    if (!ContentType) return; // Allure not available
    if (!fs.existsSync(filePath)) return;
    
    // Ensure directory exists
    ensureAllureResultsDir();
    
    // Copy to reports/allure-results directory
    const resultsDir = path.join(process.cwd(), 'reports/allure-results');
    const attachmentPath = path.join(resultsDir, `${Date.now()}-${name.replace(/[^a-z0-9]/gi, '_')}.png`);
    fs.copyFileSync(filePath, attachmentPath);
    
    // Note: allure-cucumberjs will automatically pick up files in reports/allure-results directory
  } catch (error) {
    console.warn(`Failed to attach screenshot from file: ${error}`);
  }
}

/**
 * Attach video to Allure report
 * @param filePath - Path to video file
 * @param name - Attachment name
 */
export function attachVideo(filePath: string, name: string): void {
  try {
    if (!fs.existsSync(filePath)) return;
    
    // Ensure directory exists
    ensureAllureResultsDir();
    
    // Copy to reports/allure-results directory
    const resultsDir = path.join(process.cwd(), 'reports/allure-results');
    const attachmentPath = path.join(resultsDir, `${Date.now()}-${name.replace(/[^a-z0-9]/gi, '_')}${path.extname(filePath)}`);
    fs.copyFileSync(filePath, attachmentPath);
    
    // Note: allure-cucumberjs will automatically pick up files in reports/allure-results directory
  } catch (error) {
    console.warn(`Failed to attach video: ${error}`);
  }
}

/**
 * Attach trace file to Allure report
 * @param filePath - Path to trace ZIP file
 * @param name - Attachment name
 */
export function attachTrace(filePath: string, name: string): void {
  try {
    if (!fs.existsSync(filePath)) return;
    
    // Ensure directory exists
    ensureAllureResultsDir();
    
    // Copy to reports/allure-results directory
    const resultsDir = path.join(process.cwd(), 'reports/allure-results');
    const attachmentPath = path.join(resultsDir, `${Date.now()}-${name.replace(/[^a-z0-9]/gi, '_')}.zip`);
    fs.copyFileSync(filePath, attachmentPath);
    
    // Note: allure-cucumberjs will automatically pick up files in reports/allure-results directory
  } catch (error) {
    console.warn(`Failed to attach trace: ${error}`);
  }
}

/**
 * Attach log file to Allure report
 * @param filePath - Path to log file
 * @param name - Attachment name
 */
export function attachLog(filePath: string, name: string): void {
  try {
    if (!ContentType) return; // Allure not available
    if (!fs.existsSync(filePath)) return;
    
    // Ensure directory exists
    ensureAllureResultsDir();
    
    const logContent = fs.readFileSync(filePath, 'utf-8');
    
    // Save to reports/allure-results directory
    const resultsDir = path.join(process.cwd(), 'reports/allure-results');
    const attachmentPath = path.join(resultsDir, `${Date.now()}-${name.replace(/[^a-z0-9]/gi, '_')}.txt`);
    fs.writeFileSync(attachmentPath, logContent);
    
    // Note: allure-cucumberjs will automatically pick up files in reports/allure-results directory
  } catch (error) {
    console.warn(`Failed to attach log: ${error}`);
  }
}

/**
 * Attach JSON data to Allure report
 * @param data - JSON data object
 * @param name - Attachment name
 */
export function attachJSON(data: any, name: string): void {
  try {
    if (!ContentType) return; // Allure not available
    
    // Ensure directory exists
    ensureAllureResultsDir();
    
    const jsonString = JSON.stringify(data, null, 2);
    
    // Save to reports/allure-results directory
    const resultsDir = path.join(process.cwd(), 'reports/allure-results');
    const attachmentPath = path.join(resultsDir, `${Date.now()}-${name.replace(/[^a-z0-9]/gi, '_')}.json`);
    fs.writeFileSync(attachmentPath, jsonString);
    
    // Note: allure-cucumberjs will automatically pick up files in reports/allure-results directory
  } catch (error) {
    console.warn(`Failed to attach JSON: ${error}`);
  }
}

/**
 * Attach text content to Allure report
 * @param text - Text content
 * @param name - Attachment name
 */
export function attachText(text: string, name: string): void {
  try {
    if (!ContentType) return; // Allure not available
    
    // Ensure directory exists
    ensureAllureResultsDir();
    
    // Save to reports/allure-results directory
    const resultsDir = path.join(process.cwd(), 'reports/allure-results');
    const attachmentPath = path.join(resultsDir, `${Date.now()}-${name.replace(/[^a-z0-9]/gi, '_')}.txt`);
    fs.writeFileSync(attachmentPath, text);
    
    // Note: allure-cucumberjs will automatically pick up files in reports/allure-results directory
  } catch (error) {
    console.warn(`Failed to attach text: ${error}`);
  }
}

/**
 * Attach file to Allure report (generic)
 * @param filePath - Path to file
 * @param name - Attachment name
 * @param _contentType - Content type (optional, auto-detected if not provided)
 */
export function attachFile(filePath: string, name: string, _contentType?: string): void {
  try {
    if (!fs.existsSync(filePath)) return;
    
    // Ensure directory exists
    ensureAllureResultsDir();
    
    // Copy to reports/allure-results directory
    const resultsDir = path.join(process.cwd(), 'reports/allure-results');
    const fileExt = path.extname(filePath);
    const attachmentPath = path.join(resultsDir, `${Date.now()}-${name.replace(/[^a-z0-9]/gi, '_')}${fileExt}`);
    fs.copyFileSync(filePath, attachmentPath);
    
    // Note: allure-cucumberjs will automatically pick up files in reports/allure-results directory
  } catch (error) {
    console.warn(`Failed to attach file: ${error}`);
  }
}

/**
 * Get content type from file extension
 * Note: Currently unused but kept for future use
 */
/*
function getContentType(filePath: string): string {
  const ext = path.extname(filePath).toLowerCase();
  const contentTypes: Record<string, string> = {
    '.png': ContentType.PNG,
    '.jpg': ContentType.JPEG,
    '.jpeg': ContentType.JPEG,
    '.json': ContentType.JSON,
    '.txt': ContentType.TEXT,
    '.html': ContentType.HTML,
    '.xml': ContentType.XML,
    '.zip': 'application/zip',
    '.webm': 'video/webm',
    '.mp4': 'video/mp4',
    '.har': 'application/json', // HAR files are JSON
  };
  return contentTypes[ext] || ContentType.TEXT;
}
*/

/**
 * Add label to Allure test
 * @param name - Label name
 * @param value - Label value
 * Note: Labels are typically added via tags in feature files
 * This function provides programmatic access if needed
 */
export function addLabel(name: string, value: string): void {
  try {
    const test = getCurrentTest();
    if (test && test.addLabel) {
      test.addLabel(name, value);
    }
    // Note: allure-cucumberjs handles labels from tags automatically
  } catch (error) {
    console.warn(`Failed to add label: ${error}`);
  }
}

/**
 * Add link to Allure test
 * @param url - Link URL
 * @param name - Link name
 * @param type - Link type (tms, issue, etc.)
 */
export function addLink(url: string, name: string, type: string = 'link'): void {
  try {
    const test = getCurrentTest();
    if (test && test.addLink) {
      test.addLink(url, name, type);
    }
  } catch (error) {
    console.warn(`Failed to add link: ${error}`);
  }
}

/**
 * Add description to Allure test
 * @param text - Description text
 * @param type - Description type (text, html, markdown)
 */
export function addDescription(text: string, type: 'text' | 'html' | 'markdown' = 'text'): void {
  try {
    const test = getCurrentTest();
    if (test) {
      test.description = text;
      if (type === 'html' || type === 'markdown') {
        test.descriptionHtml = text;
      }
    }
  } catch (error) {
    console.warn(`Failed to add description: ${error}`);
  }
}

/**
 * Add environment variable to Allure test
 * @param name - Environment variable name
 * @param value - Environment variable value
 * Note: Environment variables are typically added via environment.properties file
 * This function provides programmatic access if needed
 */
export function addEnvironment(name: string, value: string): void {
  try {
    // Note: Environment variables are written to environment.properties file
    // For programmatic access, we'll use labels instead
    const test = getCurrentTest();
    if (test && typeof test.addLabel === 'function') {
      test.addLabel(`env_${name}`, value);
    }
  } catch (error) {
    console.warn(`Failed to add environment: ${error}`);
  }
}

/**
 * Start a custom Allure step
 * @param name - Step name
 * @returns Step instance
 * Note: Steps are typically managed by allure-cucumberjs automatically
 */
export function startStep(name: string): any {
  try {
    if (!AllureStep) return null;
    
    const test = getCurrentTest();
    if (test && test.startStep) {
      return test.startStep(name);
    }
    return null;
  } catch (error) {
    console.warn(`Failed to start step: ${error}`);
    return null;
  }
}

/**
 * End a custom Allure step
 * @param step - Step instance
 * @param status - Step status
 * @param errorMessage - Error message if failed
 */
export function endStep(step: any, status: any, errorMessage?: string): void {
  try {
    if (!step || !Status) return;
    
    step.status = status;
    if (errorMessage) {
      step.statusDetails = { message: errorMessage };
    }
    if (step.endStep) {
      step.endStep();
    }
  } catch (error) {
    console.warn(`Failed to end step: ${error}`);
  }
}

/**
 * Add custom step to Allure test
 * @param name - Step name
 * @param status - Step status
 * @param attachments - Optional attachments array (files will be saved to reports/allure-results)
 */
export function addStep(name: string, status: any, attachments?: Array<{ name: string; content: Buffer; type: string }>): void {
  try {
    if (!Status) return;
    
    const test = getCurrentTest();
    if (test && test.startStep) {
      const step = test.startStep(name);
      step.status = status;
      
      // Save attachments to reports/allure-results directory
      if (attachments) {
        const resultsDir = path.join(process.cwd(), 'reports/allure-results');
        if (!fs.existsSync(resultsDir)) {
          fs.mkdirSync(resultsDir, { recursive: true });
        }
        
        attachments.forEach(attachment => {
          const ext = attachment.type.includes('png') ? '.png' : 
                     attachment.type.includes('json') ? '.json' : 
                     attachment.type.includes('text') ? '.txt' : '.bin';
          const attachmentPath = path.join(resultsDir, `${Date.now()}-${attachment.name.replace(/[^a-z0-9]/gi, '_')}${ext}`);
          fs.writeFileSync(attachmentPath, attachment.content);
        });
      }
      
      if (step.endStep) {
        step.endStep();
      }
    }
  } catch (error) {
    console.warn(`Failed to add step: ${error}`);
  }
}

/**
 * Add parameter to Allure test
 * @param name - Parameter name
 * @param value - Parameter value
 * @param kind - Parameter kind (argument, environment, etc.)
 */
export function addParameter(name: string, value: string, _kind: string = 'argument'): void {
  try {
    const test = getCurrentTest();
    if (test && typeof test.addParameter === 'function') {
      // Note: ParameterOptions type may vary, using basic call
      (test as any).addParameter(name, value);
    }
  } catch (error) {
    console.warn(`Failed to add parameter: ${error}`);
  }
}

/**
 * Add metric to Allure test
 * @param name - Metric name
 * @param value - Metric value
 * @param unit - Metric unit (ms, bytes, etc.)
 */
export function addMetric(name: string, value: number, unit: string = ''): void {
  try {
    const test = getCurrentTest();
    if (test && typeof test.addParameter === 'function') {
      // Allure doesn't have direct metric API, use parameter instead
      (test as any).addParameter(name, `${value}${unit ? ' ' + unit : ''}`);
    }
  } catch (error) {
    console.warn(`Failed to add metric: ${error}`);
  }
}

/**
 * Set test status
 * @param status - Test status
 * @param details - Status details (optional)
 */
export function setStatus(status: any, details?: { message?: string; trace?: string }): void {
  try {
    if (!Status) return;
    
    const test = getCurrentTest();
    if (test) {
      test.status = status;
      if (details) {
        test.statusDetails = details;
      }
    }
  } catch (error) {
    console.warn(`Failed to set status: ${error}`);
  }
}

/**
 * Get Allure runtime instance (for advanced usage)
 */
export function getAllureRuntime(): any {
  return allureRuntime;
}

