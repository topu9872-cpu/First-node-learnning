const http = require('http');
const { CLIENT_RENEG_LIMIT } = require('tls');
const server = http.createServer((req, res) => {
    if (req.url === '/') {
        res.writeHead(200, { 'content-type': 'text/plain' })
        res.end('Hello from node server')
    } else if (req.url === '/about') {
        res.writeHead(200, { 'content-type': 'text/plain' })
        res.end('about us is here')
    }
});
server.listen(5000, () => {
    console.log('server is runing on port 5000')
});
// that is comone way to create a server side