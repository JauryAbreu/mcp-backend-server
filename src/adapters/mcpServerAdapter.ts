// MCP Server adapter - handles server setup and route registration
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { registerResources } from "../application/resources/resourceHandlers.js";
import { registerTools } from "../application/tools/toolHandlers.js";

export class McpServerAdapter {
  private server: McpServer;

  constructor() {
    this.server = new McpServer({
      name: "mcp-backend-server",
      version: "1.0.0",
      capabilities: { resources: {}, tools: {} },
    });
  }

  public setupRoutes(): void {
    // Register application layer handlers
    registerResources(this.server);
    registerTools(this.server);
  }

  public getServer(): McpServer {
    return this.server;
  }
}
