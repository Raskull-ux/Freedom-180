import * as S from './store.js';
import { treeSVG } from './tree.js';
import { PROMPTS, promptForDate, HELP_LINES, DISCLAIMER } from './content.js';
import { SHOP, SHOP_NOTE, DISCLOSURE, productLink } from './shop.js';

let state = S.load();
let unlocked = !state.settings.pinHash;
const app = document.getElementById('app');
const nav = document.getElementById('nav');

// ---------- helpers ----------

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function persist() {
  try {
    S.save(state);
  } catch (e) {
    toast('Could not save. Your phone may be out of storage.');
  }
}

function toast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.remove('show'), 2600);
}

function niceDate(key) {
  return S.parseKey(key).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
}

function greeting() {
  const h = new Date().getHours();
  const name = state.profile.name ? `, ${esc(state.profile.name)}` : '';
  if (h < 5) return `Still up${name}?`;
  if (h < 12) return `Morning${name}.`;
  if (h < 17) return `Afternoon${name}.`;
  return `Evening${name}.`;
}

async function sha256(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
}

function download(filename, text, type) {
  const blob = new Blob([text], { type });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

function downloadBackup() {
  download(`freedom180-backup-${S.dateKey()}.json`, JSON.stringify(S.makeBackup(state), null, 2), 'application/json');
  state.settings.lastBackupAt = new Date().toISOString();
  persist();
}

// Ask the browser not to clear this app's storage when space runs low.
async function askPersist() {
  try {
    if (navigator.storage && navigator.storage.persist && !(await navigator.storage.persisted())) {
      await navigator.storage.persist();
    }
  } catch { /* not supported, nothing to do */ }
}

const DRAFT_KEY = 'freedom180.draft';
function readDraft() {
  try { return JSON.parse(localStorage.getItem(DRAFT_KEY) || 'null'); } catch { return null; }
}
function writeDraft(d) {
  try { d ? localStorage.setItem(DRAFT_KEY, JSON.stringify(d)) : localStorage.removeItem(DRAFT_KEY); } catch { /* storage full */ }
}

function go(hash) {
  if (location.hash === hash) render();
  else location.hash = hash;
}

// ---------- views ----------

// Onboarding: six short steps. Nothing is saved until the last step.
const OB_STEPS = ['Welcome', 'About you', 'Your reason', 'Help', 'Privacy', 'Ready'];
let ob = null;
function resetOb() { ob = { step: 0, name: '', label: '', start: S.dateKey(), reason: '', pin: '' }; }

function obShell(body, { back = true } = {}) {
  const n = ob.step;
  return `
  <section class="card ob" aria-labelledby="obh">
    <div class="ob-top">
      ${back && n > 0 ? '<button class="link" type="button" id="obback">Back</button>' : '<span></span>'}
      <p class="small muted" id="obcount">Step ${n + 1} of ${OB_STEPS.length}</p>
    </div>
    <div class="ob-dots" aria-hidden="true">${OB_STEPS.map((_, i) => `<span class="${i <= n ? 'on' : ''}"></span>`).join('')}</div>
    ${body}
  </section>`;
}

function viewOnboarding() {
  if (!ob) resetOb();
  const step = [
    () => obShell(`
      <h1 id="obh" tabindex="-1">Freedom 180</h1>
      <p class="lead">A private place to track your sobriety, one day at a time. No account. No cloud. It stays on this phone.</p>
      <ol class="how">
        <li><strong>Check in once a day.</strong> Mood, cravings, how the day went. Under a minute.</li>
        <li><strong>Your tree grows every day you show up.</strong> Showing up is the habit.</li>
        <li><strong>A slip does not erase your progress.</strong> Your total sober days never go down.</li>
        <li><strong>Help is always one tap away.</strong> Top right corner, on every screen.</li>
      </ol>
      <button class="btn primary big" type="button" id="obnext">Get started</button>
      <label class="btn ghost file">New phone? Restore from a backup<input type="file" id="obimport" accept="application/json,.json" hidden></label>`, { back: false }),
    () => obShell(`
      <form id="onboard" class="stack">
        <h2 id="obh" tabindex="-1">About you</h2>
        <label>What should the app call you? <span class="muted">(optional, a nickname is fine)</span>
          <input name="name" maxlength="30" autocomplete="off" placeholder="Nickname" value="${esc(ob.name)}">
        </label>
        <label>What are you staying off of? <span class="muted">You can add more later.</span>
          <input name="label" maxlength="40" required placeholder="Example: Opioids, Alcohol, Weed, Pills, Gambling" value="${esc(ob.label)}">
        </label>
        <label>Sober since, or today if you are starting now <input type="date" name="start" value="${esc(ob.start)}" max="${S.dateKey()}"></label>
        <p class="small muted" id="oberr" role="alert"></p>
        <button class="btn primary big" type="submit">Next</button>
      </form>`),
    () => obShell(`
      <form id="obreason" class="stack">
        <h2 id="obh" tabindex="-1">Your reason</h2>
        <p>Why are you doing this? Write it for the version of you on a hard day. It shows on your Today screen, and only you can see it.</p>
        <label class="sr-only" for="reason">Your reason</label>
        <textarea id="reason" name="reason" rows="3" maxlength="200" placeholder="Example: My kids get the real me back.">${esc(ob.reason)}</textarea>
        <button class="btn primary big" type="submit">Next</button>
        <button class="btn ghost" type="button" id="obskip">Skip for now</button>
      </form>`),
    () => obShell(`
      <h2 id="obh" tabindex="-1">Help is always here</h2>
      <p>The <strong>Help</strong> button sits in the top corner of every screen. You can open it any time, even before setup is done.</p>
      <ul class="ob-lines">
        ${HELP_LINES.map(h => `<li><strong>${esc(h.name)}:</strong> ${esc(h.actions[0].label)}</li>`).join('')}
      </ul>
      <p class="small muted">If you are going to use, do not use alone. Never Use Alone stays on the line with you.</p>
      <button class="btn primary big" type="button" id="obnext">Got it</button>`),
    () => obShell(`
      <form id="obpin" class="stack">
        <h2 id="obh" tabindex="-1">Keep it private</h2>
        <p>Add a PIN so someone who picks up your phone sees a lock screen, not your journal. You can do this later in Settings.</p>
        <label>PIN, 4 to 8 digits <input name="pin" type="password" inputmode="numeric" autocomplete="new-password" pattern="[0-9]{4,8}" maxlength="8"></label>
        <label>Type it again <input name="pin2" type="password" inputmode="numeric" autocomplete="new-password" maxlength="8"></label>
        <p class="small muted" id="oberr" role="alert"></p>
        <p class="small muted">There is no way to reset a forgotten PIN without deleting the data, so keep backups. The app will remind you.</p>
        <button class="btn primary big" type="submit">Set PIN</button>
        <button class="btn ghost" type="button" id="obskip">Skip for now</button>
      </form>`),
    () => obShell(`
      <h2 id="obh" tabindex="-1">Ready${ob.name ? `, ${esc(ob.name)}` : ''}</h2>
      <ul class="ob-sum">
        <li><strong>Staying off:</strong> ${esc(ob.label)}</li>
        <li><strong>Sober since:</strong> ${esc(fmtDate(ob.start))}</li>
        ${ob.reason ? `<li><strong>Your reason:</strong> ${esc(ob.reason)}</li>` : ''}
        <li><strong>PIN:</strong> ${ob.pin ? 'on' : 'off'}</li>
      </ul>
      <p class="muted small">${esc(DISCLAIMER)}</p>
      <button class="btn primary big" type="button" id="obfinish">Plant the seed</button>`),
  ][ob.step];
  return step();
}

function fmtDate(key) {
  const [y, m, d] = String(key).split('-').map(Number);
  if (!y) return key;
  return new Date(y, m - 1, d).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' });
}

function obGo(step) {
  ob.step = step;
  app.innerHTML = viewOnboarding();
  bindOnboarding();
  document.title = `${OB_STEPS[step]} · Freedom 180`;
  const h = document.getElementById('obh');
  if (h) h.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

function bindOnboarding() {
  const $id = id => document.getElementById(id);
  const err = msg => { const e = $id('oberr'); if (e) e.textContent = msg; };
  $id('obback')?.addEventListener('click', () => obGo(ob.step - 1));
  $id('obnext')?.addEventListener('click', () => obGo(ob.step + 1));
  $id('obskip')?.addEventListener('click', () => {
    if (ob.step === 2) ob.reason = '';
    if (ob.step === 4) ob.pin = '';
    obGo(ob.step + 1);
  });
  $id('obimport')?.addEventListener('change', async e => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const raw = JSON.parse(await file.text());
      const bad = S.validateImport(raw);
      if (bad) return toast(bad);
      state = S.normalize(raw.data);
      state.profile.onboarded = true;
      persist(); ob = null;
      unlocked = !state.settings.pinHash;
      toast('Backup restored.'); go('#/today');
    } catch {
      toast('Could not read that file.');
    }
  });
  $id('onboard')?.addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(e.target);
    const label = String(f.get('label') || '').trim();
    if (!label) return err('Add what you are staying off of to continue.');
    ob.name = String(f.get('name') || '').trim();
    ob.label = label;
    const start = String(f.get('start') || '');
    ob.start = /^\d{4}-\d{2}-\d{2}$/.test(start) && start <= S.dateKey() ? start : S.dateKey();
    obGo(2);
  });
  $id('obreason')?.addEventListener('submit', e => {
    e.preventDefault();
    ob.reason = String(new FormData(e.target).get('reason') || '').trim();
    obGo(3);
  });
  $id('obpin')?.addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(e.target);
    const pin = String(f.get('pin') || ''), pin2 = String(f.get('pin2') || '');
    if (!/^\d{4,8}$/.test(pin)) return err('Use 4 to 8 digits.');
    if (pin !== pin2) return err('The two PINs do not match.');
    ob.pin = pin;
    obGo(5);
  });
  $id('obfinish')?.addEventListener('click', async () => {
    state.profile.name = ob.name;
    state.profile.reason = ob.reason;
    state.tracks.push({ id: S.uid(), label: ob.label, kind: 'stop', startDate: ob.start, active: true });
    if (ob.pin) state.settings.pinHash = await sha256('f180:' + ob.pin);
    state.profile.onboarded = true;
    ob = null;
    persist();
    askPersist();
    go('#/today');
  });
}

function viewToday() {
  const today = S.dateKey();
  const tree = S.treeState(state, today);
  const done = !!state.checkins[today];
  const active = state.tracks.filter(t => t.active !== false);
  return `
  <section class="card tree-card">
    <p class="eyebrow">${greeting()}</p>
    <div class="tree" aria-hidden="true">${treeSVG(tree)}</div>
    <h2>${esc(tree.stage)}</h2>
    <p class="muted">${tree.growth} day${tree.growth === 1 ? '' : 's'} showing up${tree.nextStage ? `. ${tree.toNext} more to reach ${esc(tree.nextStage)}.` : '.'}</p>
    ${done
      ? `<a class="btn ghost" href="#/checkin">Edit today's check-in</a>`
      : `<a class="btn primary big" href="#/checkin">Check in for today</a>`}
  </section>

  ${state.profile.reason ? `
  <section class="card soft reason">
    <p class="eyebrow">Your reason</p>
    <p class="reason-text">${esc(state.profile.reason)}</p>
  </section>` : ''}

  <section class="grid">
    ${active.map(t => {
      const run = S.currentRun(state, t.id, today);
      const total = S.totalOn(state, t.id);
      const since = Math.max(0, S.daysBetween(t.startDate, today));
      return `
      <article class="card stat">
        <p class="eyebrow">Staying off</p>
        <h3>${esc(t.label)}</h3>
        <p class="num">${run}<span> day run</span></p>
        <p class="muted small">${total} sober day${total === 1 ? '' : 's'} logged in total. Day ${since + 1} since your start date.</p>
      </article>`;
    }).join('')}
  </section>

  ${S.backupDue(state) ? `
  <section class="card soft" id="backupnudge">
    <p><strong>Save a backup.</strong> Everything lives only on this phone. If the browser data gets cleared or the phone is lost, a backup file is the only way to get it back.</p>
    <div class="row wrap"><button class="btn" id="backupnow">Download backup</button><a class="link small" href="#/settings">Backup settings</a></div>
  </section>` : ''}

  <section class="card">
    <p class="eyebrow">Today's journal prompt</p>
    <p class="prompt">${esc(promptForDate(today).text)}</p>
    <a class="btn ghost" href="#/journal/new">Write</a>
  </section>`;
}

function bindToday() {
  const bn = document.getElementById('backupnow');
  if (bn) bn.addEventListener('click', () => { downloadBackup(); toast('Backup saved to your downloads.'); render(); });
}

function scale(name, min, max, value, labels, label) {
  let out = `<div class="scale" role="radiogroup" aria-label="${esc(label)}">`;
  for (let i = min; i <= max; i++) {
    out += `<label class="scale-opt"><input type="radio" name="${name}" value="${i}" ${value === i ? 'checked' : ''} required><span>${i}</span></label>`;
  }
  out += `</div><div class="scale-labels"><span>${labels[0]}</span><span>${labels[1]}</span></div>`;
  return out;
}

function viewCheckin() {
  const key = S.dateKey();
  const c = state.checkins[key] || {};
  const active = state.tracks.filter(t => t.active !== false);
  const statusLabel = { on: 'Stayed off', cut: 'Used less', slip: 'Used' };
  return `
  <form id="checkin" class="stack">
    <section class="card">
      <h2>Check-in</h2>
      <p class="muted">${niceDate(key)}. Honest beats perfect. Nobody sees this but you.</p>
    </section>
    <section class="card">
      <p class="q" id="q-mood">How is your mood?</p>
      ${scale('mood', 1, 5, c.mood, ['Rough', 'Good'], 'Mood, 1 is rough, 5 is good')}
    </section>
    <section class="card">
      <p class="q">Cravings today?</p>
      ${scale('craving', 0, 10, c.craving, ['None', 'Intense'], 'Cravings, 0 is none, 10 is intense')}
    </section>
    ${active.map(t => `
      <section class="card">
        <p class="q">${esc(t.label)}</p>
        <div class="seg three" role="radiogroup" aria-label="${esc(t.label)} today">
          ${S.STATUSES.map(st => `<label class="seg-opt ${st}"><input type="radio" name="t_${t.id}" value="${st}" ${c.tracks?.[t.id] === st ? 'checked' : ''} required><span>${statusLabel[st]}</span></label>`).join('')}
        </div>
      </section>`).join('')}
    <section class="card">
      <p class="q">Body basics</p>
      <div class="checks">
        ${[['slept', 'Slept okay'], ['ate', 'Ate a real meal'], ['water', 'Drank water'], ['moved', 'Moved my body']].map(([k, l]) => `
          <label class="check"><input type="checkbox" name="b_${k}" ${c.body?.[k] ? 'checked' : ''}><span>${l}</span></label>`).join('')}
      </div>
    </section>
    <section class="card stack">
      <label class="q">One win today, any size
        <input name="win" maxlength="140" value="${esc(c.win || '')}" placeholder="Example: Did not go to the spot after work">
      </label>
      <label class="q">Anything else
        <textarea name="note" rows="3" maxlength="2000" placeholder="Optional">${esc(c.note || '')}</textarea>
      </label>
    </section>
    <div id="slipnote" class="card soft hidden">
      <p><strong>A slip is information, not the end.</strong> Your total sober days and your tree's roots stay. Tomorrow is a fresh check-in.</p>
      ${state.profile.reason ? `<p class="small">You wrote: <em>${esc(state.profile.reason)}</em></p>` : ''}
      <p class="small">If you are going to use, do not use alone. <a href="#/help">See help lines</a>.</p>
    </div>
    <button class="btn primary big" type="submit">Save check-in</button>
  </form>`;
}

function bindCheckin() {
  const form = document.getElementById('checkin');
  const slipnote = document.getElementById('slipnote');
  const refresh = () => {
    const anySlip = [...form.querySelectorAll('input[type=radio][value=slip]')].some(i => i.checked);
    slipnote.classList.toggle('hidden', !anySlip);
  };
  form.addEventListener('change', refresh);
  refresh();
  form.addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(form);
    const key = S.dateKey();
    const tracks = {};
    state.tracks.filter(t => t.active !== false).forEach(t => {
      const v = f.get(`t_${t.id}`);
      if (v) tracks[t.id] = v;
    });
    state.checkins[key] = {
      date: key,
      mood: Number(f.get('mood')),
      craving: Number(f.get('craving')),
      tracks,
      body: { slept: !!f.get('b_slept'), ate: !!f.get('b_ate'), water: !!f.get('b_water'), moved: !!f.get('b_moved') },
      win: String(f.get('win') || '').trim(),
      note: String(f.get('note') || '').trim(),
      savedAt: new Date().toISOString(),
    };
    persist();
    toast('Saved. You showed up today.');
    go('#/today');
  });
}

function viewJournal() {
  const entries = [...state.journal].sort((a, b) => (b.savedAt || '').localeCompare(a.savedAt || ''));
  return `
  <section class="card">
    <div class="row between"><h2>Journal</h2><a class="btn primary" href="#/journal/new">New entry</a></div>
    <p class="muted">Private. Write like nobody is reading, because nobody is.</p>
  </section>
  ${entries.length ? entries.map(j => `
    <article class="card entry">
      <p class="eyebrow">${niceDate(j.date)} · ${j.words} words</p>
      ${j.promptText ? `<p class="muted small">${esc(j.promptText)}</p>` : ''}
      <p class="entry-text">${esc(j.text).replace(/\n/g, '<br>')}</p>
      <div class="row"><a class="link small" href="#/journal/${j.id}">Edit</a><button class="link danger small" data-deljournal="${j.id}">Delete</button></div>
    </article>`).join('') : '<section class="card"><p class="muted">No entries yet.</p></section>'}`;
}

function bindJournal() {
  app.querySelectorAll('[data-deljournal]').forEach(b => b.addEventListener('click', () => {
    if (!confirm('Delete this entry? This cannot be undone.')) return;
    state.journal = state.journal.filter(j => j.id !== b.dataset.deljournal);
    persist();
    render();
  }));
}

function draftFor(id) {
  const d = readDraft();
  return d && d.id === id && typeof d.text === 'string' && d.text.trim() ? d.text : undefined;
}

function viewJournalEdit(id) {
  const existing = id !== 'new' ? state.journal.find(j => j.id === id) : null;
  const p = existing ? { id: existing.promptId, text: existing.promptText } : promptForDate(S.dateKey());
  return `
  <form id="jform" class="card stack">
    <p class="eyebrow">${existing ? 'Edit entry' : 'New entry'}</p>
    <div class="row between"><p class="prompt" id="ptext">${esc(p.text || 'Free write')}</p></div>
    <div class="row">
      <button type="button" class="link small" id="shuffle">Different prompt</button>
      <button type="button" class="link small" id="free">Free write, no prompt</button>
    </div>
    <label class="sr-only" for="jtext">Journal entry</label>
    <textarea id="jtext" name="text" rows="12" maxlength="20000" required placeholder="Start anywhere.">${esc(draftFor(id) ?? existing?.text ?? '')}</textarea>
    <p class="muted small" id="draftnote">${draftFor(id) !== undefined ? 'Restored your unsaved draft.' : 'Drafts save on this phone as you type.'}</p>
    <p class="muted small" id="wc">${S.wordCount(existing?.text)} words</p>
    <button class="btn primary" type="submit">Save entry</button>
  </form>`;
}

function bindJournalEdit(id) {
  const form = document.getElementById('jform');
  const existing = id !== 'new' ? state.journal.find(j => j.id === id) : null;
  let prompt = existing ? { id: existing.promptId, text: existing.promptText } : promptForDate(S.dateKey());
  const ptext = document.getElementById('ptext');
  document.getElementById('shuffle').addEventListener('click', () => {
    const i = Math.floor(Math.random() * PROMPTS.length);
    prompt = { id: i, text: PROMPTS[i] };
    ptext.textContent = prompt.text;
  });
  document.getElementById('free').addEventListener('click', () => {
    prompt = { id: null, text: '' };
    ptext.textContent = 'Free write';
  });
  const ta = form.querySelector('textarea');
  document.getElementById('wc').textContent = `${S.wordCount(ta.value)} words`;
  let draftTimer;
  ta.addEventListener('input', () => {
    document.getElementById('wc').textContent = `${S.wordCount(ta.value)} words`;
    clearTimeout(draftTimer);
    draftTimer = setTimeout(() => writeDraft({ id, text: ta.value, at: new Date().toISOString() }), 400);
  });
  form.addEventListener('submit', e => {
    e.preventDefault();
    const text = ta.value.trim();
    if (!text) return;
    if (existing) {
      Object.assign(existing, { text, words: S.wordCount(text), promptId: prompt.id, promptText: prompt.text, savedAt: new Date().toISOString() });
    } else {
      state.journal.push({ id: S.uid(), date: S.dateKey(), promptId: prompt.id, promptText: prompt.text, text, words: S.wordCount(text), savedAt: new Date().toISOString() });
    }
    clearTimeout(draftTimer);
    writeDraft(null);
    persist();
    toast('Entry saved.');
    go('#/journal');
  });
}

function chart(days) {
  const keys = S.lastNDays(days);
  const W = 320, H = 120, pad = 18;
  const x = i => pad + (i * (W - pad * 2)) / (days - 1);
  const yMood = v => H - pad - ((v - 1) / 4) * (H - pad * 2);
  const yCrav = v => H - pad - (v / 10) * (H - pad * 2);
  const line = (fn, field) => {
    let d = '', pen = false;
    keys.forEach((k, i) => {
      const c = state.checkins[k];
      if (c && typeof c[field] === 'number') { d += `${pen ? 'L' : 'M'}${x(i).toFixed(1)} ${fn(c[field]).toFixed(1)} `; pen = true; }
      else pen = false;
    });
    return d;
  };
  const dots = keys.map((k, i) => {
    const c = state.checkins[k];
    if (!c) return '';
    const slip = Object.values(c.tracks || {}).includes('slip');
    return `<circle cx="${x(i).toFixed(1)}" cy="${H - 5}" r="2.6" fill="${slip ? 'var(--warn)' : 'var(--leaf)'}"/>`;
  }).join('');
  return `
  <svg viewBox="0 0 ${W} ${H}" class="chart" role="img" aria-label="Mood and cravings, last ${days} days">
    <line x1="${pad}" y1="${H - pad}" x2="${W - pad}" y2="${H - pad}" stroke="var(--line)"/>
    <path d="${line(yMood, 'mood')}" stroke="var(--leaf)" stroke-width="2.5" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="${line(yCrav, 'craving')}" stroke="var(--accent)" stroke-width="2.5" fill="none" stroke-dasharray="5 4" stroke-linejoin="round" stroke-linecap="round"/>
    ${dots}
  </svg>
  <p class="legend small"><span class="key mood"></span>Mood <span class="key crav"></span>Cravings <span class="key dot"></span>Checked in <span class="key slip"></span>Slip day</p>`;
}

function viewProgress() {
  const recap = S.weeklyRecap(state);
  const month = S.windowStats(state, 30);
  return `
  <section class="card">
    <h2>Progress</h2>
    <p class="eyebrow">Your week, in plain words</p>
    <ul class="recap">${recap.map(l => `<li>${esc(l)}</li>`).join('')}</ul>
    <p class="muted small">Worked out on this phone. Nothing is uploaded.</p>
  </section>
  <section class="card">
    <p class="eyebrow">Last 30 days</p>
    ${chart(30)}
    <p class="small">Checked in ${month.checkedIn} of 30 days.</p>
  </section>
  <section class="grid">
    ${state.tracks.filter(t => t.active !== false).map(t => `
      <article class="card stat">
        <h3>${esc(t.label)}</h3>
        <p class="small">Current run: <strong>${S.currentRun(state, t.id)}</strong></p>
        <p class="small">Longest run: <strong>${S.longestRun(state, t.id)}</strong></p>
        <p class="small">Sober days, all time: <strong>${S.totalOn(state, t.id)}</strong></p>
      </article>`).join('')}
  </section>`;
}

function viewHelp() {
  return `
  <section class="card urgent">
    <h2>Need help now?</h2>
    <p>You do not have to have it figured out to call. These lines are free.</p>
  </section>
  ${HELP_LINES.map(h => `
    <section class="card">
      <h3>${esc(h.name)}</h3>
      <p class="small">${esc(h.detail)}</p>
      <div class="row wrap">${h.actions.map(a => `<a class="btn ${a.href === 'tel:911' ? 'danger' : ''}" href="${esc(a.href)}" ${a.href.startsWith('http') ? 'target="_blank" rel="noopener"' : ''}>${esc(a.label)}</a>`).join('')}</div>
    </section>`).join('')}
  <section class="card">
    <h3>If someone may be overdosing</h3>
    <p class="small">Call 911. If you have naloxone (Narcan), give it and follow the directions on the package. Stay with them until help arrives.</p>
  </section>
  <section class="card soft"><p class="small">${esc(DISCLAIMER)}</p></section>`;
}

function viewShop() {
  return `
  <section class="card">
    <h2>Shop</h2>
    <p class="muted">Things people often want on hand while getting sober. Comfort, not cures.</p>
    <p class="small disclosure"><strong>${esc(DISCLOSURE)}</strong> Buying through these links supports Freedom 180 at no extra cost to you.</p>
  </section>
  <section class="card soft"><p class="small">${esc(SHOP_NOTE)}</p></section>
  ${SHOP.map(c => `
    <section class="card shop-cat${c.caution ? ' caution' : ''}" id="shop-${esc(c.id)}">
      <h3>${esc(c.title)}</h3>
      <p class="muted small">${esc(c.blurb)}</p>
      <ul class="shop-list">
        ${c.items.map(i => {
          const href = productLink(i);
          return `<li><div><strong>${esc(i.name)}</strong><br><span class="small muted">${esc(i.note)}</span>${i.look ? `<br><span class="small look">Look for: ${esc(i.look)}</span>` : ''}</div>
            ${href ? `<a class="btn" href="${esc(href)}" target="_blank" rel="noopener sponsored">View on Amazon</a>` : '<span class="small muted soon">Link coming soon</span>'}</li>`;
        }).join('')}
      </ul>
    </section>`).join('')}
  <section class="card soft"><p class="small">Prices and availability are set by Amazon and can change. ${esc(DISCLOSURE)}</p></section>`;
}

function viewSettings() {
  return `
  <section class="card">
    <h2>Settings</h2>
  </section>
  <form id="profile" class="card stack">
    <label>Nickname <input name="name" maxlength="30" value="${esc(state.profile.name)}"></label>
    <label>Your reason <span class="muted small">(shows on Today)</span>
      <textarea name="reason" rows="2" maxlength="200">${esc(state.profile.reason || '')}</textarea>
    </label>
    <button class="btn" type="submit">Save</button>
  </form>
  <section class="card stack">
    <h3>What you are staying off of</h3>
    ${state.tracks.map(t => `
      <div class="row between track-row">
        <span>${esc(t.label)} <span class="muted small">${t.active === false ? 'paused' : ''}</span></span>
        <button class="link small" data-pausetrack="${t.id}">${t.active === false ? 'Resume' : 'Pause'}</button>
      </div>`).join('')}
    <form id="addtrack" class="stack">
      <label class="sr-only" for="addlabel">Add another</label>
      <input id="addlabel" name="label" maxlength="40" required placeholder="Add another, like Alcohol or Nicotine">
      <button class="btn" type="submit">Add</button>
    </form>
  </section>
  <section class="card stack">
    <h3>Lock screen</h3>
    <p class="small muted">A 4 to 8 digit PIN hides the app from someone picking up your phone. It is a privacy screen, not encryption. If you forget it, the only way back in is to clear the app's data in your browser settings.</p>
    ${state.settings.pinHash
      ? `<button class="btn" id="removepin">Remove PIN</button>`
      : `<form id="setpin" class="row"><input name="pin" inputmode="numeric" pattern="[0-9]{4,8}" maxlength="8" required placeholder="New PIN"><button class="btn" type="submit">Set PIN</button></form>`}
  </section>
  <section class="card stack">
    <h3>Your data</h3>
    <p class="small muted">Everything is stored only in this browser on this device. Clearing browser data or switching phones will erase it unless you save a backup.</p>
    <p class="small">${state.settings.lastBackupAt ? `Last backup: ${new Date(state.settings.lastBackupAt).toLocaleDateString()}.` : 'No backup saved yet.'} <span id="persistnote"></span></p>
    <button class="btn primary" id="export">Download a backup</button>
    <label class="btn ghost file">Restore from a backup<input type="file" id="import" accept="application/json,.json" hidden></label>
    <p class="small muted">Copies you can open in other apps. These cannot be restored into Freedom 180, so keep the backup too.</p>
    <div class="row wrap">
      <button class="btn" id="exportjournal">Journal as text</button>
      <button class="btn" id="exportcsv">Check-ins as spreadsheet</button>
    </div>
    <button class="btn danger" id="wipe">Delete everything</button>
  </section>
  <section class="card soft"><p class="small">${esc(DISCLAIMER)}</p><p class="small muted">Freedom 180, version 0.1</p></section>`;
}

function bindSettings() {
  document.getElementById('profile').addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(e.target);
    state.profile.name = String(f.get('name') || '').trim();
    state.profile.reason = String(f.get('reason') || '').trim().slice(0, 200);
    persist(); toast('Saved.'); render();
  });
  app.querySelectorAll('[data-pausetrack]').forEach(b => b.addEventListener('click', () => {
    const t = state.tracks.find(x => x.id === b.dataset.pausetrack);
    t.active = t.active === false;
    persist(); render();
  }));
  document.getElementById('addtrack').addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(e.target);
    state.tracks.push({ id: S.uid(), label: String(f.get('label')).trim(), kind: 'stop', startDate: S.dateKey(), active: true });
    persist(); render();
  });
  const setpin = document.getElementById('setpin');
  if (setpin) setpin.addEventListener('submit', async e => {
    e.preventDefault();
    const pin = String(new FormData(setpin).get('pin'));
    if (!/^\d{4,8}$/.test(pin)) return toast('PIN must be 4 to 8 digits.');
    state.settings.pinHash = await sha256('f180:' + pin);
    persist(); toast('PIN set.'); render();
  });
  const removepin = document.getElementById('removepin');
  if (removepin) removepin.addEventListener('click', () => {
    state.settings.pinHash = null; persist(); toast('PIN removed.'); render();
  });
  document.getElementById('export').addEventListener('click', () => {
    downloadBackup(); toast('Backup saved to your downloads.'); render();
  });
  document.getElementById('exportjournal').addEventListener('click', () => {
    download(`freedom180-journal-${S.dateKey()}.txt`, S.journalText(state), 'text/plain');
  });
  document.getElementById('exportcsv').addEventListener('click', () => {
    download(`freedom180-checkins-${S.dateKey()}.csv`, S.checkinsCSV(state), 'text/csv');
  });
  if (navigator.storage && navigator.storage.persisted) {
    navigator.storage.persisted().then(p => {
      const el = document.getElementById('persistnote');
      if (el) el.textContent = p ? 'This browser has agreed to keep the data when space runs low.' : '';
    }).catch(() => {});
  }
  document.getElementById('import').addEventListener('change', async e => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const raw = JSON.parse(await file.text());
      const err = S.validateImport(raw);
      if (err) return toast(err);
      if (!confirm('Replace everything in the app with this backup?')) return;
      state = S.normalize(raw.data);
      persist(); toast('Backup restored.'); go('#/today');
    } catch {
      toast('Could not read that file.');
    }
  });
  document.getElementById('wipe').addEventListener('click', () => {
    if (!confirm('Delete all check-ins and journal entries from this phone? This cannot be undone.')) return;
    if (confirm('Download a backup first? Press OK to save one, or Cancel to skip.')) downloadBackup();
    if (!confirm('Last check. Delete everything?')) return;
    S.wipe(); writeDraft(null); state = S.emptyState(); unlocked = true; go('#/');
  });
}

function viewLock() {
  return `
  <form id="unlock" class="card stack lock">
    <h1>Freedom 180</h1>
    <label>Enter your PIN <input name="pin" type="password" inputmode="numeric" maxlength="8" autocomplete="off" required autofocus></label>
    <button class="btn primary" type="submit">Unlock</button>
  </form>`;
}

function bindLock() {
  document.getElementById('unlock').addEventListener('submit', async e => {
    e.preventDefault();
    const pin = String(new FormData(e.target).get('pin'));
    if ((await sha256('f180:' + pin)) === state.settings.pinHash) { unlocked = true; render(); }
    else { toast('Wrong PIN.'); e.target.reset(); }
  });
}

// ---------- router ----------

const routes = {
  today: [viewToday, bindToday],
  checkin: [viewCheckin, bindCheckin],
  shop: [viewShop, () => {}],
  journal: [viewJournal, bindJournal],
  progress: [viewProgress, () => {}],
  help: [viewHelp, () => {}],
  settings: [viewSettings, bindSettings],
};

const TITLES = { today: 'Today', checkin: 'Check-in', shop: 'Shop', journal: 'Journal', progress: 'Progress', help: 'Help', settings: 'Settings' };
let firstRender = true;

function afterRender(name) {
  document.title = name ? `${name} · Freedom 180` : 'Freedom 180';
  // Move focus to the new screen so screen readers announce it. Skip on first load.
  if (!firstRender) app.focus({ preventScroll: true });
  firstRender = false;
}

function render() {
  const [, route = '', param] = (location.hash || '#/').split('/');
  nav.hidden = true;
  if (!unlocked) { app.innerHTML = viewLock(); bindLock(); afterRender('Locked'); return; }
  // Help is always reachable, even before onboarding.
  if (route === 'help') { app.innerHTML = viewHelp(); nav.hidden = !state.profile.onboarded; markNav('help'); window.scrollTo(0, 0); afterRender('Help'); return; }
  if (!state.profile.onboarded || !state.tracks.length) { app.innerHTML = viewOnboarding(); bindOnboarding(); afterRender(OB_STEPS[ob.step]); return; }
  nav.hidden = false;
  if (route === 'journal' && param) {
    app.innerHTML = viewJournalEdit(param); bindJournalEdit(param); markNav('journal'); afterRender('Journal');
  } else {
    const r = routes[route] ? route : 'today';
    const [v, b] = routes[r];
    app.innerHTML = v(); b(); markNav(r === 'checkin' ? 'today' : r); afterRender(TITLES[r]);
  }
  window.scrollTo(0, 0);
}

function markNav(r) {
  nav.querySelectorAll('a').forEach(a => {
    const on = a.dataset.r === r;
    a.classList.toggle('active', on);
    if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
}

window.addEventListener('hashchange', render);

// Lock again if the app was in the background for more than 2 minutes.
let hiddenAt = null;
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { hiddenAt = Date.now(); return; }
  if (state.settings.pinHash && hiddenAt && Date.now() - hiddenAt > 2 * 60 * 1000) {
    unlocked = false;
    render();
  }
  hiddenAt = null;
});

render();

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}
