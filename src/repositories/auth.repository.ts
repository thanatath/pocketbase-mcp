import { BaseRepository } from "./base.repository.js";
import type { AuthResponse } from "../types/pocketbase.js";

/**
 * Repository for authentication operations
 */
export class AuthRepository extends BaseRepository {
  /**
   * Authenticate with email and password
   */
  async authenticate(identity: string, password: string): Promise<AuthResponse> {
    const endpoint = "/api/collections/_superusers/auth-with-password";

    return this.client.request<AuthResponse>(endpoint, {
      method: "POST",
      body: JSON.stringify({ identity, password }),
    });
  }
}

