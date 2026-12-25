const http = require('http'), fs = require('fs'), path = require('path');
const { WebSocketServer } = require('ws');
const crypto = require('crypto');
// Admin password comes ONLY from the ADMIN_PASSWORD environment variable (never stored in the project files).
const ADMIN_PW = process.env.ADMIN_PASSWORD || '';
const pwHash = s => crypto.createHash('sha256').update(String(s)).digest();
const pwOk = s => !!ADMIN_PW && typeof s === 'string' && crypto.timingSafeEqual(pwHash(s), pwHash(ADMIN_PW));

const PORT = process.env.PORT || 8080;
const ROOT = path.join(__dirname, 'public');
const THREE = path.join(__dirname, 'node_modules/three/build/three.min.js');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css',
  '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.gif': 'image/gif', '.svg': 'image/svg+xml' };

const server = http.createServer((req, res) => {
  const url = req.url.split('?')[0];
  if (url === '/health') return res.end('ok');
  if (url === '/api/admin/status') { res.setHeader('Content-Type', 'application/json'); return res.end(JSON.stringify({ configured: !!ADMIN_PW })); }
  if (url === '/api/admin/login' && req.method === 'POST') {
    let body = '';
    req.on('data', c => { body += c; if (body.length > 1024) req.destroy(); });
    req.on('end', () => {
      let p = ''; try { p = JSON.parse(body).p; } catch {}
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ ok: pwOk(p) }));
    });
    return;
  }
  if (url === '/api/pay/wallet') { res.writeHead(501, { 'Content-Type': 'application/json' }); return res.end(JSON.stringify({ msg: 'PAYMENT GATEWAY IS NOT CONNECTED YET' })); }
  if (url === '/api/pay/mp') { res.writeHead(501, { 'Content-Type': 'application/json' }); return res.end(JSON.stringify({ msg: 'PAYMENT GATEWAY IS NOT CONNECTED YET' })); }
  if (url === '/api/config') { res.setHeader('Content-Type', 'application/json'); return res.end(JSON.stringify({ test: process.env.TEST_MODE === '1' })); }
    const file = url === '/vendor/three.min.js' ? THREE : path.join(ROOT, url === '/' ? 'index.html' : url);
  if (file !== THREE && !file.startsWith(ROOT + path.sep)) return res.writeHead(403).end();
  fs.readFile(file, (err, data) => {
    if (err) return res.writeHead(404).end('not found');
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
    res.end(data);
  });
});

// Multiplayer relay: the room host runs the game, the server only forwards messages.
const rooms = new Map();
// Paid multiplayer: every player needs a paid 10-minute session (5,000 Toman each, 10,000 per 10-minute room).
const SESSION_MS = 10 * 60 * 1000;
// Payment gate is OFF by default. Set MP_PAY_REQUIRED=1 on the server to turn it on.
const payRequired = () => process.env.MP_PAY_REQUIRED === '1';
const paidOk = ws => !payRequired() || (ws.paidUntil || 0) > Date.now();
function grantSession(ws) { // called only after the payment gateway confirms a payment
  ws.paidUntil = Date.now() + SESSION_MS;
  clearTimeout(ws.exp);
  ws.exp = setTimeout(() => endSession(ws), SESSION_MS);
}
function endSession(ws) {
  const r = ws.room;
  if (!r) return;
  ws.room = null;
  r.clients.delete(ws.id);
  send(ws, { t: 'err', msg: 'TIME ENDED - PAY 5,000 TOMAN TO PLAY 10 MORE MINUTES' });
  if (ws.id === r.host) {
    rooms.delete(r.code);
    for (const c of r.clients.values()) { c.room = null; send(c, { t: 'closed' }); }
    r.clients.clear();
  } else for (const c of r.clients.values()) send(c, { t: 'players', players: list(r), hid: r.host });
}
const MAX_PLAYERS = 6;
let nextId = 1;
const send = (ws, m) => ws.readyState === 1 && ws.send(JSON.stringify(m));
const list = room => [...room.clients.values()].map(c => ({ id: c.id, name: c.name }));
const clean = n => String(n || 'Player').slice(0, 14);
function newCode() {
  const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let c;
  do c = Array.from({ length: 4 }, () => A[Math.random() * A.length | 0]).join(''); while (rooms.has(c));
  return c;
}

const wss = new WebSocketServer({ server, maxPayload: 1024 * 1024, perMessageDeflate: false });
wss.on('connection', ws => {
  ws.id = 'p' + nextId++;
  ws.miss = 0;
  ws._socket.setNoDelay(true);
  ws.on('pong', () => (ws.miss = 0));
  ws.on('error', () => {});
  ws.on('message', raw => {
    let m;
    try { m = JSON.parse(raw); } catch { return; }
    if (!m) return;
    ws.miss = 0;
    if (m.t === 'ping') return;
    const room = ws.room;
    if ((m.t === 'create' || m.t === 'join') && !room && !paidOk(ws)) {
      return send(ws, { t: 'err', msg: 'PAYMENT REQUIRED: 5,000 TOMAN PER PLAYER FOR 10 MINUTES' });
    }
    if (m.t === 'create' && !room) {
      const r = { code: newCode(), host: ws.id, df: Number(m.df) || 0, started: false, clients: new Map([[ws.id, ws]]) };
      ws.name = clean(m.name); ws.room = r; rooms.set(r.code, r);
      send(ws, { t: 'created', id: ws.id, code: r.code, df: r.df, players: list(r) });
    } else if (m.t === 'join' && !room) {
      const r = rooms.get(String(m.code).toUpperCase());
      if (!r) return send(ws, { t: 'err', msg: 'ROOM NOT FOUND' });
      if (r.clients.size >= MAX_PLAYERS) return send(ws, { t: 'err', msg: 'ROOM IS FULL' });
      ws.name = clean(m.name); ws.room = r; r.clients.set(ws.id, ws);
      send(ws, { t: 'joined', id: ws.id, hid: r.host, code: r.code, df: r.df, started: r.started, players: list(r) });
      for (const c of r.clients.values())
        if (c !== ws) send(c, { t: 'players', players: list(r), hid: r.host, joined: ws.id });
      // A late joiner needs the host to send the world state once it has started.
    } else if (m.t === 'start' && room && room.host === ws.id) {
      room.started = true;
      for (const c of room.clients.values()) send(c, { t: 'start', df: room.df });
    } else if (m.t === 'r' && room) {
      for (const c of room.clients.values())
        if (c !== ws && (!m.to || m.to === c.id)) send(c, { t: 'r', from: ws.id, d: m.d });
    }
  });
  ws.on('close', (code) => {
    clearTimeout(ws.exp);
    const r = ws.room;
    console.log('close', ws.id, code, r ? (ws.id === r.host ? 'host' : 'guest') + ' of ' + r.code : 'no room');
    if (!r) return;
    r.clients.delete(ws.id);
    if (ws.id === r.host) {
      rooms.delete(r.code);
      for (const c of r.clients.values()) { c.room = null; send(c, { t: 'closed' }); }
    } else for (const c of r.clients.values()) send(c, { t: 'players', players: list(r), hid: r.host });
  });
});

setInterval(() => {
  for (const ws of wss.clients) {
    if (++ws.miss > 3) { console.log('terminate (no pong)', ws.id); ws.terminate(); continue; }
    try { ws.ping(); } catch {}
  }
}, 20000);

process.on('uncaughtException', e => console.error('uncaught', e));
process.on('unhandledRejection', e => console.error('unhandled', e));

server.listen(PORT, () => console.log('listening on ' + PORT));
