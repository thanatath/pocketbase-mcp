/**
 * Tool definitions registry for MCP
 */

export const toolDefinitions = [
  {
    name: "pocketbase_auth",
    description:
      "Authenticate with Pocketbase using email and password. Returns authentication token and user record. Note: Authentication is handled automatically for other tools, so this is optional.",
    inputSchema: {
      type: "object",
      properties: {
        pocketbaseUrl: {
          type: "string",
          description:
            "Pocketbase instance URL. Optional if POCKETBASE_URL environment variable is set.",
        },
        identity: {
          type: "string",
          description:
            "User email address. Optional if POCKETBASE_IDENTITY environment variable is set.",
        },
        password: {
          type: "string",
          description:
            "User password. Optional if POCKETBASE_PASSWORD environment variable is set.",
        },
      },
      required: [],
    },
  },
  {
    name: "pocketbase_list_collections",
    description:
      "List all collections from Pocketbase. Authentication is handled automatically.",
    inputSchema: {
      type: "object",
      properties: {
        pocketbaseUrl: {
          type: "string",
          description:
            "Pocketbase instance URL. Optional if POCKETBASE_URL environment variable is set.",
        },
        token: {
          type: "string",
          description:
            "Authentication token (optional - will auto-authenticate if not provided)",
        },
        page: {
          type: "number",
          description: "Page number (default: 1)",
        },
        perPage: {
          type: "number",
          description: "Items per page (default: 500)",
        },
        skipTotal: {
          type: "number",
          description: "Skip total count for better performance (default: 1)",
        },
      },
      required: [],
    },
  },
  {
    name: "pocketbase_list_records",
    description:
      "List/view records from a collection with filtering, sorting, and pagination support. Authentication is handled automatically.",
    inputSchema: {
      type: "object",
      properties: {
        pocketbaseUrl: {
          type: "string",
          description:
            "Pocketbase instance URL. Optional if POCKETBASE_URL environment variable is set.",
        },
        token: {
          type: "string",
          description:
            "Authentication token (optional - will auto-authenticate if not provided)",
        },
        collection: {
          type: "string",
          description: "Collection name to list records from",
        },
        page: {
          type: "number",
          description: "Page number (default: 1)",
        },
        perPage: {
          type: "number",
          description: "Items per page (default: 30, max: 500)",
        },
        sort: {
          type: "string",
          description:
            "Sort field(s), prefix with - for descending (e.g., '-created,name')",
        },
        filter: {
          type: "string",
          description:
            'Filter expression (e.g., \'status="active" && created>="2024-01-01"\')',
        },
        expand: {
          type: "string",
          description: "Relation fields to expand (e.g., 'user,category')",
        },
        fields: {
          type: "string",
          description: "Comma-separated fields to return (e.g., 'id,name,email')",
        },
        skipTotal: {
          type: "number",
          description: "Skip total count for better performance (default: 0)",
        },
      },
      required: ["collection"],
    },
  },
  {
    name: "pocketbase_get_record",
    description:
      "Get a single record by ID from a collection. Authentication is handled automatically.",
    inputSchema: {
      type: "object",
      properties: {
        pocketbaseUrl: {
          type: "string",
          description:
            "Pocketbase instance URL. Optional if POCKETBASE_URL environment variable is set.",
        },
        token: {
          type: "string",
          description:
            "Authentication token (optional - will auto-authenticate if not provided)",
        },
        collection: {
          type: "string",
          description: "Collection name",
        },
        id: {
          type: "string",
          description: "Record ID",
        },
        expand: {
          type: "string",
          description: "Relation fields to expand (e.g., 'user,category')",
        },
        fields: {
          type: "string",
          description: "Comma-separated fields to return (e.g., 'id,name,email')",
        },
      },
      required: ["collection", "id"],
    },
  },
  {
    name: "pocketbase_create_record",
    description:
      "Create a new record in a collection. Authentication is handled automatically.",
    inputSchema: {
      type: "object",
      properties: {
        pocketbaseUrl: {
          type: "string",
          description:
            "Pocketbase instance URL. Optional if POCKETBASE_URL environment variable is set.",
        },
        token: {
          type: "string",
          description:
            "Authentication token (optional - will auto-authenticate if not provided)",
        },
        collection: {
          type: "string",
          description: "Collection name",
        },
        data: {
          type: "object",
          description: "Record data as key-value pairs",
        },
        expand: {
          type: "string",
          description: "Relation fields to expand in response (e.g., 'user,category')",
        },
        fields: {
          type: "string",
          description: "Comma-separated fields to return (e.g., 'id,name,email')",
        },
      },
      required: ["collection", "data"],
    },
  },
  {
    name: "pocketbase_update_record",
    description:
      "Update an existing record in a collection. Authentication is handled automatically.",
    inputSchema: {
      type: "object",
      properties: {
        pocketbaseUrl: {
          type: "string",
          description:
            "Pocketbase instance URL. Optional if POCKETBASE_URL environment variable is set.",
        },
        token: {
          type: "string",
          description:
            "Authentication token (optional - will auto-authenticate if not provided)",
        },
        collection: {
          type: "string",
          description: "Collection name",
        },
        id: {
          type: "string",
          description: "Record ID to update",
        },
        data: {
          type: "object",
          description: "Record data to update as key-value pairs",
        },
        expand: {
          type: "string",
          description: "Relation fields to expand in response (e.g., 'user,category')",
        },
        fields: {
          type: "string",
          description: "Comma-separated fields to return (e.g., 'id,name,email')",
        },
      },
      required: ["collection", "id", "data"],
    },
  },
  {
    name: "pocketbase_delete_record",
    description:
      "Delete a record from a collection. Authentication is handled automatically.",
    inputSchema: {
      type: "object",
      properties: {
        pocketbaseUrl: {
          type: "string",
          description:
            "Pocketbase instance URL. Optional if POCKETBASE_URL environment variable is set.",
        },
        token: {
          type: "string",
          description:
            "Authentication token (optional - will auto-authenticate if not provided)",
        },
        collection: {
          type: "string",
          description: "Collection name",
        },
        id: {
          type: "string",
          description: "Record ID to delete",
        },
      },
      required: ["collection", "id"],
    },
  },
  {
    name: "pocketbase_list_logs",
    description:
      "List/query logs from Pocketbase with filtering, sorting, and pagination support. Authentication is handled automatically.",
    inputSchema: {
      type: "object",
      properties: {
        pocketbaseUrl: {
          type: "string",
          description:
            "Pocketbase instance URL. Optional if POCKETBASE_URL environment variable is set.",
        },
        token: {
          type: "string",
          description:
            "Authentication token (optional - will auto-authenticate if not provided)",
        },
        page: {
          type: "number",
          description: "Page number (default: 1)",
        },
        perPage: {
          type: "number",
          description: "Items per page (default: 50, max: 500)",
        },
        sort: {
          type: "string",
          description:
            "Sort field(s), prefix with - for descending (e.g., '-%40rowid', '-created')",
        },
        filter: {
          type: "string",
          description:
            'Filter expression (e.g., \'(data.auth!="_superusers")&&(message ~ "pass")\')',
        },
        skipTotal: {
          type: "number",
          description: "Skip total count for better performance (default: 1)",
        },
      },
      required: [],
    },
  },
];

