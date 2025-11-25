const http = require('http');
const { handler } = require('./app');

const port = process.env.PORT || 3000;

const server = http.createServer(handler);

server.listen(port, () => {
  console.log(`app-builder listening on port ${port}`);
});
