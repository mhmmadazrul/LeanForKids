/* =====================================================================
   SHARED CODE used by every screen: settings, words, sound, scores, buttons.
   ===================================================================== */
const W = 1920, H = 1080;            // every screen is drawn at this size, then scaled to fit
const HEAD = '"Lilita One", "Arial Black", sans-serif';
const BODY = 'Lexend, Arial, sans-serif';
const GAME_COLOR = { 1: GRN, 2: RED, 3: BLUE, 4: YEL };
const num = hex => parseInt(hex.slice(1), 16);
const inkOn = bg => (bg === YEL || bg === '#ffffff' || bg === '#fff' ? INK : '#ffffff');

/* ---------- saved on this TV (never crashes if storage is blocked) ---------- */
const Store = {
  get(key, fallback) { try { const v = localStorage.getItem('lfk_' + key); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; } },
  set(key, value) { try { localStorage.setItem('lfk_' + key, JSON.stringify(value)); } catch (e) { /* keep playing */ } }
};
const App = Object.assign({ lang: CONFIG.DEFAULT_LANGUAGE, level: 'primary', lockedGame: 0, sound: true }, Store.get('settings', {}), { game: 1, team: '' });
const saveSettings = () => Store.set('settings', { lang: App.lang, level: App.level, lockedGame: App.lockedGame, sound: App.sound });

/* ---------- words ---------- */
function t(key, vars) {
  let s = (TEXT[App.lang] && TEXT[App.lang][key]) || TEXT.en[key] || key;
  if (vars) Object.keys(vars).forEach(k => { s = s.replace('{' + k + '}', vars[k]); });
  return s;
}

/* ---------- sound, made by the browser (no audio files) ---------- */
const Sound = {
  ctx: null,
  note(freq, start, len, type, vol) {
    if (!App.sound) return;
    try {
      if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      if (this.ctx.state === 'suspended') this.ctx.resume();
      const o = this.ctx.createOscillator(), g = this.ctx.createGain(), at = this.ctx.currentTime + start;
      o.type = type || 'triangle'; o.frequency.value = freq;
      g.gain.setValueAtTime(vol || 0.2, at); g.gain.exponentialRampToValueAtTime(0.001, at + len);
      o.connect(g); g.connect(this.ctx.destination); o.start(at); o.stop(at + len);
    } catch (e) { /* no sound is fine */ }
  },
  tap() { this.note(520, 0, 0.08); },
  good() { this.note(660, 0, 0.12); this.note(990, 0.09, 0.18); },
  bad() { this.note(180, 0, 0.22, 'square', 0.1); },
  tick() { this.note(880, 0, 0.06, 'sine'); },
  win() { [523, 659, 784, 1047].forEach((f, i) => this.note(f, i * 0.12, 0.3)); }
};

/* ---------- scores: saved on the TV first, then sent to Supabase ----------
   Each score: { id, game, level, team, score, pending }
   pending = 'add' | 'edit' | 'del' | null (null means Supabase already has it) */
const Scores = {
  rows: Store.get('scores', []),
  busy: false,
  pin: '',
  online() { return !!(CONFIG.SUPABASE_URL && CONFIG.SUPABASE_KEY); },
  keep() { Store.set('scores', this.rows); },
  waiting() { return this.rows.filter(r => r.pending).length; },
  list(game, level) {
    return this.rows.filter(r => r.game === game && r.pending !== 'del' && (!level || r.level === level)).sort((a, b) => b.score - a.score);
  },
  uniqueName(name, game, level) {
    const used = this.list(game, level).map(r => r.team);
    let out = name, n = 2;
    while (used.indexOf(out) >= 0) { out = name + ' ' + n; n++; }
    return out;
  },
  add(game, level, team, score) {
    const id = 'xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx'.replace(/x/g, () => Math.floor(Math.random() * 16).toString(16));
    const row = { id, game, level, team: this.uniqueName(team, game, level), score: Math.max(0, Math.round(score)), pending: 'add' };
    this.rows.push(row); this.keep(); this.sync();
    return row;
  },
  rename(id, team) { const r = this.rows.find(x => x.id === id); if (r) { r.team = team; if (r.pending !== 'add') r.pending = 'edit'; this.keep(); this.sync(); } },
  remove(id) {
    const r = this.rows.find(x => x.id === id); if (!r) return;
    if (!this.online()) this.rows = this.rows.filter(x => x !== r); else r.pending = 'del';
    this.keep(); this.sync();
  },
  clear(game) { this.list(game).forEach(r => this.remove(r.id)); },
  call(method, query, body) {
    const headers = { apikey: CONFIG.SUPABASE_KEY, 'Content-Type': 'application/json', Prefer: method === 'GET' ? '' : 'return=representation' };
    if (this.pin) headers['x-coordinator-pin'] = this.pin;
    if (!headers.Prefer) delete headers.Prefer;
    return fetch(CONFIG.SUPABASE_URL.replace(/\/$/, '') + '/rest/v1/lean_kids_scores' + query, { method, headers, body: body ? JSON.stringify(body) : undefined });
  },
  async sync() {
    if (!this.online() || this.busy) return;
    this.busy = true;
    try {
      for (const r of this.rows.filter(x => x.pending)) {
        const doing = r.pending, team = r.team;
        // Edits and removals need the coordinator PIN, so they wait until it has been typed in.
        if (doing !== 'add' && !this.pin) continue;
        let res;
        if (doing === 'add') res = await this.call('POST', '', { id: r.id, game: r.game, level: r.level, team, score: r.score });
        if (doing === 'edit') res = await this.call('PATCH', '?id=eq.' + r.id, { team });
        if (doing === 'del') res = await this.call('DELETE', '?id=eq.' + r.id);
        if (!res.ok && res.status !== 409) continue;         // 409 = already saved earlier
        if (r.pending === 'del' && doing === 'del') this.rows = this.rows.filter(x => x !== r);
        else if (doing === 'add' && r.pending === 'del') continue;
        else r.pending = r.team === team ? null : 'edit';
      }
      const res = await this.call('GET', '?select=id,game,level,team,score&order=score.desc&limit=1000');
      if (res.ok) {
        const mine = this.rows.filter(r => r.pending), ids = mine.map(r => r.id);
        this.rows = mine.concat((await res.json()).filter(r => ids.indexOf(r.id) < 0).map(r => Object.assign(r, { pending: null })));
      }
    } catch (e) { /* no internet: scores wait on the TV and are sent later */ }
    this.keep(); this.busy = false;
  }
};
setInterval(() => Scores.sync(), 15000);
window.addEventListener('online', () => Scores.sync());

/* ---------- drawing helpers ---------- */
/* Make a picture once with code, then reuse it. Much faster on a TV than redrawing. */
function makeTexture(scene, key, w, h, draw) {
  if (scene.textures.exists(key)) return key;
  const tex = scene.textures.createCanvas(key, Math.ceil(w), Math.ceil(h));
  draw(tex.getContext()); tex.refresh();
  return key;
}
function roundRect(c, x, y, w, h, r) {
  c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
}
/* The look of the whole app: everything you press is a shipping container. */
function containerTexture(scene, w, h, color, extra, key) {
  key = key || ['box', w, h, color].join('_');
  return makeTexture(scene, key, w, h, c => {
    c.fillStyle = color; roundRect(c, 4, 4, w - 8, h - 8, 8); c.fill();
    c.fillStyle = color === '#ffffff' ? 'rgba(18,38,58,.07)' : 'rgba(0,0,0,.13)';
    for (let x = 26; x < w - 30; x += 28) c.fillRect(x, 16, 10, h - 32);
    c.fillStyle = 'rgba(255,255,255,.22)'; c.fillRect(8, 8, w - 16, 7);
    c.strokeStyle = INK; c.lineWidth = 7; roundRect(c, 4, 4, w - 8, h - 8, 8); c.stroke();
    c.fillStyle = INK;
    [[0, 0], [w - 20, 0], [0, h - 20], [w - 20, h - 20]].forEach(p => c.fillRect(p[0], p[1], 20, 20));
    if (extra) extra(c);
  });
}
function panelTexture(scene, w, h, fill) {
  return makeTexture(scene, ['panel', w, h, fill].join('_'), w, h, c => {
    c.fillStyle = fill || '#ffffff'; roundRect(c, 4, 4, w - 8, h - 8, 14); c.fill();
    c.strokeStyle = INK; c.lineWidth = 6; c.stroke();
  });
}
const panel = (scene, x, y, w, h, fill) => scene.add.image(x, y, panelTexture(scene, w, h, fill));

function label(scene, x, y, words, size, o) {
  o = o || {};
  const style = { fontFamily: o.head ? HEAD : BODY, fontSize: size + 'px', color: o.color || INK, align: o.align || 'center', lineSpacing: 6 };
  if (!o.head) style.fontStyle = o.bold === false ? '500' : '700';
  if (o.wrap) style.wordWrap = { width: o.wrap };
  if (o.outline) { style.stroke = INK; style.strokeThickness = o.outline; }
  const tx = scene.add.text(x, y, words, style).setOrigin(o.ox === undefined ? 0.5 : o.ox, o.oy === undefined ? 0.5 : o.oy);
  if (o.max && tx.width > o.max) tx.setScale(o.max / tx.width);
  return tx;
}
function button(scene, x, y, w, h, words, color, onTap, o) {
  o = o || {};
  const bg = scene.add.image(0, 0, containerTexture(scene, w, h, color)).setInteractive();
  const size = o.size || Math.round(h * 0.42);
  const tx = label(scene, 0, 0, words, size, { head: true, color: inkOn(color), max: w - 56 });
  const box = scene.add.container(x, y, [bg, tx]).setDepth(o.depth || 0);
  box.bg = bg; box.label = tx;
  bg.on('pointerdown', () => {
    if (box.disabled) return;
    Sound.tap();
    scene.tweens.add({ targets: box, scale: 0.94, duration: 70, yoyo: true, onComplete: () => onTap(box) });
  });
  return box;
}
/* A short message that floats up and disappears. */
function floatText(scene, x, y, words, color, size) {
  const tx = label(scene, Phaser.Math.Clamp(x, 220, W - 220), y, words, size || 44, { head: true, color: color || '#ffffff', outline: color === INK ? 0 : 10 }).setDepth(900);
  scene.tweens.add({ targets: tx, y: y - 90, alpha: { from: 1, to: 0 }, ease: 'Quad.easeIn', duration: 1100, onComplete: () => tx.destroy() });
}
function burst(scene, x, y, n) {
  for (let i = 0; i < (n || 6); i++) {
    const s = scene.add.image(x, y, 'star').setScale(0.7).setDepth(890), a = Math.random() * 6.3, d = 70 + Math.random() * 90;
    scene.tweens.add({ targets: s, x: x + Math.cos(a) * d, y: y + Math.sin(a) * d, angle: 180, scale: 0, duration: 650, onComplete: () => s.destroy() });
  }
}
function shake(scene, target) { const x = target.x; scene.tweens.add({ targets: target, x: x + 14, duration: 50, yoyo: true, repeat: 3, onComplete: () => { target.x = x; } }); }
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const v = a[i]; a[i] = a[j]; a[j] = v; } return a; };

/* Drag with a finger. Many children can drag at once; one item obeys one finger. */
function makeDraggable(scene, item, onDrop) {
  item.setInteractive(); scene.input.setDraggable(item);
  item.finger = null; item.homeX = item.x; item.homeY = item.y; item.baseScale = item.scale;
  item.on('dragstart', p => {
    if (item.finger !== null || item.locked || scene.paused) return;
    item.finger = p.id; scene.tweens.killTweensOf(item); item.setDepth(500).setScale(item.baseScale * 1.12); Sound.tap();
    if (item.onPick) item.onPick();
  });
  item.on('drag', (p, x, y) => { if (p.id === item.finger) item.setPosition(Phaser.Math.Clamp(x, 40, W - 40), Phaser.Math.Clamp(y, 130, H - 40)); });
  item.on('dragend', p => {
    if (p.id !== item.finger) return;
    item.finger = null; item.setDepth(20).setScale(item.baseScale);
    if (item.locked) return;
    if (scene.paused) goHome(scene, item); else onDrop(item);
  });
  return item;
}
function goHome(scene, item) { scene.tweens.add({ targets: item, x: item.homeX, y: item.homeY, duration: 260, ease: 'Back.easeOut' }); }

/* ---------- top bar for every game: name, time, score, exit ---------- */
class TopBar {
  constructor(scene, seconds) {
    this.scene = scene; this.total = seconds; this.left = seconds; this.points = 0;
    scene.add.rectangle(W / 2, 50, W, 100, 0xffffff).setDepth(800);
    scene.add.rectangle(W / 2, 101, W, 6, num(INK)).setDepth(800);
    label(scene, 36, 50, App.team, 44, { head: true, ox: 0, max: 520 }).setDepth(801);
    scene.add.rectangle(610, 50, 520, 40, 0xdde6ec).setOrigin(0, 0.5).setStrokeStyle(5, num(INK)).setDepth(801);
    this.bar = scene.add.rectangle(613, 50, 514, 34, num(GRN)).setOrigin(0, 0.5).setDepth(801);
    this.clock = label(scene, 1150, 50, '', 42, { head: true, ox: 0 }).setDepth(801);
    this.scoreText = label(scene, 1700, 50, '', 46, { head: true, ox: 1 }).setDepth(801);
    const exit = scene.add.image(1812, 50, containerTexture(scene, 150, 70, '#ffffff')).setInteractive().setDepth(801);
    label(scene, 1812, 50, 'X', 38, { head: true }).setDepth(802);
    let hold = null;                                   // hold for 1.5 seconds, so kids do not exit by accident
    exit.on('pointerdown', () => { floatText(scene, 1700, 190, t('holdExit'), INK, 34); hold = scene.time.delayedCall(1500, () => scene.scene.start('Home')); });
    ['pointerup', 'pointerout'].forEach(e => exit.on(e, () => hold && hold.remove()));
    this.add(0); this.show();
  }
  show() {
    const s = Math.max(0, Math.ceil(this.left));
    if (s === this.shown) return;
    this.shown = s;
    this.clock.setText(Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'));
    this.bar.width = 514 * Phaser.Math.Clamp(this.left / this.total, 0, 1);
    this.bar.setFillStyle(num(s <= 10 ? RED : GRN));
    if (s <= 5 && s > 0) Sound.tick();
  }
  reset(seconds) { this.total = this.left = seconds; this.shown = null; this.show(); }
  /* returns true once, when time runs out */
  tick(ms) { if (this.left <= 0) return false; this.left -= ms / 1000; this.show(); return this.left <= 0; }
  add(n) { this.points = Math.max(0, this.points + n); this.scoreText.setText(t('score') + ' ' + Math.round(this.points)); }
}

/* Big message in the middle. Pauses the game while it shows. */
function banner(scene, title, sub, ms, then) {
  scene.paused = true;
  const y = 560, items = [
    scene.add.image(W / 2, y, containerTexture(scene, 1300, 300, BLUE)).setDepth(950),
    label(scene, W / 2, sub ? y - 50 : y, title, 92, { head: true, color: '#ffffff', max: 1180 }).setDepth(951)
  ];
  if (sub) items.push(label(scene, W / 2, y + 64, sub, 42, { color: '#ffffff', wrap: 1160 }).setDepth(951));
  items.forEach(i => { const ty = i.y; i.y = ty - 700; scene.tweens.add({ targets: i, y: ty, duration: 320, ease: 'Cubic.easeOut' }); });
  scene.time.delayedCall(ms, () => { items.forEach(i => i.destroy()); scene.paused = false; if (then) then(); });
}
function countdown(scene, then) {
  scene.paused = true;
  const tx = label(scene, W / 2, 560, '3', 340, { head: true, color: '#ffffff', outline: 26 }).setDepth(960);
  ['3', '2', '1', t('go')].forEach((s, i) => scene.time.delayedCall(i * 700, () => { tx.setText(s); tx.setScale(1.3); scene.tweens.add({ targets: tx, scale: 1, duration: 250 }); i < 3 ? Sound.tick() : Sound.good(); }));
  scene.time.delayedCall(2700, () => { tx.destroy(); scene.paused = false; then(); });
}
function finishGame(scene, words, extra) {
  scene.paused = true;
  const row = Scores.add(App.game, App.level, App.team, scene.bar.points);
  Sound.win();
  banner(scene, scene.bar.left <= 0 ? t('timeUp') : t('greatWork'), '', 1800, () => scene.scene.start('Result', { row, words, extra }));
}
