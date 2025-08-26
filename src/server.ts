// MCP Server entry point - initializes and starts the Model Context Protocol server
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { McpServerAdapter } from "./adapters/mcpServerAdapter.js";

// Initialize server adapter with routing
const serverAdapter = new McpServerAdapter();
serverAdapter.setupRoutes();
const server = serverAdapter.getServer();

// Main server startup function
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  // Commented out for MCP protocol compatibility (uses stdio)
  // console.log("✅ MCP Server running…");
}

// Start server with error handling
main().catch((err) => {
  // Commented out for MCP protocol compatibility (uses stdio)
  // console.error("❌ Fatal error in main():", err);
  process.exit(1);
});
