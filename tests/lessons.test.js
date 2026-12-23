// Opens every I do and We do step in a real browser. For each We do step it presses Show answer, then Check, and expects a pass.
// Run: node --test tests/*.test.js   (needs Node 22 and Playwright with Chromium; a few seconds)
const { test } = require('node:test');
const assert = require('node:assert');
const path = require('path');
const ROOT = path.join(__dirname, '..');

test('every step opens without errors, and every We do step passes Check with its own answer', async () => {
  const { chromium } = require('playwright');
  const browser = await chromium.launch(), page = await browser.newPage(), bad = [];
  page.on('pageerror', (e) => bad.push('page error: ' + e.message));
  await page.route(/^https?:/, (r) => r.abort());
  await page.goto('file://' + ROOT + '/index.html');
  const list = await page.evaluate(() => UNITS.flatMap((u) => u.lessons.flatMap((l, i) => ['ido', 'wedo'].flatMap((p) => (l[p] || []).map((s, n) => `${u.id}-l${i + 1}-${p}-s${n + 1}`)))));
  assert.ok(list.length > 80, 'only found ' + list.length + ' steps');
  for (const id of list) {
    await page.goto('about:blank');
    await page.goto('file://' + ROOT + '/index.html#' + id);
    const r = await page.evaluate(async () => {
      const main = document.querySelector('#spotBody .tile');
      if (!main) return 'the step did not open';
      document.querySelector('#sAns').click();
      const check = [...main.querySelectorAll('.checkrow .btn')].find((b) => b.textContent === 'Check');
      if (!check) return '';
      const fb = main.querySelector('.feedback');
      for (let i = 0; i < 12 && !fb.classList.contains('ok'); i++) { check.click(); await new Promise((r) => setTimeout(r, 150)); } // Show answer moves angle arms slowly
      return fb.classList.contains('ok') ? '' : fb.textContent;
    });
    if (r) bad.push(id + ': ' + r);
  }
  await browser.close();
  assert.deepStrictEqual(bad, []);
});
