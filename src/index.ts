#!/usr/bin/env node

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";

// Import handlers
import { AuthHandler } from "./handlers/auth.handler.js";
import { CollectionsHandler } from "./handlers/collections.handler.js";
import { RecordsHandler } from "./handlers/records.handler.js";
import { LogsHandler } from "./handlers/logs.handler.js";

// Import tool definitions
import { toolDefinitions } from "./tools/registry.js";

/**
 * Main MCP server for Pocketbase
 */
class PocketbaseMCPServer {
  private server: Server;
  private authHandler: AuthHandler;
  private collectionsHandler: CollectionsHandler;
  private recordsHandler: RecordsHandler;
  private logsHandler: LogsHandler;

  constructor() {
    this.server = new Server(
      {
        name: "pocketbase-mcp",
        version: "1.0.0",
      },
      {
        capabilities: {
          tools: {},
        },
      }
    );

    // Initialize handlers
    this.authHandler = new AuthHandler();
    this.collectionsHandler = new CollectionsHandler();
    this.recordsHandler = new RecordsHandler();
    this.logsHandler = new LogsHandler();

    this.setupHandlers();
  }

  /**
   * Setup MCP request handlers
   */
  private setupHandlers(): void {
    // List available tools
    this.server.setRequestHandler(ListToolsRequestSchema, async () => ({
      tools: toolDefinitions,
    }));

    // Handle tool calls
    this.server.setRequestHandler(CallToolRequestSchema, async (request) => {
      const { name, arguments: args } = request.params;

      let result;
      switch (name) {
        case "pocketbase_auth":
          result = await this.authHandler.handleAuth(args);
          break;

        case "pocketbase_list_collections":
          result = await this.collectionsHandler.handleListCollections(args);
          break;

        case "pocketbase_list_records":
          result = await this.recordsHandler.handleListRecords(args);
          break;

        case "pocketbase_get_record":
          result = await this.recordsHandler.handleGetRecord(args);
          break;

        case "pocketbase_create_record":
          result = await this.recordsHandler.handleCreateRecord(args);
          break;

        case "pocketbase_update_record":
          result = await this.recordsHandler.handleUpdateRecord(args);
          break;

        case "pocketbase_delete_record":
          result = await this.recordsHandler.handleDeleteRecord(args);
          break;

        case "pocketbase_list_logs":
          result = await this.logsHandler.handleListLogs(args);
          break;

        default:
          throw new Error(`Unknown tool: ${name}`);
      }

      return result;
    });
  }

  /**
   * Start the MCP server
   */
  async start(): Promise<void> {
    const transport = new StdioServerTransport();
    await this.server.connect(transport);
    console.error("Pocketbase MCP server running on stdio");
  }
}

/**
 * Main entry point
 */
async function main() {
  const server = new PocketbaseMCPServer();
  await server.start();
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});

