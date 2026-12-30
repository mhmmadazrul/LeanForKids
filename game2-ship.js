/* =====================================================================
   GAME 2: LOAD THE SHIP
   Same job, 3 ways: no instructions, with instructions, with Poka Yoke (Mistake Proof).
   ===================================================================== */
const RULES_SHIP = {
  primary:   { tiers: 2, seconds: [40, 45, 40] },
  secondary: { tiers: 3, seconds: [45, 55, 50] }
};
const POINTS_SHIP = { roundTotal: 240, wrong: -10, perSecondLeft: 2 };   // a perfect round = 240 + time left
const CARGO = [
  { color: RED, shape: 'circle', city: 'Dubai' }, { color: BLUE, shape: 'square', city: 'Tokyo' },
  { color: YEL, shape: 'triangle', city: 'Sydney' }, { color: GRN, shape: 'star', city: 'London' }
];
const WEIGHTS = [24, 14, 5];       // tonnes, heaviest goes in first
const BOX_W = 214, BOX_H = 96;

function drawShape(c, shape, x, y, r, color) {
  c.beginPath();
  if (shape === 'circle') c.arc(x, y, r, 0, 7);
  if (shape === 'square') c.rect(x - r * 0.85, y - r * 0.85, r * 1.7, r * 1.7);
  if (shape === 'triangle') { c.moveTo(x, y - r); c.lineTo(x + r, y + r * 0.8); c.lineTo(x - r, y + r * 0.8); c.closePath(); }
  if (shape === 'star') { for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, k = i % 2 ? r * 0.48 : r * 1.12; c.lineTo(x + Math.cos(a) * k, y + Math.sin(a) * k); } c.closePath(); }
  c.fillStyle = color; c.fill(); c.strokeStyle = INK; c.lineWidth = 4; c.stroke();
}

class GameShip extends Phaser.Scene {
  constructor() { super('Game2'); }
  create() {
    this.rules = RULES_SHIP[App.level]; this.hard = App.level === 'secondary';
    this.paused = true; this.round = 0; this.results = []; this.live = []; this.playing = false;
    this.add.image(W / 2, H / 2, 'bgQuay');
    this.bar = new TopBar(this, this.rules.seconds[0]);
    this.bayX = [440, 680, 920, 1160]; this.floorY = 520;
    this.add.image(236, 400, 'bridge').setDepth(3);
    this.add.image(760, 640, 'hull').setDepth(12);
    countdown(this, () => this.startRound(1));
  }
  startRound(n) {
    this.round = n; this.live.forEach(o => o.destroy()); this.live = []; this.playing = true; this.placed = 0;
    this.bar.reset(this.rules.seconds[n - 1]);
    const plan = shuffle(CARGO), keep = o => { this.live.push(o); return o; };   // new plan each round, so nobody wins by memory
    this.bays = plan.map((cargo, i) => {
      const x = this.bayX[i], h = this.rules.tiers * BOX_H + 26, open = n === 3;
      const frame = keep(this.add.image(x, this.floorY - h / 2 + 8, makeTexture(this, ['bay', this.rules.tiers, open ? cargo.city : 'plain', this.hard].join('_'), 236, h, c => {
        c.fillStyle = open && !this.hard ? cargo.color : '#ffffff'; c.globalAlpha = open && !this.hard ? 0.45 : 0.7; c.fillRect(5, 5, 226, h - 10); c.globalAlpha = 1;
        c.strokeStyle = INK; c.lineWidth = 8; c.beginPath(); c.moveTo(5, 0); c.lineTo(5, h - 5); c.lineTo(231, h - 5); c.lineTo(231, 0); c.stroke();
        if (open && !this.hard) drawShape(c, cargo.shape, 118, h / 2, 44, '#ffffff');
        if (open && this.hard) { c.fillStyle = INK; c.font = '40px ' + HEAD; c.textAlign = 'center'; c.fillText(cargo.city, 118, h / 2 + 14); }
      })).setDepth(4));
      keep(label(this, x, 604, t('bay', { n: i + 1 }), 34, { head: true }).setDepth(13));
      return { x, cargo, stack: [], frame, index: i };
    });
    // containers waiting on the quay
    let list = [];
    CARGO.forEach((cargo, c) => { for (let k = 0; k < this.rules.tiers; k++) list.push({ cargo, weight: WEIGHTS[k], paint: this.hard ? CARGO[(c + k + n) % 4].color : cargo.color }); });
    list = shuffle(list); const cols = list.length / 2;
    this.boxes = list.map((d, i) => {
      const x = W / 2 + (i % cols - (cols - 1) / 2) * 262, y = i < cols ? 890 : 1010;
      const key = ['cargo', d.cargo.city, d.paint, d.weight, this.hard].join('_');
      containerTexture(this, BOX_W, BOX_H, d.paint, c => {
        if (!this.hard) { drawShape(c, d.cargo.shape, BOX_W / 2, BOX_H / 2, 27, '#ffffff'); return; }
        c.fillStyle = '#ffffff'; c.fillRect(24, 16, BOX_W - 48, BOX_H - 32); c.strokeStyle = INK; c.lineWidth = 4; c.strokeRect(24, 16, BOX_W - 48, BOX_H - 32);
        c.fillStyle = INK; c.textAlign = 'center'; c.font = '32px ' + HEAD; c.fillText(d.cargo.city, BOX_W / 2, 46); c.font = '700 24px ' + BODY; c.fillText(d.weight + ' t', BOX_W / 2, 73);
      }, key);
      const b = keep(this.add.image(x, y, key).setDepth(20)); b.info = d;
      b.onPick = () => { if (this.round === 3) this.bays.forEach(v => v.frame.setAlpha(this.fits(b, v) ? 1 : 0.35)); };
      return makeDraggable(this, b, it => this.drop(it));
    });
    this.drawSop(n, keep);
    banner(this, t('round', { n }) + ': ' + t('r2n' + n), t('r2d' + n), n === 3 ? 5000 : 2600);
  }
  drawSop(n, keep) {
    const x = 1650, y = 420; keep(panel(this, x, y, 500, 580, '#ffffff').setDepth(5));
    if (n !== 2) {
      keep(label(this, x, 200, t('round', { n }), 52, { head: true }).setDepth(6));
      keep(label(this, x, 420, n === 1 ? '?' : '', 220, { head: true, color: RED }).setDepth(6));
      if (n === 3) keep(this.add.image(x, 390, 'i_lock').setScale(1.5).setDepth(6));
      keep(label(this, x, 610, t(n === 1 ? 'noSop' : 'pokaInfo'), 32, { wrap: 420 }).setDepth(6)); return;
    }
    keep(label(this, x, 180, t('sop'), 56, { head: true }).setDepth(6));
    const steps = this.hard ? ['sopA2', 'sopB', 'sopC'] : ['sopA', 'sopB', 'sopD'];
    let sy = 230;
    steps.forEach((s, i) => { keep(label(this, 1430, sy, (i + 1) + '.', 32, { head: true, ox: 0, oy: 0 }).setDepth(6)); const l = keep(label(this, 1476, sy, t(s), 28, { ox: 0, oy: 0, align: 'left', wrap: 390 }).setDepth(6)); sy += l.height + 12; });
    this.bays.forEach((b, i) => {
      const by = 496 + i * 52; keep(label(this, 1440, by, t('bay', { n: i + 1 }), 30, { head: true, ox: 0 }).setDepth(6));
      if (this.hard) keep(label(this, 1640, by, b.cargo.city, 32, { head: true, ox: 0, color: BLUE }).setDepth(6));
      else keep(this.add.image(1740, by, makeTexture(this, 'key_' + b.cargo.city, 180, 46, c => { c.fillStyle = b.cargo.color; c.fillRect(0, 0, 180, 46); c.strokeStyle = INK; c.lineWidth = 6; c.strokeRect(0, 0, 180, 46); drawShape(c, b.cargo.shape, 90, 24, 16, '#ffffff'); })).setDepth(6));
    });
  }
  /* poka yoke rule: right bay, and heaviest first */
  fits(box, bay) {
    if (box.info.cargo !== bay.cargo || bay.stack.length >= this.rules.tiers) return false;
    return !this.hard || box.info.weight === WEIGHTS[bay.stack.length];
  }
  drop(box) {
    if (this.round === 3) this.bays.forEach(v => v.frame.setAlpha(1));
    const bay = this.bays.find(b => Math.abs(b.x - box.x) < 122 && box.y < 700);
    if (!bay || bay.stack.length >= this.rules.tiers) { goHome(this, box); return; }
    if (this.round === 3 && !this.fits(box, bay)) {
      Sound.bad(); floatText(this, bay.x, 340, t(box.info.cargo === bay.cargo ? 'heavyFirst' : 'wrongBay')); shake(this, bay.frame); goHome(this, box); return;
    }
    const level = bay.stack.length;
    box.good = this.hard ? box.info.cargo === bay.cargo && box.info.weight === WEIGHTS[level] : box.info.cargo === bay.cargo;
    box.locked = true; bay.stack.push(box); this.placed++; box.setDepth(8); Sound.tap();
    box.x = bay.x; this.tweens.add({ targets: box, y: this.floorY - BOX_H / 2 - level * BOX_H - 2, duration: 220, ease: 'Bounce.easeOut' });
    if (this.round > 1 && box.good) burst(this, bay.x, box.y, 4);
    if (this.placed === this.boxes.length) this.endRound();
  }
  endRound() {
    if (!this.playing) return;
    this.playing = false; this.paused = true;
    const all = this.boxes.length, right = this.boxes.filter(b => b.good).length, wrong = this.placed - right, missed = all - this.placed;
    let pts = right / all * POINTS_SHIP.roundTotal + wrong * POINTS_SHIP.wrong;
    if (right === all) pts += Math.floor(this.bar.left) * POINTS_SHIP.perSecondLeft;
    this.time.delayedCall(500, () => {
      this.bar.add(pts); this.results.push({ right, wrong, missed, all });
      this.boxes.forEach(b => { if (!b.locked) return; const m = label(this, b.x + 78, b.y, b.good ? '✓' : '✗', 62, { color: '#ffffff', outline: 12 }).setDepth(30); m.setColor(b.good ? '#7CF0B4' : '#FFB3A5'); this.live.push(m); });
      wrong || missed ? Sound.bad() : Sound.win();
      const d = 700, add = o => { this.live.push(o); return o.setDepth(d); };
      add(this.add.image(W / 2, 910, panelTexture(this, 1500, 260, '#ffffff')));
      add(label(this, 270, 850, t('round', { n: this.round }) + ': ' + t('r2n' + this.round), 46, { head: true, ox: 0, max: 900 }));
      [[t('right'), right, GRN], [t('wrong'), wrong, RED], [t('notLoaded'), missed, INK]].forEach((v, i) => {
        const nx = add(label(this, 270 + i * 330, 950, String(v[1]), 84, { head: true, color: v[2], ox: 0 }));
        add(label(this, nx.x + nx.width + 16, 956, v[0], 30, { ox: 0, max: 190 }));
      });
      const go = button(this, 1460, 910, 380, 130, t(this.round < 3 ? 'nextRound' : 'seeResult'), BLUE, () => {
        if (go.used) return; go.used = true;
        if (this.round < 3) { this.paused = false; this.startRound(this.round + 1); } else finishGame(this, t('l2'), { line: t('r2'), rounds: this.results });
      }, { depth: d + 1, size: 44 });
      this.live.push(go);
    });
  }
  update(time, ms) { if (!this.paused && this.playing && this.bar.tick(ms)) this.endRound(); }
}
