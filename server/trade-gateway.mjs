import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, '..', 'dist');
const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || '127.0.0.1';

const WINDOW_MS = 60_000;
const BURST_WINDOW_MS = 5_000;
const BAN_DURATION_MS = 15 * 60_000;

const GENERAL_LIMIT = 80;
const BURST_5S_LIMIT = 25;
const PDF_LIMIT = 10;
const ENQUIRY_LIMIT = 5;
const MAX_BODY_BYTES = 16 * 1024;

const BOT_UA_PATTERN =
  /(bot|crawler|spider|scrapy|curl|wget|python-requests|aiohttp|httpx|go-http-client|headlesschrome|puppeteer|playwright|selenium|nikto|sqlmap|masscan|nmap)/i;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.pdf': 'application/pdf',
  '.json': 'application/json',
};

const ipBuckets = new Map();
const blockedIps = new Map();

function getClientIp(req) {
  const fwd = req.headers['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd.trim()) {
    return fwd.split(',')[0].trim();
  }
  return req.socket.remoteAddress || 'unknown';
}

function recordWindow(key, windowMs, limit) {
  const now = Date.now();
  const list = (ipBuckets.get(key) || []).filter((t) => now - t < windowMs);
  list.push(now);
  ipBuckets.set(key, list);
  return list.length > limit;
}

function isIpBanned(ip) {
  const until = blockedIps.get(ip);
  if (!until) return false;
  if (Date.now() > until) {
    blockedIps.delete(ip);
    return false;
  }
  return true;
}

function banIp(ip) {
  blockedIps.set(ip, Date.now() + BAN_DURATION_MS);
}

// Periodically prune expired IP records and bans
setInterval(() => {
  const now = Date.now();
  for (const [key, list] of ipBuckets.entries()) {
    const fresh = list.filter((t) => now - t < WINDOW_MS);
    if (fresh.length === 0) ipBuckets.delete(key);
    else ipBuckets.set(key, fresh);
  }
  for (const [ip, until] of blockedIps.entries()) {
    if (now > until) blockedIps.delete(ip);
  }
}, WINDOW_MS).unref();

function setSecurityHeaders(res) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  res.setHeader(
    'Content-Security-Policy',
    "default-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data:; script-src 'self'; frame-src https://maps.google.com https://www.google.com; frame-ancestors 'none'; base-uri 'self'; form-action 'self';",
  );
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let total = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      total += chunk.length;
      if (total > MAX_BODY_BYTES) {
        reject(new Error('PAYLOAD_TOO_LARGE'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')));
      } catch {
        reject(new Error('INVALID_JSON'));
      }
    });
    req.on('error', reject);
  });
}

export function createGatewayServer() {
  return http.createServer(async (req, res) => {
    setSecurityHeaders(res);

    const ip = getClientIp(req);
    const ua = String(req.headers['user-agent'] || '');
    const urlPath = (req.url || '/').split('?')[0];

    // 1. Immediately drop requests from banned flooding IPs
    if (isIpBanned(ip)) {
      res.writeHead(403, { 'Content-Type': 'application/json' });
      res.end(
        JSON.stringify({
          error: 'IP temporarily blocked due to continuous excessive requests.',
          code: 'IP_FLOOD_BLOCKED',
        }),
      );
      return;
    }

    // 2. Reject empty or automated bot/scraper User-Agents
    if (!ua || BOT_UA_PATTERN.test(ua)) {
      res.writeHead(403, { 'Content-Type': 'application/json' });
      res.end(
        JSON.stringify({
          error: 'Automated traffic denied by The Kadamb gateway.',
          code: 'BOT_TRAFFIC_DENIED',
        }),
      );
      return;
    }

    // 3. Continuous flood detection: auto-ban IPs exceeding burst or per-minute caps
    const burstExceeded = recordWindow(`burst:${ip}`, BURST_WINDOW_MS, BURST_5S_LIMIT);
    const generalExceeded = recordWindow(`gen:${ip}`, WINDOW_MS, GENERAL_LIMIT);
    if (burstExceeded || generalExceeded) {
      banIp(ip);
      res.writeHead(429, { 'Content-Type': 'application/json', 'Retry-After': '900' });
      res.end(
        JSON.stringify({
          error: 'Continuous flood detected. IP blocked for 15 minutes.',
          code: 'IP_FLOOD_BLOCKED',
        }),
      );
      return;
    }

    const isPdf = urlPath.endsWith('.pdf');
    const isEnquiry = urlPath === '/api/trade-enquiry';

    if (isPdf && recordWindow(`pdf:${ip}`, WINDOW_MS, PDF_LIMIT)) {
      banIp(ip);
      res.writeHead(429, { 'Content-Type': 'application/json', 'Retry-After': '900' });
      res.end(JSON.stringify({ error: 'Excessive catalogue requests. IP temporarily blocked.' }));
      return;
    }

    // 4. Trade Enquiry API with IP flood ban, honeypot & timing check
    if (isEnquiry && req.method === 'POST') {
      if (recordWindow(`enq:${ip}`, WINDOW_MS, ENQUIRY_LIMIT)) {
        banIp(ip);
        res.writeHead(429, { 'Content-Type': 'application/json', 'Retry-After': '900' });
        res.end(JSON.stringify({ error: 'Continuous enquiry requests blocked for this IP.' }));
        return;
      }

      try {
        const body = await readJsonBody(req);
        if (typeof body.website_url === 'string' && body.website_url.trim() !== '') {
          banIp(ip);
          res.writeHead(403, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Automated spam blocked.' }));
          return;
        }
        if (typeof body.dwellMs !== 'number' || body.dwellMs < 1200) {
          res.writeHead(403, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Automated instant submission rejected.' }));
          return;
        }

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: true, status: 'enquiry_recorded' }));
      } catch (err) {
        const code = err instanceof Error && err.message === 'PAYLOAD_TOO_LARGE' ? 413 : 400;
        res.writeHead(code, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Invalid trade enquiry payload.' }));
      }
      return;
    }

    // 5. Static SPA serving with path-traversal guard
    const cleanRel = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
    const resolvedPath = path.resolve(DIST_DIR, cleanRel);
    if (!resolvedPath.startsWith(DIST_DIR)) {
      res.writeHead(403);
      res.end('Forbidden');
      return;
    }

    const fileToServe =
      fs.existsSync(resolvedPath) && fs.statSync(resolvedPath).isFile()
        ? resolvedPath
        : path.join(DIST_DIR, 'index.html');

    const ext = path.extname(fileToServe).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
    fs.createReadStream(fileToServe).pipe(res);
  });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const server = createGatewayServer();
  server.requestTimeout = 10_000;
  server.headersTimeout = 5_000;
  server.listen(PORT, HOST, () => {
    console.log(`The Kadamb Security Gateway listening on http://${HOST}:${PORT}`);
  });
}
