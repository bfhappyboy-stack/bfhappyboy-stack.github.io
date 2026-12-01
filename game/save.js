import { SAVE_KEY, SAVE_VERSION, ITEMS, AREAS, STATIONS } from './config.js';

// Phase 1 save. New key, so the old (pre-rebuild) save under 'junkyard-save-v1' is left untouched.
//   v1 (2026-12-01 eve): the rebuild. cleared[areaIdx] = list of cleared object ids; loose[] = items lying
//   in the yard that came out of dug/broken objects; belt[] = items riding the conveyor.
export function defaultState() {
  return {
    v: SAVE_VERSION, cash: 0, totalEarned: 0,
    tools: {}, shop: {}, staff: {}, stations: {}, beltSpeed: 0, segs: [0, 0, 0],
    areas: AREAS.map((_, i) => i === 0), blockers: AREAS.map(() => false),
    cleared: AREAS.map(() => []), yp: AREAS.map(() => 0), loose: [], pack: [], stock: [], belt: [],
    story: 0, letters: [], phaseDone: false, stats: { picked: 0, sold: 0, served: 0, crafted: 0, finds: 0, dug: 0, lost: 0 }, t: 0,
    lastSeen: 0, muted: false, pos: null, legacySeen: false,
  };
}
export function migrate(s) { s = { ...s }; s.v = SAVE_VERSION; return s; }
export function sanitize(s) {
  const d = defaultState();
  const out = { ...d, ...s };
  for (const k of ['tools', 'shop', 'staff', 'stations']) out[k] = s[k] && typeof s[k] === 'object' ? { ...s[k] } : {};
  out.stats = { ...d.stats, ...(s.stats || {}) };
  out.areas = d.areas.map((v, i) => !!(s.areas && s.areas[i]) || v);
  out.blockers = d.blockers.map((_, i) => !!(s.blockers && s.blockers[i]));
  out.cleared = d.cleared.map((_, i) => (s.cleared && Array.isArray(s.cleared[i]) ? s.cleared[i].filter(Number.isInteger) : []));
  out.yp = d.yp.map((_, i) => (s.yp && s.yp[i] >= 0 ? Math.floor(s.yp[i]) : 0));
  out.segs = d.segs.map((_, i) => (s.segs && Number.isInteger(s.segs[i]) && s.segs[i] >= 0 ? s.segs[i] : 0));
  out.pack = Array.isArray(s.pack) ? s.pack.filter(t => ITEMS[t]) : [];
  out.loose = Array.isArray(s.loose) ? s.loose.filter(l => l && ITEMS[l.t] && isFinite(l.x) && isFinite(l.z)) : [];
  out.stock = Array.isArray(s.stock) ? s.stock.filter(x => x && isFinite(x.value) && x.name) : [];
  out.belt = Array.isArray(s.belt) ? s.belt.filter(x => x && isFinite(x.s) && isFinite(x.value)) : [];
  out.letters = Array.isArray(s.letters) ? s.letters : [];
  for (const k of ['cash', 'totalEarned', 'beltSpeed', 'story', 't']) if (!isFinite(out[k]) || out[k] < 0) out[k] = 0;
  for (const st of STATIONS) if (out.stations[st.id] != null && !(out.stations[st.id] >= 0)) delete out.stations[st.id];
  return out;
}
export function loadState() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) { const d = defaultState(); try { d.legacy = !!localStorage.getItem('junkyard-save-v1'); } catch (e) {} return d; }
    return sanitize(migrate(JSON.parse(raw)));
  } catch (e) { return defaultState(); }
}
let disabled = false;
export function saveState(s) {
  if (disabled) return;
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(s)); } catch (e) { /* private mode / quota */ }
}
export function resetState() { disabled = true; try { localStorage.removeItem(SAVE_KEY); } catch (e) {} }
export function freezeSaves() { disabled = true; }
