// Usage: node scripts/shot.cjs <url> <outPrefix> [--full]
// Captures desktop (1440x900) and mobile (390x844) with motion settled.
const { chromium } = require('playwright');
(async () => {
  const [url, out, flag] = process.argv.slice(2);
  const b = await chromium.launch();
  for (const [name, vp] of [['desktop', { width: 1440, height: 900 }], ['mobile', { width: 390, height: 844 }]]) {
    const p = await b.newPage({ viewport: vp, deviceScaleFactor: 1 });
    const errors = [];
    p.on('pageerror', (e) => errors.push(e.message));
    p.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    await p.goto(url, { waitUntil: 'networkidle' });
    await p.waitForTimeout(1800);
    if (flag === '--full') {
      await p.addStyleTag({content: '.cv-auto{content-visibility:visible!important}'});
      // walk the page so lazy images & scroll-driven states resolve, then return to top
      const h = await p.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < h; y += vp.height / 2) { await p.evaluate((yy) => scrollTo(0, yy), y); await p.waitForTimeout(120); }
      await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(600);
    }
    await p.screenshot({ path: `${out}-${name}.png`, fullPage: flag === '--full' });
    if (errors.length) console.log(`[${name}] console errors:\n  ` + errors.join('\n  '));
    await p.close();
  }
  await b.close();
  console.log('saved', out + '-{desktop,mobile}.png');
})();
