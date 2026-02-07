import { BaseHandler } from "./base.handler.js";
import { LogsService } from "../services/logs.service.js";
import { ListLogsRequestSchema } from "../schemas/logs.schema.js";
import type { MCPResponse } from "../types/mcp.js";

/**
 * Handler for logs operations
 */
export class LogsHandler extends BaseHandler {
  private service: LogsService;

  constructor() {
    super();
    this.service = new LogsService();
  }

  /**
   * Handle list logs request
   */
  async handleListLogs(args: unknown): Promise<MCPResponse> {
    return this.withErrorHandling(async () => {
      const params = ListLogsRequestSchema.parse(args);
      const result = await this.service.listLogs(params);

      return {
        items: result.items,
        page: result.page,
        perPage: result.perPage,
        totalItems: result.totalItems,
        totalPages: result.totalPages,
      };
    });
  }
}

