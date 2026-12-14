/* 실습 기록 저장소 · Firebase(Firestore) 실시간 공유 + 이 기기 저장(대체)
   설정은 common/firebase-config.js 에 넣습니다. 설정이 없으면 이 기기에만 저장합니다. */
(function () {
const LKEY = "pr_local_v3";
const COL = "subs";
const SDK = "https://www.gstatic.com/firebasejs/10.12.2/";
const listeners = new Set();
let fs = null, F = null, ready = false, mode = "local", recs = new Map(), lastErr = "";
const local = {
  load() { try { return JSON.parse(localStorage.getItem(LKEY) || "{}"); } catch (e) { return {}; } },
  save(o) { try { localStorage.setItem(LKEY, JSON.stringify(o)); } catch (e) {} },
};
function hid(s) { let h = 2166136261; for (const ch of s) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619) >>> 0; } return h.toString(36); }
const keyOf = (pid, m, g, n) => [pid, m, g || "", m === "조" ? "" : (n || "")].join("|");
const docId = k => k.split("|")[0].replace(/[^A-Za-z0-9_-]/g, "_") + "_" + hid(k);
function emit() { listeners.forEach(f => { try { f(); } catch (e) {} }); }
function allRecs() {
  const out = new Map(recs);
  if (mode !== "shared") { const l = local.load(); for (const k in l) if (!out.has(k)) out.set(k, l[k]); }
  return [...out.values()];
}
async function init() {
  const cfg = window.FIREBASE_CONFIG;
  if (!cfg || !cfg.projectId) { mode = "local"; lastErr = "공유 저장소가 설정되지 않았습니다"; ready = true; emit(); return; }
  try {
    const [app, store] = await Promise.all([import(SDK + "firebase-app.js"), import(SDK + "firebase-firestore.js")]);
    F = store;
    fs = store.getFirestore(app.initializeApp(cfg));
    mode = "shared";
    const t = setTimeout(() => { lastErr = "공유 저장소에 아직 연결하지 못했습니다"; emit(); }, 10000);
    store.onSnapshot(store.collection(fs, COL), { includeMetadataChanges: false }, snap => {
      clearTimeout(t); lastErr = "";
      const m = new Map(); snap.forEach(d => { const v = d.data(); if (v && v.key) m.set(v.key, v); });
      recs = m; ready = true; emit();
    }, err => { clearTimeout(t); mode = "local"; lastErr = "공유 저장소 연결이 끊겼습니다 (" + (err.code || "") + ")"; emit(); });
  } catch (e) { mode = "local"; lastErr = "공유 저장소를 불러오지 못했습니다"; }
  ready = true; emit();
}
const timers = {}, busy = {};
async function writeDoc(k, rec) {
  if (busy[k]) { busy[k].next = rec; return; }
  busy[k] = { next: null };
  try { await F.setDoc(F.doc(fs, COL, docId(k)), rec); lastErr = ""; }
  catch (e) { lastErr = e && e.code === "permission-denied" ? "저장 권한이 없습니다 (Firestore 규칙 확인)" : "저장하지 못했습니다. 잠시 뒤 다시 저장됩니다"; emit(); }
  const nx = busy[k].next; delete busy[k];
  if (nx) writeDoc(k, nx);
}
// 저장 (입력이 멈춘 뒤 0.8초에 한 번)
function save(pid, m, g, n, data) {
  const k = keyOf(pid, m, g, n);
  const rec = { key: k, pid, mode: m, group: String(g || ""), name: String(n || ""), data: JSON.stringify(data), ts: new Date().toISOString() };
  const l = local.load(); l[k] = rec; local.save(l);
  if (mode === "shared") recs.set(k, rec);
  emit();
  if (mode !== "shared" || !fs) return Promise.resolve("local");
  clearTimeout(timers[k]);
  return new Promise(res => { timers[k] = setTimeout(() => { writeDoc(k, rec).then(() => res(lastErr ? "local" : "shared")); }, 800); });
}
function mine(pid, m, g, n) {
  const k = keyOf(pid, m, g, n);
  const r = recs.get(k) || local.load()[k];
  try { return r ? JSON.parse(r.data) : null; } catch (e) { return null; }
}
async function remove(keys) {
  const l = local.load(); keys.forEach(k => delete l[k]); local.save(l);
  if (fs && mode === "shared") {
    for (let i = 0; i < keys.length; i += 400) {
      const b = F.writeBatch(fs);
      keys.slice(i, i + 400).forEach(k => b.delete(F.doc(fs, COL, docId(k))));
      try { await b.commit(); } catch (e) { lastErr = "지우지 못했습니다"; }
    }
  }
  keys.forEach(k => recs.delete(k));
  emit();
}
async function removeAll(filter) {
  const ks = allRecs().filter(r => !filter || filter(r)).map(r => r.key);
  await remove(ks);
  return ks.length;
}
window.STORE = {
  init, save, mine, remove, removeAll, keyOf,
  list: (f) => allRecs().filter(r => !f || f(r)),
  on: f => { listeners.add(f); return () => listeners.delete(f); },
  status: () => ({ ready, mode, err: lastErr }),
};
init();
})();
