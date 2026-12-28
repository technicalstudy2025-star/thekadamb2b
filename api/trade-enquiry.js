const WINDOW_MS = 60_000;
const BAN_DURATION_MS = 15 * 60_000;
const MAX_ENQUIRIES_PER_MIN = 5;

const BOT_UA_PATTERN =
  /(bot|crawler|spider|scrapy|curl|wget|python-requests|aiohttp|httpx|go-http-client|headlesschrome|puppeteer|playwright|selenium|nikto|sqlmap)/i;

const ipHits = new Map();
const bannedIps = new Map();

function getClientIp(req) {
  const fwd = req.headers['x-forwarded-for'] || req.headers['x-real-ip'];
  if (typeof fwd === 'string' && fwd.trim()) {
    return fwd.split(',')[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

export default function handler(req, res) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');

  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method Not Allowed' });
    return;
  }

  const ip = getClientIp(req);
  const now = Date.now();
  const bannedUntil = bannedIps.get(ip);
  if (bannedUntil && now < bannedUntil) {
    res.status(403).json({
      error: 'IP blocked due to continuous excessive requests.',
      code: 'IP_FLOOD_BLOCKED',
    });
    return;
  }

  const ua = String(req.headers['user-agent'] || '');
  if (!ua || BOT_UA_PATTERN.test(ua)) {
    res.status(403).json({ error: 'Automated bot traffic denied.' });
    return;
  }

  const recent = (ipHits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  ipHits.set(ip, recent);

  if (recent.length > MAX_ENQUIRIES_PER_MIN) {
    bannedIps.set(ip, now + BAN_DURATION_MS);
    res.setHeader('Retry-After', '900');
    res.status(429).json({
      error: 'Continuous flood detected. IP blocked for 15 minutes.',
      code: 'IP_FLOOD_BLOCKED',
    });
    return;
  }

  const body = req.body && typeof req.body === 'object' ? req.body : {};
  if (typeof body.website_url === 'string' && body.website_url.trim() !== '') {
    bannedIps.set(ip, now + BAN_DURATION_MS);
    res.status(403).json({ error: 'Automated honeypot violation.' });
    return;
  }

  if (typeof body.dwellMs !== 'number' || body.dwellMs < 1200) {
    res.status(403).json({ error: 'Automated instant submission rejected.' });
    return;
  }

  res.status(200).json({ ok: true, status: 'enquiry_recorded' });
}
