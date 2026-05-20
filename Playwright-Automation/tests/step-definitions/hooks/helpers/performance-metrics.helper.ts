/**
 * ============================================================================
 * PERFORMANCE METRICS HELPER
 * ============================================================================
 * Helper functions for performance metrics tracking.
 * 
 * Functions:
 * - initializePerformanceMetrics: Reset performance tracking variables
 * - trackPageLoadTime: Track page load duration
 * - getPerformanceMetrics: Get current metrics
 * - extractPerformanceMetricsFromNetworkLog: Extract API metrics from network log
 * - addPerformanceMetricsToAllure: Add metrics to Allure report
 * ============================================================================
 */

import * as fs from 'fs';
import { addMetric } from '../../../../src/utils/allure-helper';
import {
  getNetworkLogFilePath,
  getApiEndpointsLogFilePath,
} from '../../../../src/utils/network-logger';

// Performance metrics tracking (shared state)
let scenarioStartTime: number = 0;
let stepStartTimes: Map<string, number> = new Map();
let pageLoadTimes: number[] = [];

/**
 * Initialize performance metrics tracking
 * Resets all performance tracking variables
 */
export function initializePerformanceMetrics(): void {
  scenarioStartTime = Date.now();
  pageLoadTimes = [];
  stepStartTimes.clear();
}

/**
 * Track page load time
 * Called when a page navigation completes
 * @param duration - Page load duration in milliseconds
 */
export function trackPageLoadTime(duration: number): void {
  pageLoadTimes.push(duration);
}

/**
 * Get current performance metrics
 * @returns Object with current metrics
 */
export function getPerformanceMetrics(): {
  scenarioStartTime: number;
  pageLoadTimes: number[];
  stepStartTimes: Map<string, number>;
} {
  return {
    scenarioStartTime,
    pageLoadTimes,
    stepStartTimes,
  };
}

/**
 * Extract performance metrics from network log
 * Reads API endpoints log and network log to extract metrics
 * @returns Object with API metrics and total requests
 */
export async function extractPerformanceMetricsFromNetworkLog(): Promise<{
  apiMetrics: { avg: number; min: number; max: number; count: number } | null;
  totalRequests: number;
}> {
  let apiResponseTimeMetrics: { avg: number; min: number; max: number; count: number } | null = null;
  let totalApiRequests = 0;

  try {
    // Read API endpoints log to get API response time metrics
    const apiEndpointsLogPath = getApiEndpointsLogFilePath();
    if (apiEndpointsLogPath && fs.existsSync(apiEndpointsLogPath)) {
      const apiEndpointsLog = JSON.parse(fs.readFileSync(apiEndpointsLogPath, 'utf-8'));
      if (apiEndpointsLog.endpoints && Array.isArray(apiEndpointsLog.endpoints)) {
        const endpoints = apiEndpointsLog.endpoints as Array<{
          timing: { min: number; max: number; avg: number; count: number };
        }>;

        if (endpoints.length > 0) {
          // Calculate aggregate metrics across all API endpoints
          let totalAvg = 0;
          let totalMin = Infinity;
          let totalMax = 0;
          let totalCount = 0;

          endpoints.forEach((endpoint) => {
            if (endpoint.timing && endpoint.timing.count > 0) {
              totalAvg += endpoint.timing.avg * endpoint.timing.count;
              totalMin = Math.min(totalMin, endpoint.timing.min);
              totalMax = Math.max(totalMax, endpoint.timing.max);
              totalCount += endpoint.timing.count;
            }
          });

          if (totalCount > 0) {
            const avgApiResponseTime = Math.round(totalAvg / totalCount);
            apiResponseTimeMetrics = {
              avg: avgApiResponseTime,
              min: totalMin,
              max: totalMax,
              count: totalCount,
            };
            totalApiRequests = totalCount;
          }
        }
      }
    }

    // Read network log to get total network time
    const networkLogPath = getNetworkLogFilePath();
    if (networkLogPath && fs.existsSync(networkLogPath)) {
      const networkLog = JSON.parse(fs.readFileSync(networkLogPath, 'utf-8'));
      if (networkLog.summary && networkLog.summary.totalRequests) {
        totalApiRequests = networkLog.summary.totalRequests;
      }
    }
  } catch (error) {
    console.warn(`Failed to extract performance metrics from network log: ${error}`);
  }

  return {
    apiMetrics: apiResponseTimeMetrics,
    totalRequests: totalApiRequests,
  };
}

/**
 * Add performance metrics to Allure report
 * @param totalDuration - Total test duration in milliseconds
 * @param apiMetrics - API response time metrics
 * @param pageLoadTimesArray - Array of page load times
 */
export function addPerformanceMetricsToAllure(
  totalDuration: number,
  apiMetrics: { avg: number; min: number; max: number; count: number } | null,
  pageLoadTimesArray: number[],
  totalRequests: number
): void {
  try {
    addMetric('Total Test Duration', totalDuration, 'ms');

    if (apiMetrics) {
      addMetric('API Average Response Time', apiMetrics.avg, 'ms');
      addMetric('API Min Response Time', apiMetrics.min, 'ms');
      addMetric('API Max Response Time', apiMetrics.max, 'ms');
      addMetric('Total API Requests', apiMetrics.count, '');
    }

    if (totalRequests > 0) {
      addMetric('Total Network Requests', totalRequests, '');
    }

    // Add page load metrics if available
    if (pageLoadTimesArray.length > 0) {
      const avgPageLoadTime = Math.round(
        pageLoadTimesArray.reduce((sum, time) => sum + time, 0) / pageLoadTimesArray.length
      );
      const minPageLoadTime = Math.min(...pageLoadTimesArray);
      const maxPageLoadTime = Math.max(...pageLoadTimesArray);

      addMetric('Average Page Load Time', avgPageLoadTime, 'ms');
      addMetric('Min Page Load Time', minPageLoadTime, 'ms');
      addMetric('Max Page Load Time', maxPageLoadTime, 'ms');
      addMetric('Total Page Loads', pageLoadTimesArray.length, '');
    }
  } catch (metricError) {
    console.warn(`Failed to add performance metrics to Allure: ${metricError}`);
  }
}

