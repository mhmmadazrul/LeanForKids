/* =====================================================================
   ALL OTHER SCREENS: home, team name, how to play, result, leaderboard,
   coordinator menu and TV test.
   ===================================================================== */
const HOW = {   // pictures for "How to play"
  1: [['ok_team'], ['j_banana', 't_hammer'], ['dirt1', 'star']],
  2: [['ok_truck'], ['i_mop'], ['i_lock']],
  3: [['i_eye'], ['ok_team'], ['i_lock']],
  4: [['lane1', 'lane2', 'lane3', 'lane4'], ['w_waiting'], ['ok_carry']]
};
const goFull = scene => { try { scene.scale.isFullscreen ? scene.scale.stopFullscreen() : scene.scale.startFullscreen(); } catch (e) { /* some TVs do not allow it */ } };

/* Leaderboard box, used on the home, result and leaderboard screens */
function drawBoard(scene, x, y, w, rows, game, level, markId) {
  const out = [], h = rows * 66 + 130, keep = o => { out.push(o); return o; };
  keep(panel(scene, x, y + h / 2, w, h, '#ffffff'));
  keep(label(scene, x - w / 2 + 36, y + 56, t('leaderboard'), 44, { head: true, ox: 0, max: w * 0.55 }));
  keep(label(scene, x + w / 2 - 36, y + 58, t(level + 'S'), 34, { ox: 1, color: BLUE, max: w * 0.35 }));
  const all = Scores.list(game, level); let show = all.slice(0, rows); const me = all.findIndex(r => r.id === markId);
  if (me >= rows) show = show.slice(0, rows - 1).concat(all[me]);       // always show the team that just played
  if (!all.length) keep(label(scene, x, y + 90 + rows * 33, t('noScores'), 34, { wrap: w - 100 }));
  show.forEach((r, i) => {
    const ry = y + 134 + i * 66, place = all.indexOf(r) + 1;
    if (r.id === markId) keep(scene.add.rectangle(x, ry, w - 36, 60, num(YEL)));
    keep(label(scene, x - w / 2 + 40, ry, String(place), 36, { head: true, ox: 0 }));
    keep(label(scene, x - w / 2 + 116, ry, r.team, 34, { ox: 0, max: w - 330 }));
    keep(label(scene, x + w / 2 - 40, ry, String(r.score), 38, { head: true, ox: 1 }));
  });
  return out;
}
function backdrop(scene, title) {
  scene.add.image(W / 2, H / 2, 'bgPort');
  if (title) label(scene, W / 2, 86, title, 76, { head: true, color: '#ffffff', outline: 14, max: 1200 });
}

class Home extends Phaser.Scene {
  constructor() { super('Home'); }
  create() {
    backdrop(this); Scores.sync();
    label(this, W / 2, 110, t('title'), 120, { head: true, color: '#ffffff', outline: 20 });
    if (App.lockedGame) this.oneGame(App.lockedGame); else this.fourGames();
    // language switch: any team can use it
    ['en', 'ms'].forEach((l, i) => button(this, 230 + i * 350, 1000, 330, 100, l === 'en' ? 'English' : 'Bahasa Malaysia', App.lang === l ? YEL : '#ffffff', () => { App.lang = l; saveSettings(); this.scene.restart(); }, { size: 36 }));
    button(this, 1420, 1000, 380, 100, t('leaderboard'), '#ffffff', () => this.scene.start('Board', { game: App.lockedGame || App.game }), { size: 38 });
    this.add.image(1770, 1000, containerTexture(this, 130, 100, '#ffffff')).setInteractive().on('pointerdown', () => this.scene.start('Pin'));
    this.add.image(1770, 1000, 'gear').setScale(0.62);
  }
  open(g) { App.game = g; this.scene.start('Team', {}); }
  fourGames() {
    [1, 2, 3, 4].forEach((g, i) => {
      const x = i % 2 ? 1390 : 530, y = i < 2 ? 380 : 730, c = GAME_COLOR[g];
      const bg = this.add.image(x, y, containerTexture(this, 820, 320, c)).setInteractive();
      label(this, x - 350, y - 40, t('g' + g), 74, { head: true, color: inkOn(c), ox: 0, max: 465 });
      label(this, x - 350, y + 44, t('g' + g + 's'), 34, { color: inkOn(c), ox: 0, max: 465 });
      this.add.image(x + 265, y, panelTexture(this, 230, 230, '#ffffff')); this.add.image(x + 265, y, this.icon(g)).setDisplaySize(...this.fit(g));
      bg.on('pointerdown', () => { Sound.tap(); this.open(g); });
    });
  }
  icon(g) { return { 1: 't_hammer', 2: 'ok_truck', 3: 'i_lock', 4: 'w_waiting' }[g]; }
  fit(g) { const a = ART[this.icon(g)], k = 180 / Math.max(a[0], a[1]); return [a[0] * k, a[1] * k]; }
  oneGame(g) {
    const c = GAME_COLOR[g], bg = this.add.image(560, 560, containerTexture(this, 920, 640, c)).setInteractive();
    label(this, 560, 360, t('g' + g), 104, { head: true, color: inkOn(c), max: 820 }); label(this, 560, 456, t('g' + g + 's'), 40, { color: inkOn(c), max: 820 });
    this.add.image(560, 620, panelTexture(this, 230, 210, '#ffffff')); this.add.image(560, 620, this.icon(g)).setDisplaySize(...this.fit(g));
    const go = label(this, 560, 800, t('play'), 84, { head: true, color: inkOn(c) }); this.tweens.add({ targets: go, scale: 1.1, duration: 600, yoyo: true, repeat: -1 });
    bg.on('pointerdown', () => { Sound.tap(); this.open(g); });
    let lv = App.level, parts = []; const draw = () => { parts.forEach(p => p.destroy()); parts = drawBoard(this, 1470, 235, 780, 8, g, lv); }; draw();
    this.time.addEvent({ delay: 8000, loop: true, callback: () => { lv = lv === 'primary' ? 'secondary' : 'primary'; draw(); } });   // swaps between the two lists
  }
}

/* Team name with our own keyboard, so the TV keyboard never covers the screen */
class Team extends Phaser.Scene {
  constructor() { super('Team'); }
  create(data) {
    const edit = data && data.rename; let name = edit ? edit.team : '';
    backdrop(this, t(edit ? 'renameTitle' : 'teamTitle'));
    panel(this, W / 2, 230, 1100, 130, '#ffffff'); const box = label(this, W / 2, 230, '', 72, { head: true });
    let go; const show = () => { box.setText(name || t('teamHint')).setColor(name ? INK : '#5C7488').setFontSize(name ? 72 : 44); if (go) { go.disabled = !name.trim(); go.setAlpha(name.trim() ? 1 : 0.4); } };
    const type = ch => { if (name.length < 14 && !(ch === ' ' && (!name || name.slice(-1) === ' '))) name += ch; show(); };
    ['1234567890', 'QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'].forEach((row, r) => row.split('').forEach((ch, i) => {
      const x = W / 2 + (i - (row.length - 1) / 2) * 134 + (r === 3 ? -134 : 0), k = this.add.image(x, 380 + r * 116, panelTexture(this, 124, 106, '#ffffff')).setInteractive();
      label(this, x, 380 + r * 116, ch, 52, { head: true });
      k.on('pointerdown', () => { Sound.tap(); type(ch); this.tweens.add({ targets: k, scale: 0.88, duration: 50, yoyo: true }); });
    }));
    button(this, 1425, 728, 250, 106, t('space'), '#ffffff', () => type(' '), { size: 36 }); button(this, 1685, 728, 250, 106, t('del'), '#ffffff', () => { name = name.slice(0, -1); show(); }, { size: 36 });
    if (!edit) {
      const picks = ['primary', 'secondary'].map((l, i) => { const x = 610 + i * 480, on = this.add.image(x, 880, containerTexture(this, 460, 110, YEL)), off = this.add.image(x, 880, containerTexture(this, 460, 110, '#ffffff')).setInteractive(); label(this, x, 880, t(l), 40, { head: true, max: 400 }); on.setInteractive(); [on, off].forEach(o => o.on('pointerdown', () => { Sound.tap(); App.level = l; saveSettings(); mark(); })); return { l, on, off }; });
      const mark = () => picks.forEach(p => { p.on.setVisible(p.l === App.level); p.off.setVisible(p.l !== App.level); }); mark();
    }
    button(this, 230, 1000, 340, 110, t('back'), '#ffffff', () => this.scene.start(edit ? 'Manage' : 'Home'));
    go = button(this, 1640, 1000, 440, 120, t(edit ? 'save' : 'next'), GRN, () => {
      name = name.trim(); if (!name) return;
      if (edit) { Scores.rename(edit.id, name); this.scene.start('Manage'); } else { App.team = name; this.scene.start('HowTo'); }
    });
    show();
  }
}

class HowTo extends Phaser.Scene {
  constructor() { super('HowTo'); }
  create() {
    const g = App.game; backdrop(this, t('g' + g));
    ['a', 'b', 'c'].forEach((k, i) => {
      const x = 340 + i * 620, pics = g === 4 && k === 'b' ? null : HOW[g][i]; panel(this, x, 510, 580, 620, '#ffffff');
      if (g === 4 && k === 'b') WASTES[App.level].forEach((w, n, all) => {
        const two = all.length > 6, px = two ? x - 226 + (n % 2) * 276 : x - 150, py = 262 + (two ? Math.floor(n / 2) * 102 : n * 84), k = two ? 0.36 : 0.4;
        this.add.image(px, py, 'w_' + w).setScale(k); label(this, px + (two ? 50 : 70), py, t('w_' + w), two ? 22 : 28, { ox: 0, align: 'left', wrap: two ? 162 : 310 });
      });
      else if (g === 2 && k === 'b') ['?', ''].forEach((s, n) => { panel(this, x - 160 + n * 160, 380, 146, 180, SKY); label(this, x - 160 + n * 160, 380, s, n ? 48 : 90, { head: true }); if (!n) { panel(this, x + 160, 380, 146, 180, SKY); this.add.image(x + 160, 380, 'i_lock').setScale(0.85); } else this.add.image(x, 380, 'i_list').setScale(0.95); });
      else if (g === 2 && k === 'c') [[0.9, RED], [0.5, YEL], [0.12, GRN]].forEach((b, n) => this.add.rectangle(x - 130 + n * 130, 490, 90, 230 * b[0], num(b[1])).setOrigin(0.5, 1).setStrokeStyle(6, num(INK)));
      else if (g === 4 && k === 'a') pics.forEach((p, n) => this.add.image(x - 132 + (n % 2) * 264, 300 + Math.floor(n / 2) * 150, p).setScale(0.56));
      else pics.forEach((p, n) => this.add.image(x + (n - (pics.length - 1) / 2) * 220, 380, p).setScale(pics.length > 1 ? 1.3 : 1.6));
      label(this, x, g === 4 && k === 'b' ? 735 : 670, (i + 1) + '. ' + t('h' + g + k), g === 4 && k === 'b' ? 32 : 40, { wrap: 500 });
    });
    button(this, 230, 960, 340, 120, t('back'), '#ffffff', () => this.scene.start('Team', {}));
    button(this, W / 2, 950, 620, 170, t('start'), GRN, () => this.scene.start('Game' + g), { size: 84 });
  }
}

class Result extends Phaser.Scene {
  constructor() { super('Result'); }
  create(d) {
    const row = d.row, all = Scores.list(row.game, row.level), place = all.findIndex(r => r.id === row.id) + 1;
    backdrop(this); panel(this, 550, 470, 980, 820, '#ffffff');
    label(this, 550, 130, row.team, 64, { head: true, max: 880 }); label(this, 550, 190, t('yourScore'), 32);
    const s = label(this, 550, 292, '0', 170, { head: true, color: GRN }); this.tweens.addCounter({ from: 0, to: row.score, duration: 900, onUpdate: tw => s.setText(String(Math.round(tw.getValue()))), onComplete: () => s.setText(String(row.score)) });
    label(this, 550, 392, t('rank', { n: place, total: all.length }), 38, { max: 880 });
    let y = 470; const x = d.extra || {};
    if (x.rounds) {   // 3 bars: right containers in each round
      label(this, 550, 440, x.line, 30, { max: 880 });
      x.rounds.forEach((r, i) => { const by = 494 + i * 58; label(this, 110, by, t('r2n' + (i + 1)), 28, { ox: 0, max: 300 }); this.add.rectangle(420, by, 480, 40, 0xdde6ec).setOrigin(0, 0.5).setStrokeStyle(4, num(INK)); if (r.right) this.add.rectangle(422, by, 476 * r.right / r.all, 36, num([RED, YEL, GRN][i])).setOrigin(0, 0.5); label(this, 920, by, r.right + '/' + r.all, 32, { head: true, ox: 0 }); });
      y = 660;
    } else if (x.line) { label(this, 550, y, x.line, 34, { max: 880 }); y = 560; }
    label(this, 100, y, t('learned'), 40, { head: true, ox: 0, color: BLUE }); label(this, 100, y + 36, d.words, 34, { ox: 0, oy: 0, align: 'left', wrap: 900 });
    drawBoard(this, 1480, 60, 800, 10, row.game, row.level, row.id);
    if (place === 1) burst(this, 550, 290, 20);
    button(this, W / 2, 985, 640, 140, t('nextTeam'), GRN, () => this.scene.start('Home'), { size: 62 });
    this.time.delayedCall(60000, () => this.scene.start('Home'));        // back to the start if nobody taps
  }
}

class Board extends Phaser.Scene {
  constructor() { super('Board'); }
  create(d) {
    const g = (d && d.game) || 1; backdrop(this); Scores.sync();
    [1, 2, 3, 4].forEach((n, i) => button(this, 285 + i * 450, 90, 440, 110, t('g' + n), n === g ? GAME_COLOR[n] : '#ffffff', () => this.scene.start('Board', { game: n }), { size: 40 }));
    drawBoard(this, 500, 170, 860, 10, g, 'primary'); drawBoard(this, 1420, 170, 860, 10, g, 'secondary');
    button(this, W / 2, 1018, 420, 104, t('back'), '#ffffff', () => this.scene.start('Home'));
    this.time.delayedCall(20000, () => this.scene.start('Board', { game: g }));   // refresh
  }
}

/* ---------- coordinator ---------- */
class Pin extends Phaser.Scene {
  constructor() { super('Pin'); }
  create() {
    backdrop(this, t('enterPin')); let pin = ''; panel(this, W / 2, 230, 560, 120, '#ffffff'); const dots = label(this, W / 2, 230, '', 72, { head: true }), msg = label(this, W / 2, 925, '', 38, { head: true, color: '#ffffff', outline: 8 });
    ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '<'].forEach((k, i) => { if (!k) return; button(this, W / 2 + (i % 3 - 1) * 200, 380 + Math.floor(i / 3) * 140, 185, 128, k, '#ffffff', () => {
      pin = k === '<' ? pin.slice(0, -1) : pin + k; dots.setText('* '.repeat(pin.length).trim()); msg.setText('');
      if (pin.length < CONFIG.COORDINATOR_PIN.length) return;
      if (pin === CONFIG.COORDINATOR_PIN) { Scores.pin = pin; Scores.sync(); this.scene.start('Coach'); } else { pin = ''; dots.setText(''); msg.setText(t('wrongPin')); Sound.bad(); }
    }, { size: 60 }); });
    button(this, 230, 1000, 340, 110, t('back'), '#ffffff', () => this.scene.start('Home'));
  }
}
class Coach extends Phaser.Scene {
  constructor() { super('Coach'); }
  create() {
    backdrop(this, t('coach')); panel(this, W / 2, 500, 1760, 690, '#ffffff');
    const set = (k, v) => { App[k] = v; saveSettings(); this.scene.restart(); };
    label(this, 120, 225, t('tvGame'), 38, { ox: 0 });
    [0, 1, 2, 3, 4].forEach((g, i) => button(this, 290 + i * 335, 320, 325, 100, g ? t('g' + g) : t('allGames'), App.lockedGame === g ? YEL : '#ffffff', () => set('lockedGame', g), { size: 32 }));
    label(this, 120, 430, t('language'), 38, { ox: 0 }); label(this, 1010, 430, t('sound'), 38, { ox: 0 });
    [['en', 'English'], ['ms', 'Bahasa Malaysia']].forEach((l, i) => button(this, 310 + i * 385, 520, 370, 100, l[1], App.lang === l[0] ? YEL : '#ffffff', () => set('lang', l[0]), { size: 36 }));
    [[true, 'on'], [false, 'off']].forEach((s, i) => button(this, 1130 + i * 260, 520, 245, 100, t(s[1]), App.sound === s[0] ? YEL : '#ffffff', () => set('sound', s[0]), { size: 38 }));
    button(this, 390, 680, 530, 116, t('manage'), BLUE, () => this.scene.start('Manage')); button(this, 960, 680, 530, 116, t('tvTest'), BLUE, () => this.scene.start('TvTest'));
    // full screen must start when the finger lifts, or browsers refuse it
    const fs = button(this, 1530, 680, 530, 116, t('fullScreen'), BLUE, () => 0); fs.bg.on('pointerup', () => goFull(this));
    const w = Scores.waiting(); label(this, W / 2, 795, Scores.online() ? (w ? t('syncWait', { n: w }) : t('syncOk')) : t('syncOff'), 32, { max: 1640 });
    button(this, W / 2, 970, 520, 130, t('back'), GRN, () => this.scene.start('Home'));
  }
}
class Manage extends Phaser.Scene {
  constructor() { super('Manage'); }
  create(d) {
    const g = (d && d.game) || this.game_ || App.lockedGame || App.game; this.game_ = g; const page = (d && d.page) || 0, all = Scores.list(g), rows = all.slice(page * 6, page * 6 + 6);
    backdrop(this); [1, 2, 3, 4].forEach((n, i) => button(this, 285 + i * 450, 90, 440, 110, t('g' + n), n === g ? GAME_COLOR[n] : '#ffffff', () => this.scene.start('Manage', { game: n }), { size: 40 }));
    panel(this, W / 2, 530, 1780, 740, '#ffffff'); if (!rows.length) label(this, W / 2, 520, t('noScores'), 40);
    rows.forEach((r, i) => {
      const y = 230 + i * 116; label(this, 110, y, r.team, 42, { head: true, ox: 0, max: 520 }); label(this, 680, y, t(r.level + 'S'), 32, { ox: 0 }); label(this, 1060, y, String(r.score), 42, { head: true, ox: 1 });
      button(this, 1290, y, 320, 100, t('rename'), '#ffffff', () => this.scene.start('Team', { rename: r }), { size: 34 });
      let sure = false; button(this, 1630, y, 320, 100, t('remove'), RED, b => { if (!sure) { sure = true; b.label.setText(t('sure')); this.time.delayedCall(3000, () => { sure = false; if (b.label.active) b.label.setText(t('remove')); }); return; } Scores.remove(r.id); this.scene.start('Manage', { game: g, page: 0 }); }, { size: 34 });
    });
    button(this, 230, 995, 340, 120, t('back'), '#ffffff', () => this.scene.start('Coach'));
    if (all.length > 6) button(this, 640, 995, 400, 120, (page + 1) + ' / ' + Math.ceil(all.length / 6) + '  >', '#ffffff', () => this.scene.start('Manage', { game: g, page: (page + 1) * 6 < all.length ? page + 1 : 0 }));
    let sure = false; if (all.length) button(this, 1450, 995, 800, 120, t('clear'), RED, b => { if (!sure) { sure = true; b.label.setText(t('clearAgain')); return; } Scores.clear(g); this.scene.start('Manage', { game: g }); }, { size: 42 });
  }
}
class TvTest extends Phaser.Scene {
  constructor() { super('TvTest'); }
  create() {
    this.add.image(W / 2, H / 2, 'bgPort'); label(this, W / 2, 90, t('testTouch'), 70, { head: true, color: '#ffffff', outline: 14, max: 1700 }); panel(this, W / 2, 300, 1500, 300, '#ffffff');
    this.most = 0; this.fpsLow = 60; this.webgl = this.sys.game.renderer.type === Phaser.WEBGL;
    this.vals = ['testNow', 'testMax', 'testSpeed', 'testGfx'].map((k, i) => { const x = 400 + i * 373; label(this, x, 230, t(k), 28, { wrap: 330 }); return label(this, x, 320, '', 72, { head: true }); });
    this.vals[3].setText(this.webgl ? 'WebGL' : 'Canvas'); this.msg = label(this, W / 2, 410, '', 34, { head: true, color: BLUE, max: 1400 });
    label(this, W / 2, 500, t('testOwn', { n: OWN_PICTURES.length }), 40, { head: true, color: '#ffffff', outline: 10 });
    this.rings = Array.from({ length: 10 }, (_, i) => this.add.circle(0, 0, 80, num([RED, BLUE, YEL, GRN][i % 4]), 0.75).setStrokeStyle(8, 0xffffff).setVisible(false));
    button(this, 230, 1000, 340, 110, t('back'), '#ffffff', () => this.scene.start('Coach'));
  }
  update() {
    const down = this.input.manager.pointers.filter(p => p.isDown); this.most = Math.max(this.most, down.length); const fps = Math.round(this.game.loop.actualFps);
    this.rings.forEach((r, i) => { r.setVisible(!!down[i]); if (down[i]) r.setPosition(down[i].worldX, down[i].worldY); });
    this.vals[0].setText(String(down.length)); this.vals[1].setText(String(this.most)); this.vals[2].setText(String(fps));
    this.msg.setText(t(!this.webgl ? 'testCanvas' : fps < 25 ? 'testSlow' : this.most >= 4 ? 'testGood' : 'testMore'));
  }
}
