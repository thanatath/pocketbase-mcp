import { BaseHandler } from "./base.handler.js";
import { RecordsService } from "../services/records.service.js";
import {
  ListRecordsRequestSchema,
  GetRecordRequestSchema,
  CreateRecordRequestSchema,
  UpdateRecordRequestSchema,
  DeleteRecordRequestSchema,
} from "../schemas/records.schema.js";
import type { MCPResponse } from "../types/mcp.js";

/**
 * Handler for records operations
 */
export class RecordsHandler extends BaseHandler {
  private service: RecordsService;

  constructor() {
    super();
    this.service = new RecordsService();
  }

  /**
   * Handle list records request
   */
  async handleListRecords(args: unknown): Promise<MCPResponse> {
    return this.withErrorHandling(async () => {
      const params = ListRecordsRequestSchema.parse(args);
      const result = await this.service.listRecords(params);

      return {
        items: result.items,
        page: result.page,
        perPage: result.perPage,
        totalItems: result.totalItems,
        totalPages: result.totalPages,
      };
    });
  }

  /**
   * Handle get record request
   */
  async handleGetRecord(args: unknown): Promise<MCPResponse> {
    return this.withErrorHandling(async () => {
      const params = GetRecordRequestSchema.parse(args);
      const result = await this.service.getRecord(params);

      return {
        record: result,
      };
    });
  }

  /**
   * Handle create record request
   */
  async handleCreateRecord(args: unknown): Promise<MCPResponse> {
    return this.withErrorHandling(async () => {
      const params = CreateRecordRequestSchema.parse(args);
      const result = await this.service.createRecord(params);

      return {
        record: result,
      };
    });
  }

  /**
   * Handle update record request
   */
  async handleUpdateRecord(args: unknown): Promise<MCPResponse> {
    return this.withErrorHandling(async () => {
      const params = UpdateRecordRequestSchema.parse(args);
      const result = await this.service.updateRecord(params);

      return {
        record: result,
      };
    });
  }

  /**
   * Handle delete record request
   */
  async handleDeleteRecord(args: unknown): Promise<MCPResponse> {
    return this.withErrorHandling(async () => {
      const params = DeleteRecordRequestSchema.parse(args);
      const result = await this.service.deleteRecord(params);

      return this.success({}, `Record ${result.id} deleted successfully`);
    });
  }
}

