// Core application interfaces for dependency inversion
export interface IHttpClient {
  fetch(url: string, options?: any): Promise<any>;
}

export interface IResourceRepository {
  getUsers(): Promise<{ users: any[]; count: number }>;
  getPosts(): Promise<{ posts: any[]; count: number }>;
  getComments(postId?: number): Promise<{ comments: any[]; count: number; filtered: boolean; postId: number | null }>;
}

export interface IToolService {
  calculate(a: number, b: number, operation: string): { result: number | string; operation: string };
  convertTemperature(value: number, fromUnit: string, toUnit: string): { result: number; conversion: string };
}

export interface IResourceService extends IResourceRepository {}

export interface ILogger {
  info(message: string, ...args: any[]): void;
  error(message: string, error?: Error): void;
  warn(message: string, ...args: any[]): void;
  debug(message: string, ...args: any[]): void;
}
