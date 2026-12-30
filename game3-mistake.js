/* =====================================================================
   GAME 3: MISTAKE-PROOF IT
   The problems and answers are in text.js (CASES), so you can add more there.
   ===================================================================== */
const RULES_POKA = { primary: { answers: 3, seconds: 180 }, secondary: { answers: 4, seconds: 180 } };
const POINTS_POKA = { byTry: [150, 60, 20, 0], speed: 50, speedSeconds: 25 };   // speed points fall to 0 after 25 seconds

class GamePoka extends Phaser.Scene {
  constructor() { super('Game3'); }
  create() {
    this.rules = RULES_POKA[App.level]; this.paused = true; this.n = -1; this.firstTry = 0; this.live = [];
    this.cases = CASES.filter(c => App.level === 'secondary' || !c.secondaryOnly);
    this.add.image(W / 2, H / 2, 'bgPort');
    this.bar = new TopBar(this, this.rules.seconds);
    countdown(this, () => this.nextCase());
  }
  nextCase() {
    this.live.forEach(o => o.destroy()); this.live = []; this.n++;
    if (this.n >= this.cases.length) return this.end();
    const c = this.cases[this.n], keep = o => { this.live.push(o); return o; };
    this.tries = 0; this.solved = false; this.caseTime = 0;
    keep(panel(this, 500, 410, 860, 560, '#ffffff'));
    this.pic = keep(this.add.image(500, 410, 'sc_' + c.art + '_bad').setScale(1.15));
    this.wobble = this.tweens.add({ targets: this.pic, angle: { from: -1.2, to: 1.2 }, duration: 160, yoyo: true, repeat: 8, onComplete: () => this.pic.setAngle(0) });
    keep(panel(this, 1430, 410, 880, 560, '#ffffff'));
    keep(label(this, 1030, 190, t('caseN', { n: this.n + 1, total: this.cases.length }), 34, { head: true, ox: 0, color: BLUE }));
    this.story = keep(label(this, 1030, 240, c[App.lang], 50, { head: true, ox: 0, oy: 0, align: 'left', wrap: 790 }));
    this.ask = keep(label(this, 1030, 600, t('whichFix'), 40, { ox: 0, align: 'left', wrap: 790 }));
    let list = [Object.assign({ ok: true }, { a: c.fix }), { a: c.alt }, { a: WEAK[c.gen[0]] }, { a: WEAK[c.gen[1]] }].slice(0, this.rules.answers);
    list = shuffle(list); const w = this.rules.answers === 3 ? 580 : 440, gap = w + 20;
    list.forEach((it, i) => {
      const x = W / 2 + (i - (list.length - 1) / 2) * gap, bg = this.add.image(0, 0, panelTexture(this, w, 320, '#ffffff')).setInteractive();
      const card = keep(this.add.container(x, 890, [bg, this.add.image(0, -62, it.a[0]).setScale(1.25), label(this, 0, 90, App.lang === 'ms' ? it.a[2] : it.a[1], 34, { wrap: w - 50 })]));
      card.ok = !!it.ok;
      bg.on('pointerdown', () => this.pick(card, c));
    });
  }
  pick(card, c) {
    if (this.paused || this.solved || card.gone) return;
    if (!card.ok) { this.tries++; card.gone = true; card.setAlpha(0.4); Sound.bad(); floatText(this, card.x, 740, t('stillWrong')); shake(this, this.pic); return; }
    this.solved = true; if (!this.tries) this.firstTry++;
    this.bar.add(POINTS_POKA.byTry[this.tries] + (this.tries ? 0 : Math.max(0, POINTS_POKA.speed * (1 - this.caseTime / POINTS_POKA.speedSeconds))));
    Sound.good(); burst(this, 500, 400, 14); this.wobble.stop(); this.pic.setAngle(0).setTexture('sc_' + c.art + '_good');
    this.live.filter(o => o.ok === false).forEach(o => o.setAlpha(0.15));
    this.story.setText(t('fixed')).setColor(GRN); this.ask.setPosition(1030, 350).setOrigin(0, 0).setText(App.lang === 'ms' ? c.whyMs : c.whyEn);
    const n = this.n; let went = false;
    const go = () => { if (!went && this.n === n && !this.ended) { went = true; this.nextCase(); } };
    this.live.push(button(this, 1430, 590, 420, 120, t('next'), GRN, go));
    this.time.delayedCall(9000, go);                  // moves on by itself if nobody taps
  }
  end() { if (this.ended) return; this.ended = true; finishGame(this, t('l3'), { line: t('r3', { n: this.firstTry, total: this.cases.length }) }); }
  update(time, ms) {
    if (this.paused || this.ended || this.n < 0 || this.solved) return;       // the clock rests while they read the answer
    this.caseTime += ms / 1000;
    if (this.bar.tick(ms)) this.end();
  }
}
