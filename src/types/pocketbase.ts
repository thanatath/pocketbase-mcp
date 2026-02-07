/**
 * Pocketbase API types
 */

/**
 * Authentication response from Pocketbase
 */
export interface AuthResponse {
  token: string;
  record: {
    id: string;
    email: string;
    [key: string]: any;
  };
}

/**
 * Paginated response from Pocketbase
 */
export interface PaginatedResponse<T> {
  items: T[];
  page: number;
  perPage: number;
  totalItems: number;
  totalPages: number;
}

/**
 * Collection schema
 */
export interface Collection {
  id: string;
  name: string;
  type: string;
  system: boolean;
  schema: any[];
  indexes: string[];
  listRule: string | null;
  viewRule: string | null;
  createRule: string | null;
  updateRule: string | null;
  deleteRule: string | null;
  created: string;
  updated: string;
  [key: string]: any;
}

/**
 * Record from any collection
 */
export interface Record {
  id: string;
  created: string;
  updated: string;
  [key: string]: any;
}

/**
 * Log entry
 */
export interface LogEntry {
  id: string;
  created: string;
  data: {
    auth?: string;
    details?: string;
    error?: string;
    execTime?: number;
    method?: string;
    referer?: string;
    remoteIP?: string;
    status?: number;
    type?: string;
    url?: string;
    userAgent?: string;
    userIP?: string;
    [key: string]: any;
  };
  message: string;
  level: number;
}

/**
 * Query options for listing records
 */
export interface QueryOptions {
  page?: number;
  perPage?: number;
  sort?: string;
  filter?: string;
  expand?: string;
  fields?: string;
  skipTotal?: number;
}

/**
 * HTTP request options
 */
export interface RequestOptions {
  method: "GET" | "POST" | "PATCH" | "DELETE";
  headers?: { [key: string]: string };
  body?: string;
}

