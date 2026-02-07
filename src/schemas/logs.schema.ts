import { z } from "zod";

/**
 * Schema for list logs request
 */
export const ListLogsRequestSchema = z.object({
  pocketbaseUrl: z
    .string()
    .optional()
    .describe("Pocketbase instance URL (optional if POCKETBASE_URL env is set)"),
  token: z
    .string()
    .optional()
    .describe("Authentication token (optional - will auto-authenticate if not provided)"),
  page: z.number().optional().default(1).describe("Page number (default: 1)"),
  perPage: z
    .number()
    .optional()
    .default(50)
    .describe("Items per page (default: 50, max: 500)"),
  sort: z
    .string()
    .optional()
    .describe("Sort field(s), prefix with - for descending (e.g., '-%40rowid', '-created')"),
  filter: z
    .string()
    .optional()
    .describe('Filter expression (e.g., \'(data.auth!="_superusers")&&(message ~ "pass")\')'),
  skipTotal: z
    .number()
    .optional()
    .default(1)
    .describe("Skip total count for better performance (default: 1)"),
});

export type ListLogsRequest = z.infer<typeof ListLogsRequestSchema>;

