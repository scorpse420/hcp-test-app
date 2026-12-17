const http = require("http");

const server = http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/html" });

    res.end(`
        <h1>Windows Deployment Successful!</h1>
        <p>Application uploaded from Windows.</p>
        <p>Hybrid Cloud Platform is working!</p>
    `);
});

server.listen(3000, "0.0.0.0", () => {
    console.log("Application running on port 3000");
});