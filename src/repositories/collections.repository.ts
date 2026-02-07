import { BaseRepository } from "./base.repository.js";
import type { Collection, PaginatedResponse, QueryOptions } from "../types/pocketbase.js";

/**
 * Repository for collections operations
 */
export class CollectionsRepository extends BaseRepository {
  /**
   * List all collections
   */
  async listCollections(options?: QueryOptions): Promise<PaginatedResponse<Collection>> {
    return this.list<Collection>("/api/collections", options);
  }
}

