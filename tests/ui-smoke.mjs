import { JSDOM } from 'jsdom';
import fs from 'node:fs';
// Optional browser-flow smoke test. Needs jsdom: npm install --no-save jsdom
// Run: node tests/ui-smoke.mjs
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const root = process.argv[2] || path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const html = fs.readFileSync(root + '/index.html', 'utf8').replace(/<script[^>]*><\/script>/, '');
const dom = new JSDOM(html, { url: 'https://example.test/', pretendToBeVisual: true });
const w = dom.window;
for (const k of ['window','document','location','localStorage','FormData','HTMLElement','Event','Blob','navigator']) {
  try { globalThis[k] = k === 'window' ? w : w[k]; } catch { Object.defineProperty(globalThis, k, { value: w[k], configurable: true }); }
}
w.confirm = () => true; globalThis.confirm = () => true;
w.scrollTo = () => {}; globalThis.scrollTo = () => {};
w.addEventListener; globalThis.addEventListener = w.addEventListener.bind(w);
const errors = [];
w.addEventListener('error', e => errors.push(e.message));
const $ = s => w.document.querySelector(s);
const tick = () => new Promise(r => setTimeout(r, 30));
const submit = f => f.dispatchEvent(new w.Event('submit', { bubbles: true, cancelable: true }));
const go = async h => { w.location.hash = h; await tick(); };
const ok = (c, m) => { if (!c) { console.log('FAIL', m); process.exitCode = 1; } else console.log('ok', m); };

await import(new URL('file://' + root + '/js/app.js').href);
await tick();
ok($('#onboard'), 'onboarding shows first');
ok($('#nav').hidden, 'nav hidden before onboarding');
await go('#/help'); ok(w.document.body.textContent.includes('988'), 'help reachable before onboarding');
await go('#/');
$('#onboard [name=name]').value = 'Rook';
$('#onboard [name=label]').value = 'Alcohol';
submit($('#onboard')); await tick();
ok($('.tree svg'), 'today shows tree');
ok(w.document.body.textContent.includes('Seed'), 'stage is Seed');
ok(!$('#nav').hidden, 'nav visible');

await go('#/checkin');
const form = $('#checkin');
form.querySelector('[name=mood][value="4"]').checked = true;
form.querySelector('[name=craving][value="2"]').checked = true;
const slip = form.querySelector('input[value=slip]'); slip.checked = true; form.dispatchEvent(new w.Event('change', { bubbles: true }));
ok(!$('#slipnote').classList.contains('hidden'), 'slip note appears on slip');
form.querySelector('input[value=on]').checked = true; form.dispatchEvent(new w.Event('change', { bubbles: true }));
ok($('#slipnote').classList.contains('hidden'), 'slip note hides again');
form.querySelector('[name=b_moved]').checked = true;
form.querySelector('[name=win]').value = 'Went to a meeting';
submit(form); await tick();
const st = JSON.parse(w.localStorage.getItem('freedom180.v1'));
const today = Object.keys(st.checkins)[0];
ok(st.checkins[today].mood === 4 && st.checkins[today].body.moved, 'check-in saved');
ok(w.document.body.textContent.includes('Sprout'), 'tree advanced to Sprout');
ok(w.document.body.textContent.includes('1 day run'), 'run shows 1');

await go('#/goals');
$('#newgoal [name=title]').value = 'Get my license back';
$('#newgoal [name=step]').value = 'Call the DMV';
submit($('#newgoal')); await tick();
const addForm = w.document.querySelector('[data-add]');
addForm.querySelector('[name=text]').value = 'Pay the fine';
submit(addForm); await tick();
ok(w.document.querySelectorAll('.steps li').length === 2, 'goal has two steps');
ok(w.document.querySelector('[data-pct]').style.width === '0%', 'progress bar width set via CSSOM');
const cb = w.document.querySelector('[data-toggle]'); cb.checked = true; cb.dispatchEvent(new w.Event('change'));
await tick();
ok(w.document.querySelector('.pill').textContent === '50%', 'goal 50% after one step');
await go('#/today');
ok(w.document.body.textContent.includes('Pay the fine'), 'today shows next step');
w.document.querySelector('[data-step]').click(); await tick();
await go('#/goals');
ok(w.document.body.textContent.includes('Finished'), 'goal moves to finished');

await go('#/journal/new');
$('#jform textarea').value = 'Today was hard but I stayed.';
$('#jform textarea').dispatchEvent(new w.Event('input'));
ok($('#wc').textContent === '6 words', 'word count live');
submit($('#jform')); await tick();
ok(w.document.querySelectorAll('.entry').length === 1, 'journal entry listed');

await go('#/progress');
ok($('.chart'), 'chart renders');
ok(w.document.body.textContent.includes('checked in 1 of the last 7'), 'recap text');

await go('#/settings');
$('#setpin [name=pin]').value = '2468';
submit($('#setpin')); await new Promise(r => setTimeout(r, 200));
ok(JSON.parse(w.localStorage.getItem('freedom180.v1')).settings.pinHash, 'pin hash stored');
ok(!w.localStorage.getItem('freedom180.v1').includes('2468'), 'pin not stored in plain text');

console.log('errors:', errors.length ? errors : 'none');
