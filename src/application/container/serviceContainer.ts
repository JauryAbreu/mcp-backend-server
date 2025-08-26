// Dependency injection container
import { HttpClient, ConsoleLogger } from '../../infrastructure';
import { ResourceService } from '../services/resourceService';
import { ToolService } from '../services/toolService';
import { IHttpClient, ILogger, IResourceService, IToolService } from '../interfaces';

export class ServiceContainer {
  private static instance: ServiceContainer;
  private services: Map<string, any> = new Map();

  private constructor() {
    this.initializeServices();
  }

  static getInstance(): ServiceContainer {
    if (!ServiceContainer.instance) {
      ServiceContainer.instance = new ServiceContainer();
    }
    return ServiceContainer.instance;
  }

  private initializeServices(): void {
    // Infrastructure services
    const httpClient: IHttpClient = new HttpClient();
    const logger: ILogger = new ConsoleLogger();

    // Application services
    const resourceService: IResourceService = new ResourceService(httpClient, logger);
    const toolService: IToolService = new ToolService(logger);

    // Register services
    this.services.set('httpClient', httpClient);
    this.services.set('logger', logger);
    this.services.set('resourceService', resourceService);
    this.services.set('toolService', toolService);
  }

  getService<T>(serviceName: string): T {
    const service = this.services.get(serviceName);
    if (!service) {
      throw new Error(`Service '${serviceName}' not found in container`);
    }
    return service as T;
  }

  // Convenience methods
  getResourceService(): IResourceService {
    return this.getService<IResourceService>('resourceService');
  }

  getToolService(): IToolService {
    return this.getService<IToolService>('toolService');
  }

  getLogger(): ILogger {
    return this.getService<ILogger>('logger');
  }

  getHttpClient(): IHttpClient {
    return this.getService<IHttpClient>('httpClient');
  }
}
