import { PocketbaseClient } from "../client/pocketbase.client.js";
import type { QueryOptions, PaginatedResponse } from "../types/pocketbase.js";

/**
 * Base repository with common CRUD operations
 */
export abstract class BaseRepository {
  protected client: PocketbaseClient;

  constructor() {
    this.client = PocketbaseClient.getInstance();
  }

  /**
   * Build URL with query parameters
   */
  protected buildUrl(path: string, options?: QueryOptions): string {
    return this.client.buildUrl(path, options);
  }

  /**
   * Build query parameters from options
   */
  protected buildQueryParams(options?: QueryOptions): Record<string, any> {
    if (!options) return {};

    const params: Record<string, any> = {};

    if (options.page !== undefined) params.page = options.page;
    if (options.perPage !== undefined) params.perPage = options.perPage;
    if (options.sort) params.sort = options.sort;
    if (options.filter) params.filter = options.filter;
    if (options.expand) params.expand = options.expand;
    if (options.fields) params.fields = options.fields;
    if (options.skipTotal !== undefined) params.skipTotal = options.skipTotal;

    return params;
  }

  /**
   * Generic list method for paginated endpoints
   */
  protected async list<T>(
    endpoint: string,
    options?: QueryOptions
  ): Promise<PaginatedResponse<T>> {
    const params = this.buildQueryParams(options);
    const url = this.buildUrl(endpoint, params);

    return this.client.request<PaginatedResponse<T>>(url, {
      method: "GET",
    });
  }

  /**
   * Generic get method for single item endpoints
   */
  protected async get<T>(endpoint: string, options?: QueryOptions): Promise<T> {
    const params = this.buildQueryParams(options);
    const url = this.buildUrl(endpoint, params);

    return this.client.request<T>(url, {
      method: "GET",
    });
  }

  /**
   * Generic create method
   */
  protected async create<T>(endpoint: string, data: any, options?: QueryOptions): Promise<T> {
    const params = this.buildQueryParams(options);
    const url = this.buildUrl(endpoint, params);

    return this.client.request<T>(url, {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  /**
   * Generic update method
   */
  protected async update<T>(endpoint: string, data: any, options?: QueryOptions): Promise<T> {
    const params = this.buildQueryParams(options);
    const url = this.buildUrl(endpoint, params);

    return this.client.request<T>(url, {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  }

  /**
   * Generic delete method
   */
  protected async delete(endpoint: string): Promise<void> {
    return this.client.request<void>(endpoint, {
      method: "DELETE",
    });
  }
}

