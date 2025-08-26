// HTTP Routes - defines all API routes
import { Router } from 'express';
import { ResourceController, ToolController } from '../controllers';

const router = Router();

// Health check
router.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'MCP HTTP Wrapper is running',
    timestamp: new Date().toISOString()
  });
});

// Resource routes
router.get('/api/users', ResourceController.getUsers);
router.get('/api/posts', ResourceController.getPosts);
router.get('/api/comments', ResourceController.getComments);

// Tool routes
router.post('/api/calculate', ToolController.calculate);
router.post('/api/temperature', ToolController.convertTemperature);

// API documentation
router.get('/api/docs', (req, res) => {
  res.json({
    title: "MCP HTTP Wrapper API",
    version: "1.0.0",
    description: "RESTful wrapper for Model Context Protocol server",
    baseUrl: `${req.protocol}://${req.get('host')}`,
    endpoints: {
      "GET /health": {
        description: "Health check endpoint",
        response: "{ status: 'OK', message: string, timestamp: string }"
      },
      "GET /api/users": {
        description: "Get all users from JSONPlaceholder",
        response: "{ success: boolean, data: User[], count: number }"
      },
      "GET /api/posts": {
        description: "Get all posts from JSONPlaceholder",
        response: "{ success: boolean, data: Post[], count: number }"
      },
      "GET /api/comments": {
        description: "Get all comments (optional ?postId=N filter)",
        queryParams: { postId: "number (optional) - Filter comments by post ID" },
        response: "{ success: boolean, data: Comment[], count: number, filtered: boolean, postId: number|null }"
      },
      "POST /api/calculate": {
        description: "Perform mathematical calculations",
        body: {
          a: "number - First operand",
          b: "number - Second operand", 
          operation: "string - One of: add, subtract, multiply, divide"
        },
        response: "{ success: boolean, result: number|string, operation: string }"
      },
      "POST /api/temperature": {
        description: "Convert temperature between units",
        body: {
          value: "number - Temperature value to convert",
          fromUnit: "string - One of: celsius, fahrenheit, kelvin",
          toUnit: "string - One of: celsius, fahrenheit, kelvin"
        },
        response: "{ success: boolean, originalValue: number, fromUnit: string, toUnit: string, result: number, conversion: string }"
      }
    },
    examples: {
      calculate: {
        url: "POST /api/calculate",
        body: { a: 10, b: 5, operation: "add" },
        response: { success: true, result: 15, operation: "10 add 5" }
      },
      temperature: {
        url: "POST /api/temperature", 
        body: { value: 25, fromUnit: "celsius", toUnit: "fahrenheit" },
        response: { success: true, originalValue: 25, fromUnit: "celsius", toUnit: "fahrenheit", result: 77, conversion: "25°celsius to fahrenheit" }
      },
      comments_filtered: {
        url: "GET /api/comments?postId=1",
        response: { success: true, data: [], count: 5, filtered: true, postId: 1 }
      }
    }
  });
});

export default router;
