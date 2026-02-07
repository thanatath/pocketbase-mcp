import { LogsRepository } from "../repositories/logs.repository.js";
import type { ListLogsRequest } from "../schemas/logs.schema.js";
import type { LogEntry, PaginatedResponse } from "../types/pocketbase.js";

/**
 * Service for logs business logic
 */
export class LogsService {
  private repository: LogsRepository;

  constructor() {
    this.repository = new LogsRepository();
  }

  /**
   * List logs with filtering and pagination
   */
  async listLogs(params: ListLogsRequest): Promise<PaginatedResponse<LogEntry>> {
    const { page, perPage, sort, filter, skipTotal } = params;

    return this.repository.listLogs({
      page,
      perPage,
      sort,
      filter,
      skipTotal,
    });
  }
}

