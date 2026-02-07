/**
 * Custom error classes for better error handling
 */

/**
 * Base error class for Pocketbase MCP
 */
export class PocketbaseError extends Error {
  constructor(
    message: string,
    public statusCode?: number,
    public details?: any
  ) {
    super(message);
    this.name = "PocketbaseError";
    Object.setPrototypeOf(this, PocketbaseError.prototype);
  }
}

/**
 * Authentication error
 */
export class AuthenticationError extends PocketbaseError {
  constructor(message: string = "Authentication failed", details?: any) {
    super(message, 401, details);
    this.name = "AuthenticationError";
    Object.setPrototypeOf(this, AuthenticationError.prototype);
  }
}

/**
 * Validation error
 */
export class ValidationError extends PocketbaseError {
  constructor(message: string = "Validation failed", details?: any) {
    super(message, 400, details);
    this.name = "ValidationError";
    Object.setPrototypeOf(this, ValidationError.prototype);
  }
}

/**
 * Not found error
 */
export class NotFoundError extends PocketbaseError {
  constructor(message: string = "Resource not found", details?: any) {
    super(message, 404, details);
    this.name = "NotFoundError";
    Object.setPrototypeOf(this, NotFoundError.prototype);
  }
}

/**
 * Configuration error
 */
export class ConfigurationError extends PocketbaseError {
  constructor(message: string = "Configuration error", details?: any) {
    super(message, 500, details);
    this.name = "ConfigurationError";
    Object.setPrototypeOf(this, ConfigurationError.prototype);
  }
}

/**
 * Network error
 */
export class NetworkError extends PocketbaseError {
  constructor(message: string = "Network error", details?: any) {
    super(message, 503, details);
    this.name = "NetworkError";
    Object.setPrototypeOf(this, NetworkError.prototype);
  }
}

/**
 * Parse HTTP error response and create appropriate error
 */
export function parseHttpError(
  status: number,
  statusText: string,
  body?: string
): PocketbaseError {
  const message = `HTTP ${status} ${statusText}${body ? ` - ${body}` : ""}`;

  switch (status) {
    case 401:
      return new AuthenticationError(message, body);
    case 404:
      return new NotFoundError(message, body);
    case 400:
      return new ValidationError(message, body);
    default:
      return new PocketbaseError(message, status, body);
  }
}

