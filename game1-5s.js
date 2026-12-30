/* =====================================================================
   GAME 1: 5S RESCUE
   Change the numbers in RULES_5S to make it easier or harder.
   ===================================================================== */
const TOOLS = ['t_hammer', 't_spanner', 't_driver', 't_saw', 't_tape', 't_brush', 't_pliers', 't_torch'];
const RULES_5S = {
  primary:   { tools: 6, junk: ['j_banana', 'j_paper', 'j_can', 'j_apple', 'j_sock', 'j_bottle'], dirt: 24, mainTime: 130, sustainTime: 25, popEvery: 750, popLife: 3600 },
  secondary: { tools: 8, junk: ['j_banana', 'j_paper', 'j_can', 'j_apple', 'j_sock', 'j_bottle', 'j_bhammer', 'j_btorch'], dirt: 34, mainTime: 110, sustainTime: 25, popEvery: 520, popLife: 2600 }
};
const POINTS_5S = { junk: 20, tool: 25, wrong: -10, shine: 100, photo: 100, photoWrong: -30, pop: 10, perSecondLeft: 2 };

class Game5S extends Phaser.Scene {
  constructor() { super('Game1'); }
  create() {
    this.rules = RULES_5S[App.level];
    this.paused = true; this.step = 0; this.dirt = []; this.pops = []; this.popTotal = 0; this.popDone = 0; this.nextPop = 0;
    this.add.image(W / 2, H / 2, 'bgShop');
    this.bar = new TopBar(this, this.rules.mainTime);
    // the 5 steps, shown in order at the top
    this.chips = [1, 2, 3, 4, 5].map(n => {
      const x = W / 2 + (n - 3) * 372;
      return { on: this.add.image(x, 146, containerTexture(this, 360, 72, YEL)).setVisible(false), off: panel(this, x, 146, 360, 72, '#ffffff'), tx: label(this, x, 146, n + '. ' + t('s' + n), 32, { head: true, max: 320 }) };
    });
    this.toolKeys = shuffle(TOOLS).slice(0, this.rules.tools);
    // scatter everything on the floor, one item per grid cell so nothing hides
    const cells = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) cells.push([160 + c * 245, 590 + r * 175]);
    const spots = shuffle(cells);
    this.items = this.toolKeys.concat(this.rules.junk).map((key, i) => {
      const s = spots[i], item = this.add.image(s[0] + Phaser.Math.Between(-22, 22), s[1] + Phaser.Math.Between(-10, 10), key).setAngle(Phaser.Math.Between(-35, 35)).setDepth(20);
      item.key = key; item.junk = key[0] === 'j';
      return makeDraggable(this, item, it => this.drop(it));
    });
    this.bin = this.add.image(1740, 850, 'bin').setDepth(10);
    this.input.on('pointerdown', p => this.wipe(p)); this.input.on('pointermove', p => p.isDown && this.wipe(p));
    countdown(this, () => this.goStep(1));
  }
  goStep(n) {
    if (this.step >= n) return;
    this.step = n;
    this.chips.forEach((c, i) => { c.on.setVisible(i + 1 === n); c.off.setVisible(i + 1 !== n); });
    this.children.bringToTop(this.chips[n - 1].tx);
    this['start' + n]();
    banner(this, n + '. ' + t('s' + n), t('s' + n + 'd'), 2300);
  }
  drop(item) {
    if (this.step === 1) {
      const inBin = Math.abs(item.x - this.bin.x) < 190 && Math.abs(item.y - this.bin.y) < 210;
      if (!inBin) { item.homeX = item.x; item.homeY = Math.max(item.y, 560); if (item.x > 1540) item.homeX = 1480; goHome(this, item); return; }
      if (!item.junk) { this.bar.add(POINTS_5S.wrong); Sound.bad(); floatText(this, item.x, item.y - 120, t('keepTool')); goHome(this, item); return; }
      item.locked = true; this.items = this.items.filter(i => i !== item); this.bar.add(POINTS_5S.junk); Sound.good(); burst(this, this.bin.x, 720);
      this.tweens.add({ targets: item, x: this.bin.x, y: this.bin.y - 60, scale: 0.1, angle: 200, duration: 260, onComplete: () => item.destroy() });
      if (!this.items.some(i => i.junk)) this.time.delayedCall(500, () => this.goStep(2));
    } else if (this.step === 2) {
      const slot = this.slots.filter(s => !s.full).find(s => Phaser.Math.Distance.Between(s.x, s.y, item.x, item.y) < 115);
      if (!slot) { item.homeX = item.x; item.homeY = Math.max(item.y, 580); goHome(this, item); return; }
      if (slot.key !== item.key) { this.bar.add(POINTS_5S.wrong); Sound.bad(); floatText(this, slot.x, slot.y + 130, t('notHere')); goHome(this, item); return; }
      slot.full = true; item.locked = true; item.setPosition(slot.x, slot.y).setAngle(0).setDepth(15); this.bar.add(POINTS_5S.tool); Sound.good(); burst(this, slot.x, slot.y);
      if (this.slots.every(s => s.full)) this.time.delayedCall(500, () => this.goStep(3));
    }
  }
  start1() { }
  start2() {
    this.bin.setVisible(false);
    this.board = this.makeBoard(W / 2, 330, this.toolKeys, 1);
    this.slots = shuffle(this.toolKeys).map((key, i, all) => {
      const x = W / 2 + (i - (all.length - 1) / 2) * 200;
      return { x, y: 330, key, pic: this.add.image(x, 330, key + '_shadow').setDepth(6) };
    });
  }
  makeBoard(x, y, keys, scale) { return panel(this, x, y, keys.length * 200 * scale + 60, 220 * scale, '#EAF3F7').setDepth(5); }
  start3() {
    for (let i = 0; i < this.rules.dirt; i++) {
      const col = i % 8, row = Math.floor(i / 8) % 4, d = this.add.image(160 + col * 228 + Phaser.Math.Between(-40, 40), 545 + row * (this.rules.dirt > 24 ? 125 : 185) + Phaser.Math.Between(-20, 20), i % 2 ? 'dirt1' : 'dirt2');
      d.setAngle(Phaser.Math.Between(0, 360)).setDepth(18).setScale(1.05); d.life = 6; this.dirt.push(d);
    }
  }
  wipe(p) {
    if (this.paused || this.step !== 3 || !this.dirt.length) return;
    // how far this finger moved: a still finger cleans almost nothing
    this.dirt = this.dirt.filter(d => {
      if (Phaser.Math.Distance.Between(p.worldX, p.worldY, d.x, d.y) > 105) return true;
      d.life -= 1; d.setAlpha(0.35 + d.life / 9);
      if (d.life > 0) return true;
      const s = this.add.image(d.x, d.y, 'star').setDepth(30); this.tweens.add({ targets: s, scale: 0, angle: 120, duration: 500, onComplete: () => s.destroy() });
      d.destroy(); Sound.tick(); this.bar.add(POINTS_5S.shine / this.rules.dirt); return false;
    });
    if (!this.dirt.length) { Sound.good(); this.time.delayedCall(400, () => this.goStep(4)); }
  }
  start4() {
    // three photos of the board: one right, two wrong
    const order = this.slots.map(s => s.key), swapped = order.slice(); swapped[1] = order[4]; swapped[4] = order[1];
    this.items.forEach(i => i.setVisible(false)); this.slots.forEach(s => s.pic.setVisible(false)); this.board.setVisible(false);
    this.photos = shuffle(['right', 'missing', 'messy']).map((kind, i) => {
      const x = 340 + i * 620, parts = [this.add.image(0, 0, panelTexture(this, 580, 640, '#ffffff'))];
      const per = order.length / 2;
      order.forEach((key, k) => {
        const px = (k % per - (per - 1) / 2) * (order.length > 6 ? 130 : 165), py = k < per ? -190 : -20;
        parts.push(this.add.image(px, py, key + '_shadow').setScale(0.8));
        const show = kind === 'messy' ? swapped[k] : key;
        if (!(kind === 'missing' && (k === 2 || k === 5))) parts.push(this.add.image(px, py, show).setScale(0.8));
      });
      parts.push(this.add.rectangle(0, 200, 520, 160, 0xe6d9be).setStrokeStyle(5, num(INK)));
      if (kind === 'missing') parts.push(this.add.image(-120, 205, order[2]).setScale(0.7).setAngle(70), this.add.image(110, 205, order[5]).setScale(0.7).setAngle(-50));
      if (kind === 'messy') parts.push(this.add.image(120, 200, 'j_banana').setScale(0.75));
      const card = this.add.container(x, 660, parts).setDepth(40);
      parts[0].setInteractive().on('pointerdown', () => {
        if (this.paused || this.step !== 4 || card.gone || this.photoDone) return;
        if (kind === 'right') { this.photoDone = true; this.bar.add(POINTS_5S.photo); Sound.good(); burst(this, x, 640, 14); this.time.delayedCall(900, () => this.goStep(5)); }
        else { card.gone = true; card.setAlpha(0.35); this.bar.add(POINTS_5S.photoWrong); Sound.bad(); floatText(this, x, 560, t('lookAgain')); }
      });
      return card;
    });
    this.photoDone = false;
  }
  start5() {
    if (this.bar.left > 0) this.bar.add(Math.floor(this.bar.left) * POINTS_5S.perSecondLeft);
    this.dirt.forEach(d => d.destroy()); this.dirt = []; (this.photos || []).forEach(p => p.destroy()); this.bin.setVisible(false);
    // show the finished workshop
    if (!this.slots) this.start2();
    this.items.filter(i => i.junk).forEach(i => { i.locked = true; i.destroy(); });
    this.items = this.items.filter(i => !i.junk);
    this.board.setVisible(true);
    this.slots.forEach(s => { s.pic.setVisible(true); const it = this.items.find(i => i.key === s.key); if (it) { it.locked = true; it.finger = null; this.tweens.killTweensOf(it); it.setVisible(true).setPosition(s.x, s.y).setAngle(0).setScale(1).setDepth(15); } });
    this.bar.reset(this.rules.sustainTime);
  }
  popMess(now) {
    let x, y, tries = 0;
    do { x = Phaser.Math.Between(130, W - 130); y = Phaser.Math.Between(570, H - 100); tries++; } while (tries < 30 && this.pops.some(p => Phaser.Math.Distance.Between(p.x, p.y, x, y) < 190));
    const m = this.add.image(x, y, Phaser.Utils.Array.GetRandom(['dirt1', 'dirt2'].concat(this.rules.junk))).setScale(0.2).setDepth(20).setInteractive();
    m.dieAt = now + this.rules.popLife; this.pops.push(m); this.popTotal++;
    this.tweens.add({ targets: m, scale: 1.05, duration: 200, ease: 'Back.easeOut' });
    m.on('pointerdown', () => {
      if (m.done || this.paused) return;
      m.done = true; this.popDone++; this.pops = this.pops.filter(p => p !== m); this.bar.add(POINTS_5S.pop); Sound.good(); burst(this, m.x, m.y, 4); m.destroy();
    });
  }
  update(time, ms) {
    if (this.paused || !this.step) return;
    this.clock5 = (this.clock5 || 0) + ms;
    if (this.step === 5) {
      if (this.clock5 > this.nextPop) { this.popMess(this.clock5); this.nextPop = this.clock5 + this.rules.popEvery; }
      this.pops = this.pops.filter(p => { if (p.dieAt > this.clock5) return true; p.done = true; this.tweens.add({ targets: p, alpha: 0, duration: 200, onComplete: () => p.destroy() }); return false; });
    }
    if (this.bar.tick(ms)) {
      if (this.step < 5) this.goStep(5);
      else finishGame(this, t('l1'), { line: t('r1', { n: this.popDone, total: this.popTotal }) });
    }
  }
}
