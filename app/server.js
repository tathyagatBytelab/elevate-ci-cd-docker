const http = require('http');

const port = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify({ status: 'ok', message: 'Elevate Labs CI/CD demo' }));
});

server.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
