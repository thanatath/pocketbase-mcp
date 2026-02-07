import { RecordsRepository } from "../repositories/records.repository.js";
import type {
  ListRecordsRequest,
  GetRecordRequest,
  CreateRecordRequest,
  UpdateRecordRequest,
  DeleteRecordRequest,
} from "../schemas/records.schema.js";
import type { Record, PaginatedResponse } from "../types/pocketbase.js";

/**
 * Service for records business logic
 */
export class RecordsService {
  private repository: RecordsRepository;

  constructor() {
    this.repository = new RecordsRepository();
  }

  /**
   * List records from a collection
   */
  async listRecords(params: ListRecordsRequest): Promise<PaginatedResponse<Record>> {
    const { collection, page, perPage, sort, filter, expand, fields, skipTotal } = params;

    return this.repository.listRecords(collection, {
      page,
      perPage,
      sort,
      filter,
      expand,
      fields,
      skipTotal,
    });
  }

  /**
   * Get a single record
   */
  async getRecord(params: GetRecordRequest): Promise<Record> {
    const { collection, id, expand, fields } = params;

    return this.repository.getRecord(collection, id, {
      expand,
      fields,
    });
  }

  /**
   * Create a new record
   */
  async createRecord(params: CreateRecordRequest): Promise<Record> {
    const { collection, data, expand, fields } = params;

    return this.repository.createRecord(collection, data, {
      expand,
      fields,
    });
  }

  /**
   * Update an existing record
   */
  async updateRecord(params: UpdateRecordRequest): Promise<Record> {
    const { collection, id, data, expand, fields } = params;

    return this.repository.updateRecord(collection, id, data, {
      expand,
      fields,
    });
  }

  /**
   * Delete a record
   */
  async deleteRecord(params: DeleteRecordRequest): Promise<{ id: string }> {
    const { collection, id } = params;

    await this.repository.deleteRecord(collection, id);

    return { id };
  }
}

