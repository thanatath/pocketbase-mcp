import { z } from "zod";

/**
 * Base schema with common fields
 */
const BaseRecordSchema = z.object({
  pocketbaseUrl: z
    .string()
    .optional()
    .describe("Pocketbase instance URL (optional if POCKETBASE_URL env is set)"),
  token: z
    .string()
    .optional()
    .describe("Authentication token (optional - will auto-authenticate if not provided)"),
  collection: z.string().describe("Collection name"),
});

/**
 * Schema for list records request
 */
export const ListRecordsRequestSchema = BaseRecordSchema.extend({
  page: z.number().optional().default(1).describe("Page number (default: 1)"),
  perPage: z.number().optional().default(30).describe("Items per page (default: 30, max: 500)"),
  sort: z
    .string()
    .optional()
    .describe("Sort field(s), prefix with - for descending (e.g., '-created,name')"),
  filter: z
    .string()
    .optional()
    .describe('Filter expression (e.g., \'status="active" && created>="2024-01-01"\')'),
  expand: z
    .string()
    .optional()
    .describe("Relation fields to expand (e.g., 'user,category')"),
  fields: z
    .string()
    .optional()
    .describe("Comma-separated fields to return (e.g., 'id,name,email')"),
  skipTotal: z
    .number()
    .optional()
    .default(0)
    .describe("Skip total count for better performance (default: 0)"),
});

/**
 * Schema for get record request
 */
export const GetRecordRequestSchema = BaseRecordSchema.extend({
  id: z.string().describe("Record ID"),
  expand: z
    .string()
    .optional()
    .describe("Relation fields to expand (e.g., 'user,category')"),
  fields: z
    .string()
    .optional()
    .describe("Comma-separated fields to return (e.g., 'id,name,email')"),
});

/**
 * Schema for create record request
 */
export const CreateRecordRequestSchema = BaseRecordSchema.extend({
  data: z.record(z.string(), z.any()).describe("Record data as key-value pairs"),
  expand: z
    .string()
    .optional()
    .describe("Relation fields to expand in response (e.g., 'user,category')"),
  fields: z
    .string()
    .optional()
    .describe("Comma-separated fields to return (e.g., 'id,name,email')"),
});

/**
 * Schema for update record request
 */
export const UpdateRecordRequestSchema = BaseRecordSchema.extend({
  id: z.string().describe("Record ID to update"),
  data: z.record(z.string(), z.any()).describe("Record data to update as key-value pairs"),
  expand: z
    .string()
    .optional()
    .describe("Relation fields to expand in response (e.g., 'user,category')"),
  fields: z
    .string()
    .optional()
    .describe("Comma-separated fields to return (e.g., 'id,name,email')"),
});

/**
 * Schema for delete record request
 */
export const DeleteRecordRequestSchema = BaseRecordSchema.extend({
  id: z.string().describe("Record ID to delete"),
});

export type ListRecordsRequest = z.infer<typeof ListRecordsRequestSchema>;
export type GetRecordRequest = z.infer<typeof GetRecordRequestSchema>;
export type CreateRecordRequest = z.infer<typeof CreateRecordRequestSchema>;
export type UpdateRecordRequest = z.infer<typeof UpdateRecordRequestSchema>;
export type DeleteRecordRequest = z.infer<typeof DeleteRecordRequestSchema>;

