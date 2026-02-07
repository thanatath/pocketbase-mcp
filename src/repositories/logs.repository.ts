import { BaseRepository } from "./base.repository.js";
import type { LogEntry, PaginatedResponse, QueryOptions } from "../types/pocketbase.js";

/**
 * Repository for logs operations
 */
export class LogsRepository extends BaseRepository {
  /**
   * List logs with filtering and pagination
   */
  async listLogs(options?: QueryOptions): Promise<PaginatedResponse<LogEntry>> {
    return this.list<LogEntry>("/api/logs", options);
  }
}

