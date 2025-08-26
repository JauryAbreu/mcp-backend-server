// HTTP request validators
import { z } from 'zod';

// Calculator request validation
export const calculateRequestSchema = z.object({
  a: z.number(),
  b: z.number(),
  operation: z.enum(['add', 'subtract', 'sub', 'multiply', 'mul', 'divide', 'div'])
});

// Temperature conversion request validation
export const temperatureRequestSchema = z.object({
  value: z.number(),
  fromUnit: z.enum(['celsius', 'fahrenheit', 'kelvin']),
  toUnit: z.enum(['celsius', 'fahrenheit', 'kelvin'])
});

// Query parameter validation for comments
export const commentsQuerySchema = z.object({
  postId: z.string().optional().transform((val) => {
    if (!val) return undefined;
    const parsed = parseInt(val, 10);
    return isNaN(parsed) ? undefined : parsed;
  })
});

export type CalculateRequest = z.infer<typeof calculateRequestSchema>;
export type TemperatureRequest = z.infer<typeof temperatureRequestSchema>;
export type CommentsQuery = z.infer<typeof commentsQuerySchema>;
