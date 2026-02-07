import { CollectionsRepository } from "../repositories/collections.repository.js";
import type { ListCollectionsRequest } from "../schemas/collections.schema.js";
import type { Collection, PaginatedResponse } from "../types/pocketbase.js";

/**
 * Service for collections business logic
 */
export class CollectionsService {
  private repository: CollectionsRepository;

  constructor() {
    this.repository = new CollectionsRepository();
  }

  /**
   * List all collections
   */
  async listCollections(
    params: ListCollectionsRequest
  ): Promise<PaginatedResponse<Collection>> {
    const { page, perPage, skipTotal } = params;

    return this.repository.listCollections({
      page,
      perPage,
      skipTotal,
    });
  }
}

