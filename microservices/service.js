const http = require('http');

const serviceName = process.env.SERVICE_NAME || 'Unknown Service';
const port = 8080;

const server = http.createServer((req, res) => {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ 
        status: "success", 
        service: serviceName, 
        message: `Welcome to the highly secure ${serviceName}!`
    }));
});

server.listen(port, () => {
    console.log(`${serviceName} running on port ${port}`);
});
