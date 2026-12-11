import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as S from '../js/store.js';
import { PROMPTS, promptForDate, HELP_LINES } from '../js/content.js';
import { treeSVG } from '../js/tree.js';
import { SHOP, SHOP_NOTE, DISCLOSURE, AFFILIATE_TAG, productLink, shopStats } from '../js/shop.js';

function memoryStorage() {
  const m = new Map();
  return { getItem: k => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), removeItem: k => m.delete(k) };
}

function withTrack() {
  const s = S.emptyState();
  s.profile.onboarded = true;
  s.tracks.push({ id: 't1', label: 'Alcohol', kind: 'stop', startDate: '2026-11-01', active: true });
  return s;
}

function checkin(s, key, status, extra = {}) {
  s.checkins[key] = { date: key, mood: 3, craving: 4, tracks: { t1: status }, body: {}, ...extra };
}

test('date helpers are stable across month ends and DST', () => {
  assert.equal(S.addDays('2026-11-30', 1), '2026-12-01');
  assert.equal(S.addDays('2026-03-08', 1), '2026-03-09');
  assert.equal(S.addDays('2026-11-01', 1), '2026-11-02');
  assert.equal(S.daysBetween('2026-12-01', '2026-12-11'), 10);
  assert.equal(S.dateKey(new Date(2026, 0, 5)), '2026-01-05');
});

test('current run counts back from today and survives a missing check-in today', () => {
  const s = withTrack();
  checkin(s, '2026-12-08', 'on');
  checkin(s, '2026-12-09', 'on');
  checkin(s, '2026-12-10', 'on');
  assert.equal(S.currentRun(s, 't1', '2026-12-11'), 3, 'no check-in today yet, run still shows');
  checkin(s, '2026-12-11', 'on');
  assert.equal(S.currentRun(s, 't1', '2026-12-11'), 4);
});

test('a slip resets the run but never reduces total sober days', () => {
  const s = withTrack();
  ['2026-12-05', '2026-12-06', '2026-12-07'].forEach(k => checkin(s, k, 'on'));
  const before = S.totalOn(s, 't1');
  checkin(s, '2026-12-08', 'slip');
  assert.equal(S.currentRun(s, 't1', '2026-12-08'), 0);
  assert.equal(S.totalOn(s, 't1'), before);
  assert.equal(S.longestRun(s, 't1'), 3);
});

test('a gap in check-ins breaks the longest run', () => {
  const s = withTrack();
  ['2026-12-01', '2026-12-02', '2026-12-04', '2026-12-05', '2026-12-06'].forEach(k => checkin(s, k, 'on'));
  assert.equal(S.longestRun(s, 't1'), 3);
});

test('tree grows with check-ins and a slip only thins the leaves', () => {
  const s = withTrack();
  assert.equal(S.treeState(s, '2026-12-11').stage, 'Seed');
  for (let i = 0; i < 7; i++) checkin(s, S.addDays('2026-12-11', -i), 'on');
  const good = S.treeState(s, '2026-12-11');
  assert.equal(good.stage, 'Sapling');
  assert.equal(good.health, 1);
  checkin(s, '2026-12-11', 'slip');
  const after = S.treeState(s, '2026-12-11');
  assert.equal(after.growth, good.growth, 'growth does not drop after a slip');
  assert.equal(after.stage, 'Sapling');
  assert.ok(after.health < good.health && after.health > 0.35);
});

test('weekly recap compares cravings with the week before', () => {
  const s = withTrack();
  for (let i = 7; i < 14; i++) checkin(s, S.addDays('2026-12-11', -i), 'on', { craving: 8 });
  for (let i = 0; i < 7; i++) checkin(s, S.addDays('2026-12-11', -i), 'on', { craving: 4 });
  const lines = S.weeklyRecap(s, '2026-12-11');
  assert.ok(lines[0].includes('7 of the last 7'));
  assert.ok(lines.some(l => l.includes('down from 8.0')));
  assert.ok(lines.some(l => l.includes('stayed off 100%')));
});

test('weekly recap with no check-ins gives one encouraging line', () => {
  const lines = S.weeklyRecap(withTrack(), '2026-12-11');
  assert.equal(lines.length, 1);
});

test('save and load round trip through storage', () => {
  const st = memoryStorage();
  const s = withTrack();
  checkin(s, '2026-12-11', 'on');
  S.save(s, st);
  const back = S.load(st);
  assert.deepEqual(back.checkins, s.checkins);
  assert.equal(back.tracks[0].label, 'Alcohol');
  S.wipe(st);
  assert.equal(S.load(st).tracks.length, 0);
});

test('load survives corrupt storage', () => {
  const st = memoryStorage();
  st.setItem(S.STORAGE_KEY, '{not json');
  assert.deepEqual(S.load(st).tracks, []);
});

test('backup validation rejects foreign or newer files', () => {
  assert.ok(S.validateImport({ foo: 1 }));
  assert.ok(S.validateImport({ app: 'freedom180', data: { version: 99 } }));
  assert.equal(S.validateImport(S.makeBackup(withTrack())), null);
});

test('normalize drops broken records and fills defaults', () => {
  const n = S.normalize({ tracks: [{ id: 'a' }, { id: 'b', label: 'Sleep' }], goals: [{ id: 'g', title: 'X' }], settings: {} });
  assert.equal(n.tracks.length, 1);
  assert.deepEqual(n.goals[0].steps, []);
  assert.equal(n.settings.pinHash, null);
});

test('daily prompt is the same all day and always valid', () => {
  assert.deepEqual(promptForDate('2026-12-11'), promptForDate('2026-12-11'));
  for (let i = 0; i < 400; i++) {
    const p = promptForDate(S.addDays('2026-01-01', i));
    assert.ok(PROMPTS[p.id] === p.text);
  }
});

test('help lines have usable links', () => {
  for (const h of HELP_LINES) for (const a of h.actions) assert.match(a.href, /^(tel:|sms:|https:\/\/)/);
});

test('tree SVG renders for every stage', () => {
  for (let i = 0; i < S.TREE_STAGES.length; i++) {
    const svg = treeSVG({ stageIndex: i, health: 0.5 });
    assert.ok(svg.startsWith('<svg') && svg.endsWith('</svg>'));
  }
});

test('word count', () => {
  assert.equal(S.wordCount('  one two\nthree '), 3);
  assert.equal(S.wordCount(''), 0);
});

test('backup reminder: only when there is data and no recent backup', () => {
  const s = withTrack();
  const now = new Date('2026-12-11T12:00:00Z');
  assert.equal(S.backupDue(s, now), false, 'nothing to save yet');
  checkin(s, '2026-12-11', 'on');
  assert.equal(S.backupDue(s, now), true, 'never backed up');
  s.settings.lastBackupAt = '2026-12-09T12:00:00Z';
  assert.equal(S.backupDue(s, now), false, 'backed up 2 days ago');
  s.settings.lastBackupAt = '2026-12-01T12:00:00Z';
  assert.equal(S.backupDue(s, now), true, 'backed up 10 days ago');
  s.settings.lastBackupAt = 'garbage';
  assert.equal(S.backupDue(s, now), true);
});

test('journal exports as readable text, oldest first', () => {
  const s = withTrack();
  assert.match(S.journalText(s), /No entries yet/);
  s.journal.push({ id: 'b', date: '2026-12-11', text: 'second', promptText: '' });
  s.journal.push({ id: 'a', date: '2026-12-10', text: 'first', promptText: 'What helped?' });
  const t = S.journalText(s);
  assert.ok(t.indexOf('first') < t.indexOf('second'));
  assert.match(t, /Prompt: What helped\?/);
});

test('check-ins export as CSV with quoting and no formula injection', () => {
  const s = withTrack();
  s.tracks[0].label = 'Alcohol, beer';
  checkin(s, '2026-12-10', 'slip', { win: '=HYPERLINK("x")', note: 'line one\nline two' });
  checkin(s, '2026-12-11', 'on', { body: { moved: true } });
  const lines = S.checkinsCSV(s).split('\r\n');
  assert.equal(lines[0], 'date,mood,craving,"Alcohol, beer",slept,ate,water,moved,win,note');
  assert.ok(lines[1].startsWith('2026-12-10,3,4,slip,'));
  assert.ok(lines[1].includes(`"'=HYPERLINK(""x"")"`), 'formula is neutralized and quoted');
  assert.ok(S.checkinsCSV(s).includes('"line one\nline two"'));
  assert.ok(S.checkinsCSV(s).includes('2026-12-11,3,4,on,no,no,no,yes'));
});

test('old saves without lastBackupAt still load', () => {
  const n = S.normalize({ settings: { pinHash: 'abc' }, tracks: [] });
  assert.equal(n.settings.pinHash, 'abc');
  assert.equal(n.settings.lastBackupAt, null);
});

test('shop links only appear for a valid ASIN and carry the tracking ID', () => {
  assert.equal(productLink({ asin: '' }), null);
  assert.equal(productLink({ asin: 'not-an-asin' }), null);
  assert.equal(productLink({ asin: 'b000test01' }, 'baristaboricu-20'), 'https://www.amazon.com/dp/B000TEST01?tag=baristaboricu-20');
  assert.equal(productLink({ asin: 'B000TEST01' }, ''), null);
  assert.equal(AFFILIATE_TAG, 'baristaboricu-20');
});

test('shop copy has the Amazon disclosure, a doctor line and no medical claims', () => {
  assert.equal(DISCLOSURE, 'As an Amazon Associate I earn from qualifying purchases.');
  assert.match(SHOP_NOTE, /doctor or pharmacist/);
  const banned = /\b(cure|cures|treat|treats|treatment for|heal|heals|relief|relieve|relieves|eases?|reduces? cravings|detox|withdrawal relief|prevent|prevents)\b/i;
  for (const c of SHOP) {
    for (const i of c.items) {
      assert.ok(!banned.test(i.name + ' ' + i.note + ' ' + (i.look || '')), `claim found in ${i.name}: ${i.note}`);
    }
  }
  const supp = SHOP.find(c => c.id === 'supplements');
  assert.ok(supp.caution && supp.items.every(i => /doctor/.test(i.note)), 'every supplement says to check with a doctor');
  const st = shopStats();
  assert.ok(st.categories >= 6 && st.items >= 20);
});

test('old saves get an empty reason, long reasons are cut', () => {
  const s = S.normalize({ profile: { name: "R", onboarded: true } });
  assert.equal(s.profile.reason, '');
  const t = S.normalize({ profile: { reason: 'x'.repeat(500) } });
  assert.equal(t.profile.reason.length, 200);
});

test('every shop item says what to look for', () => {
  for (const c of SHOP) for (const i of c.items) assert.ok(i.look && i.look.length > 5, `missing look for ${i.name}`);
});
