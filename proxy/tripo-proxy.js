// Cloudflare Worker: lets Rupa 3D call the Tripo API from the browser when Tripo blocks direct browser (CORS) requests.
// Deploy: Cloudflare dashboard → Workers & Pages → Create → Worker → paste this file → Deploy.
// Then paste the worker URL (e.g. https://tripo-proxy.yourname.workers.dev) into Rupa → Image → Engine: Tripo → Proxy.
// Your Tripo key is sent by Rupa with each request; this worker does not store it.
const ALLOWED = ['https://khgeo.github.io', 'http://localhost:8000']; // pages allowed to use this proxy
const API = 'https://openapi.tripo3d.com';

export default {
  async fetch(req) {
    const origin = req.headers.get('Origin') || '';
    const cors = {
      'Access-Control-Allow-Origin': ALLOWED.includes(origin) ? origin : ALLOWED[0],
      'Access-Control-Allow-Headers': 'Authorization, Content-Type',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Vary': 'Origin',
    };
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (!ALLOWED.includes(origin)) return new Response('origin not allowed', { status: 403, headers: cors });
    const u = new URL(req.url);
    let target;
    if (u.pathname === '/fetch') { // download a finished model from Tripo's CDN
      target = u.searchParams.get('url') || '';
      if (!/^https:\/\/([a-z0-9-]+\.)*tripo3d\.(com|ai)\//i.test(target)) return new Response('bad url', { status: 400, headers: cors });
    } else if (u.pathname.startsWith('/v3/')) {
      target = API + u.pathname + u.search;
    } else return new Response('not found', { status: 404, headers: cors });
    const headers = {};
    for (const h of ['Authorization', 'Content-Type']) { const v = req.headers.get(h); if (v) headers[h] = v; }
    const r = await fetch(target, { method: req.method, headers, body: req.method === 'POST' ? await req.arrayBuffer() : undefined });
    const out = new Headers(r.headers); for (const [k, v] of Object.entries(cors)) out.set(k, v);
    return new Response(r.body, { status: r.status, headers: out });
  },
};
