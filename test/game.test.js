process.env.SPEED = '20';
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const WebSocket = require('ws');
const { server, wss, rooms, pointsFor } = require('../server');
const QUESTIONS = require('../questions');

let url;
before(() => new Promise(ok => server.listen(0, () => { url = `ws://localhost:${server.address().port}`; ok(); })));
after(() => { wss.clients.forEach(c => c.terminate()); server.close(); setTimeout(() => process.exit(), 100).unref(); });

function client() {
  const ws = new WebSocket(url), log = [], waits = [];
  ws.on('message', d => { const m = JSON.parse(d); log.push(m); c.onmsg?.(m); for (const w of [...waits]) if (w.f(m)) { waits.splice(waits.indexOf(w), 1); w.ok(m); } });
  const c = { ws, log, send: m => ws.send(JSON.stringify(m)), next: f => new Promise((ok, no) => { const t = setTimeout(() => no(new Error('ventet for lenge')), 8000); waits.push({ f, ok: m => { clearTimeout(t); ok(m); } }); }) };
  return new Promise(ok => ws.on('open', () => ok(c)));
}
const isState = phase => m => m.t === 'state' && m.phase === phase;
test('spørsmålene er gyldige og unike', () => {
  for (const k of QUESTIONS) assert.ok(k.q && k.right && k.wrong && k.right !== k.wrong, JSON.stringify(k));
  assert.equal(new Set(QUESTIONS.map(k => k.q)).size, QUESTIONS.length);
  assert.equal(QUESTIONS.length, 500);
  for (const k of QUESTIONS) {
    assert.ok(['refleks', 'vri', 'lur'].includes(k.type), k.q);
    assert.ok(['dyr', 'mat', 'tall', 'verden', 'natur', 'ord', 'hverdag'].includes(k.cat), k.q);
    assert.ok(k.q.length <= 90 && k.right.length <= 24 && k.wrong.length <= 24, k.q);
  }
});

async function room(...names) {
  const cs = [];
  let code;
  for (const name of names) {
    const c = await client(), j = c.next(m => m.t === 'joined');
    c.send(code ? { t: 'join', name, code } : { t: 'create', name });
    const m = await j;
    code = m.code; c.token = m.token; c.name = name;
    cs.push(c);
  }
  return { cs, code };
}
const targetOf = (code, q) => { const k = QUESTIONS.find(x => x.q === rooms.get(code).q.q); return q.options.indexOf(q.mode === 'feil' ? k.wrong : k.right); };

test('turene går på rundgang, bare den som spør ser spørsmålet, og raskest får mest', async () => {
  const { cs: [a, b, c], code } = await room('Ada', 'Bo', 'Cy');
  const askers = [], deltas = [];
  // Ada svarer rett med en gang, Bo rett etter to og et halvt sekund (skalert), og Cy bommer.
  for (const [x, wait, ok] of [[a, 0, true], [b, 125, true], [c, 0, false]]) {
    x.onmsg = m => {
      if (m.t !== 'state') return;
      const mine = m.asker === m.you;
      if (m.phase === 'reading') {
        assert.equal(!!m.q, mine);
        if (mine) { assert.ok(m.q.text); assert.equal(m.q.mode, undefined); if (x.did !== m.round) { x.did = m.round; askers.push(x.name); x.send({ t: 'open', round: m.round }); } }
        else x.send({ t: 'open', round: m.round }); // skal ignoreres
      }
      if (m.phase === 'question') {
        assert.equal(!!m.q.text, mine);
        assert.equal(m.q.target, undefined);
        if (x.ans !== m.round) { x.ans = m.round; const t = targetOf(code, m.q); setTimeout(() => x.send({ t: 'answer', round: m.round, i: ok ? t : 1 - t }), mine ? 0 : wait); }
      }
      if (m.phase === 'reveal' && x === a) deltas.push(Object.fromEntries(m.players.map(p => [p.name, p.id === m.asker ? null : p.delta])));
    };
  }
  const end = a.next(isState('final'));
  a.send({ t: 'settings', laps: 2 });
  b.send({ t: 'settings', laps: 5, flip: true }); // ikke vert, skal ignoreres
  b.send({ t: 'start' });
  a.send({ t: 'start' });
  await end;
  assert.equal(askers.length, 6);
  assert.equal(new Set(askers.slice(0, 3)).size, 3);
  assert.deepEqual(askers.slice(3), askers.slice(0, 3));
  assert.equal(deltas.length, 6);
  for (const d of deltas) {
    if (d.Ada !== null) assert.equal(d.Ada, 200);
    if (d.Bo !== null) assert.equal(d.Bo, 150); // også når Bo er eneste som svarer rett
    if (d.Cy !== null) assert.equal(d.Cy, -50);
  }
});

test('valgt kategori styrer spørsmålene, og kan bare endres av verten', async () => {
  const { cs: [a, b], code } = await room('Ada', 'Bo');
  b.send({ t: 'settings', cat: 'mat' });
  a.send({ t: 'settings', cat: 'finnes ikke' });
  const seen = b.next(m => m.cat === 'dyr');
  a.send({ t: 'settings', cat: 'dyr', laps: 5 });
  assert.equal((await seen).theme, 'dyr');
  const cats = [];
  for (const c of [a, b]) c.onmsg = m => {
    if (m.phase === 'reading' && m.asker === m.you) { cats.push(rooms.get(code).q.cat); assert.equal(m.theme, 'dyr'); c.send({ t: 'open', round: m.round }); }
    if (m.phase === 'question' && m.asker !== m.you) c.send({ t: 'answer', round: m.round, i: 0 });
  };
  const end = a.next(isState('final'));
  a.send({ t: 'start' });
  await end;
  assert.deepEqual(cats, Array(10).fill('dyr'));
});

test('poengene synker med tida', () => {
  const at = s => pointsFor(s * 1000 / 20);
  assert.deepEqual([0, 1.9, 2, 2.1, 3, 3.5, 4.5, 5.5, 6, 6.1, 7].map(at), [200, 200, 200, 150, 150, 100, 50, 25, 25, 0, 0]);
});

test('verten velger om det skal veksles, og «alltid feil» er standard', async () => {
  for (const flip of [false, true]) {
    const { cs: [a, b], code } = await room('Ada', 'Bo');
    if (flip) { const seen = b.next(m => m.flip === true); a.send({ t: 'settings', flip }); await seen; }
    const begun = a.next(isState('countdown'));
    a.send({ t: 'start' });
    await begun;
    const { modes } = rooms.get(code);
    assert.equal(modes.length, 6);
    assert.equal(modes.filter(m => m === 'riktig').length, flip ? 1 : 0);
    assert.deepEqual(modes.slice(0, 2), ['feil', 'feil']);
    a.send({ t: 'leave' }); b.send({ t: 'leave' });
  }
});

test('turen går videre når spørsmålsstilleren forsvinner', async () => {
  for (const how of ['leave', 'close']) {
    const { cs } = await room('Ada', 'Bo', 'Cy');
    const first = cs[0].next(isState('reading'));
    cs[0].send({ t: 'settings', laps: 1 });
    cs[0].send({ t: 'start' });
    const m = await first, gone = cs.find(c => m.players.find(p => p.id === m.asker).name === c.name);
    const other = cs.find(c => c !== gone);
    const next = other.next(x => isState('reading')(x) && x.asker !== m.asker);
    how === 'leave' ? gone.send({ t: 'leave' }) : gone.ws.close();
    assert.equal((await next).round, 1);
  }
});

test('feil kode, opptatt navn og fullt rom avvises', async () => {
  const a = await client();
  a.send({ t: 'create', name: 'Ada' });
  const { code } = await a.next(m => m.t === 'joined');
  const x = await client();
  const tryJoin = async m => { const p = x.next(r => r.t === 'error'); x.send(m); return (await p).text; };
  assert.match(await tryJoin({ t: 'join', name: 'X', code: '????' }), /Fant ikke/);
  assert.match(await tryJoin({ t: 'join', name: 'ada', code }), /tatt/);
  for (let i = 0; i < 11; i++) { const c = await client(); const j = c.next(m => m.t === 'joined'); c.send({ t: 'join', name: 'P' + i, code }); await j; }
  assert.match(await tryJoin({ t: 'join', name: 'X', code }), /fullt/);
});

test('en spiller kommer tilbake, og vertsrollen flyttes', async () => {
  const a = await client(), b = await client();
  a.send({ t: 'create', name: 'Ada' });
  const s = await a.next(m => m.t === 'joined');
  const j = b.next(m => m.t === 'joined');
  b.send({ t: 'join', name: 'Bo', code: s.code });
  await j;
  const moved = b.next(m => m.t === 'state' && m.host === m.you);
  a.ws.close();
  await moved;
  const a2 = await client(), back = a2.next(isState('lobby'));
  a2.send({ t: 'back', code: s.code, token: s.token });
  assert.equal((await back).players.length, 2);
  a2.ws.send('tull'); a2.send({ t: 'constructor' }); a2.send(null);
  const left = b.next(m => m.t === 'state' && m.players.length === 1);
  a2.send({ t: 'leave' });
  await left;
  assert.ok(rooms.has(s.code));
});
