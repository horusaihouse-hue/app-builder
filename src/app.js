function handler(req, res) {
  const { url, method } = req || {};

  res.setHeader('Content-Type', 'application/json');

  if (url === '/health') {
    res.writeHead(200);
    return res.end(JSON.stringify({ status: 'ok' }));
  }

  if (url === '/time') {
    res.writeHead(200);
    return res.end(JSON.stringify({ time: new Date().toISOString() }));
  }

  // default route
  const payload = {
    message: 'Hello from app-builder',
    path: url || '/',
    method: method || 'GET',
  };

  res.writeHead(200);
  res.end(JSON.stringify(payload));
}

module.exports = { handler };
