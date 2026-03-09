// Simple TTS proxy server for Korean audio
// Fetches audio from Google Translate TTS and serves it locally to bypass CORS/ORB

const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');

const PORT = 8080;
const STATIC_DIR = __dirname;

const MIME_TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.mp3': 'audio/mpeg',
};

function serveTTS(req, res, text) {
    const url = `https://translate.googleapis.com/translate_tts?ie=UTF-8&q=${encodeURIComponent(text)}&tl=ko&client=gtx`;

    https.get(url, (proxyRes) => {
        res.writeHead(200, {
            'Content-Type': 'audio/mpeg',
            'Access-Control-Allow-Origin': '*',
            'Cache-Control': 'public, max-age=86400',
        });
        proxyRes.pipe(res);
    }).on('error', (err) => {
        console.error('TTS fetch error:', err.message);
        res.writeHead(500);
        res.end('TTS fetch error');
    });
}

function serveStatic(req, res, filePath) {
    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.writeHead(404);
            res.end('Not found');
            return;
        }
        const ext = path.extname(filePath);
        const mime = MIME_TYPES[ext] || 'application/octet-stream';
        res.writeHead(200, { 'Content-Type': mime });
        res.end(data);
    });
}

const server = http.createServer((req, res) => {
    const parsedUrl = new URL(req.url, `http://localhost:${PORT}`);

    // TTS proxy endpoint
    if (parsedUrl.pathname === '/tts') {
        const text = parsedUrl.searchParams.get('text');
        if (!text) {
            res.writeHead(400);
            res.end('Missing text parameter');
            return;
        }
        serveTTS(req, res, text);
        return;
    }

    // Static file serving
    let filePath = path.join(STATIC_DIR, parsedUrl.pathname);
    if (parsedUrl.pathname === '/' || parsedUrl.pathname === '') {
        filePath = path.join(STATIC_DIR, 'index.html');
    }

    // Security: prevent directory traversal
    if (!filePath.startsWith(STATIC_DIR)) {
        res.writeHead(403);
        res.end('Forbidden');
        return;
    }

    serveStatic(req, res, filePath);
});

server.listen(PORT, () => {
    console.log(`\n🎧 Chain Korean Web Server running at http://localhost:${PORT}/`);
    console.log(`   TTS endpoint: http://localhost:${PORT}/tts?text=안녕하세요`);
    console.log(`   Press Ctrl+C to stop\n`);
});
