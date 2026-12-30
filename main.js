/* =====================================================================
   STARTS THE APP. Each screen is a Phaser "scene":
     create() = set up the screen once,  update() = runs about 60 times a second.
   ===================================================================== */
class Boot extends Phaser.Scene {
  constructor() { super('Boot'); }
  create() {
    const fonts = document.fonts ? Promise.all(['40px "Lilita One"', '500 40px Lexend', '700 40px Lexend'].map(f => document.fonts.load(f))).catch(() => 0) : Promise.resolve();
    const pictures = Object.keys(ART).map(key => new Promise(done => {
      const a = ART[key], img = new Image();
      img.onload = () => { this.textures.addImage(key, img); done(); };
      img.onerror = () => { console.error('Picture failed: ' + key); done(); };
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${a[0]}" height="${a[1]}" viewBox="0 0 ${a[0]} ${a[1]}">${a[2]}</svg>`);
    }));
    Promise.all(pictures.concat(Promise.race([fonts, new Promise(r => setTimeout(r, 4000))]))).then(() => {
      // dark outline version of every tool, for the 5S shadow board
      TOOLS.forEach(k => makeTexture(this, k + '_shadow', 160, 160, c => {
        c.drawImage(this.textures.get(k).getSourceImage(), 0, 0); c.globalCompositeOperation = 'source-in'; c.fillStyle = '#7C98A8'; c.fillRect(0, 0, 160, 160);
      }));
      const loading = document.getElementById('loading'); if (loading) loading.remove();
      Scores.sync(); this.scene.start('Home');
    });
  }
}
window.GAME = new Phaser.Game({
  type: Phaser.AUTO, parent: 'game', width: W, height: H, backgroundColor: SKY,
  scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
  input: { activePointers: 10 },                       // ten fingers at once
  fps: { smoothStep: false },                          // keeps the game clock true to real time on a slow TV
  disableContextMenu: true, banner: false,
  scene: [Boot, Home, Team, HowTo, Game5S, GameShip, GamePoka, GameWaste, Result, Board, Pin, Coach, Manage, TvTest]
});
if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) navigator.serviceWorker.register('sw.js').catch(() => 0);
