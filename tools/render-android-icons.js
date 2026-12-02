// Renders icon.svg to the PNG launcher icons used by the Android app (android/res/drawable-*/ic_launcher.png).
// Run: node tools/render-android-icons.js   (needs Playwright + Chromium)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const svg = fs.readFileSync(path.join(root, 'icon.svg'), 'utf8');
const sizes = { mdpi: 48, hdpi: 72, xhdpi: 96, xxhdpi: 144, xxxhdpi: 192 };
(async () => {
  const b = await chromium.launch();
  for (const [d, px] of Object.entries(sizes)) {
    const p = await b.newPage({ viewport: { width: px, height: px }, deviceScaleFactor: 1 });
    await p.setContent(`<html><body style="margin:0;background:transparent">${svg.replace('<svg', `<svg width="${px}" height="${px}"`)}</body></html>`);
    const dir = path.join(root, 'android', 'res', 'drawable-' + d);
    fs.mkdirSync(dir, { recursive: true });
    await p.screenshot({ path: path.join(dir, 'ic_launcher.png'), omitBackground: true, clip: { x: 0, y: 0, width: px, height: px } });
    await p.close();
  }
  await b.close();
  console.log('icons written');
})();
