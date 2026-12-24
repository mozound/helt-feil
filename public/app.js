const $ = id => document.getElementById(id);
const SCREENS = { lobby: 'lobby', countdown: 'ready', reading: 'play', question: 'play', reveal: 'play', final: 'final' };
let ws, state = null, wanted = null, retry = 0, shownRound = '';

// sessionStorage: et omlastet vindu får plassen sin tilbake, og to faner kan være to spillere.
const store = (area, k, v) => { try { if (v === undefined) return area().getItem(k); v === null ? area().removeItem(k) : area().setItem(k, v); } catch { return null; } };
const seat = v => store(() => sessionStorage, 'plass', v);
const savedName = v => store(() => localStorage, 'navn', v);

const send = m => { if (ws?.readyState === 1) ws.send(JSON.stringify(m)); };
function connect() {
  ws = new WebSocket(location.origin.replace(/^http/, 'ws'));
  const mine = ws;
  ws.onopen = () => {
    retry = 0;
    $('net').hidden = true;
    const s = seat();
    if (s) send({ t: 'back', ...JSON.parse(s) });
    else if (wanted) send(wanted);
    wanted = null;
  };
  ws.onmessage = e => { if (mine === ws) receive(JSON.parse(e.data)); };
  ws.onclose = () => {
    if (mine !== ws) return;
    $('net').hidden = false;
    setTimeout(connect, Math.min(8000, 500 * 2 ** retry++));
  };
}
function request(m) {
  $('error').textContent = '';
  if (ws?.readyState === 1) send(m); else wanted = m;
}
function receive(m) {
  if (m.t === 'joined') { seat(JSON.stringify({ code: m.code, token: m.token })); history.replaceState(null, '', '/'); setInvite(''); }
  else if (m.t === 'state') { state = m; render(); }
  else if (m.t === 'error') $('error').textContent = m.text;
  else if (m.t === 'gone') goHome('Rommet finnes ikke lenger.');
  else if (m.t === 'replaced') goHome('Du fortsatte spillet i et annet vindu.');
}
function goHome(text = '') {
  seat(null);
  state = null;
  shownRound = '';
  show('home');
  $('error').textContent = text;
}
const CATS = { blanding: 'Blanding', dyr: 'Dyr', mat: 'Mat', tall: 'Tall og tid', verden: 'Verden', natur: 'Natur', ord: 'Ord og gåter', hverdag: 'Hverdag' };
// Kategorien styrer farger og landskap. Blått er holdt av til «svar riktig».
function setTheme(cat, mode = '') {
  document.body.className = `t-${CATS[cat] ? cat : 'blanding'} ${mode}`;
  document.querySelector('meta[name=theme-color]').content = getComputedStyle(document.body).getPropertyValue('--bg').trim();
}
function show(id) {
  if ($(id).hidden) scrollTo(0, 0);
  for (const el of document.querySelectorAll('main')) el.hidden = el.id !== id;
  if (id === 'home') setTheme('blanding');
}
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const ranked = () => [...state.players].sort((a, b) => b.score - a.score);
const place = p => 1 + state.players.filter(x => x.score > p.score).length;

const inviteUrl = code => `${location.origin}/?rom=${code}`;
let qrFor = '';
function drawQr(code) {
  if (qrFor === code) return;
  qrFor = code;
  const qr = qrcode(0, 'M');
  qr.addData(inviteUrl(code));
  qr.make();
  $('qr').innerHTML = qr.createSvgTag({ cellSize: 4, margin: 16, scalable: true });
}
// Den som kommer fra QR-koden eller lenka, skal bare skrive nick.
function setInvite(code) {
  $('code').value = code;
  $('inviteCode').textContent = code;
  for (const id of ['invite', 'enter', 'own']) $(id).hidden = !code;
  for (const id of ['create', 'bycode']) $(id).hidden = !!code;
}

function list(target, players, right) {
  $(target).replaceChildren(...players.map(p => {
    const li = el('li', (p.id === state.you ? 'me ' : '') + (p.on ? '' : 'off'));
    li.append(el('span', 'n', p.name), ...right(p));
    return li;
  }));
}

function render() {
  const s = state, host = s.you === s.host, me = s.players.find(p => p.id === s.you);
  show(SCREENS[s.phase]);
  setTheme(s.theme, s.phase === 'question' || s.phase === 'reveal' ? s.q.mode : '');
  $('fliprule').hidden = !s.flip;
  $('readytext').textContent = s.flip ? 'Helt til flaggermusa snur seg. Da må du svare riktig.' : 'Hele spillet. Det riktige svaret gir minuspoeng.';
  if (s.phase === 'lobby') {
    $('bigcode').textContent = s.code;
    drawQr(s.code);
    $('count').textContent = s.players.length === 1 ? 'Dere må være minst to' : `${s.players.length} spillere`;
    list('people', s.players, p => [el('span', 'tag', !p.on ? 'borte' : p.id === s.host ? 'vert' : '')]);
    $('start').disabled = s.players.filter(p => p.on).length < 2;
    $('hostbox').hidden = !host;
    $('c-' + s.cat).checked = true;
    $(s.flip ? 'f1' : 'f0').checked = true;
    if ($('l' + s.laps)) $('l' + s.laps).checked = true;
    $('variant').textContent = (s.flip ? 'Veksling: Svar feil, men riktig når flaggermusa snur seg.' : 'Alltid feil: Trykk på det gale svaret hver gang.')
      + (host ? '' : ` Kategori: ${CATS[s.cat]}. Hver spiller stiller ${s.laps} spørsmål.`);
    $('waiting').hidden = host;
  } else if (SCREENS[s.phase] === 'play') renderPlay(s, me);
  else if (s.phase === 'final') {
    const top = ranked().filter(p => place(p) === 1);
    $('winner').textContent = top.length > 1 ? 'Uavgjort!' : top[0].id === s.you ? 'Du vant!' : `${top[0].name} vant!`;
    list('result', ranked(), p => [el('span', 'tag', `${place(p)}. plass`), el('b', '', p.score)]);
    $('replay').disabled = s.players.filter(p => p.on).length < 2;
    $('again').hidden = !host;
    $('waitagain').hidden = host;
  }
}
// Viser hva et rett svar er verdt akkurat nå. Serveren regner ut de endelige poengene.
let worthTimer;
function showWorth(q, left) {
  clearInterval(worthTimer);
  const began = performance.now() - (q.limit - left);
  const tick = () => {
    const ms = performance.now() - began;
    $('worth').textContent = `${(q.steps.find(([max]) => ms <= max) || [0, 0])[1]} poeng`;
    if (ms > q.limit) clearInterval(worthTimer);
  };
  tick();
  worthTimer = setInterval(tick, 50);
}
function renderPlay(s, me) {
  const { q } = s, reading = s.phase === 'reading', open = s.phase === 'question', asking = s.asker === s.you;
  const asker = s.players.find(p => p.id === s.asker)?.name || 'Spørsmålsstilleren';
  $('round').textContent = `${s.round} av ${s.total}`;
  $('score').textContent = `${me.score} poeng`;
  $('turn').textContent = `${CATS[s.theme]} · ${asking ? 'Du stiller' : asker + ' stiller'} spørsmålet`;
  $('bar').hidden = $('modebox').hidden = reading;
  $('worth').hidden = !open;
  $('mode').textContent = q?.mode === 'riktig' ? 'Svar riktig!' : 'Svar feil!';
  $('question').textContent = q?.text || (reading ? `Hør etter! ${asker} leser …` : '');
  $('question').hidden = !$('question').textContent;
  $('options').hidden = !q;
  const others = s.players.filter(p => p.on && p.id !== s.asker);
  $('open').hidden = !(reading && asking);
  $('open').disabled = !others.length;

  // Knappene bygges bare én gang per spørsmål, så et trykk aldri går tapt.
  const key = `${s.code} ${s.round} ${s.asker} ${reading}`;
  if (shownRound !== key && !(s.phase === 'reveal' && shownRound)) {
    $('options').replaceChildren(...(q ? q.options : []).map((text, i) => {
      const b = el('button', '', text);
      b.type = 'button';
      b.disabled = asking || !open;
      b.onclick = () => { send({ t: 'answer', i, round: s.round }); lock(i); };
      return b;
    }));
    const bar = $('bar').firstElementChild;
    bar.style.animation = 'none';
    void bar.offsetWidth;
    if (open) { bar.style.animation = `drain ${q.limit}ms linear ${s.left - q.limit}ms both`; showWorth(q, s.left); }
    shownRound = key;
  }
  if (!open || q.mine != null) clearInterval(worthTimer);
  if (q && q.mine != null) lock(q.mine);
  if (reading || open) {
    $('board').replaceChildren();
    $('status').textContent = reading
      ? (!asking ? 'Svarene kommer når spørsmålet er lest.' : others.length ? 'Les spørsmålet høyt, og trykk når du er ferdig.' : 'Venter på at de andre kommer tilbake.')
      : asking || q.mine !== null ? `${others.filter(p => p.answered).length} av ${others.length} har svart` : '';
    return;
  }
  $('bar').firstElementChild.style.animationPlayState = 'paused';
  [...$('options').children].forEach((b, i) => { b.disabled = true; b.classList.add(i === q.target ? 'hit' : 'miss'); });
  const right = s.players.filter(p => p.result === 'ok').sort((a, b) => a.ms - b.ms || b.delta - a.delta), first = right[0];
  $('status').textContent = me.result === 'spurte' ? (first ? `${first.name} var raskest!` : 'Ingen klarte den!')
    : me.result === 'ok' ? (!me.delta ? 'Rett, men for sent til å få poeng' : me === first ? `Raskest! +${me.delta}` : `Bra! +${me.delta}`)
    : me.result === 'treg' ? 'For treg!' : q.mode === 'feil' ? 'Oi, det var jo riktig! −50' : 'Nå skulle du svare riktig! −50';
  list('board', ranked(), p => [
    el('span', 'tag ' + p.result, p.result === 'ok' ? `${(p.ms / 1000).toFixed(2).replace('.', ',')} s  +${p.delta}` : { bom: 'bom −50', treg: 'for treg', spurte: 'spurte' }[p.result]), el('b', '', p.score)]);
}
function lock(i) {
  [...$('options').children].forEach((b, n) => { b.disabled = true; b.classList.toggle('mine', n === i); });
}

const nameOk = () => { const n = $('name').value.trim(); if (!n) { $('error').textContent = 'Skriv inn et nick først.'; $('name').focus(); } else savedName(n); return n; };
$('create').onclick = () => { const name = nameOk(); if (name) request({ t: 'create', name }); };
$('form').onsubmit = e => {
  e.preventDefault();
  const name = nameOk(), code = $('code').value.trim();
  if (!name) return;
  if (code.length !== 4) { $('error').textContent = 'Romkoden har fire bokstaver.'; $('code').focus(); return; }
  request({ t: 'join', name, code });
};
const begin = () => send({ t: 'start' });
for (const x of document.querySelectorAll('[name=laps]')) x.onchange = () => send({ t: 'settings', laps: Number(x.value) });
for (const x of document.querySelectorAll('[name=cat]')) x.onchange = () => send({ t: 'settings', cat: x.value });
for (const x of document.querySelectorAll('[name=flip]')) x.onchange = () => send({ t: 'settings', flip: x.value === '1' });
$('open').onclick = () => send({ t: 'open', round: state.round });
$('start').onclick = begin;
$('replay').onclick = begin;
$('tolobby').onclick = () => send({ t: 'lobby' });
for (const b of document.querySelectorAll('.quit')) b.onclick = () => { send({ t: 'leave' }); goHome(); };
$('share').onclick = async () => {
  const url = inviteUrl(state.code);
  try {
    if (navigator.share) await navigator.share({ title: 'Helt feil', text: 'Bli med på Helt feil!', url });
    else { await navigator.clipboard.writeText(url); $('share').textContent = 'Lenka er kopiert'; setTimeout(() => { $('share').textContent = 'Del lenke'; }, 2000); }
  } catch (e) { if (e.name !== 'AbortError') $('share').textContent = url; }
};
addEventListener('keydown', e => {
  if (state?.phase === 'question' && !e.repeat && (e.key === '1' || e.key === '2')) $('options').children[e.key - 1]?.click();
});

$('name').value = savedName() || '';
$('own').onclick = () => { history.replaceState(null, '', '/'); $('error').textContent = ''; setInvite(''); };
const invited = (new URLSearchParams(location.search).get('rom') || '').slice(0, 4).toUpperCase();
if (invited) {
  // En ny invitasjon går foran et gammelt rom i samme fane.
  if (seat() && JSON.parse(seat()).code !== invited) seat(null);
  setInvite(invited);
  $('name').focus();
}
connect();
