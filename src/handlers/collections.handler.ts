import { BaseHandler } from "./base.handler.js";
import { CollectionsService } from "../services/collections.service.js";
import { ListCollectionsRequestSchema } from "../schemas/collections.schema.js";
import type { MCPResponse } from "../types/mcp.js";

/**
 * Handler for collections operations
 */
export class CollectionsHandler extends BaseHandler {
  private service: CollectionsService;

  constructor() {
    super();
    this.service = new CollectionsService();
  }

  /**
   * Handle list collections request
   */
  async handleListCollections(args: unknown): Promise<MCPResponse> {
    return this.withErrorHandling(async () => {
      const params = ListCollectionsRequestSchema.parse(args);
      const result = await this.service.listCollections(params);

      return {
        collections: result.items,
        page: result.page,
        perPage: result.perPage,
        totalItems: result.totalItems,
        totalPages: result.totalPages,
      };
    });
  }
}

