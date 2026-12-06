// node render2.js sf|zach <outdir> <fps> <t0> <t1>  (or: stills t1,t2,...)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const CAS = path.resolve(process.env.CAS || '../cas', 'skills');   // a clone of artemnovitckii/claude-animation-skills
(async () => {
  const [mode, out, fps, a, b] = process.argv.slice(2);
  fs.mkdirSync(out, { recursive: true });
  const zach = mode === 'zach';
  const W = zach ? 720 : 1080, H = zach ? 1280 : 1920;
  const br = await chromium.launch({ args: ['--allow-file-access-from-files', '--ignore-gpu-blocklist', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const pg = await br.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 540 / W });
  pg.on('pageerror', e => console.log('pageerror', e.message));
  const url = zach ? CAS + '/zach-d-films/engine/index.html?render=1' : CAS + '/stick-figure/engine/template/web/index.html';
  await pg.goto('file://' + url);
  if (zach) { await pg.waitForFunction(() => window.renderAt && window.ready, null, { timeout: 120000 }); await pg.evaluate(() => window.ready); }
  else await pg.evaluate(async () => { await document.fonts.load('700 40px Poppins'); await document.fonts.load('700 40px Lora'); });
  await pg.evaluate(() => document.fonts.ready);
  const dur = await pg.evaluate(z => z ? window.DURATION : window.TOTAL_FRAMES / 30, zach);
  const draw = t => pg.evaluate(([t, z]) => z ? window.renderAt(t) : renderFrame(Math.round(t * 30)), [t, zach]);
  const clip = { x: 0, y: 0, width: W, height: H };
  console.log('duration', dur);
  if (fps === 'stills') {
    for (const t of a.split(',').map(Number)) { await draw(t); await pg.screenshot({ path: `${out}/s_${t.toFixed(2)}.png`, clip }); }
  } else {
    const n0 = Math.round(+a * fps), n1 = Math.round(+b * fps), T0 = Date.now();
    for (let i = n0; i < n1; i++) { await draw(i / fps); await pg.screenshot({ path: `${out}/f_${String(i - n0).padStart(4, '0')}.png`, clip }); }
    console.log(out, n1 - n0, 'frames', ((Date.now() - T0) / (n1 - n0)).toFixed(0), 'ms/frame');
  }
  await br.close();
})();
