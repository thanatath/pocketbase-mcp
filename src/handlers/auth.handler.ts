import { BaseHandler } from "./base.handler.js";
import { AuthService } from "../services/auth.service.js";
import { AuthRequestSchema } from "../schemas/auth.schema.js";
import type { MCPResponse } from "../types/mcp.js";

/**
 * Handler for authentication operations
 */
export class AuthHandler extends BaseHandler {
  private service: AuthService;

  constructor() {
    super();
    this.service = new AuthService();
  }

  /**
   * Handle authentication request
   */
  async handleAuth(args: unknown): Promise<MCPResponse> {
    return this.withErrorHandling(async () => {
      const params = AuthRequestSchema.parse(args);
      const result = await this.service.authenticate(params);

      return {
        token: result.token,
        record: result.record,
      };
    });
  }
}

