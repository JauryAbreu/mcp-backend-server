// Tool Controller - handles HTTP requests for tools using DI
import { Request, Response } from 'express';
import { ServiceContainer } from '../../application/container/serviceContainer';
import { 
  calculateRequestSchema, 
  temperatureRequestSchema 
} from '../validators/httpValidators';

export class ToolController {
  private static getServices() {
    const container = ServiceContainer.getInstance();
    return {
      toolService: container.getToolService(),
      logger: container.getLogger()
    };
  }

  static calculate(req: Request, res: Response): void {
    const { toolService, logger } = ToolController.getServices();
    
    try {
      logger.debug('Processing POST /api/calculate request');
      const validationResult = calculateRequestSchema.safeParse(req.body);
      
      if (!validationResult.success) {
        logger.warn('Invalid request body for calculation', validationResult.error.errors);
        res.status(400).json({
          success: false,
          error: 'Invalid request body',
          details: validationResult.error.errors
        });
        return;
      }

      const { a, b, operation } = validationResult.data;
      const result = toolService.calculate(a, b, operation);
      
      res.json({ 
        success: true, 
        ...result 
      });
      
      logger.info(`Successfully processed calculation: ${result.operation} = ${result.result}`);
    } catch (error) {
      logger.error('Failed to process calculation request', error as Error);
      res.status(400).json({ 
        success: false, 
        error: error instanceof Error ? error.message : 'Calculation failed'
      });
    }
  }

  static convertTemperature(req: Request, res: Response): void {
    const { toolService, logger } = ToolController.getServices();
    
    try {
      logger.debug('Processing POST /api/temperature request');
      const validationResult = temperatureRequestSchema.safeParse(req.body);
      
      if (!validationResult.success) {
        logger.warn('Invalid request body for temperature conversion', validationResult.error.errors);
        res.status(400).json({
          success: false,
          error: 'Invalid request body',
          details: validationResult.error.errors
        });
        return;
      }

      const { value, fromUnit, toUnit } = validationResult.data;
      const result = toolService.convertTemperature(value, fromUnit, toUnit);
      
      res.json({ 
        success: true,
        originalValue: value,
        fromUnit,
        toUnit,
        result: result.result,
        conversion: result.conversion
      });
      
      logger.info(`Successfully converted temperature: ${result.conversion} = ${result.result}`);
    } catch (error) {
      logger.error('Failed to process temperature conversion request', error as Error);
      res.status(400).json({ 
        success: false, 
        error: error instanceof Error ? error.message : 'Temperature conversion failed'
      });
    }
  }
}
