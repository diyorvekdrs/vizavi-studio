// node render.js <workdir> <outdir> <fps> [dur]  -> frames f_0000.png at 540x960
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
(async () => {
  const [wd, out, fps] = [process.argv[2], process.argv[3], +process.argv[4]];
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch({ args: ['--allow-file-access-from-files', '--ignore-gpu-blocklist', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const pg = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 0.5 });
  pg.on('pageerror', e => console.log('pageerror', e.message));
  pg.on('console', m => m.type() === 'error' && console.log('console', m.text()));
  await pg.goto('file://' + path.resolve(wd, 'index.html'));
  await pg.evaluate(() => document.fonts.ready);
  await pg.waitForTimeout(800);
  const dur = +process.argv[5] || await pg.evaluate(() => +document.getElementById('root').dataset.duration);
  const n = Math.round(dur * fps), T0 = Date.now();
  for (let i = 0; i < n; i++) {
    const t = i / fps;
    await pg.evaluate(t => { window.__timelines?.main?.seek(t, false); window.dispatchEvent(new CustomEvent('hf-seek', { detail: { time: t } })); }, t);
    await pg.screenshot({ path: path.join(out, `f_${String(i).padStart(4, '0')}.png`) });
  }
  console.log(wd, n, 'frames', ((Date.now() - T0) / n).toFixed(0), 'ms/frame');
  await b.close();
})();
