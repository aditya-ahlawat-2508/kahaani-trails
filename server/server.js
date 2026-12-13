// Tiny proxy for the "Plan my trip" chat. The API key is read from the environment, never from the page or repo.
// Env: ANTHROPIC_API_KEY (required), ALLOWED_ORIGIN (your site, e.g. https://you.github.io), MODEL (optional)
const http = require('http');
const KEY = process.env.ANTHROPIC_API_KEY;
const ORIGIN = process.env.ALLOWED_ORIGIN || '';
const MODEL = process.env.MODEL || 'claude-haiku-5-5';
const TRIPS = {
  'jodhpur-jaisalmer': 'Jodhpur and Jaisalmer: desert, forts, camel safari',
  'amritsar': 'Amritsar: Golden Temple, Wagah border, short trip',
  'manali-sissu': 'Manali, Sissu and Koksar: snow, mountains',
  'shimla-narkanda': 'Shimla, Narkanda, Theog and Chail: apple orchards, easy hills',
  'jibhi': 'Jibhi, Shoja and Shangarh: quiet forests and valleys',
  'udaipur-chittorgarh': 'Udaipur and Chittorgarh: lakes, palaces, forts',
  'rishikesh-mussoorie-chakrata': 'Rishikesh, Mussoorie and Chakrata: Ganga, rafting, hills',
  'tehri-gangotri': 'Tehri, Uttarkashi, Harsil and Gangotri: lake, Himalayan pilgrimage',
  'badrinath-chopta': 'Badrinath, Chopta and Tungnath: high-altitude pilgrimage and meadows',
  'nainital-mukteshwar': 'Nainital, Bhimtal and Mukteshwar: lakes and orchards'
};
const hits = new Map();
function limited(ip) { // 20 requests per 10 minutes per IP
  const now = Date.now(), a = (hits.get(ip) || []).filter(t => now - t < 600000);
  a.push(now); hits.set(ip, a); return a.length > 20;
}
function send(res, code, obj) {
  res.writeHead(code, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': ORIGIN || '*', 'Access-Control-Allow-Headers': 'Content-Type' });
  res.end(JSON.stringify(obj));
}
http.createServer((req, res) => {
  if (req.method === 'OPTIONS') return send(res, 204, {});
  if (req.url === '/health') return send(res, 200, { ok: true });
  if (req.method !== 'POST') return send(res, 404, {});
  if (!KEY) return send(res, 503, { error: 'not configured' });
  if (limited(req.socket.remoteAddress)) return send(res, 429, { error: 'slow down' });
  let body = '';
  req.on('data', c => { body += c; if (body.length > 4000) req.destroy(); });
  req.on('end', async () => {
    try {
      const j = JSON.parse(body), best = TRIPS[j.best];
      if (!best) return send(res, 400, { error: 'bad trip' });
      const alts = (j.alternatives || []).map(x => TRIPS[x]).filter(Boolean);
      const a = j.answers || {};
      const prompt = `A family told a trip planner: moods ${JSON.stringify(a.moods || [])}, youngest child age ${a.minAge ?? 'unknown'}, months ${JSON.stringify(a.months || [])}, budget per adult ${a.budget ?? 'flexible'}, families ${a.families ?? 'unknown'}, days ${a.days ?? 'flexible'}.
Best match: ${best}. Alternatives: ${alts.join('; ')}.
Write a warm 2-3 sentence note recommending the best match and why it suits this family, in ${j.lang === 'hi' ? 'Hindi written in Devanagari script' : j.lang === 'hl' ? 'Hinglish (Hindi in Roman script)' : 'English'}. Do not invent prices, dates or facts beyond what is given.`;
      const r = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'x-api-key': KEY, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
        body: JSON.stringify({ model: MODEL, max_tokens: 300, messages: [{ role: 'user', content: prompt }] })
      });
      const d = await r.json();
      send(res, 200, { reply: (d.content && d.content[0] && d.content[0].text) || '' });
    } catch (e) { send(res, 500, { error: 'failed' }); }
  });
}).listen(process.env.PORT || 3000);
