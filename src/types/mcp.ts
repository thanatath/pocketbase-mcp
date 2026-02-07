/**
 * MCP-related types
 */

/**
 * MCP tool response content
 */
export interface MCPContent {
  type: "text";
  text: string;
}

/**
 * MCP tool response (matches MCP SDK CallToolResult)
 */
export interface MCPResponse {
  content: MCPContent[];
  isError?: boolean;
  [key: string]: unknown;
}

/**
 * Success response wrapper
 */
export interface SuccessResponse<T = any> {
  success: true;
  data?: T;
  message?: string;
  [key: string]: any;
}

/**
 * Error response wrapper
 */
export interface ErrorResponse {
  success: false;
  error: string;
  details?: any;
}

/**
 * Generic response type
 */
export type ApiResponse<T = any> = SuccessResponse<T> | ErrorResponse;

