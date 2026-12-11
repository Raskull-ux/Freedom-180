// Optional PIN lock test. Needs jsdom: npm install --no-save jsdom
// Run: node tests/ui-lock.mjs
import { JSDOM } from 'jsdom';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { createHash } from 'node:crypto';
const root = process.argv[2] || path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const html = fs.readFileSync(root + '/index.html', 'utf8').replace(/<script[^>]*><\/script>/, '');
const dom = new JSDOM(html, { url: 'https://example.test/', pretendToBeVisual: true });
const w = dom.window;
for (const k of ['window', 'document', 'location', 'localStorage', 'FormData', 'HTMLElement', 'Event', 'Blob', 'navigator']) {
  try { globalThis[k] = k === 'window' ? w : w[k]; } catch { Object.defineProperty(globalThis, k, { value: w[k], configurable: true }); }
}
w.scrollTo = () => {}; globalThis.scrollTo = () => {};
globalThis.addEventListener = w.addEventListener.bind(w);
const pinHash = createHash('sha256').update('f180:2468').digest('hex');
w.localStorage.setItem('freedom180.v1', JSON.stringify({
  version: 1,
  profile: { name: 'Rook', onboarded: true },
  tracks: [{ id: 't1', label: 'Alcohol', kind: 'stop', startDate: '2026-12-01', active: true }],
  checkins: {}, goals: [], journal: [{ id: 'j1', date: '2026-12-10', text: 'secret entry', words: 2 }],
  settings: { pinHash },
}));
const $ = s => w.document.querySelector(s);
const tick = (ms = 120) => new Promise(r => setTimeout(r, ms));
const ok = (c, m) => { if (!c) { console.log('FAIL', m); process.exitCode = 1; } else console.log('ok', m); };

await import(new URL('file://' + root + '/js/app.js').href);
await tick();
ok($('#unlock'), 'lock screen shows when a PIN is set');
ok(!w.document.body.textContent.includes('secret entry'), 'journal hidden while locked');
w.location.hash = '#/journal'; await tick();
ok($('#unlock'), 'navigating does not get past the lock');
$('#unlock [name=pin]').value = '1111';
$('#unlock').dispatchEvent(new w.Event('submit', { cancelable: true })); await tick();
ok($('#unlock'), 'wrong PIN stays locked');
$('#unlock [name=pin]').value = '2468';
$('#unlock').dispatchEvent(new w.Event('submit', { cancelable: true })); await tick();
ok(w.document.body.textContent.includes('secret entry'), 'right PIN unlocks');
