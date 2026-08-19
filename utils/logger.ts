/**
 * Minimal, dependency-free logger.
 * Kept intentionally simple — this is a test framework, not a production service.
 */
type LogLevel = 'INFO' | 'WARN' | 'ERROR' | 'DEBUG';

function timestamp(): string {
  return new Date().toISOString();
}

function log(level: LogLevel, message: string, meta?: unknown): void {
  const prefix = `[${timestamp()}] [${level}]`;
  if (meta !== undefined) {
    console.log(prefix, message, meta);
  } else {
    console.log(prefix, message);
  }
}

export const logger = {
  info: (message: string, meta?: unknown) => log('INFO', message, meta),
  warn: (message: string, meta?: unknown) => log('WARN', message, meta),
  error: (message: string, meta?: unknown) => log('ERROR', message, meta),
  debug: (message: string, meta?: unknown) => log('DEBUG', message, meta),
};

export default logger;
