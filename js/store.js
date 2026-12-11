// Freedom 180 data layer.
// Everything lives on this device in localStorage. Nothing is sent anywhere.
// Pure helpers are exported so they can be tested in Node without a browser.

export const STORAGE_KEY = 'freedom180.v1';
export const SCHEMA_VERSION = 1;

export const TRACK_KINDS = {
  stop: { label: 'Stop', help: 'Not doing it at all.' },
  cutback: { label: 'Cut back', help: 'Doing less, on your terms.' },
  build: { label: 'Build', help: 'A habit you want more of, like moving or sleep.' },
};

// Status for one track on one day.
// on   = stayed on plan
// cut  = used or did less than usual (cut back), not a full slip
// slip = off plan today
export const STATUSES = ['on', 'cut', 'slip'];

export function emptyState() {
  return {
    version: SCHEMA_VERSION,
    profile: { name: '', createdAt: new Date().toISOString(), onboarded: false },
    tracks: [],
    checkins: {},
    goals: [],
    journal: [],
    settings: { pinHash: null, lastBackupAt: null },
  };
}

// ---------- dates (local time, YYYY-MM-DD) ----------

export function dateKey(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function parseKey(key) {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function addDays(key, n) {
  const d = parseKey(key);
  d.setDate(d.getDate() + n);
  return dateKey(d);
}

export function daysBetween(fromKey, toKey) {
  // Whole calendar days from fromKey to toKey. Uses noon to dodge DST edges.
  const a = parseKey(fromKey); a.setHours(12);
  const b = parseKey(toKey); b.setHours(12);
  return Math.round((b - a) / 86400000);
}

export function uid() {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
}

// ---------- validation / migration ----------

export function normalize(raw) {
  const base = emptyState();
  if (!raw || typeof raw !== 'object') return base;
  const s = { ...base, ...raw };
  s.profile = { ...base.profile, ...(raw.profile || {}) };
  s.settings = { ...base.settings, ...(raw.settings || {}) };
  s.tracks = Array.isArray(raw.tracks) ? raw.tracks.filter(t => t && t.id && t.label) : [];
  s.goals = Array.isArray(raw.goals) ? raw.goals.filter(g => g && g.id && g.title) : [];
  s.goals.forEach(g => { g.steps = Array.isArray(g.steps) ? g.steps : []; });
  s.journal = Array.isArray(raw.journal) ? raw.journal.filter(j => j && j.id) : [];
  s.checkins = raw.checkins && typeof raw.checkins === 'object' ? raw.checkins : {};
  s.version = SCHEMA_VERSION;
  return s;
}

export function validateImport(raw) {
  if (!raw || typeof raw !== 'object') return 'That file is not a Freedom 180 backup.';
  if (raw.app !== 'freedom180') return 'That file is not a Freedom 180 backup.';
  if (!raw.data || typeof raw.data !== 'object') return 'The backup is missing its data.';
  if (typeof raw.data.version !== 'number' || raw.data.version > SCHEMA_VERSION) {
    return 'This backup came from a newer version of the app.';
  }
  return null;
}

export function makeBackup(state) {
  return { app: 'freedom180', exportedAt: new Date().toISOString(), data: state };
}

// ---------- persistence (browser only) ----------

export function load(storage = globalThis.localStorage) {
  try {
    const raw = storage.getItem(STORAGE_KEY);
    return raw ? normalize(JSON.parse(raw)) : emptyState();
  } catch {
    return emptyState();
  }
}

export function save(state, storage = globalThis.localStorage) {
  storage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function wipe(storage = globalThis.localStorage) {
  storage.removeItem(STORAGE_KEY);
}

// ---------- stats ----------

export function statusOn(state, trackId, key) {
  const c = state.checkins[key];
  return c && c.tracks ? c.tracks[trackId] : undefined;
}

// Consecutive calendar days with status "on", ending today.
// If today has no check-in yet, the run can still end yesterday, so the
// number does not drop to zero just because you have not checked in yet.
export function currentRun(state, trackId, today = dateKey()) {
  let key = today;
  if (statusOn(state, trackId, key) === undefined) key = addDays(today, -1);
  let n = 0;
  while (statusOn(state, trackId, key) === 'on') {
    n += 1;
    key = addDays(key, -1);
  }
  return n;
}

export function longestRun(state, trackId) {
  const keys = Object.keys(state.checkins).sort();
  let best = 0, run = 0, prev = null;
  for (const k of keys) {
    const st = statusOn(state, trackId, k);
    if (st === 'on') {
      run = prev && addDays(prev, 1) === k ? run + 1 : 1;
      prev = k;
      if (run > best) best = run;
    } else {
      run = 0;
      prev = null;
    }
  }
  return best;
}

// Total days ever marked "on". This number never goes down: a slip does not erase it.
export function totalOn(state, trackId) {
  return Object.keys(state.checkins).filter(k => statusOn(state, trackId, k) === 'on').length;
}

export function totalCheckins(state) {
  return Object.keys(state.checkins).length;
}

export function lastNDays(n, today = dateKey()) {
  const out = [];
  for (let i = n - 1; i >= 0; i--) out.push(addDays(today, -i));
  return out;
}

function avg(nums) {
  const v = nums.filter(x => typeof x === 'number' && !Number.isNaN(x));
  return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null;
}

export function windowStats(state, days, today = dateKey()) {
  const keys = lastNDays(days, today);
  const entries = keys.map(k => state.checkins[k]).filter(Boolean);
  const trackIds = state.tracks.filter(t => t.active !== false).map(t => t.id);
  let onCount = 0, slotCount = 0;
  for (const c of entries) {
    for (const id of trackIds) {
      if (c.tracks && c.tracks[id]) {
        slotCount += 1;
        if (c.tracks[id] === 'on') onCount += 1;
      }
    }
  }
  return {
    days,
    checkedIn: entries.length,
    mood: avg(entries.map(c => c.mood)),
    craving: avg(entries.map(c => c.craving)),
    onRate: slotCount ? onCount / slotCount : null,
    moved: entries.filter(c => c.body && c.body.moved).length,
    slept: entries.filter(c => c.body && c.body.slept).length,
  };
}

// Plain-words weekly recap, computed on the device. No AI service, no upload.
export function weeklyRecap(state, today = dateKey()) {
  const thisWeek = windowStats(state, 7, today);
  const lastWeek = windowStats(state, 7, addDays(today, -7));
  const lines = [];
  if (thisWeek.checkedIn === 0) {
    lines.push('No check-ins in the last 7 days. One check-in today restarts the habit.');
    return lines;
  }
  lines.push(`You checked in ${thisWeek.checkedIn} of the last 7 days.`);
  if (thisWeek.craving !== null) {
    let s = `Cravings averaged ${thisWeek.craving.toFixed(1)} out of 10`;
    if (lastWeek.craving !== null) {
      const diff = thisWeek.craving - lastWeek.craving;
      if (Math.abs(diff) < 0.3) s += ', about the same as the week before.';
      else s += diff < 0 ? `, down from ${lastWeek.craving.toFixed(1)} the week before.` : `, up from ${lastWeek.craving.toFixed(1)} the week before. Worth noticing what changed.`;
    } else s += '.';
    lines.push(s);
  }
  if (thisWeek.mood !== null) lines.push(`Mood averaged ${thisWeek.mood.toFixed(1)} out of 5.`);
  if (thisWeek.onRate !== null) lines.push(`You were on plan for ${Math.round(thisWeek.onRate * 100)}% of the goals you logged.`);
  if (thisWeek.moved) lines.push(`You moved your body on ${thisWeek.moved} day${thisWeek.moved === 1 ? '' : 's'}.`);
  return lines;
}

// ---------- tree ----------

export const TREE_STAGES = [
  { min: 0, name: 'Seed' },
  { min: 1, name: 'Sprout' },
  { min: 3, name: 'Seedling' },
  { min: 7, name: 'Sapling' },
  { min: 14, name: 'Young tree' },
  { min: 30, name: 'Growing tree' },
  { min: 60, name: 'Strong tree' },
  { min: 90, name: 'Deep roots' },
  { min: 180, name: 'Full canopy' },
  { min: 365, name: 'Old growth' },
];

// Growth = days you showed up (checked in). Showing up is the habit.
// Leaves = how the last 7 days went. A rough week thins the leaves, it never cuts the tree down.
export function treeState(state, today = dateKey()) {
  const growth = totalCheckins(state);
  let stageIndex = 0;
  TREE_STAGES.forEach((s, i) => { if (growth >= s.min) stageIndex = i; });
  const next = TREE_STAGES[stageIndex + 1] || null;
  const week = windowStats(state, 7, today);
  const health = week.checkedIn === 0 ? 0.35 : (week.onRate === null ? 0.7 : 0.35 + 0.65 * week.onRate);
  return {
    growth,
    stageIndex,
    stage: TREE_STAGES[stageIndex].name,
    nextStage: next ? next.name : null,
    toNext: next ? next.min - growth : 0,
    health: Math.max(0, Math.min(1, health)),
  };
}

// ---------- goals ----------

export function goalProgress(goal) {
  if (!goal.steps.length) return goal.done ? 1 : 0;
  return goal.steps.filter(s => s.done).length / goal.steps.length;
}

export function nextStep(state) {
  for (const g of state.goals) {
    if (g.done) continue;
    const s = g.steps.find(x => !x.done);
    if (s) return { goal: g, step: s };
  }
  return null;
}

export function wordCount(text) {
  const t = (text || '').trim();
  return t ? t.split(/\s+/).length : 0;
}

// ---------- backups and exports ----------

// True when there is something worth saving and no backup in the last `days` days.
export function backupDue(state, now = new Date(), days = 7) {
  const hasData = Object.keys(state.checkins).length > 0 || state.journal.length > 0 || state.goals.length > 0;
  if (!hasData) return false;
  const last = state.settings.lastBackupAt ? new Date(state.settings.lastBackupAt) : null;
  if (!last || Number.isNaN(last.getTime())) return true;
  return now.getTime() - last.getTime() > days * 24 * 60 * 60 * 1000;
}

// Journal as plain text, oldest first, readable in any app.
export function journalText(state) {
  const entries = [...state.journal].sort((a, b) => (a.date + (a.savedAt || '')).localeCompare(b.date + (b.savedAt || '')));
  if (!entries.length) return 'Freedom 180 journal\n\nNo entries yet.\n';
  const parts = entries.map(j => {
    const head = `${j.date}${j.promptText ? `\nPrompt: ${j.promptText}` : ''}`;
    return `${head}\n\n${j.text}`;
  });
  return `Freedom 180 journal\n\n${parts.join('\n\n----------\n\n')}\n`;
}

function csvCell(v) {
  let t = v === undefined || v === null ? '' : String(v);
  // Stop spreadsheet apps from treating text as a formula.
  if (/^[=+\-@\t\r]/.test(t)) t = `'${t}`;
  return /[",\n\r]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t;
}

// Check-ins as a spreadsheet (CSV), one row per day, one column per goal.
export function checkinsCSV(state) {
  const tracks = state.tracks;
  const header = ['date', 'mood', 'craving', ...tracks.map(t => t.label), 'slept', 'ate', 'water', 'moved', 'win', 'note'];
  const rows = Object.keys(state.checkins).sort().map(k => {
    const c = state.checkins[k];
    const b = c.body || {};
    return [k, c.mood, c.craving, ...tracks.map(t => (c.tracks || {})[t.id] || ''),
      b.slept ? 'yes' : 'no', b.ate ? 'yes' : 'no', b.water ? 'yes' : 'no', b.moved ? 'yes' : 'no', c.win || '', c.note || ''];
  });
  return [header, ...rows].map(r => r.map(csvCell).join(',')).join('\r\n') + '\r\n';
}
