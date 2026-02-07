import type { MCPResponse, SuccessResponse, ErrorResponse } from "../types/mcp.js";

/**
 * Format success response for MCP
 */
export function formatSuccessResponse<T = any>(
  data: T,
  message?: string
): MCPResponse {
  const response: SuccessResponse<T> = {
    success: true,
    ...data,
  };

  if (message) {
    response.message = message;
  }

  return {
    content: [
      {
        type: "text",
        text: JSON.stringify(response, null, 2),
      },
    ],
  };
}

/**
 * Format error response for MCP
 */
export function formatErrorResponse(
  error: Error | string,
  details?: any
): MCPResponse {
  const errorMessage = error instanceof Error ? error.message : error;

  const response: ErrorResponse = {
    success: false,
    error: errorMessage,
  };

  if (details) {
    response.details = details;
  }

  return {
    content: [
      {
        type: "text",
        text: JSON.stringify(response, null, 2),
      },
    ],
    isError: true,
  };
}

/**
 * Format paginated response
 */
export function formatPaginatedResponse<T>(data: {
  items: T[];
  page: number;
  perPage: number;
  totalItems: number;
  totalPages: number;
}): MCPResponse {
  return formatSuccessResponse({
    items: data.items,
    page: data.page,
    perPage: data.perPage,
    totalItems: data.totalItems,
    totalPages: data.totalPages,
  });
}

/**
 * Format single item response
 */
export function formatItemResponse<T>(item: T, itemName: string = "record"): MCPResponse {
  return formatSuccessResponse({
    [itemName]: item,
  });
}

/**
 * Format delete response
 */
export function formatDeleteResponse(id: string, itemName: string = "Record"): MCPResponse {
  return formatSuccessResponse(
    {},
    `${itemName} ${id} deleted successfully`
  );
}

