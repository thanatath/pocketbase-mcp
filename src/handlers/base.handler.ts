import { formatSuccessResponse, formatErrorResponse } from "../utils/response.js";
import { PocketbaseError } from "../utils/errors.js";
import type { MCPResponse } from "../types/mcp.js";

/**
 * Base handler with common error handling
 */
export abstract class BaseHandler {
  /**
   * Wrap handler function with error handling
   */
  protected async withErrorHandling<T>(
    fn: () => Promise<T>
  ): Promise<MCPResponse> {
    try {
      const result = await fn();
      return formatSuccessResponse(result);
    } catch (error) {
      return this.handleError(error);
    }
  }

  /**
   * Handle errors and format error response
   */
  protected handleError(error: unknown): MCPResponse {
    if (error instanceof PocketbaseError) {
      return formatErrorResponse(error.message, {
        statusCode: error.statusCode,
        details: error.details,
      });
    }

    if (error instanceof Error) {
      return formatErrorResponse(error.message);
    }

    return formatErrorResponse("Unknown error occurred", error);
  }

  /**
   * Format success response
   */
  protected success<T>(data: T, message?: string): MCPResponse {
    return formatSuccessResponse(data, message);
  }

  /**
   * Format error response
   */
  protected error(error: Error | string, details?: any): MCPResponse {
    return formatErrorResponse(error, details);
  }
}

