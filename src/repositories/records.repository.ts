import { BaseRepository } from "./base.repository.js";
import type { Record, PaginatedResponse, QueryOptions } from "../types/pocketbase.js";

/**
 * Repository for records operations
 */
export class RecordsRepository extends BaseRepository {
  /**
   * List records from a collection
   */
  async listRecords(
    collection: string,
    options?: QueryOptions
  ): Promise<PaginatedResponse<Record>> {
    const endpoint = `/api/collections/${collection}/records`;
    return this.list<Record>(endpoint, options);
  }

  /**
   * Get a single record by ID
   */
  async getRecord(
    collection: string,
    id: string,
    options?: QueryOptions
  ): Promise<Record> {
    const endpoint = `/api/collections/${collection}/records/${id}`;
    return this.get<Record>(endpoint, options);
  }

  /**
   * Create a new record
   */
  async createRecord(
    collection: string,
    data: any,
    options?: QueryOptions
  ): Promise<Record> {
    const endpoint = `/api/collections/${collection}/records`;
    return this.create<Record>(endpoint, data, options);
  }

  /**
   * Update an existing record
   */
  async updateRecord(
    collection: string,
    id: string,
    data: any,
    options?: QueryOptions
  ): Promise<Record> {
    const endpoint = `/api/collections/${collection}/records/${id}`;
    return this.update<Record>(endpoint, data, options);
  }

  /**
   * Delete a record
   */
  async deleteRecord(collection: string, id: string): Promise<void> {
    const endpoint = `/api/collections/${collection}/records/${id}`;
    return this.delete(endpoint);
  }
}

