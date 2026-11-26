const http = require('http');
const os = require('os');
const path = require('path');
const { StringDecoder } = require('string_decoder');

const PORT = 4000;

let loggingAktif = false;

const server = http.createServer((req, res) => {

    console.log("Request masuk:", req.url);

    if (req.method === 'POST') {
        const decoder = new StringDecoder('utf8');
        let data = '';

        req.on('data', (chunk) => {
            data += decoder.write(chunk);
        });

        req.on('end', () => {
            data += decoder.end();

            console.log('📥 Data diterima:', data);

            res.writeHead(200, { 'Content-Type': 'text/plain' });
            res.end('Data berhasil diterima');
        });

        return;
    }

    // 🔹 Path Monitoring
    const ext = path.extname(req.url);
    if (ext) {
        console.log(`Ekstensi file terdeteksi: ${ext}`);
    }

    // 🔹 Halaman utama
    if (req.url === '/') {
        res.writeHead(200, { 'Content-Type': 'text/html' });

        res.end(`
            <h1>Informasi Sistem</h1>
            <p>Platform: ${os.platform()}</p>
            <p>Free Memory: ${(os.freemem() / 1024 / 1024).toFixed(2)} MB</p>
        `);
    }

    // 🔹 Query String
    else if (req.url.startsWith('/info')) {
        const urlParts = req.url.split('?');
        const query = urlParts[1] || "";

        if (query === "log=true") {

            if (!loggingAktif) {
                loggingAktif = true;

                console.log("🔥 Logging dimulai...");

                setInterval(() => {
                    console.log(`Uptime proses: ${process.uptime().toFixed(2)} detik`);
                }, 5000);
            } else {
                console.log("⚠️ Logging sudah aktif");
            }
        }

        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('Logging aktif, cek terminal');
    }

    else {
        res.writeHead(404);
        res.end('Halaman tidak ditemukan');
    }

});

server.listen(PORT, () => {
    console.log(`🚀 Server berjalan di http://localhost:${PORT}`);
});
