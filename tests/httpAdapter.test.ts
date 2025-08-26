// Integration tests for refactored HTTP adapter
import request from 'supertest';
import { httpApp } from '../src/adapters';

describe('HTTP Adapter Integration Tests', () => {
  describe('Health Check', () => {
    it('should return health status', async () => {
      const response = await request(httpApp)
        .get('/health')
        .expect(200);

      expect(response.body).toHaveProperty('status', 'OK');
      expect(response.body).toHaveProperty('message');
      expect(response.body).toHaveProperty('timestamp');
    });
  });

  describe('API Documentation', () => {
    it('should return API documentation', async () => {
      const response = await request(httpApp)
        .get('/api/docs')
        .expect(200);

      expect(response.body).toHaveProperty('title');
      expect(response.body).toHaveProperty('version');
      expect(response.body).toHaveProperty('endpoints');
    });
  });

  describe('Calculator Tool', () => {
    it('should perform addition', async () => {
      const response = await request(httpApp)
        .post('/api/calculate')
        .send({
          a: 10,
          b: 5,
          operation: 'add'
        })
        .expect(200);

      expect(response.body).toHaveProperty('success', true);
      expect(response.body).toHaveProperty('result', 15);
    });

    it('should handle invalid operation', async () => {
      const response = await request(httpApp)
        .post('/api/calculate')
        .send({
          a: 10,
          b: 5,
          operation: 'invalid'
        })
        .expect(400);

      expect(response.body).toHaveProperty('success', false);
      expect(response.body).toHaveProperty('error');
    });
  });

  describe('Temperature Tool', () => {
    it('should convert celsius to fahrenheit', async () => {
      const response = await request(httpApp)
        .post('/api/temperature')
        .send({
          value: 25,
          fromUnit: 'celsius',
          toUnit: 'fahrenheit'
        })
        .expect(200);

      expect(response.body).toHaveProperty('success', true);
      expect(response.body).toHaveProperty('result', 77);
    });
  });

  describe('Error Handling', () => {
    it('should return 404 for unknown routes', async () => {
      const response = await request(httpApp)
        .get('/unknown-route')
        .expect(404);

      expect(response.body).toHaveProperty('success', false);
      expect(response.body).toHaveProperty('error', 'Route not found');
    });
  });
});
