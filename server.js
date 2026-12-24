const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { WebSocketServer } = require('ws');
const QUESTIONS = require('./questions');

const CATS = ['blanding', ...new Set(QUESTIONS.map(k => k.cat))];
const MAX_PLAYERS = 12;
const MAX_ROOMS = 2000;
const LETTERS = 'ABCDEFGHJKLMNPRSTUVXYZ'; // uten I, O, Q og W
const SPEED = Number(process.env.SPEED) || 1; // testene spiller raskere
const T = {
  countdown: 3500 / SPEED, reveal: 5000 / SPEED,
  reading: 60000 / SPEED, askerGone: 10000 / SPEED,
  answer: 7000 / SPEED,
  lobbyGone: 20000 / SPEED, roomGone: 120000 / SPEED,
};
const MISS = -50;
// Rett svar gir poeng etter tida: [innen så mange ms, poeng]. Senere enn siste trinn gir 0.
const STEPS = [[2000, 200], [3000, 150], [4000, 100], [5000, 50], [6000, 25]].map(([ms, p]) => [ms / SPEED, p]);
const pointsFor = ms => (STEPS.find(([max]) => ms <= max) || [0, 0])[1];
const GRACE = 250; // litt slingringsmonn for treg mobildekning

const PUBLIC = path.join(__dirname, 'public');
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
// Bare disse filene kan hentes, så ingen sti fra nettet når filsystemet.
const FILES = new Map(fs.readdirSync(PUBLIC).filter(f => TYPES[path.extname(f)]).map(f => ['/' + f, f]));
FILES.set('/', 'index.html');

const rooms = new Map();
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = crypto.randomInt(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };

function newCode() {
  let c;
  do c = Array.from({ length: 4 }, () => LETTERS[crypto.randomInt(LETTERS.length)]).join(''); while (rooms.has(c));
  return c;
}
const cleanName = n => String(n ?? '').replace(/[\p{C}\s]+/gu, ' ').trim().slice(0, 14).trim();
const online = r => r.players.filter(p => p.ws);
const send = (ws, m) => { if (ws && ws.readyState === 1) ws.send(JSON.stringify(m)); };

function view(r, me) {
  const shown = r.phase === 'reveal', open = r.phase === 'question', asking = me.id === r.asker;
  const v = {
    t: 'state', code: r.code, phase: r.phase, you: me.id, host: r.host, asker: r.asker, laps: r.laps, flip: r.flip, cat: r.cat,
    theme: r.q && ['reading', 'question', 'reveal'].includes(r.phase) ? r.q.cat : r.cat,
    round: r.round, total: r.round + r.queue.length,
    left: Math.max(0, r.ends - Date.now()),
    players: r.players.map(p => ({
      id: p.id, name: p.name, score: p.score, on: !!p.ws, answered: !!p.answer,
      ...(shown && { delta: p.delta, result: p.result, ms: p.answer && Math.round(p.answer.ms) }),
    })),
  };
  // Bare den som spør, får spørsmålet. De andre får svarene først når det er åpnet.
  if (r.q && (shown || open || (r.phase === 'reading' && asking))) {
    v.q = { options: r.q.options };
    if (shown || asking) v.q.text = r.q.q;
    if (shown || open) Object.assign(v.q, { mode: r.q.mode, limit: r.q.limit, steps: STEPS, mine: me.answer ? me.answer.i : null });
    if (shown) v.q.target = r.q.target;
  }
  return v;
}
const push = r => r.players.forEach(p => send(p.ws, view(r, p)));

function later(r, ms, fn) {
  clearTimeout(r.timer);
  r.ends = Date.now() + ms;
  r.timer = setTimeout(fn, ms);
}
function start(r) {
  r.players = online(r);
  r.players.forEach(p => { p.score = 0; p.answer = null; });
  // Alle stiller like mange spørsmål, og svarer dermed like mange ganger.
  const order = shuffle(r.players.map(p => p.id));
  r.queue = Array.from({ length: r.laps }, () => order).flat();
  r.round = 0;
  r.q = null;
  r.asker = null;
  // Med veksling skal om lag hvert tredje spørsmål besvares riktig, men aldri de to første.
  const rest = Math.max(0, r.queue.length - 2), flips = r.flip ? Math.ceil(rest * 0.25) : 0;
  r.modes = ['feil', 'feil', ...shuffle(Array.from({ length: rest }, (_, i) => (i < flips ? 'riktig' : 'feil')))];
  r.phase = 'countdown';
  later(r, T.countdown, () => nextTurn(r));
  push(r);
}
// Skal man svare feil, lokker et opplagt riktig svar. Skal man svare riktig, lokker et lurespørsmål.
function draw(r, mode) {
  if (!r.deck.length) r.deck = shuffle(QUESTIONS.filter(k => r.cat === 'blanding' || k.cat === r.cat));
  const lur = crypto.randomInt(100) < (mode === 'riktig' ? 80 : r.flip ? 25 : 10);
  const i = r.deck.findIndex(k => (k.type === 'lur') === lur);
  return r.deck.splice(Math.max(0, i), 1)[0];
}
function nextTurn(r) {
  r.asker = null;
  while (r.queue.length && !r.asker) {
    const id = r.queue.shift();
    if (r.players.some(p => p.id === id && p.ws)) r.asker = id;
  }
  if (!r.asker) return finish(r);
  const mode = r.modes[r.round] || 'feil';
  const base = draw(r, mode);
  const options = shuffle([base.right, base.wrong]);
  r.q = { q: base.q, cat: base.cat, options, mode, limit: T.answer, target: options.indexOf(mode === 'feil' ? base.wrong : base.right) };
  r.round++;
  r.players.forEach(p => { p.answer = null; });
  r.phase = 'reading';
  later(r, T.reading, () => skipTurn(r));
  push(r);
}
function skipTurn(r) {
  r.round--;
  nextTurn(r);
}
function finish(r) {
  clearTimeout(r.timer);
  r.phase = 'final';
  r.ends = 0;
  push(r);
}
function openAnswers(r) {
  const limit = r.q.limit;
  r.phase = 'question';
  later(r, limit + GRACE, () => reveal(r));
  r.asked = performance.now();
  r.ends = Date.now() + limit;
  push(r);
}
function reveal(r) {
  for (const p of r.players) {
    p.result = p.id === r.asker ? 'spurte' : !p.answer ? 'treg' : p.answer.i === r.q.target ? 'ok' : 'bom';
    p.delta = p.result === 'ok' ? pointsFor(p.answer.ms) : p.result === 'bom' ? MISS : 0;
    p.score += p.delta;
  }
  r.phase = 'reveal';
  later(r, T.reveal, () => nextTurn(r));
  push(r);
}
const answerers = r => online(r).filter(p => p.id !== r.asker);
function checkAll(r) {
  if (r.phase === 'question' && answerers(r).every(p => p.answer)) reveal(r);
}
function fixHost(r) {
  if (!r.players.some(p => p.id === r.host && p.ws)) { const n = online(r)[0]; if (n) r.host = n.id; }
}
function removePlayer(r, p) {
  r.players = r.players.filter(x => x !== p);
  r.queue = r.queue.filter(id => id !== p.id);
  fixHost(r);
  if (r.phase === 'reading' && r.asker === p.id) skipTurn(r);
}
function closeIfEmpty(r) {
  clearTimeout(r.gone);
  if (online(r).length) return;
  r.gone = setTimeout(() => { if (!online(r).length) { clearTimeout(r.timer); rooms.delete(r.code); } }, T.roomGone);
}
function attach(ws, r, p) {
  if (p.ws && p.ws !== ws) { const old = p.ws; old.seat = null; send(old, { t: 'replaced' }); old.close(); }
  p.ws = ws;
  ws.seat = { r, p };
  clearTimeout(p.gone);
  clearTimeout(r.gone);
  fixHost(r);
  if (r.phase === 'reading' && r.asker === p.id) later(r, T.reading, () => skipTurn(r));
  send(ws, { t: 'joined', code: r.code, token: p.token });
  push(r);
}
function addPlayer(r, name) {
  const p = { id: crypto.randomBytes(4).toString('hex'), token: crypto.randomBytes(16).toString('hex'), name, score: 0, delta: 0, result: 'treg', answer: null, ws: null };
  r.players.push(p);
  return p;
}
function leave(ws, forGood) {
  const s = ws.seat;
  if (!s) return;
  ws.seat = null;
  const { r, p } = s;
  p.ws = null;
  if (forGood) { removePlayer(r, p); checkAll(r); }
  else {
    fixHost(r);
    if (r.phase === 'reading' && r.asker === p.id) later(r, T.askerGone, () => skipTurn(r));
    // En mobil som låses i lobbyen, får litt tid på å komme tilbake.
    p.gone = setTimeout(() => { if (!p.ws && r.phase === 'lobby') { removePlayer(r, p); push(r); } }, T.lobbyGone);
  }
  closeIfEmpty(r);
  push(r);
}

const err = (ws, text) => send(ws, { t: 'error', text });
const handlers = {
  create(ws, m) {
    if (ws.seat) return;
    const name = cleanName(m.name);
    if (!name) return err(ws, 'Skriv inn et nick først.');
    if (rooms.size >= MAX_ROOMS) return err(ws, 'Det er fullt akkurat nå. Prøv igjen om litt.');
    const r = { code: newCode(), phase: 'lobby', players: [], host: null, round: 0, laps: 3, flip: false, cat: 'blanding', asker: null, queue: [], modes: [], ends: 0, deck: [], q: null };
    rooms.set(r.code, r);
    const p = addPlayer(r, name);
    r.host = p.id;
    attach(ws, r, p);
  },
  join(ws, m) {
    if (ws.seat) return;
    const r = rooms.get(String(m.code ?? '').trim().toUpperCase());
    if (!r) return err(ws, 'Fant ikke rommet. Sjekk koden.');
    const name = cleanName(m.name);
    if (!name) return err(ws, 'Skriv inn et nick først.');
    if (r.players.length >= MAX_PLAYERS) return err(ws, 'Rommet er fullt (maks 12 spillere).');
    if (r.players.some(p => p.name.toLowerCase() === name.toLowerCase())) return err(ws, 'Nicket er tatt i dette rommet. Velg et annet.');
    const p = addPlayer(r, name);
    if (['countdown', 'reading', 'question', 'reveal'].includes(r.phase)) r.queue.push(p.id); // får én tur til slutt
    attach(ws, r, p);
  },
  back(ws, m) {
    if (ws.seat) return;
    const r = rooms.get(String(m.code ?? ''));
    const p = r && r.players.find(x => x.token === m.token);
    if (!p) return send(ws, { t: 'gone' });
    attach(ws, r, p);
  },
  settings(ws, m) {
    const { r, p } = ws.seat || {};
    if (!r || p.id !== r.host || (r.phase !== 'lobby' && r.phase !== 'final')) return;
    if ([1, 2, 3, 5].includes(m.laps)) r.laps = m.laps;
    if (typeof m.flip === 'boolean') r.flip = m.flip;
    if (CATS.includes(m.cat) && m.cat !== r.cat) { r.cat = m.cat; r.deck = []; }
    push(r);
  },
  start(ws) {
    const { r, p } = ws.seat || {};
    if (r && p.id === r.host && (r.phase === 'lobby' || r.phase === 'final') && online(r).length > 1) start(r);
  },
  open(ws, m) {
    const { r, p } = ws.seat || {};
    if (r && r.phase === 'reading' && p.id === r.asker && m.round === r.round && answerers(r).length) openAnswers(r);
  },
  answer(ws, m) {
    const { r, p } = ws.seat || {};
    if (!r || r.phase !== 'question' || p.id === r.asker || p.answer || m.round !== r.round || (m.i !== 0 && m.i !== 1)) return;
    p.answer = { i: m.i, ms: performance.now() - r.asked };
    push(r);
    checkAll(r);
  },
  lobby(ws) {
    const { r, p } = ws.seat || {};
    if (!r || p.id !== r.host || r.phase !== 'final') return;
    r.phase = 'lobby';
    r.players = online(r);
    r.players.forEach(x => { x.score = 0; x.answer = null; });
    push(r);
  },
  leave(ws) { leave(ws, true); },
};

const server = http.createServer((req, res) => {
  const url = req.url.split('?')[0];
  if (url === '/helse') return res.end('ok');
  const file = FILES.get(url);
  if (!file || (req.method !== 'GET' && req.method !== 'HEAD')) { res.writeHead(404); return res.end('Fant ikke siden'); }
  res.writeHead(200, {
    'Content-Type': TYPES[path.extname(file)],
    'Cache-Control': file.endsWith('.woff2') ? 'public, max-age=31536000' : 'no-cache',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'no-referrer',
    'Content-Security-Policy': "default-src 'self'; connect-src 'self' ws: wss:; frame-ancestors 'none'",
  });
  if (req.method === 'HEAD') return res.end();
  fs.createReadStream(path.join(PUBLIC, file)).pipe(res);
});

const wss = new WebSocketServer({ server, maxPayload: 1024 });
wss.on('connection', ws => {
  ws.alive = true;
  ws.budget = 20;
  ws.on('pong', () => { ws.alive = true; });
  ws.on('error', () => {});
  ws.on('close', () => leave(ws, false));
  ws.on('message', data => {
    if (--ws.budget < 0) return ws.terminate();
    let m;
    try { m = JSON.parse(data); } catch { return; }
    if (m && typeof m === 'object' && Object.hasOwn(handlers, m.t)) handlers[m.t](ws, m);
  });
});
const refill = setInterval(() => wss.clients.forEach(ws => { ws.budget = Math.min(20, ws.budget + 5); }), 1000);
const beat = setInterval(() => wss.clients.forEach(ws => {
  if (!ws.alive) return ws.terminate();
  ws.alive = false;
  ws.ping();
}), 15000);
server.on('close', () => { clearInterval(refill); clearInterval(beat); });

if (require.main === module) server.listen(process.env.PORT || 3000, () => console.log(`Helt feil kjører på http://localhost:${server.address().port}`));
module.exports = { server, wss, rooms, pointsFor };
