const http = require('http');
const querystring = require('querystring');

const PORT = 4000; // ganti ke port aman

const server = http.createServer((req, res) => {
    const urlParts = req.url.split('?');
    const query = urlParts[1] || "";
    const params = querystring.parse(query);

    if (req.url.startsWith('/delay')) {
        const waktuJeda = parseInt(params.ms) || 2000;

        setTimeout(() => {
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(`<h1>Halo ${params.nama || 'User'}!</h1>
                     <p>Respon tertunda ${waktuJeda} ms</p>`);
        }, waktuJeda);
    } else {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('Gunakan: /delay?nama=Andi&ms=3000');
    }
});

server.listen(PORT, () => {
    console.log(`Server jalan di http://localhost:${PORT}`);
});

server.on('error', (err) => {
    console.log('Server error:', err.message);
});
