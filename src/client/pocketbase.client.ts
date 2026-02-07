import { AuthManager } from "./auth.manager.js";
import { getConfig } from "../config/env.js";
import { parseHttpError, NetworkError } from "../utils/errors.js";
import type { RequestOptions } from "../types/pocketbase.js";

/**
 * HTTP client for Pocketbase API with automatic authentication and retry
 */
export class PocketbaseClient {
  private static instance: PocketbaseClient;
  private authManager: AuthManager;
  private baseUrl: string;

  private constructor() {
    this.authManager = AuthManager.getInstance();
    const config = getConfig();
    this.baseUrl = config.pocketbase.url;
  }

  /**
   * Get singleton instance
   */
  static getInstance(): PocketbaseClient {
    if (!PocketbaseClient.instance) {
      PocketbaseClient.instance = new PocketbaseClient();
    }
    return PocketbaseClient.instance;
  }

  /**
   * Make HTTP request with automatic authentication and retry on 401
   */
  async request<T = any>(
    endpoint: string,
    options: RequestOptions,
    providedToken?: string
  ): Promise<T> {
    // Get token (provided or from auth manager)
    const token = providedToken || (await this.authManager.getToken());

    // Build full URL
    const url = endpoint.startsWith("http")
      ? endpoint
      : `${this.baseUrl}${endpoint}`;

    // Make request
    const response = await this.fetchWithToken(url, options, token);

    // If 401 and no provided token, retry with fresh token
    if (response.status === 401 && !providedToken) {
      const freshToken = await this.authManager.refreshToken();
      const retryResponse = await this.fetchWithToken(url, options, freshToken);
      return this.parseResponse<T>(retryResponse);
    }

    return this.parseResponse<T>(response);
  }

  /**
   * Fetch with token in Authorization header
   */
  private async fetchWithToken(
    url: string,
    options: RequestOptions,
    token: string
  ): Promise<Response> {
    try {
      return await fetch(url, {
        ...options,
        headers: {
          ...options.headers,
          Authorization: token,
          "Content-Type": "application/json",
        },
      });
    } catch (error) {
      throw new NetworkError(
        "Network request failed",
        error instanceof Error ? error.message : String(error)
      );
    }
  }

  /**
   * Parse response and handle errors
   */
  private async parseResponse<T>(response: Response): Promise<T> {
    if (!response.ok) {
      const errorText = await response.text();
      throw parseHttpError(response.status, response.statusText, errorText);
    }

    // Handle empty responses (e.g., DELETE)
    const contentType = response.headers.get("content-type");
    if (!contentType || !contentType.includes("application/json")) {
      return {} as T;
    }

    return response.json();
  }

  /**
   * Build URL with query parameters
   */
  buildUrl(path: string, params?: Record<string, any>): string {
    if (!params || Object.keys(params).length === 0) {
      return path;
    }

    const searchParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        searchParams.append(key, String(value));
      }
    });

    const queryString = searchParams.toString();
    return queryString ? `${path}?${queryString}` : path;
  }

  /**
   * Get base URL
   */
  getBaseUrl(): string {
    return this.baseUrl;
  }
}

