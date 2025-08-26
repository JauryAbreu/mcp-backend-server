// Tool service implementation with logging
import { IToolService, ILogger } from '../interfaces';

export class ToolService implements IToolService {
  constructor(private readonly logger: ILogger) {}

  calculate(a: number, b: number, operation: string): { result: number | string; operation: string } {
    try {
      this.logger.debug(`Performing calculation: ${a} ${operation} ${b}`);
      let result: number | string;
      
      switch (operation) {
        case 'add':
          result = a + b;
          break;
        case 'subtract':
        case 'sub':
          result = a - b;
          break;
        case 'multiply':
        case 'mul':
          result = a * b;
          break;
        case 'divide':
        case 'div':
          result = b !== 0 ? a / b : "Error: Division by zero";
          break;
        default:
          throw new Error(`Invalid operation: ${operation}`);
      }
      
      this.logger.info(`Calculation completed: ${a} ${operation} ${b} = ${result}`);
      return {
        result,
        operation: `${a} ${operation} ${b}`
      };
    } catch (error) {
      this.logger.error(`Calculation failed: ${a} ${operation} ${b}`, error as Error);
      throw error;
    }
  }

  convertTemperature(value: number, fromUnit: string, toUnit: string): { result: number; conversion: string } {
    try {
      this.logger.debug(`Converting temperature: ${value}°${fromUnit} to ${toUnit}`);
      const from = fromUnit.toLowerCase();
      const to = toUnit.toLowerCase();
      
      let result: number;
      
      if (from === to) {
        result = value;
      } else if (from === 'celsius' && to === 'fahrenheit') {
        result = value * 9/5 + 32;
      } else if (from === 'fahrenheit' && to === 'celsius') {
        result = (value - 32) * 5/9;
      } else if (from === 'celsius' && to === 'kelvin') {
        result = value + 273.15;
      } else if (from === 'kelvin' && to === 'celsius') {
        result = value - 273.15;
      } else if (from === 'fahrenheit' && to === 'kelvin') {
        result = (value - 32) * 5/9 + 273.15;
      } else if (from === 'kelvin' && to === 'fahrenheit') {
        result = (value - 273.15) * 9/5 + 32;
      } else {
        throw new Error(`Invalid temperature conversion: ${fromUnit} to ${toUnit}`);
      }
      
      const roundedResult = Math.round(result * 100) / 100;
      this.logger.info(`Temperature conversion completed: ${value}°${fromUnit} = ${roundedResult}°${toUnit}`);
      
      return {
        result: roundedResult,
        conversion: `${value}°${fromUnit} to ${toUnit}`
      };
    } catch (error) {
      this.logger.error(`Temperature conversion failed: ${value}°${fromUnit} to ${toUnit}`, error as Error);
      throw error;
    }
  }
}
