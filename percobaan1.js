const os = require('os');

console.log('--- Informasi Sistem Operasi ---');
console.log(`Platform: ${os.platform()}`);
console.log(`Arsitektur: ${os.arch()}`);
console.log(`Total Memori: ${(os.totalmem() / 1024 / 1024 / 1024).toFixed(2)} GB`);
console.log(`Sisa Memori: ${(os.freemem() / 1024 / 1024 / 1024).toFixed(2)} GB`);

console.log('\n--- Informasi Proses ---');
console.log(`Versi Node.js: ${process.version}`);
console.log(`Uptime Proses: ${process.uptime().toFixed(2)} detik`);