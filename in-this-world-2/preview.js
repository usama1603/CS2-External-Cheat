const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const times = process.argv.slice(2).map(Number);
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 720, height: 1280 } });
  p.on('pageerror', e => console.log('ERR', e.message)); p.on('console', m => console.log('LOG', m.text()));
  await p.goto('file://' + path.resolve(__dirname, 'animation.html'));
  for (const t of times) { await p.evaluate(t => draw(t), t); await p.locator('#c').screenshot({ path: `/tmp/claude-0/s/177661158549/scratchpad/prev2/f${t}.png` }); }
  await b.close();
})();
