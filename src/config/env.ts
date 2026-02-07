import dotenv from "dotenv";

// Load environment variables
dotenv.config();

/**
 * Configuration interface
 */
export interface Config {
  pocketbase: {
    url: string;
    identity: string;
    password: string;
  };
}

/**
 * Get configuration from environment variables
 */
export function getConfig(): Config {
  const url = process.env.POCKETBASE_URL;
  const identity = process.env.POCKETBASE_IDENTITY;
  const password = process.env.POCKETBASE_PASSWORD;

  if (!url) {
    throw new Error(
      "POCKETBASE_URL environment variable is required. Please set it in your .env file or MCP client configuration."
    );
  }

  if (!identity) {
    throw new Error(
      "POCKETBASE_IDENTITY environment variable is required. Please set it in your .env file or MCP client configuration."
    );
  }

  if (!password) {
    throw new Error(
      "POCKETBASE_PASSWORD environment variable is required. Please set it in your .env file or MCP client configuration."
    );
  }

  return {
    pocketbase: {
      url: url.replace(/\/$/, ""), // Remove trailing slash
      identity,
      password,
    },
  };
}

/**
 * Validate configuration without throwing
 */
export function validateConfig(): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (!process.env.POCKETBASE_URL) {
    errors.push("POCKETBASE_URL is not set");
  }

  if (!process.env.POCKETBASE_IDENTITY) {
    errors.push("POCKETBASE_IDENTITY is not set");
  }

  if (!process.env.POCKETBASE_PASSWORD) {
    errors.push("POCKETBASE_PASSWORD is not set");
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

