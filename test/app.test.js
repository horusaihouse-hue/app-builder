const { handler } = require('../src/app');

test('health route returns status ok', () => {
  const req = { url: '/health', method: 'GET' };
  const res = {
    writeHead: jest.fn(),
    setHeader: jest.fn(),
    end: jest.fn((data) => {
      const obj = JSON.parse(data);
      expect(obj.status).toBe('ok');
    }),
  };

  handler(req, res);

  expect(res.setHeader).toHaveBeenCalledWith('Content-Type', 'application/json');
  expect(res.writeHead).toHaveBeenCalledWith(200);
  expect(res.end).toHaveBeenCalled();
});

test('time route returns ISO timestamp', () => {
  const req = { url: '/time', method: 'GET' };
  const res = {
    writeHead: jest.fn(),
    setHeader: jest.fn(),
    end: jest.fn((data) => {
      const obj = JSON.parse(data);
      expect(new Date(obj.time).toString()).not.toMatch(/Invalid/);
    }),
  };

  handler(req, res);

  expect(res.writeHead).toHaveBeenCalledWith(200);
  expect(res.end).toHaveBeenCalled();
});

test('default route returns message with path and method', () => {
  const req = { url: '/foo', method: 'POST' };
  const res = {
    writeHead: jest.fn(),
    setHeader: jest.fn(),
    end: jest.fn((data) => {
      const obj = JSON.parse(data);
      expect(obj.message).toMatch(/app-builder/);
      expect(obj.path).toBe('/foo');
      expect(obj.method).toBe('POST');
    }),
  };

  handler(req, res);

  expect(res.writeHead).toHaveBeenCalledWith(200);
  expect(res.end).toHaveBeenCalled();
});
