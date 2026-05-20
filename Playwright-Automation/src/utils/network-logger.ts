/**
 * ============================================================================
 * NETWORK LOGGER
 * ============================================================================
 * Structured logging for network activity.
 * 
 * Purpose:
 * - Log all network requests/responses
 * - Generate HAR files for network analysis
 * - Track API endpoints and their performance
 * - Save structured JSON logs for debugging
 * - Include timing information for performance analysis
 * ============================================================================
 */

import * as fs from 'fs';
import * as path from 'path';
import { Request, Response } from 'playwright';
import { isNetworkLogEnabled, isApiLogEnabled } from './logger-config';

/**
 * ============================================================================
 * LOGGING LEVELS
 * ============================================================================
 * Configurable logging levels for network activity.
 * 
 * DEBUG: Most verbose - logs all requests/responses
 * INFO:  Default - logs API requests and responses only
 * WARN:  Minimal - logs failed requests only
 * ERROR: Minimal - logs errors only
 * ============================================================================
 */

export enum LoggingLevel {
  DEBUG = 'DEBUG', // Most verbose - all requests
  INFO = 'INFO',   // Default - API requests only
  WARN = 'WARN',   // Failed requests only
  ERROR = 'ERROR'  // Errors only
}

const DEFAULT_LOGGING_LEVEL = LoggingLevel.INFO;

/**
 * ============================================================================
 * LOGGING LEVEL STATE MANAGEMENT
 * ============================================================================
 */

let currentLoggingLevel: LoggingLevel = DEFAULT_LOGGING_LEVEL;

/**
 * Set the current logging level
 * 
 * @param level - The logging level to set
 */
export function setLoggingLevel(level: LoggingLevel): void {
  currentLoggingLevel = level;
}

/**
 * Get the current logging level
 * 
 * @returns The current logging level
 */
export function getLoggingLevel(): LoggingLevel {
  return currentLoggingLevel;
}

/**
 * Reset logging level to default (INFO)
 */
export function resetLoggingLevel(): void {
  currentLoggingLevel = DEFAULT_LOGGING_LEVEL;
}

/**
 * ============================================================================
 * NETWORK LOGGING CONFIGURATION
 * ============================================================================
 */

export interface NetworkLoggingConfig {
  level: LoggingLevel;
  filterByRequestType: boolean;  // Option 1: Only log API requests
  filterByContentType: boolean;  // Option 2: Filter by content type
  excludeNonEssentialHeaders: boolean;  // Option 4b: Exclude non-essential headers
  excludeBinaryContent: boolean;  // Option 7: Exclude binary content
}

const DEFAULT_LOGGING_CONFIG: NetworkLoggingConfig = {
  level: LoggingLevel.INFO,
  filterByRequestType: true,
  filterByContentType: true,
  excludeNonEssentialHeaders: true,
  excludeBinaryContent: true,
};

let loggingConfig: NetworkLoggingConfig = { ...DEFAULT_LOGGING_CONFIG };

/**
 * Set network logging configuration
 * 
 * @param config - Partial configuration to merge with defaults
 */
export function setLoggingConfig(config: Partial<NetworkLoggingConfig>): void {
  loggingConfig = {
    ...DEFAULT_LOGGING_CONFIG,
    ...config,
  };
  
  // Update logging level if provided
  if (config.level) {
    currentLoggingLevel = config.level;
  }
}

/**
 * Get current network logging configuration
 * 
 * @returns Current logging configuration
 */
export function getLoggingConfig(): NetworkLoggingConfig {
  return { ...loggingConfig };
}

/**
 * Reset logging configuration to defaults
 */
export function resetLoggingConfig(): void {
  loggingConfig = { ...DEFAULT_LOGGING_CONFIG };
  currentLoggingLevel = DEFAULT_LOGGING_LEVEL;
}

/**
 * ============================================================================
 * LOGGING LEVEL HELPER FUNCTIONS
 * ============================================================================
 */

function shouldLogRequest(level: LoggingLevel): boolean {
  switch (level) {
    case LoggingLevel.DEBUG:
      return true;
    case LoggingLevel.INFO:
      return true;
    case LoggingLevel.WARN:
      return false;
    case LoggingLevel.ERROR:
      return false;
    default:
      return true;
  }
}

function shouldLogResponse(level: LoggingLevel, statusCode: number): boolean {
  switch (level) {
    case LoggingLevel.DEBUG:
      return true;
    case LoggingLevel.INFO:
      return statusCode >= 200 && statusCode < 400;
    case LoggingLevel.WARN:
      return statusCode >= 400;
    case LoggingLevel.ERROR:
      return statusCode >= 500;
    default:
      return true;
  }
}

function shouldLogFailedRequest(level: LoggingLevel): boolean {
  switch (level) {
    case LoggingLevel.DEBUG:
    case LoggingLevel.INFO:
    case LoggingLevel.WARN:
    case LoggingLevel.ERROR:
      return true;
    default:
      return true;
  }
}

/**
 * ============================================================================
 * HEADER FILTERING (Option 4b)
 * ============================================================================
 */

const ESSENTIAL_HEADERS = [
  'content-type',
  'content-length',
  'authorization',
  'x-requested-with',
];

function filterHeaders(headers: Record<string, string>): Record<string, string> {
  const filtered: Record<string, string> = {};
  
  for (const [key, value] of Object.entries(headers)) {
    const lowerKey = key.toLowerCase();
    if (ESSENTIAL_HEADERS.includes(lowerKey) || lowerKey.startsWith('x-')) {
      filtered[key] = value;
    }
  }
  
  return filtered;
}

/**
 * ============================================================================
 * CONTENT TYPE DETECTION (Option 2)
 * ============================================================================
 */

function getContentType(headers: Record<string, string>): string | null {
  return headers['content-type'] || headers['Content-Type'] || null;
}

function isAllowedContentType(contentType: string | null): boolean {
  if (!contentType) {
    return false;
  }
  
  const allowedTypes = [
    'application/json',
    'application/xml',
    'text/html',
    'application/x-www-form-urlencoded',
    'text/plain',
    'application/javascript',
  ];
  
  return allowedTypes.some(type => contentType.toLowerCase().includes(type));
}

/**
 * ============================================================================
 * BINARY CONTENT DETECTION (Option 7)
 * ============================================================================
 */

function isBinaryContent(contentType: string | null, url: string): boolean {
  const binaryExtensions = [
    '.png', '.jpg', '.jpeg', '.gif', '.svg', '.ico',
    '.woff', '.woff2', '.ttf', '.eot', '.otf',
    '.webp', '.avif', '.mp4', '.mp3', '.wav',
  ];
  
  if (binaryExtensions.some(ext => url.toLowerCase().endsWith(ext))) {
    return true;
  }
  
  if (!contentType) {
    return false;
  }
  
  const binaryTypes = [
    'image/', 'font/', 'application/octet-stream', 'video/', 'audio/',
  ];
  
  return binaryTypes.some(type => contentType.toLowerCase().includes(type));
}

/**
 * ============================================================================
 * REQUEST TYPE DETECTION (Option 1)
 * ============================================================================
 */

function isApiRequest(url: string): boolean {
  return url.includes('/api/') || 
         url.includes('/rest/') || 
         url.includes('/graphql') ||
         url.includes('/v1/') ||
         url.includes('/v2/');
}

/**
 * Network request entry
 */
export interface NetworkRequestEntry {
  timestamp: string;
  method: string;
  url: string;
  headers?: Record<string, string>;
  postData?: string;
  timing: {
    startTime: number;
    requestTime?: number;
    responseTime?: number;
    totalTime: number;
  };
  response?: {
    status: number;
    statusText?: string;
    headers?: Record<string, string>;
    body?: string;
  };
  failure?: {
    errorText?: string;
  };
}

/**
 * Network log structure
 */
export interface NetworkLog {
  timestamp: string;
  scenario: string;
  loggingLevel: LoggingLevel;
  loggingConfig: NetworkLoggingConfig;
  requests: NetworkRequestEntry[];
  summary: {
    totalRequests: number;
    successfulRequests: number;
    failedRequests: number;
    filteredRequests: number;
    filteredByType: number;
    filteredByContent: number;
    filteredBinary: number;
    totalTime: number;
  };
}

/**
 * API endpoint entry
 */
export interface ApiEndpointEntry {
  pattern: string;
  method: string;
  called: boolean;
  success: boolean;
  statusCodes: number[];
  timing: {
    min: number;
    max: number;
    avg: number;
    count: number;
  };
}

/**
 * API endpoints log structure
 */
export interface ApiEndpointsLog {
  timestamp: string;
  scenario: string;
  endpoints: ApiEndpointEntry[];
}

let networkLogFilePath: string | null = null;
let harFilePath: string | null = null;
let apiEndpointsLogFilePath: string | null = null;
let networkLog: NetworkLog | null = null;
let apiEndpointsLog: ApiEndpointsLog | null = null;
let requestMap: Map<string, NetworkRequestEntry> = new Map();
let endpointMap: Map<string, ApiEndpointEntry> = new Map();
let isNetworkLoggingEnabled: boolean = true;
let isApiLoggingEnabled: boolean = true;

/**
 * Initialize network logger for a scenario
 * Creates network log files in test-artifacts/network-logs/ directory
 * 
 * @param scenarioName - Name of the scenario
 */
export function initializeNetworkLogger(scenarioName: string): void {
  // Check if network logging is enabled via environment variable
  isNetworkLoggingEnabled = isNetworkLogEnabled();
  isApiLoggingEnabled = isApiLogEnabled();
  
  // If both disabled, don't initialize file logging
  if (!isNetworkLoggingEnabled && !isApiLoggingEnabled) {
    networkLogFilePath = null;
    harFilePath = null;
    apiEndpointsLogFilePath = null;
    networkLog = null;
    apiEndpointsLog = null;
    requestMap.clear();
    endpointMap.clear();
    return;
  }
  
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const logDir = path.join(process.cwd(), 'test-artifacts', 'network-logs');
  
  // Create directory if it doesn't exist
  if (!fs.existsSync(logDir)) {
    fs.mkdirSync(logDir, { recursive: true });
  }
  
  // Generate safe filename from scenario name
  const safeScenarioName = scenarioName
    .replace(/[^a-z0-9]/gi, '_')
    .toLowerCase()
    .substring(0, 50);
  
  // Initialize network log files only if network logging is enabled
  if (isNetworkLoggingEnabled) {
    networkLogFilePath = path.join(logDir, `network-${safeScenarioName}-${timestamp}.json`);
    harFilePath = path.join(logDir, `network-${safeScenarioName}-${timestamp}.har`);
    
    // Initialize network log
    networkLog = {
      timestamp: new Date().toISOString(),
      scenario: scenarioName,
      loggingLevel: currentLoggingLevel,
      loggingConfig: { ...loggingConfig },
      requests: [],
      summary: {
        totalRequests: 0,
        successfulRequests: 0,
        failedRequests: 0,
        filteredRequests: 0,
        filteredByType: 0,
        filteredByContent: 0,
        filteredBinary: 0,
        totalTime: 0,
      },
    };
  } else {
    networkLogFilePath = null;
    harFilePath = null;
    networkLog = null;
  }
  
  // Initialize API endpoints log only if API logging is enabled
  if (isApiLoggingEnabled) {
    apiEndpointsLogFilePath = path.join(logDir, `api-endpoints-${safeScenarioName}-${timestamp}.json`);
    
    // Initialize API endpoints log
    apiEndpointsLog = {
      timestamp: new Date().toISOString(),
      scenario: scenarioName,
      endpoints: [],
    };
  } else {
    apiEndpointsLogFilePath = null;
    apiEndpointsLog = null;
  }
  
  // Reset tracking
  requestMap.clear();
  endpointMap.clear();
}

/**
 * Log network reques
 * Call this when a request is made
 * 
 * @param request - Playwright Request object
 */
export async function logRequest(request: Request): Promise<void> {
  if (!isNetworkLoggingEnabled || !networkLog) {
    return;
  }
  
  const url = request.url();
  
  // Check if request should be logged based on logging level
  if (!shouldLogRequest(currentLoggingLevel)) {
    return;
  }
  
  // Filter by request type (Option 1)
  if (loggingConfig.filterByRequestType && !isApiRequest(url)) {
    if (networkLog.summary) {
      networkLog.summary.filteredRequests = (networkLog.summary.filteredRequests || 0) + 1;
      networkLog.summary.filteredByType = (networkLog.summary.filteredByType || 0) + 1;
    }
    return;
  }
  
  const requestId = url;
  
  // Filter headers if configured (Option 4b)
  let headers = request.headers();
  if (loggingConfig.excludeNonEssentialHeaders) {
    headers = filterHeaders(headers);
  }
  
  const requestEntry: NetworkRequestEntry = {
    timestamp: new Date().toISOString(),
    method: request.method(),
    url: url,
    headers: headers,
    timing: {
      startTime: Date.now(),
      totalTime: 0,
    },
  };
  
  // Try to get POST data if available
  try {
    const postData = request.postData();
    if (postData) {
      requestEntry.postData = postData;
    }
  } catch (error) {
    // POST data may not be available for all requests
  }
  
  requestMap.set(requestId, requestEntry);
}

/**
 * Log network response
 * Call this when a response is received
 * 
 * @param response - Playwright Response object
 */
export async function logResponse(response: Response): Promise<void> {
  if (!isNetworkLoggingEnabled || !networkLog) {
    return;
  }
  
  const url = response.url();
  const statusCode = response.status();
  const headers = response.headers();
  
  // Check if response should be logged based on logging level
  if (!shouldLogResponse(currentLoggingLevel, statusCode)) {
    return;
  }
  
  // Exclude binary content (Option 7)
  if (loggingConfig.excludeBinaryContent) {
    const contentType = getContentType(headers);
    if (isBinaryContent(contentType, url)) {
      if (networkLog.summary) {
        networkLog.summary.filteredRequests = (networkLog.summary.filteredRequests || 0) + 1;
        networkLog.summary.filteredBinary = (networkLog.summary.filteredBinary || 0) + 1;
      }
      return;
    }
  }
  
  // Filter by content type (Option 2)
  if (loggingConfig.filterByContentType) {
    const contentType = getContentType(headers);
    if (!isAllowedContentType(contentType)) {
      if (networkLog.summary) {
        networkLog.summary.filteredRequests = (networkLog.summary.filteredRequests || 0) + 1;
        networkLog.summary.filteredByContent = (networkLog.summary.filteredByContent || 0) + 1;
      }
      return;
    }
  }
  
  const requestId = url;
  const requestEntry = requestMap.get(requestId);
  
  if (!requestEntry) {
    // Request was logged before logger was initialized, create new entry
    const newEntry: NetworkRequestEntry = {
      timestamp: new Date().toISOString(),
      method: response.request().method(),
      url: url,
      timing: {
        startTime: Date.now(),
        totalTime: 0,
      },
    };
    requestMap.set(requestId, newEntry);
    return;
  }
  
  const responseTime = Date.now();
  const totalTime = responseTime - requestEntry.timing.startTime;
  
  // Update timing
  requestEntry.timing.totalTime = totalTime;
  
  // Filter headers if configured (Option 4b)
  let responseHeaders = headers;
  if (loggingConfig.excludeNonEssentialHeaders) {
    responseHeaders = filterHeaders(headers);
  }
  
  // Update request entry with response details
  requestEntry.response = {
    status: statusCode,
    statusText: response.statusText(),
    headers: responseHeaders,
  };
  
  // Try to get response body if available (may be large, so limit size)
  try {
    const body = await response.text().catch(() => null);
    if (body) {
      // Limit body size to 2KB to reduce log file size (reduced from 10KB)
      const maxBodySize = 2048;
      requestEntry.response.body = body.length > maxBodySize ? body.substring(0, maxBodySize) + '... [truncated]' : body;
    }
  } catch (error) {
    // Response body may not be available or may be binary
  }
  
  // Update summary
  networkLog.summary.totalRequests++;
  if (statusCode >= 200 && statusCode < 400) {
    networkLog.summary.successfulRequests++;
  } else {
    networkLog.summary.failedRequests++;
  }
  networkLog.summary.totalTime += requestEntry.timing.totalTime;
  
  // Track API endpoint
  trackApiEndpoint(requestEntry.method, url, statusCode, requestEntry.timing.totalTime);
  
  // Add to requests array
  networkLog.requests.push(requestEntry);
}

/**
 * Log failed network request
 * Call this when a request fails
 * 
 * @param request - Playwright Request object
 */
export function logRequestFailed(request: Request): void {
  if (!isNetworkLoggingEnabled || !networkLog) {
    return;
  }
  
  // Check if failed request should be logged based on logging level
  if (!shouldLogFailedRequest(currentLoggingLevel)) {
    return;
  }
  
  const url = request.url();
  
  // Filter by request type (Option 1) - even failed requests should respect this
  if (loggingConfig.filterByRequestType && !isApiRequest(url)) {
    if (networkLog.summary) {
      networkLog.summary.filteredRequests = (networkLog.summary.filteredRequests || 0) + 1;
      networkLog.summary.filteredByType = (networkLog.summary.filteredByType || 0) + 1;
    }
    return;
  }
  
  const requestId = url;
  const requestEntry = requestMap.get(requestId);
  
  // Filter headers if configured (Option 4b)
  let headers: Record<string, string> = {};
  try {
    headers = request.headers();
    if (loggingConfig.excludeNonEssentialHeaders) {
      headers = filterHeaders(headers);
    }
  } catch (error) {
    // Headers may not be available for failed requests
  }
  
  if (!requestEntry) {
    // Request was logged before logger was initialized, create new entry
    const newEntry: NetworkRequestEntry = {
      timestamp: new Date().toISOString(),
      method: request.method(),
      url: url,
      headers: headers,
      timing: {
        startTime: Date.now(),
        totalTime: 0,
      },
      failure: {
        errorText: request.failure()?.errorText,
      },
    };
    requestMap.set(requestId, newEntry);
    networkLog.requests.push(newEntry);
  } else {
    requestEntry.failure = {
      errorText: request.failure()?.errorText,
    };
    if (loggingConfig.excludeNonEssentialHeaders && requestEntry.headers) {
      requestEntry.headers = filterHeaders(requestEntry.headers);
    }
  }
  
  // Update summary
  networkLog.summary.totalRequests++;
  networkLog.summary.failedRequests++;
  
  // Track API endpoint (failed)
  trackApiEndpoint(request.method(), url, 0, 0, true);
}

/**
 * Track API endpoint
 * Internal function to track endpoint patterns and statistics
 * 
 * @param method - HTTP method
 * @param url - Request URL
 * @param statusCode - Response status code
 * @param timing - Request timing in milliseconds
 * @param failed - Whether request failed
 */
function trackApiEndpoint(method: string, url: string, statusCode: number, timing: number, failed: boolean = false): void {
  if (!isApiLoggingEnabled || !apiEndpointsLog) {
    return;
  }
  
  // Extract endpoint pattern from URL
  // Example: https://example.com/api/asset-source?id=123 -> /api/asset-source
  let pattern = url;
  try {
    const urlObj = new URL(url);
    pattern = urlObj.pathname;
    
    // If pathname is empty or just '/', use full pathname
    if (!pattern || pattern === '/') {
      pattern = urlObj.pathname;
    }
  } catch (error) {
    // If URL parsing fails, use original URL
    pattern = url;
  }
  
  const endpointKey = `${method}:${pattern}`;
  let endpointEntry = endpointMap.get(endpointKey);
  
  if (!endpointEntry) {
    endpointEntry = {
      pattern,
      method,
      called: true,
      success: !failed && statusCode >= 200 && statusCode < 400,
      statusCodes: [],
      timing: {
        min: timing,
        max: timing,
        avg: timing,
        count: 1,
      },
    };
    endpointMap.set(endpointKey, endpointEntry);
  } else {
    endpointEntry.called = true;
    endpointEntry.statusCodes.push(statusCode);
    
    // Update timing statistics
    endpointEntry.timing.min = Math.min(endpointEntry.timing.min, timing);
    endpointEntry.timing.max = Math.max(endpointEntry.timing.max, timing);
    endpointEntry.timing.count++;
    endpointEntry.timing.avg = Math.round(
      ((endpointEntry.timing.avg * (endpointEntry.timing.count - 1)) + timing) / endpointEntry.timing.count
    );
    
    // Update success status
    if (!failed && statusCode >= 200 && statusCode < 400) {
      endpointEntry.success = true;
    } else if (failed || statusCode >= 400) {
      endpointEntry.success = false;
    }
  }
}

/**
 * Save network log to file
 * Saves both JSON and HAR formats
 */
export async function saveNetworkLog(): Promise<void> {
  if (!networkLog || !networkLogFilePath) {
    return;
  }
  
  try {
    // Save JSON log
    fs.writeFileSync(networkLogFilePath, JSON.stringify(networkLog, null, 2), 'utf-8');
    
    // Generate HAR file
    await generateHARFile();
    
    // Save API endpoints log
    if (apiEndpointsLog && apiEndpointsLogFilePath) {
      // Convert endpoint map to array
      apiEndpointsLog.endpoints = Array.from(endpointMap.values());
      fs.writeFileSync(apiEndpointsLogFilePath, JSON.stringify(apiEndpointsLog, null, 2), 'utf-8');
    }
    
    console.log(`\n🌐 Network log saved: ${networkLogFilePath}`);
    if (harFilePath) {
      console.log(`📄 HAR file saved: ${harFilePath}`);
    }
    if (apiEndpointsLogFilePath) {
      console.log(`🔗 API endpoints log saved: ${apiEndpointsLogFilePath}`);
    }
  } catch (error) {
    console.error(`Failed to save network log: ${error}`);
  }
}

/**
 * Generate HAR file from network log
 * HAR (HTTP Archive) format for network analysis tools
 */
async function generateHARFile(): Promise<void> {
  if (!networkLog || !harFilePath) {
    return;
  }
  
  try {
    const har: any = {
      log: {
        version: '1.2',
        creator: {
          name: 'Playwright Network Logger',
          version: '1.0',
        },
        pages: [
          {
            startedDateTime: networkLog.timestamp,
            id: 'page_1',
            title: networkLog.scenario,
            pageTimings: {
              onContentLoad: -1,
              onLoad: -1,
            },
          },
        ],
        entries: networkLog.requests.map((request, index) => {
          const entry: any = {
            pageref: 'page_1',
            startedDateTime: request.timestamp,
            request: {
              method: request.method,
              url: request.url,
              httpVersion: 'HTTP/1.1',
              headers: Object.entries(request.headers || {}).map(([name, value]) => ({
                name,
                value,
              })),
              queryString: [],
              cookies: [],
              headersSize: -1,
              bodySize: request.postData ? Buffer.byteLength(request.postData) : -1,
            },
            response: request.response ? {
              status: request.response.status,
              statusText: request.response.statusText || '',
              httpVersion: 'HTTP/1.1',
              headers: Object.entries(request.response.headers || {}).map(([name, value]) => ({
                name,
                value,
              })),
              cookies: [],
              content: {
                size: request.response.body ? Buffer.byteLength(request.response.body) : -1,
                mimeType: request.response.headers?.['content-type'] || 'application/json',
                text: request.response.body || '',
              },
              redirectURL: '',
              headersSize: -1,
              bodySize: request.response.body ? Buffer.byteLength(request.response.body) : -1,
            } : undefined,
            cache: {},
            timings: request.response ? {
              blocked: -1,
              dns: -1,
              connect: -1,
              send: 0,
              wait: request.timing.totalTime || 0,
              receive: 0,
              ssl: -1,
            } : {
              blocked: -1,
              dns: -1,
              connect: -1,
              send: 0,
              wait: 0,
              receive: 0,
              ssl: -1,
            },
            time: request.timing.totalTime || 0,
            _requestId: `request_${index}`,
          };
          
          if (request.postData) {
            entry.request.postData = {
              mimeType: 'application/json',
              text: request.postData,
            };
          }
          
          if (request.failure) {
            entry._error = request.failure.errorText;
          }
          
          return entry;
        }),
      },
    };
    
    fs.writeFileSync(harFilePath, JSON.stringify(har, null, 2), 'utf-8');
  } catch (error) {
    console.error(`Failed to generate HAR file: ${error}`);
  }
}

/**
 * Get current network log file path
 * 
 * @returns Path to network log file or null if not initialized
 */
export function getNetworkLogFilePath(): string | null {
  return networkLogFilePath;
}

/**
 * Get current HAR file path
 * 
 * @returns Path to HAR file or null if not initialized
 */
export function getHARFilePath(): string | null {
  return harFilePath;
}

/**
 * Get current API endpoints log file path
 * 
 * @returns Path to API endpoints log file or null if not initialized
 */
export function getApiEndpointsLogFilePath(): string | null {
  return apiEndpointsLogFilePath;
}

/**
 * ============================================================================
 * TAG-BASED CONFIGURATION (Phase 6.2)
 * ============================================================================
 */

/**
 * Configure network logging from scenario tags
 * 
 * Supported tags:
 * - @network-debug: Set logging level to DEBUG
 * - @network-warn: Set logging level to WARN
 * - @network-error: Set logging level to ERROR
 * 
 * @param tags - Array of tag names from scenario
 */
export function configureFromTags(tags: string[]): void {
  if (tags.includes('@network-debug')) {
    setLoggingLevel(LoggingLevel.DEBUG);
  } else if (tags.includes('@network-warn')) {
    setLoggingLevel(LoggingLevel.WARN);
  } else if (tags.includes('@network-error')) {
    setLoggingLevel(LoggingLevel.ERROR);
  }
  // Default is INFO, no tag needed
}

/**
 * Reset network logger
 * Call this after test completes
 */
export function resetNetworkLogger(): void {
  networkLogFilePath = null;
  harFilePath = null;
  apiEndpointsLogFilePath = null;
  networkLog = null;
  apiEndpointsLog = null;
  requestMap.clear();
  endpointMap.clear();
  resetLoggingConfig();
}

