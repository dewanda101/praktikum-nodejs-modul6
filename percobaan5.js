const http = require('http');
const fs = require('fs');

http.createServer((req, res) => {
    const filePath = './vidio kuliah.mp4';

    if (!fs.existsSync(filePath)) {
        res.writeHead(404);
        res.end("File video tidak ditemukan!");
        return;
    }

    res.writeHead(200, { 'Content-Type': 'video/mp4' });

    const readStream = fs.createReadStream(filePath);

    readStream.pipe(res);

    readStream.on('error', () => {
        res.end("Error streaming video");
    });

}).listen(8081, () => {
    console.log("Server video berjalan di http://localhost:8081");
});