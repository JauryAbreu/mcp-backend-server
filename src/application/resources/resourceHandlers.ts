// MCP resource handlers for external API integration
import { fetchUtil } from "../../infrastructure/fetchUtil";
import { ListResourcesRequestSchema, ReadResourceRequestSchema } from "@modelcontextprotocol/sdk/types.js";
import { UserModel, PostModel, CommentModel } from "../../domain";
import { z } from "zod";

export const registerResources = (server: any) => {
  // Resource listing tool - lists all available resources
  server.tool(
    "listResources",
    "List all available resources from JSONPlaceholder API",
    ListResourcesRequestSchema,
    async (request: any) => {
      return {
        resources: [
          { uri: "users", name: "Public users from JSONPlaceholder", mimeType: "application/json" },
          { uri: "posts", name: "Public posts from JSONPlaceholder", mimeType: "application/json" },
          { uri: "comments", name: "Post comments from JSONPlaceholder", mimeType: "application/json" },
        ],
      };
    }
  );

  // Users resource reader - fetches and validates user data
  server.tool(
    "readUsers",
    "Read users resource from JSONPlaceholder API",
    ReadResourceRequestSchema,
    async (request: any) => {
      try {
        const res = await fetchUtil("https://jsonplaceholder.typicode.com/users");
        if (!res.ok) throw new Error(`HTTP error ${res.status}`);

        const rawData = await res.json();
        
        // Transform data using domain model validation
        const users = Array.isArray(rawData) 
          ? rawData.filter(UserModel.validateUser).map(UserModel.fromApiResponse)
          : [];
        
        return {
          content: [{ 
            uri: "users", 
            mimeType: "application/json", 
            type: "text", 
            text: JSON.stringify(users) 
          }],
        };
        
      } catch (err) {
        console.error("Failed to fetch users:", err);
        throw new Error("Failed to fetch users from external API");
      }
    }
  );

  // Posts resource reader - fetches post data
  server.tool(
    "readPosts",
    "Read posts resource from JSONPlaceholder API",
    ReadResourceRequestSchema,
    async (request: any) => {
      try {
        const res = await fetchUtil("https://jsonplaceholder.typicode.com/posts");
        if (!res.ok) throw new Error(`HTTP error ${res.status}`);
        
        const rawData = await res.json();
        const posts = Array.isArray(rawData)
          ? rawData.filter(PostModel.validatePost).map(PostModel.fromApiResponse)
          : [];
        
        return {
          content: [{ 
            uri: "posts", 
            mimeType: "application/json", 
            type: "text", 
            text: JSON.stringify(posts) 
          }],
        };
      } catch (err) {
        console.error("Failed to fetch posts:", err);
        throw new Error("Failed to fetch posts from external API");
      }
    }
  );

  // Comments resource reader with optional filtering
  server.tool(
    "readComments",
    "Read comments resource from JSONPlaceholder API with optional post ID filtering",
    {
      postId: z.number().optional().describe("Filter comments by post ID (optional)"),
    },
    async (request: any) => {
      try {
        const res = await fetchUtil("https://jsonplaceholder.typicode.com/comments");
        if (!res.ok) throw new Error(`HTTP error ${res.status}`);
        
        const rawData = await res.json();
        
        // Transform data using domain model validation
        let comments = Array.isArray(rawData)
          ? rawData.filter(CommentModel.validateComment).map(CommentModel.fromApiResponse)
          : [];
        
        // Apply postId filter if provided
        if (request.postId && typeof request.postId === 'number') {
          comments = comments.filter(comment => comment.postId === request.postId);
        }
        
        return {
          content: [{ 
            uri: "comments", 
            mimeType: "application/json", 
            type: "text", 
            text: JSON.stringify(comments) 
          }],
        };
      } catch (err) {
        console.error("Failed to fetch comments:", err);
        throw new Error("Failed to fetch comments from external API");
      }
    }
  );
};
