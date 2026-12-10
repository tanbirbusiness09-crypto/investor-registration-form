const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3080;
const ROOT = __dirname;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.pdf': 'application/pdf',
  '.json': 'application/json; charset=utf-8'
};

const server = http.createServer((req, res) => {
  const urlPath = req.url.split('?')[0];
  let relPath = urlPath;
  if (relPath === '/' || relPath === '/tools/investor-form' || relPath === '/tools/investor-form/') {
    relPath = '/index.html';
  } else if (relPath.startsWith('/tools/investor-form/')) {
    relPath = '/' + relPath.slice('/tools/investor-form/'.length);
  } else if (relPath.startsWith('/tools/')) {
    relPath = '/' + relPath.slice('/tools/'.length);
  }
  const filePath = path.join(ROOT, path.normalize(relPath));

  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
      'Access-Control-Allow-Origin': '*'
    });
    res.end(content);
  });
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.log(`Server is already running at http://localhost:${PORT}`);
    if (Number(PORT) === 3080) {
      server.listen(3081, () => {
        console.log(`Updated server also running at http://localhost:3081`);
      });
    }
  } else {
    console.error('Server error:', err);
  }
});

server.listen(PORT, () => {
  console.log(`KH DREAM Investor Registration Form running at http://localhost:${PORT}`);
});
