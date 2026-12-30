/* =====================================================================
   STARTS THE APP. Each screen is a Phaser "scene":
     create() = set up the screen once,  update() = runs about 60 times a second.
   ===================================================================== */
const OWN_PICTURES = [];             // your own pictures that were found in the images folder
function loadPicture(url, ms) {
  return new Promise((ok, fail) => {
    const img = new Image(), late = setTimeout(fail, ms);
    img.onload = () => { clearTimeout(late); ok(img); };
    img.onerror = () => { clearTimeout(late); fail(); };
    img.src = url;
  });
}
class Boot extends Phaser.Scene {
  constructor() { super('Boot'); }
  create() {
    const fonts = document.fonts ? Promise.all(['40px "Lilita One"', '500 40px Lexend', '700 40px Lexend'].map(f => document.fonts.load(f))).catch(() => 0) : Promise.resolve();
    // Use your own picture from the images folder if there is one. If not, use the drawing in art.js.
    const pictures = Object.keys(ART).map(key => {
      const w = ART[key][0], h = ART[key][1];
      return loadPicture('images/' + key + '.png', 8000).then(img => {
        makeTexture(this, key, w, h, c => {              // any size works: it is fitted to the space the game needs
          const fill = key.indexOf('bg') === 0, k = (fill ? Math.max : Math.min)(w / img.width, h / img.height);
          c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
          c.drawImage(img, (w - img.width * k) / 2, (h - img.height * k) / 2, img.width * k, img.height * k);
        });
        OWN_PICTURES.push('images/' + key + '.png');
      }).catch(() => loadPicture('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${ART[key][2]}</svg>`), 20000)
        .then(img => { this.textures.addImage(key, img); })).catch(() => console.error('Picture failed: ' + key));
    });
    Promise.all(pictures.concat(Promise.race([fonts, new Promise(r => setTimeout(r, 4000))]))).then(() => {
      // dark outline version of every tool, for the 5S shadow board
      TOOLS.forEach(k => makeTexture(this, k + '_shadow', 160, 160, c => {
        c.drawImage(this.textures.get(k).getSourceImage(), 0, 0); c.globalCompositeOperation = 'source-in'; c.fillStyle = '#7C98A8'; c.fillRect(0, 0, 160, 160);
      }));
      const loading = document.getElementById('loading'); if (loading) loading.remove();
      Scores.sync(); this.scene.start('Home');
      // keep your pictures on the TV too, so they still show without internet
      if (OWN_PICTURES.length && window.caches && navigator.onLine) caches.open('lean-for-kids').then(c => c.addAll(OWN_PICTURES)).catch(() => 0);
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
