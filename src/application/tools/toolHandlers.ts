// MCP tool handlers registration for mathematical operations
import { z } from "zod";

export const registerTools = (server: any) => {
  // Tool 1: Basic mathematical calculator
  server.tool(
    "calculator",
    "Basic mathematical calculator supporting addition, subtraction, multiplication and division",
    {
      a: z.number().describe("First number operand"),
      b: z.number().describe("Second number operand"),
      op: z.enum(["add", "sub", "mul", "div"]).describe("Mathematical operation: add, sub, mul, or div"),
    },
    async ({ a, b, op }: { a: number; b: number; op: "add" | "sub" | "mul" | "div" }) => {
      let result: number | string;
      switch (op) {
        case "add": result = a + b; break;
        case "sub": result = a - b; break;
        case "mul": result = a * b; break;
        case "div": result = b !== 0 ? a / b : "Error: Division by zero"; break;
        default: result = "Invalid operation";
      }
      return { result };
    }
  );

  // Tool 2: Temperature unit conversion
  server.tool(
    "convertTemperature",
    "Convert temperature between Celsius and Fahrenheit scales",
    {
      value: z.number().describe("Temperature value to convert"),
      from: z.enum(["C", "F"]).describe("Source temperature scale (C for Celsius, F for Fahrenheit)"),
      to: z.enum(["C", "F"]).describe("Target temperature scale (C for Celsius, F for Fahrenheit)"),
    },
    async ({ value, from, to }: { value: number; from: "C" | "F"; to: "C" | "F" }) => {
      let result: number | string;
      if (from === to) {
        result = value;
      } else if (from === "C" && to === "F") {
        result = value * 9/5 + 32;
      } else if (from === "F" && to === "C") {
        result = (value - 32) * 5/9;
      } else {
        result = "Invalid conversion";
      }
      return { result };
    }
  );
};
