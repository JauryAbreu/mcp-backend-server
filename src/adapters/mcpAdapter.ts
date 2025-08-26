// MCP Adapter - wrapper for MCP SDK functionality
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
export function createMCPServer(options: any) {
  return new McpServer(options);
}
