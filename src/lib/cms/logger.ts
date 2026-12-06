/**
 * INFIKOR CMS Structured Server-Side Logger & Diagnostics Buffer
 * 
 * Provides structured request logging and an in-memory buffer for development
 * diagnostics without exposing sensitive credentials, tokens, or headers.
 */

export interface CmsLogEntry {
  id: string;
  timestamp: string;
  endpoint: string;
  method: string;
  params?: Record<string, string>;
  status: number;
  durationMs: number;
  source: 'network' | 'cache' | 'fixture' | 'error';
  success: boolean;
  error?: string | null;
}

export interface CmsLogStats {
  totalRequests: number;
  successfulRequests: number;
  failedRequests: number;
  averageDurationMs: number;
  lastSuccessfulTimestamp: string | null;
  lastErrorTimestamp: string | null;
  lastError: string | null;
}

const MAX_LOG_BUFFER_SIZE = 100;
const logBuffer: CmsLogEntry[] = [];

/**
 * Record a CMS API request in structured log and in-memory buffer
 */
export function logCmsRequest(entry: CmsLogEntry): void {
  // Sanitize endpoint to avoid leaking sensitive queries
  const sanitizedEntry: CmsLogEntry = {
    ...entry,
    endpoint: entry.endpoint.replace(/[?&](api_key|token|secret|password)=[^&]*/gi, ''),
  };

  // Add to in-memory circular buffer
  logBuffer.unshift(sanitizedEntry);
  if (logBuffer.length > MAX_LOG_BUFFER_SIZE) {
    logBuffer.pop();
  }

  // Structured console log for development and server monitoring
  const isDev = process.env.NODE_ENV !== 'production';
  const statusLabel = entry.success ? `${entry.status} OK` : `FAIL ${entry.status}`;
  const cacheLabel = entry.source.toUpperCase();
  const paramsStr = entry.params && Object.keys(entry.params).length > 0
    ? `?${new URLSearchParams(entry.params).toString()}`
    : '';

  const logMessage = `[CMS-API] [${entry.method}] ${sanitizedEntry.endpoint}${paramsStr} -> ${statusLabel} (${entry.durationMs}ms) [${cacheLabel}] [id: ${entry.id}]`;

  if (entry.success) {
    if (isDev) {
      console.log(logMessage);
    }
  } else {
    console.error(`${logMessage} - Error: ${entry.error || 'Unknown error'}`);
  }
}

/**
 * Retrieve recent log entries for diagnostics inspection
 */
export function getCmsLogs(limit = 50): CmsLogEntry[] {
  return logBuffer.slice(0, Math.min(limit, logBuffer.length));
}

/**
 * Get aggregated statistics for recent requests
 */
export function getCmsLogStats(): CmsLogStats {
  if (logBuffer.length === 0) {
    return {
      totalRequests: 0,
      successfulRequests: 0,
      failedRequests: 0,
      averageDurationMs: 0,
      lastSuccessfulTimestamp: null,
      lastErrorTimestamp: null,
      lastError: null,
    };
  }

  let totalDuration = 0;
  let successes = 0;
  let failures = 0;
  let lastSuccess: string | null = null;
  let lastErrTime: string | null = null;
  let lastErrMessage: string | null = null;

  for (const entry of logBuffer) {
    totalDuration += entry.durationMs;
    if (entry.success) {
      successes++;
      if (!lastSuccess) lastSuccess = entry.timestamp;
    } else {
      failures++;
      if (!lastErrTime) {
        lastErrTime = entry.timestamp;
        lastErrMessage = entry.error || `HTTP ${entry.status}`;
      }
    }
  }

  return {
    totalRequests: logBuffer.length,
    successfulRequests: successes,
    failedRequests: failures,
    averageDurationMs: Math.round(totalDuration / logBuffer.length),
    lastSuccessfulTimestamp: lastSuccess,
    lastErrorTimestamp: lastErrTime,
    lastError: lastErrMessage,
  };
}

/**
 * Reset buffer (primarily for testing)
 */
export function clearCmsLogs(): void {
  logBuffer.length = 0;
}
