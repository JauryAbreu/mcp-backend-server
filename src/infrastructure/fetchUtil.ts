// Legacy fetch utility with SSL ignore for development (deprecated)
// Use HttpClient from httpClient.ts for new implementations
import https from 'https';

const insecureAgent = new https.Agent({ rejectUnauthorized: false });

export async function fetchUtil(input: any, init?: any): Promise<any> {
  if (!init) init = {};
  init.agent = insecureAgent;
  const fetch = (await import('node-fetch')).default;
  return fetch(input, init);
}
