import { z } from "zod";

/**
 * Schema for authentication request
 */
export const AuthRequestSchema = z.object({
  pocketbaseUrl: z
    .string()
    .optional()
    .describe("Pocketbase instance URL (optional if POCKETBASE_URL env is set)"),
  identity: z
    .string()
    .optional()
    .describe("User email address (optional if POCKETBASE_IDENTITY env is set)"),
  password: z
    .string()
    .optional()
    .describe("User password (optional if POCKETBASE_PASSWORD env is set)"),
});

export type AuthRequest = z.infer<typeof AuthRequestSchema>;

