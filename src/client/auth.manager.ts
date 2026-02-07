import { getConfig } from "../config/env.js";
import { AuthenticationError } from "../utils/errors.js";
import type { AuthResponse } from "../types/pocketbase.js";

/**
 * Manages authentication tokens with caching and auto-refresh
 */
export class AuthManager {
  private static instance: AuthManager;
  private cachedToken: string | null = null;

  private constructor() {}

  /**
   * Get singleton instance
   */
  static getInstance(): AuthManager {
    if (!AuthManager.instance) {
      AuthManager.instance = new AuthManager();
    }
    return AuthManager.instance;
  }

  /**
   * Get authentication token (from cache or authenticate)
   */
  async getToken(pocketbaseUrl?: string): Promise<string> {
    // Return cached token if available
    if (this.cachedToken) {
      return this.cachedToken;
    }

    // Otherwise, authenticate
    return this.authenticate(pocketbaseUrl);
  }

  /**
   * Authenticate with Pocketbase and cache token
   */
  async authenticate(pocketbaseUrl?: string): Promise<string> {
    const config = getConfig();
    const url = pocketbaseUrl || config.pocketbase.url;
    const { identity, password } = config.pocketbase;

    const authUrl = `${url}/api/collections/_superusers/auth-with-password`;

    try {
      const response = await fetch(authUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identity, password }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new AuthenticationError(
          `Authentication failed: ${response.status} ${response.statusText}`,
          errorText
        );
      }

      const data: AuthResponse = await response.json();
      this.cachedToken = data.token;
      return this.cachedToken;
    } catch (error) {
      if (error instanceof AuthenticationError) {
        throw error;
      }
      throw new AuthenticationError(
        "Failed to authenticate with Pocketbase",
        error instanceof Error ? error.message : String(error)
      );
    }
  }

  /**
   * Clear cached token (force re-authentication on next request)
   */
  clearToken(): void {
    this.cachedToken = null;
  }

  /**
   * Check if token is cached
   */
  hasToken(): boolean {
    return this.cachedToken !== null;
  }

  /**
   * Refresh token (clear cache and re-authenticate)
   */
  async refreshToken(pocketbaseUrl?: string): Promise<string> {
    this.clearToken();
    return this.authenticate(pocketbaseUrl);
  }
}

