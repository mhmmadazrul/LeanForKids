/* =====================================================================
   GAME 4: WASTE HUNTER
   Four lanes, one child each. Tap waste, leave good work alone.
   ===================================================================== */
const WASTES = {
  primary: ['waiting', 'defects', 'inventory', 'motion', 'transport'],
  secondary: ['waiting', 'defects', 'inventory', 'motion', 'transport', 'over', 'extra', 'talent']
};
const GOOD_WORK = ['ok_carry', 'ok_truck', 'ok_neat', 'ok_team'];
const RULES_WASTE = {
  primary:   { seconds: 90, every: 1000, life: 5500, goodShare: 0.3, targetLast: 0 },
  secondary: { seconds: 100, every: 750, life: 4200, goodShare: 0.35, targetLast: 40 }   // last 40 seconds: tap only one kind
};
// every = a new picture appears after this many milliseconds, life = how long it stays. Bigger numbers = slower.
const POINTS_WASTE = { found: 10, wrong: -8 };
const FADE_WASTE = { appear: 450, leave: 450, tapped: 180 };   // milliseconds

class GameWaste extends Phaser.Scene {
  constructor() { super('Game4'); }
  create() {
    this.rules = RULES_WASTE[App.level]; this.paused = true; this.go = false; this.found = 0; this.bad = 0; this.cards = []; this.clockMs = 0; this.nextAt = 0; this.target = null; this.targetUntil = 0; this.bag = [];
    this.add.image(W / 2, H / 2, 'bgPort');
    this.lanes = [0, 1, 2, 3].map(i => {
      const x = 240 + i * 480;
      this.add.rectangle(x, 632, 456, 860, num(['#CFE9F2', '#FFE9B0', '#D3EEDD', '#FFD9CF'][i]), 0.93).setStrokeStyle(6, num(INK));
      this.add.image(x, 310, 'lane' + (i + 1));                                  // big picture shows the place
      label(this, x, 226, t('lane' + (i + 1)), 38, { head: true, color: '#ffffff', outline: 9, max: 400 });
      return [526, 740, 954].map(y => ({ x, y, lane: i, card: null }));
    });
    this.bar = new TopBar(this, this.rules.seconds);
    this.order = label(this, W / 2, 154, '', 48, { head: true, color: '#ffffff', outline: 10, max: 1700 }).setDepth(700);
    countdown(this, () => { this.go = true; });
  }
  /* waste kinds come out of a shuffled bag, so every team gets a fair mix */
  nextWaste() { if (!this.bag.length) this.bag = shuffle(WASTES[App.level]); return this.bag.pop(); }
  spawn() {
    const free = this.lanes.map(l => l.filter(s => !s.card)).filter(l => l.length); if (!free.length) return;
    const most = Math.max.apply(null, free.map(l => l.length)), lane = Phaser.Utils.Array.GetRandom(free.filter(l => l.length === most)), spot = Phaser.Utils.Array.GetRandom(lane);
    const good = Math.random() < this.rules.goodShare;
    let kind = good ? Phaser.Utils.Array.GetRandom(GOOD_WORK) : this.target && Math.random() < 0.55 ? this.target : this.nextWaste();
    const bg = this.add.image(0, 0, panelTexture(this, 330, 206, '#ffffff')).setInteractive();
    const card = this.add.container(spot.x, spot.y, [bg, this.add.image(0, 0, good ? kind : 'w_' + kind).setScale(0.93)]).setScale(0.2).setDepth(10);
    card.kind = kind; card.good = good; card.spot = spot; card.dieAt = this.clockMs + this.rules.life; spot.card = card; this.cards.push(card);
    this.tweens.add({ targets: card, scale: 1, duration: FADE_WASTE.appear, ease: 'Back.easeOut' });
    bg.on('pointerdown', () => this.tap(card));
  }
  tap(card) {
    if (this.paused || card.done) return;
    const ok = !card.good && (!this.target || card.kind === this.target);
    if (ok) { this.found++; this.bar.add(POINTS_WASTE.found); Sound.good(); burst(this, card.x, card.y, 5); floatText(this, card.x, card.y - 60, t('w_' + card.kind), '#ffffff', 40); }
    else { this.bad++; this.bar.add(POINTS_WASTE.wrong); Sound.bad(); floatText(this, card.x, card.y - 60, t(card.good ? 'goodWork' : 'notThis'), '#FFB3A5', 36); }
    this.close(card, FADE_WASTE.tapped);
  }
  close(card, ms) {
    card.done = true; card.spot.card = null; this.cards = this.cards.filter(c => c !== card);
    this.tweens.killTweensOf(card); this.tweens.add({ targets: card, scale: 0, alpha: 0, duration: ms || FADE_WASTE.leave, onComplete: () => card.destroy() });
  }
  update(time, ms) {
    if (this.paused || !this.go) return;
    this.clockMs += ms;
    if (this.clockMs >= this.nextAt) { this.spawn(); this.nextAt = this.clockMs + this.rules.every; }
    this.cards.slice().forEach(c => { if (c.dieAt <= this.clockMs) this.close(c); });
    if (this.rules.targetLast && this.bar.left <= this.rules.targetLast && this.bar.left > 6 && this.clockMs > this.targetUntil) {
      this.target = Phaser.Utils.Array.GetRandom(WASTES[App.level].filter(w => w !== this.target)); this.targetUntil = this.clockMs + 13000;
      this.order.setText(t('onlyNow', { w: t('w_' + this.target) })); this.cards.slice().forEach(c => this.close(c));
      banner(this, t('w_' + this.target), t('onlyNow', { w: t('w_' + this.target) }), 1700);
    }
    if (this.bar.tick(ms)) { this.go = false; finishGame(this, t('l4'), { line: t('r4', { n: this.found, bad: this.bad }) }); }
  }
}
