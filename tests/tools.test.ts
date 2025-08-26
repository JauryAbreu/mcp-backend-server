import * as tools from '../src/application/tools/toolHandlers';

describe('registerTools', () => {
  let server: any;
  beforeEach(() => {
    server = { tool: jest.fn() };
  });

  it('should register calculator tool', () => {
    tools.registerTools(server);
    expect(server.tool).toHaveBeenCalledWith(
      'calculator',
      expect.any(String),
      expect.anything(),
      expect.any(Function)
    );
  });

  it('should register convertTemperature tool', () => {
    tools.registerTools(server);
    expect(server.tool).toHaveBeenCalledWith(
      'convertTemperature',
      expect.any(String),
      expect.anything(),
      expect.any(Function)
    );
  });

  it('calculator tool should add numbers', async () => {
    let fn: Function | undefined;
    tools.registerTools({
      tool: (_name: string, _desc: string, _schema: any, f: Function) => {
        if (_name === 'calculator') fn = f;
      }
    });
    expect(fn).toBeDefined();
    const result = await fn!({ a: 2, b: 3, op: 'add' });
    expect(result).toEqual({ result: 5 });
  });

  it('convertTemperature tool should convert C to F', async () => {
    let fn: Function | undefined;
    tools.registerTools({
      tool: (_name: string, _desc: string, _schema: any, f: Function) => {
        if (_name === 'convertTemperature') fn = f;
      }
    });
    expect(fn).toBeDefined();
    const result = await fn!({ value: 0, from: 'C', to: 'F' });
    expect(result).toEqual({ result: 32 });
  });
});
