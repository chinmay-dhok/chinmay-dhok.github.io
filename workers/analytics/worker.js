const ALLOWED_ORIGINS = new Set(['https://chinmaydhok.com', 'https://www.chinmaydhok.com']);
const ALLOWED_TYPES = new Set([
  'pageview',
  'resume_download',
  'project_click',
  'secbot_patch',
  'pwa_launch_standalone',
  'pwa_install',
  'cs_started',
  'cs_completed',
  'cs_card_shared',
]);
const MAX_EVENT_BYTES = 4096;
const enc = new TextEncoder();

const SEC_HEADERS = {
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'no-referrer',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
  'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'",
  'X-Permitted-Cross-Domain-Policies': 'none',
  'Cache-Control': 'private, no-store',
  'X-Robots-Tag': 'noindex, nofollow, noarchive',
};

function corsHeaders(origin) {
  const headers = { 'Vary': 'Origin' };
  if (ALLOWED_ORIGINS.has(origin)) {
    headers['Access-Control-Allow-Origin'] = origin;
    headers['Access-Control-Allow-Methods'] = 'GET, HEAD, POST, OPTIONS';
    headers['Access-Control-Allow-Headers'] = 'Content-Type, Authorization';
    headers['Access-Control-Max-Age'] = '600';
  }
  return headers;
}

function json(data, status, origin) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...SEC_HEADERS,
      ...corsHeaders(origin),
    },
  });
}

async function sha256Bytes(input) {
  const buf = await crypto.subtle.digest('SHA-256', enc.encode(String(input)));
  return new Uint8Array(buf);
}

async function sha256Hex(input) {
  const bytes = await sha256Bytes(input);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

async function timingSafeEqualStr(a, b) {
  const ha = await sha256Bytes(a);
  const hb = await sha256Bytes(b);
  return crypto.subtle.timingSafeEqual(ha, hb);
}

async function purgeExpiredEvents(env) {
  await env.DB.prepare("DELETE FROM events WHERE ts < datetime('now', '-30 days')").run();
  await env.DB.prepare("DELETE FROM cyber_safety_submissions WHERE submitted_at < datetime('now', '-90 days')").run().catch(() => {});
}

export default {
  async scheduled(_event, env) {
    await purgeExpiredEvents(env);
  },

  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get('Origin') || '';

    if (request.method === 'OPTIONS') {
      if (origin && !ALLOWED_ORIGINS.has(origin)) {
        return new Response(null, { status: 403, headers: { ...SEC_HEADERS, Vary: 'Origin' } });
      }
      return new Response(null, { status: 204, headers: { ...SEC_HEADERS, ...corsHeaders(origin) } });
    }

    if (url.pathname === '/health' && (request.method === 'GET' || request.method === 'HEAD')) {
      if (request.method === 'HEAD') {
        return new Response(null, {
          status: 200,
          headers: { 'Content-Type': 'application/json; charset=utf-8', ...SEC_HEADERS, ...corsHeaders(origin) },
        });
      }
      return json({ ok: true, service: 'chinmaydhok-analytics' }, 200, origin);
    }

    if (url.pathname === '/event' && request.method === 'POST') {
      if (!ALLOWED_ORIGINS.has(origin)) {
        return json({ error: 'Forbidden origin' }, 403, '');
      }
      if (
        /^(false|0|off|no)$/i.test(String(env.ANALYTICS_TELEMETRY ?? '').trim()) ||
        request.headers.get('DNT') === '1' ||
        request.headers.get('Sec-GPC') === '1'
      ) {
        return json({ ok: true, opted_out: true }, 200, origin);
      }
      const ct = String(request.headers.get('Content-Type') || '').toLowerCase();
      if (!ct.includes('application/json')) {
        return json({ error: 'Unsupported Media Type' }, 415, origin);
      }
      const clHeader = Number(request.headers.get('Content-Length') || 0);
      if (Number.isFinite(clHeader) && clHeader > MAX_EVENT_BYTES) {
        return json({ error: 'Payload too large' }, 413, origin);
      }
      const rawText = await request.text();
      if (rawText.length > MAX_EVENT_BYTES) {
        return json({ error: 'Payload too large' }, 413, origin);
      }

      let body;
      try { body = JSON.parse(rawText); } catch { return json({ error: 'Invalid JSON' }, 400, origin); }
      const eventType = String(body?.event_type || '').slice(0, 32);
      if (!ALLOWED_TYPES.has(eventType)) return json({ error: 'Invalid event_type' }, 400, origin);

      const path = String(body?.path || '/').slice(0, 160).replace(/[^a-zA-Z0-9/_\-.]/g, '');
      const device = body?.device === 'mobile' ? 'mobile' : 'desktop';
      const cf = request.cf || {};
      const rawIp = String(request.headers.get('CF-Connecting-IP') || '').slice(0, 64);
      const salt = env.IP_HASH_SALT || env.ADMIN_TOKEN || '';
      const dayBucket = new Date(Date.now() + 5.5 * 3600 * 1000).toISOString().slice(0, 10);
      const ipHash = rawIp && salt
        ? 'h:' + (await sha256Hex(rawIp + '|' + dayBucket + '|' + salt)).slice(0, 16)
        : '';
      const country = String(cf.country || 'XX').slice(0, 8);
      const city = String(cf.city || '').slice(0, 80);
      const region = String(cf.region || '').slice(0, 80);
      const timezone = String(cf.timezone || '').slice(0, 64);
      const asn = Number.isFinite(Number(cf.asn)) ? Number(cf.asn) : null;
      const asOrg = String(cf.asOrganization || '').slice(0, 120);
      const colo = String(cf.colo || '').slice(0, 16);
      const httpProto = String(cf.httpProtocol || '').slice(0, 24);
      const tlsVer = String(cf.tlsVersion || '').slice(0, 24);
      const ua = String(request.headers.get('User-Agent') || '').slice(0, 180);

      let refHost = 'direct';
      if (typeof body?.referrer === 'string' && body.referrer.startsWith('http')) {
        try {
          const h = new URL(body.referrer).hostname.toLowerCase().replace(/^www\./, '');
          if (h && h !== 'chinmaydhok.com' && !h.endsWith('.chinmaydhok.com')) refHost = h.slice(0, 64);
        } catch {}
      }

      await env.DB.prepare(
        'INSERT INTO events (event_type, path, country, device, referrer_host, ip, city, region, timezone, asn, as_org, colo, http_proto, tls_ver, user_agent) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
      ).bind(eventType, path || '/', country, device, refHost, ipHash, city, region, timezone, asn, asOrg, colo, httpProto, tlsVer, ua).run();

      // Backup opportunistic cleanup (primary runs daily via scheduled() cron)
      if (Math.random() < 0.05) {
        await purgeExpiredEvents(env);
      }

      return json({ ok: true }, 201, origin);
    }

    if (url.pathname === '/cyber-safety-save' && request.method === 'POST') {
      if (!ALLOWED_ORIGINS.has(origin)) {
        return json({ error: 'Forbidden origin' }, 403, '');
      }
      const ct = String(request.headers.get('Content-Type') || '').toLowerCase();
      if (!ct.includes('application/json')) {
        return json({ error: 'Unsupported Media Type' }, 415, origin);
      }
      const rawText = await request.text();
      if (rawText.length > 1024) {
        return json({ error: 'Payload too large' }, 413, origin);
      }
      let body;
      try { body = JSON.parse(rawText); } catch { return json({ error: 'Invalid JSON' }, 400, origin); }
      if (body?.consent !== true) {
        return json({ error: 'Explicit opt-in consent is required.' }, 400, origin);
      }
      const score = Number(body?.score);
      const answeredCount = Number(body?.answered_count);
      if (!Number.isInteger(score) || score < 0 || score > 100) {
        return json({ error: 'Invalid score.' }, 400, origin);
      }
      if (!Number.isInteger(answeredCount) || answeredCount < 1 || answeredCount > 12) {
        return json({ error: 'Invalid answered_count.' }, 400, origin);
      }
      const rawName = typeof body?.display_name === 'string' ? body.display_name : '';
      const displayName = rawName.replace(/[\u0000-\u001f\u007f<>]/g, '').trim().slice(0, 60);
      const tier = typeof body?.tier === 'string'
        ? body.tier.replace(/[\u0000-\u001f\u007f<>]/g, '').trim().slice(0, 32)
        : '';
      const pillars = {};
      if (body?.pillar_scores && typeof body.pillar_scores === 'object' && !Array.isArray(body.pillar_scores)) {
        for (const k of ['banking', 'social', 'accounts', 'scams']) {
          const v = Number(body.pillar_scores[k]);
          if (Number.isInteger(v) && v >= 0 && v <= 100) pillars[k] = v;
        }
      }

      // Separate table, zero IP / User-Agent / email / cookie — auto-deleted after 90 days.
      await env.DB.prepare(
        'INSERT INTO cyber_safety_submissions (display_name, score, tier, answered_count, pillar_scores_json) VALUES (?, ?, ?, ?, ?)'
      ).bind(displayName, score, tier, answeredCount, JSON.stringify(pillars)).run();

      if (Math.random() < 0.05) {
        await env.DB.prepare("DELETE FROM cyber_safety_submissions WHERE submitted_at < datetime('now', '-90 days')").run().catch(() => {});
      }

      return json({ ok: true, retention_days: 90 }, 201, origin);
    }

    if (url.pathname === '/stats' && request.method === 'GET') {
      const auth = request.headers.get('Authorization') || '';
      if (!env.ADMIN_TOKEN || !auth.startsWith('Bearer ')) {
        return json({ error: 'Unauthorized' }, 401, origin);
      }
      const supplied = auth.slice(7);
      const valid = await timingSafeEqualStr(supplied, env.ADMIN_TOKEN);
      if (!valid) {
        return json({ error: 'Unauthorized' }, 401, origin);
      }

      const days = Math.min(90, Math.max(1, Number(url.searchParams.get('days')) || 30));
      const since = '-' + days + ' days';
      const eventTypeFilter = url.searchParams.get('event_type') || '';
      const deviceFilter = url.searchParams.get('device') || '';
      const countryFilter = url.searchParams.get('country') || '';

      const clauses = ["ts >= datetime('now', ?)"];
      const binds = [since];
      if (ALLOWED_TYPES.has(eventTypeFilter)) {
        clauses.push('event_type = ?');
        binds.push(eventTypeFilter);
      }
      if (deviceFilter === 'mobile' || deviceFilter === 'desktop') {
        clauses.push('device = ?');
        binds.push(deviceFilter);
      }
      if (countryFilter && /^[A-Z]{2}$/.test(countryFilter)) {
        clauses.push('country = ?');
        binds.push(countryFilter);
      }
      const where = clauses.join(' AND ');
      const run = (sql) => env.DB.prepare(sql).bind(...binds);

      const [totals, uniqueIps, byType, topPages, countries, cities, networks, devices, referrers, daily, recent, allCountries] = await Promise.all([
        run('SELECT COUNT(*) AS total FROM events WHERE ' + where).first(),
        run("SELECT COUNT(DISTINCT ip) AS unique_ips FROM events WHERE ip IS NOT NULL AND ip != '' AND " + where).first(),
        env.DB.prepare("SELECT event_type, COUNT(*) AS count FROM events WHERE ts >= datetime('now', ?) GROUP BY event_type ORDER BY count DESC").bind(since).all(),
        run('SELECT path, COUNT(*) AS count FROM events WHERE ' + where + ' GROUP BY path ORDER BY count DESC LIMIT 12').all(),
        run('SELECT country, COUNT(*) AS count FROM events WHERE ' + where + ' GROUP BY country ORDER BY count DESC LIMIT 12').all(),
        run("SELECT COALESCE(NULLIF(city, ''), 'Unknown') AS city, COUNT(*) AS count FROM events WHERE " + where + ' GROUP BY city ORDER BY count DESC LIMIT 12').all(),
        run("SELECT COALESCE(NULLIF(as_org, ''), 'Unknown') AS as_org, COUNT(*) AS count FROM events WHERE " + where + ' GROUP BY as_org ORDER BY count DESC LIMIT 12').all(),
        run('SELECT device, COUNT(*) AS count FROM events WHERE ' + where + ' GROUP BY device ORDER BY count DESC').all(),
        run('SELECT referrer_host, COUNT(*) AS count FROM events WHERE ' + where + ' GROUP BY referrer_host ORDER BY count DESC LIMIT 12').all(),
        run("SELECT date(ts, '+5 hours', '+30 minutes') AS day, COUNT(*) AS count FROM events WHERE " + where + ' GROUP BY day ORDER BY day ASC').all(),
        run('SELECT ts, event_type, path, ip, city, region, country, asn, as_org, colo, device, referrer_host, http_proto, tls_ver FROM events WHERE ' + where + ' ORDER BY id DESC LIMIT 50').all(),
        env.DB.prepare("SELECT DISTINCT country FROM events WHERE ts >= datetime('now', ?) AND country IS NOT NULL ORDER BY country ASC").bind(since).all()
      ]);

      return json({
        days,
        filters: { event_type: eventTypeFilter || 'all', device: deviceFilter || 'all', country: countryFilter || 'all' },
        total_events: totals?.total || 0,
        unique_ips: uniqueIps?.unique_ips || 0,
        by_type: byType.results || [],
        top_pages: topPages.results || [],
        countries: countries.results || [],
        cities: cities.results || [],
        networks: networks.results || [],
        devices: devices.results || [],
        referrers: referrers.results || [],
        daily: daily.results || [],
        recent_events: recent.results || [],
        all_countries: (allCountries.results || []).map(r => r.country)
      }, 200, origin);
    }

    return json({ error: 'Not found' }, 404, origin);
  }
};
