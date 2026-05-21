const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', '*');
  res.setHeader('Access-Control-Allow-Methods', '*');
  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }
  if (req.method === 'POST' && req.url === '/log') {
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', () => {
      fs.writeFileSync('/Users/apple/Desktop/Pull/potd_history_response.json', body);
      res.writeHead(200, { 'Content-Type': 'text/plain' });
      res.end('ok');
      console.log('Successfully wrote response to potd_history_response.json');
    });
  } else {
    res.writeHead(404);
    res.end();
  }
});

server.listen(4839, () => {
  console.log('Log server listening on port 4839');
});
