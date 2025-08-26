// HTTP Client implementation for external APIs
import https from 'https';
import { IHttpClient } from '../application/interfaces';

export class HttpClient implements IHttpClient {
  private insecureAgent: https.Agent;

  constructor() {
    this.insecureAgent = new https.Agent({ rejectUnauthorized: false });
  }

  async fetch(url: string, options?: any): Promise<any> {
    if (!options) options = {};
    options.agent = this.insecureAgent;
    
    const fetch = (await import('node-fetch')).default;
    return fetch(url, options);
  }
}

// Legacy export for compatibility
export async function fetchUtil(input: any, init?: any): Promise<any> {
  const httpClient = new HttpClient();
  return httpClient.fetch(input, init);
}
