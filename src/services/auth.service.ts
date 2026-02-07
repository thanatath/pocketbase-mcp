import { AuthRepository } from "../repositories/auth.repository.js";
import { getConfig } from "../config/env.js";
import type { AuthRequest } from "../schemas/auth.schema.js";
import type { AuthResponse } from "../types/pocketbase.js";

/**
 * Service for authentication business logic
 */
export class AuthService {
  private repository: AuthRepository;

  constructor() {
    this.repository = new AuthRepository();
  }

  /**
   * Authenticate user
   */
  async authenticate(params: AuthRequest): Promise<AuthResponse> {
    const config = getConfig();

    // Use provided credentials or fall back to environment variables
    const identity = params.identity || config.pocketbase.identity;
    const password = params.password || config.pocketbase.password;

    return this.repository.authenticate(identity, password);
  }
}

