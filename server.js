const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');

const PORT = Number(process.env.PORT) || 8080;
const ROOT = path.resolve(__dirname);

const SECURITY_HEADERS = {
  'X-Frame-Options': 'DENY',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
  'Cross-Origin-Opener-Policy': 'same-origin',
  'X-Permitted-Cross-Domain-Policies': 'none',
  'Content-Security-Policy':
    "default-src 'self'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; object-src 'none'; " +
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; " +
    "img-src 'self' data: https:; script-src 'self' https://static.cloudflareinsights.com; " +
    "connect-src 'self' https://cloudflareinsights.com https://analytics.chinmaydhok.com https://dns.google;"
};

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.pdf': 'application/pdf',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8'
};

const COMPRESSIBLE = new Set([
  '.html', '.css', '.js', '.mjs', '.json', '.svg', '.txt', '.xml'
]);

const BLOCKED_FILES = new Set(['server.js', 'package.json', '_headers', 'README.md']);
const BLOCKED_DIRS = new Set(['scripts']);

function send(res, status, headers, body) {
  res.writeHead(status, { ...SECURITY_HEADERS, ...headers });
  res.end(body);
}

const server = http.createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return send(res, 405, { 'Content-Type': 'text/plain; charset=utf-8' }, 'Method Not Allowed');
  }

  let urlPath;
  try {
    urlPath = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  } catch {
    return send(res, 400, { 'Content-Type': 'text/plain; charset=utf-8' }, 'Bad Request');
  }

  if (urlPath === '/healthz') {
    return send(res, 200, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' }, 'ok');
  }

  if (urlPath === '/') {
    urlPath = '/index.html';
  }

  const normalized = path.posix.normalize(urlPath);
  const parts = normalized.split('/').filter(Boolean);
  if (
    parts.some((p) => p.startsWith('.') || p === '..') ||
    (parts.length > 0 && BLOCKED_DIRS.has(parts[0])) ||
    (parts.length === 1 && BLOCKED_FILES.has(parts[0]))
  ) {
    return send(res, 404, { 'Content-Type': 'text/plain; charset=utf-8' }, 'Not Found');
  }

  let filePath = path.join(ROOT, normalized);
  if (!filePath.startsWith(ROOT + path.sep) && filePath !== ROOT) {
    return send(res, 403, { 'Content-Type': 'text/plain; charset=utf-8' }, 'Forbidden');
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      // Fallback: check if clean URL maps to .html
      if (!path.extname(filePath)) {
        const htmlPath = filePath + '.html';
        return fs.stat(htmlPath, (htmlErr, htmlStats) => {
          if (htmlErr || !htmlStats.isFile()) {
            return send(res, 404, { 'Content-Type': 'text/plain; charset=utf-8' }, 'Not Found');
          }
          serveFile(req, res, htmlPath);
        });
      }
      return send(res, 404, { 'Content-Type': 'text/plain; charset=utf-8' }, 'Not Found');
    }
    serveFile(req, res, filePath);
  });
});

function serveFile(req, res, filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const base = path.basename(filePath);
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';

  const isVolatile = ext === '.html' || base === 'service-worker.js' || base === 'manifest.json' || base === 'secbot-feed.json';
  const cacheControl = isVolatile
    ? 'public, max-age=0, must-revalidate'
    : 'public, max-age=86400, stale-while-revalidate=604800';

  const headers = {
    'Content-Type': contentType,
    'Cache-Control': cacheControl,
    'Vary': 'Accept-Encoding'
  };
  if (base === 'analytics.html') {
    headers['X-Robots-Tag'] = 'noindex, nofollow, noarchive';
  } else if (
    ext === '.pdf' ||
    base === 'cover-letter.html' ||
    path.relative(ROOT, filePath).startsWith('archived' + path.sep)
  ) {
    headers['X-Robots-Tag'] = 'noindex, nofollow, noimageindex, noarchive';
  }

  if (req.method === 'HEAD') {
    res.writeHead(200, { ...SECURITY_HEADERS, ...headers });
    return res.end();
  }

  const acceptEncoding = String(req.headers['accept-encoding'] || '');
  const useGzip = COMPRESSIBLE.has(ext) && /\bgzip\b/.test(acceptEncoding);

  if (useGzip) {
    headers['Content-Encoding'] = 'gzip';
    res.writeHead(200, { ...SECURITY_HEADERS, ...headers });
    const stream = fs.createReadStream(filePath);
    stream.on('error', () => res.destroy());
    stream.pipe(zlib.createGzip({ level: 6 })).pipe(res);
  } else {
    res.writeHead(200, { ...SECURITY_HEADERS, ...headers });
    const stream = fs.createReadStream(filePath);
    stream.on('error', () => res.destroy());
    stream.pipe(res);
  }
}

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Portfolio server listening on port ${PORT}`);
});
