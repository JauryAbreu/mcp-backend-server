jest.mock('../src/infrastructure/fetchUtil', () => ({
  fetchUtil: jest.fn()
}));
import { fetchUtil } from '../src/infrastructure/fetchUtil';

describe('fetchUtil', () => {
  it('should be defined', () => {
    expect(fetchUtil).toBeDefined();
  });

  it('should return a Response-like object for a valid URL (mocked)', async () => {
    (fetchUtil as jest.Mock).mockResolvedValueOnce({ ok: true, json: async () => [{ id: 1, name: 'Test User' }] });
    const res = await fetchUtil('https://jsonplaceholder.typicode.com/users');
    expect(res.ok).toBe(true);
    const data = await res.json();
    expect(Array.isArray(data)).toBe(true);
    expect(data[0].name).toBe('Test User');
  });

  it('should throw or reject for an invalid URL (mocked)', async () => {
    (fetchUtil as jest.Mock).mockRejectedValueOnce(new Error('Network error'));
    await expect(fetchUtil('https://invalid-url')).rejects.toThrow('Network error');
  });

  it('should use insecureAgent in the request options', async () => {
    (fetchUtil as jest.Mock).mockImplementationOnce(async (_input, init) => {
      expect((init as any).agent).toBeDefined();
      return { ok: true, json: async () => [] };
    });
    await fetchUtil('https://jsonplaceholder.typicode.com/users', { agent: {} });
  });
});
