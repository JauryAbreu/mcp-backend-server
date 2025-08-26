// Resource Controller - handles HTTP requests for resources using DI
import { Request, Response } from 'express';
import { ServiceContainer } from '../../application/container/serviceContainer';
import { commentsQuerySchema } from '../validators/httpValidators';
import { IResourceService, ILogger } from '../../application/interfaces';

export class ResourceController {
  private static getServices() {
    const container = ServiceContainer.getInstance();
    return {
      resourceService: container.getResourceService(),
      logger: container.getLogger()
    };
  }

  static async getUsers(req: Request, res: Response): Promise<void> {
    const { resourceService, logger } = ResourceController.getServices();
    
    try {
      logger.debug('Processing GET /api/users request');
      const { users, count } = await resourceService.getUsers();
      
      res.json({ 
        success: true, 
        data: users, 
        count 
      });
      
      logger.info(`Successfully returned ${count} users`);
    } catch (error) {
      logger.error('Failed to process users request', error as Error);
      res.status(500).json({ 
        success: false, 
        error: 'Failed to fetch users', 
        details: error instanceof Error ? error.message : 'Unknown error' 
      });
    }
  }

  static async getPosts(req: Request, res: Response): Promise<void> {
    const { resourceService, logger } = ResourceController.getServices();
    
    try {
      logger.debug('Processing GET /api/posts request');
      const { posts, count } = await resourceService.getPosts();
      
      res.json({ 
        success: true, 
        data: posts, 
        count 
      });
      
      logger.info(`Successfully returned ${count} posts`);
    } catch (error) {
      logger.error('Failed to process posts request', error as Error);
      res.status(500).json({ 
        success: false, 
        error: 'Failed to fetch posts', 
        details: error instanceof Error ? error.message : 'Unknown error' 
      });
    }
  }

  static async getComments(req: Request, res: Response): Promise<void> {
    const { resourceService, logger } = ResourceController.getServices();
    
    try {
      logger.debug('Processing GET /api/comments request');
      const queryResult = commentsQuerySchema.safeParse(req.query);
      
      if (!queryResult.success) {
        logger.warn('Invalid query parameters for comments request', queryResult.error.errors);
        res.status(400).json({
          success: false,
          error: 'Invalid query parameters',
          details: queryResult.error.errors
        });
        return;
      }

      const { postId } = queryResult.data;
      const result = await resourceService.getComments(postId);
      
      res.json({ 
        success: true, 
        data: result.comments, 
        count: result.count,
        filtered: result.filtered,
        postId: result.postId
      });
      
      logger.info(`Successfully returned ${result.count} comments${postId ? ` filtered by postId ${postId}` : ''}`);
    } catch (error) {
      logger.error('Failed to process comments request', error as Error);
      res.status(500).json({ 
        success: false, 
        error: 'Failed to fetch comments', 
        details: error instanceof Error ? error.message : 'Unknown error' 
      });
    }
  }
}
