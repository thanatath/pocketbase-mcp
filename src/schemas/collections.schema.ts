import { z } from "zod";

/**
 * Schema for list collections request
 */
export const ListCollectionsRequestSchema = z.object({
  pocketbaseUrl: z
    .string()
    .optional()
    .describe("Pocketbase instance URL (optional if POCKETBASE_URL env is set)"),
  token: z
    .string()
    .optional()
    .describe("Authentication token (optional - will auto-authenticate if not provided)"),
  page: z.number().optional().default(1).describe("Page number (default: 1)"),
  perPage: z.number().optional().default(500).describe("Items per page (default: 500)"),
  skipTotal: z
    .number()
    .optional()
    .default(1)
    .describe("Skip total count (default: 1)"),
});

export type ListCollectionsRequest = z.infer<typeof ListCollectionsRequestSchema>;

