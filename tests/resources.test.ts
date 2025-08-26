import * as resources from '../src/application/resources/resourceHandlers';

describe('registerResources', () => {
  let server: any;
  beforeEach(() => {
    server = { tool: jest.fn() };
  });

  it('should register listResources tool', () => {
    resources.registerResources(server);
    expect(server.tool).toHaveBeenCalledWith(
      'listResources',
      expect.any(String),
      expect.anything(),
      expect.any(Function)
    );
  });

  it('should register readUsers tool', () => {
    resources.registerResources(server);
    expect(server.tool).toHaveBeenCalledWith(
      'readUsers',
      expect.any(String),
      expect.anything(),
      expect.any(Function)
    );
  });

  it('should register readPosts tool', () => {
    resources.registerResources(server);
    expect(server.tool).toHaveBeenCalledWith(
      'readPosts',
      expect.any(String),
      expect.anything(),
      expect.any(Function)
    );
  });

  it('should register readComments tool', () => {
    resources.registerResources(server);
    expect(server.tool).toHaveBeenCalledWith(
      'readComments',
      expect.any(String),
      expect.anything(),
      expect.any(Function)
    );
  });
});
