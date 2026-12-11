// Onboarding steps test. Needs jsdom: npm install --no-save jsdom
// Run: node tests/ui-onboarding.mjs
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
const errors = [];
w.addEventListener('error', e => errors.push(e.message));
const $ = s => w.document.querySelector(s);
const text = () => w.document.body.textContent;
const tick = (ms = 60) => new Promise(r => setTimeout(r, ms));
const submit = f => f.dispatchEvent(new w.Event('submit', { bubbles: true, cancelable: true }));
const ok = (c, m) => { if (!c) { console.log('FAIL', m); process.exitCode = 1; } else console.log('ok', m); };
const saved = () => JSON.parse(w.localStorage.getItem('freedom180.v1') || 'null');

await import(new URL('file://' + root + '/js/app.js').href);
await tick();
ok(text().includes('Step 1 of 6') && !$('#obback'), 'step 1 of 6, no back button');
$('#obnext').click(); await tick();
ok(text().includes('Step 2 of 6') && w.document.activeElement === $('#obh'), 'step 2 gets focus on its heading');
submit($('#onboard')); await tick();
ok($('#oberr').textContent.includes('staying off'), 'empty answer shows a message');
$('#onboard [name=label]').value = 'Pills';
$('#onboard [name=start]').value = '2999-01-01';
submit($('#onboard')); await tick();
ok(text().includes('Step 3 of 6'), 'step 3 reached');
$('#obback').click(); await tick();
ok($('#onboard [name=label]').value === 'Pills', 'back keeps what you typed');
submit($('#onboard')); await tick();
$('#reason').value = 'My kids get the real me back.';
submit($('#obreason')); await tick();
ok(text().includes('Help is always here') && text().includes('988'), 'help step lists the lines');
$('#obnext').click(); await tick();
$('#obpin [name=pin]').value = '1357';
$('#obpin [name=pin2]').value = '1358';
submit($('#obpin')); await tick();
ok($('#oberr').textContent.includes('do not match'), 'mismatched PINs are caught');
$('#obpin [name=pin2]').value = '1357';
submit($('#obpin')); await tick();
ok(text().includes('PIN:') && text().includes('on') && text().includes('Pills'), 'summary shows the answers');
ok(!saved() || !saved().profile.onboarded, 'nothing saved before the last step');
$('#obfinish').click(); await tick(150);
const st = saved();
ok(st.profile.onboarded && st.tracks[0].label === 'Pills', 'finishing saves the track');
ok(st.tracks[0].startDate !== '2999-01-01', 'future start date is not kept');
ok(st.settings.pinHash === createHash('sha256').update('f180:1357').digest('hex'), 'PIN saved as a hash only');
ok(!JSON.stringify(st).includes('1357'), 'PIN digits are never stored');
ok(text().includes('Your reason') && text().includes('My kids get the real me back.'), 'reason shows on Today');
console.log('errors:', errors.length ? errors : 'none');
