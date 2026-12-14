/* 과목 6 · 정기시험 시행 및 성취결과 산출 — 실습 프로그램 */
(function () {
const LV = ["A", "B", "C", "D", "E"];
const DF = ["쉬움", "보통", "어려움"];
const FIX = [90, 80, 70, 60, 40];
const COL = { A: "var(--A)", B: "var(--B)", C: "var(--C)", D: "var(--D)", E: "var(--E)", 미도달: "#8A8F9C" };
// 최소 능력자 예상정답률 매트릭스 기본값 (과목5 실습 엑셀과 같은 값)
const MAT0 = {
  "선택형": [[65, 80, 90, 95, 97.5], [50, 65, 80, 90, 95], [40, 50, 65, 80, 90], [35, 40, 50, 65, 80], [32.5, 35, 40, 50, 65]],
  "서답형": [[50, 65, 75, 80, 82.5], [35, 50, 65, 75, 80], [25, 35, 50, 65, 75], [20, 25, 35, 50, 65], [17.5, 20, 25, 35, 50]],
};
const KEY = "c6-practice-v1";
const SAMPLE = window.C6DATA;
let S = load();
function blank() { return { src: "sample", data: null, tgt: {}, mat: JSON.parse(JSON.stringify(MAT0)), ovr: {}, mode: "fixed", tab: 0, pick: "16", note: {}, team: "", me: "", myw: 0, groups: [] }; }
function load() { try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.mat) return Object.assign(blank(), s); } catch (e) {} return blank(); }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
const D = () => S.data || SAMPLE;
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const f1 = x => (x == null || isNaN(x)) ? "–" : (Math.round(x * 10) / 10).toString();
const f2 = x => (x == null || isNaN(x)) ? "–" : (Math.round(x * 100) / 100).toFixed(2);
const pct = x => (x == null || isNaN(x)) ? "–" : Math.round(x * 100) + "%";
let root, TEACH = false;

/* ---------- 계산 ---------- */
function finalTgt(no) {
  const t = S.tgt[no]; if (!t) return "";
  if (t[4]) return t[4];
  const v = t.slice(0, 4).filter(Boolean).map(x => LV.indexOf(x)).sort((a, b) => a - b);
  if (!v.length) return "";
  return LV[v[Math.floor((v.length - 1) / 2)]];
}
function sums(type) {
  const it = D().items.filter(i => i.type === type);
  const b = {}; DF.forEach(d => { b[d] = { A: 0, B: 0, C: 0, D: 0, E: 0, tot: 0, n: 0, miss: 0 }; });
  it.forEach(i => { const L = finalTgt(i.no); const r = b[i.diff]; if (!r) return; r.tot += i.pt; r.n++; if (L) r[L] += i.pt; else r.miss++; });
  return b;
}
function rateTab(type) {
  const b = sums(type), m = S.mat[type], o = (S.ovr[type] || {});
  const out = {};
  DF.forEach(d => {
    out[d] = LV.map((K, k) => {
      const ov = o[d] && o[d][K]; if (ov !== undefined && ov !== "" && !isNaN(+ov)) return { v: +ov, ov: true };
      const tot = LV.reduce((s, L) => s + b[d][L], 0); if (!tot) return { v: null };
      return { v: LV.reduce((s, L, j) => s + m[k][j] * b[d][L] / tot, 0) };
    });
  });
  return { b, out };
}
function estCuts() {
  let miss = 0; const cut = [0, 0, 0, 0, 0];
  ["선택형", "서답형"].forEach(t => {
    const { b, out } = rateTab(t);
    DF.forEach(d => { miss += b[d].miss; out[d].forEach((r, k) => { if (r.v != null) cut[k] += b[d].tot * r.v / 100; }); });
  });
  return { cut: cut.map(x => Math.round(x * 100) / 100), miss };
}
function cuts() { if (S.mode === "est") { const e = estCuts(); if (!e.miss) return e.cut; } return FIX; }
function analyze() {
  const d = D(), sel = d.items.filter(i => i.type === "선택형"), n = d.students.length;
  const cut = cuts();
  const st = d.students.map(s => {
    const r = s[2].split("").map(Number);
    const ok = sel.map((it, k) => r[k] === it.ans ? 1 : 0);
    const mc = sel.reduce((a, it, k) => a + (ok[k] ? it.pt : 0), 0);
    const tot = Math.round((mc + (+s[3] || 0)) * 10) / 10;
    let lv = "미도달"; for (let k = 0; k < 5; k++) if (tot >= cut[k]) { lv = LV[k]; break; }
    return { ban: s[0], num: s[1], r, ok, mc, es: +s[3] || 0, tot, lv };
  });
  const tots = st.map(s => s.tot), mean = tots.reduce((a, b) => a + b, 0) / n;
  const sd = Math.sqrt(tots.reduce((a, b) => a + (b - mean) ** 2, 0) / n);
  const sorted = [...st].sort((a, b) => b.tot - a.tot), g = Math.round(n * 0.27);
  const up = sorted.slice(0, g), lo = sorted.slice(-g);
  const items = sel.map((it, k) => {
    const p = st.reduce((a, s) => a + s.ok[k], 0) / n;
    const pu = up.reduce((a, s) => a + s.ok[k], 0) / g, pl = lo.reduce((a, s) => a + s.ok[k], 0) / g;
    // 문항-총점(해당 문항 제외) 상관
    const rest = st.map(s => s.tot - (s.ok[k] ? it.pt : 0)), mr = rest.reduce((a, b) => a + b, 0) / n;
    const xs = st.map(s => s.ok[k]);
    let cov = 0, vx = 0, vy = 0; xs.forEach((x, i) => { cov += (x - p) * (rest[i] - mr); vx += (x - p) ** 2; vy += (rest[i] - mr) ** 2; });
    const rpb = vx && vy ? cov / Math.sqrt(vx * vy) : 0;
    const opt = [0, 1, 2, 3, 4, 5].map(o => st.filter(s => s.r[k] === o).length / n);
    const byLv = {}; [...LV, "미도달"].forEach(L => { const gr = st.filter(s => s.lv === L); byLv[L] = gr.length ? gr.reduce((a, s) => a + s.ok[k], 0) / gr.length : null; });
    const optLv = {}; [...LV, "미도달"].forEach(L => { const gr = st.filter(s => s.lv === L); optLv[L] = [1, 2, 3, 4, 5].map(o => gr.length ? gr.filter(s => s.r[k] === o).length / gr.length : null); });
    const wrong = [1, 2, 3, 4, 5].filter(o => o !== it.ans).sort((a, b) => opt[b] - opt[a])[0];
    return { it, k, p, D: pu - pl, rpb, opt, byLv, optLv, wrong };
  });
  // KR-20 (선택형)
  const mcs = st.map(s => s.ok.reduce((a, b) => a + b, 0)), mm = mcs.reduce((a, b) => a + b, 0) / n;
  const vm = mcs.reduce((a, b) => a + (b - mm) ** 2, 0) / n, K = sel.length;
  const kr20 = vm ? (K / (K - 1)) * (1 - items.reduce((a, x) => a + x.p * (1 - x.p), 0) / vm) : null;
  const dist = {}; [...LV, "미도달"].forEach(L => dist[L] = st.filter(s => s.lv === L).length);
  return { st, n, mean, sd, items, kr20, dist, cut };
}

/* ---------- 화면 조각 ---------- */
const tabs = ["자료", "① 문항 검토", "② 분할점수 산출", "③ 결과 분석", "④ 문항 하나 깊이 읽기", "⑤ 조별 모아보기"];
function render() {
  const d = D();
  root.innerHTML = `<div class="c6">
  <div class="c6top"><div><small>지금 자료</small><b>${esc(d.title)}</b><span>${S.team ? `<b class="c6team">${esc(S.team)}조${S.me ? " · " + esc(S.me) : ""}</b> · ` : ""}${d.items.length}문항 · ${d.students.length}명 ${S.src === "sample" ? "· 연수 예시 자료" : "· 직접 올린 자료"}</span></div>
  <div class="c6mode" role="group" aria-label="분할점수 방식"><span>성취도 산출</span><button class="${S.mode === "fixed" ? "on" : ""}" data-mode="fixed">고정분할점수</button><button class="${S.mode === "est" ? "on" : ""}" data-mode="est">추정분할점수</button></div></div>
  <div class="c6tabs" role="tablist">${tabs.map((t, i) => (i === 5 && !TEACH) ? "" : `<button role="tab" aria-selected="${S.tab === i}" class="${S.tab === i ? "on" : ""}" data-tab="${i}">${t}</button>`).join("")}</div>
  <div class="c6body">${[tData, tReview, tCut, tResult, tDeep, tGroups][S.tab]()}</div></div>`;
  bind();
}
function tData() {
  const d = D();
  return `<div class="c6grid2">
  <div class="c6card"><h3>연수 예시 자료</h3><p>${esc(SAMPLE.title)} · 선택형 24문항(70점) · 서답형 4문항(30점) · 응시 ${SAMPLE.students.length}명</p>
  <p class="c6mut">원본 파일(평가원안 hwpx · 문항정보표 · 정오표)은 강사가 나눠 드리는 자료를 쓰세요. 이 화면에는 학생 이름 없이 반·번호와 답만 들어 있습니다.</p>
  ${S.src !== "sample" ? `<button class="c6btn" data-act="sample">예시 자료로 돌아가기</button>` : `<p class="c6ok">지금 이 자료로 실습합니다.</p>`}</div>
  <div class="c6card"><h3>우리 학교 자료 올리기</h3><p>나이스에서 내려받은 <b>문항정보표</b>와 <b>정오표</b> 엑셀을 함께 고르세요. 파일은 이 브라우저 안에서만 읽고 어디에도 보내지 않습니다.</p>
  <label class="c6file"><input type="file" id="c6up" multiple accept=".xlsx,.xls">두 파일 고르기</label><div id="c6msg" class="c6msg"></div></div></div>
  <div class="c6card"><h3>평가원 성취평가 결과분석 웹 앱</h3><p>같은 두 파일(정오표·문항정보표)을 평가원 웹 앱에 올리고 분할점수를 넣으면 전체 성취도, 문항 분석, 성취수준별 답지반응, 성취기준 분석을 볼 수 있습니다. 이 화면의 ③·④에서 같은 내용을 미리 연습합니다.</p>
  <a class="c6btn" href="https://kice-se.shinyapps.io/webapp_test/" target="_blank" rel="noopener">평가원 결과분석 웹 앱 열기 ↗</a></div>
  <div class="c6card"><h3>실습 순서</h3><ol class="c6ol"><li><b>① 문항 검토</b> · 문항마다 목표 성취수준을 위원별로 정하고 협의합니다. 배점·난이도·성취기준도 점검합니다.</li><li><b>② 분할점수 산출</b> · 협의한 목표 성취수준과 최소 능력자 예상정답률로 추정분할점수를 구합니다.</li><li><b>③ 결과 분석</b> · 고정·추정 분할점수로 성취도 분포를 비교하고, 문항 정답률·변별도·답지반응을 봅니다.</li><li><b>④ 문항 하나 깊이 읽기</b> · 성취수준별 정답률과 답지반응으로 문항을 해석하고 다음 수업·평가를 정합니다.</li></ol></div>`;
}
function tReview() {
  const d = D(), sel = d.items;
  const sel2 = sel.filter(i => i.type === "선택형");
  // 역배점 점검: 같은 유형 안에서 더 어려운 문항이 더 쉬운 문항보다 배점이 낮은 경우
  const rank = { 쉬움: 0, 보통: 1, 어려움: 2 }; const inv = [];
  ["선택형", "서답형"].forEach(t => { const it = sel.filter(i => i.type === t);
    DF.forEach((a, ai) => DF.forEach((b, bi) => { if (bi <= ai) return;
      const maxA = Math.max(...it.filter(i => i.diff === a).map(i => i.pt), -1), minB = Math.min(...it.filter(i => i.diff === b).map(i => i.pt), 999);
      if (maxA > minB && maxA > 0 && minB < 999) inv.push(`${t}: ${a} 문항 최고 ${maxA}점 > ${b} 문항 최저 ${minB}점`); })); });
  const cnt = DF.map(x => sel.filter(i => i.diff === x).length);
  const stdSum = {}; sel.forEach(i => { stdSum[i.std] = (stdSum[i.std] || 0) + i.pt; });
  const done = sel.filter(i => finalTgt(i.no)).length;
  const lvCnt = LV.map(L => sel.filter(i => finalTgt(i.no) === L).length);
  return `<div class="c6card c6help"><b>1교시 실습</b> 평가원안을 보며 문항마다 <b>최소 능력자</b>가 맞힐 수 있는 수준, 곧 <b>목표 성취수준</b>을 정합니다. 위원 네 명이 따로 고르고, '협의'칸에 최종 값을 정합니다. 협의칸이 비어 있으면 위원 값의 가운데 값을 씁니다.
  <div class="c6row"><button class="c6btn ghost" data-act="demo">예시 값 채우기</button><button class="c6btn ghost" data-act="clearT">목표 성취수준 지우기</button><span class="c6mut">입력 ${done}/${sel.length}문항 · A ${lvCnt[0]} · B ${lvCnt[1]} · C ${lvCnt[2]} · D ${lvCnt[3]} · E ${lvCnt[4]}</span></div></div>${teamPanel()}
  <div class="c6grid3">
  <div class="c6card"><h4>난이도 분포</h4>${DF.map((x, i) => `<div class="c6bar"><span>${x}</span><b><i style="width:${cnt[i] / sel.length * 100}%"></i></b><em>${cnt[i]}문항</em></div>`).join("")}</div>
  <div class="c6card"><h4>배점 점검 (역배점)</h4>${inv.length ? `<ul class="c6warn">${inv.map(x => `<li>${esc(x)}</li>`).join("")}</ul><p class="c6mut">난이도가 높은데 배점이 낮은 문항이 있는지 원안과 함께 확인합니다.</p>` : `<p class="c6ok">역배점이 없습니다.</p>`}</div>
  <div class="c6card"><h4>성취기준별 배점</h4>${Object.entries(stdSum).map(([c, v]) => `<div class="c6bar"><span>${c.replace("10통과2-", "")}</span><b><i style="width:${v}%"></i></b><em>${f1(v)}점</em></div>`).join("")}</div></div>
  <div class="c6tblw"><table class="c6tbl"><thead><tr><th>번호</th><th>유형</th><th>내용 영역 · 성취기준</th><th>난이도</th><th>배점</th><th>정답</th>${["위원1", "위원2", "위원3", "위원4"].map((w, j) => `<th${j === S.myw ? ' class="c6me"' : ""}>${w}${j === S.myw ? " (나)" : ""}</th>`).join("")}<th>협의</th></tr></thead><tbody>
  ${sel.map(i => { const t = S.tgt[i.no] || []; const fin = finalTgt(i.no);
    return `<tr><th>${esc(i.no)}</th><td>${i.type}</td><td><b>${esc(i.area)}</b><br><span class="c6code">${esc(i.std)}</span>${i.q ? `<details><summary>문항 보기</summary><pre>${esc(i.q)}</pre><small class="c6mut">수식·그림은 평가원안 원본을 보세요.</small></details>` : ""}${stdBox(i.std)}</td><td class="c">${i.diff}</td><td class="c">${f1(i.pt)}</td><td class="c">${i.type === "선택형" ? i.ans : "채점기준"}</td>
    ${[0, 1, 2, 3].map(w => sel5(i.no, w, t[w])).join("")}<td class="c">${sel5(i.no, 4, t[4], true)}${!t[4] && fin ? `<div class="c6mut">가운데 ${fin}</div>` : ""}</td></tr>`; }).join("")}
  </tbody></table></div>`;
}
function stdBox(code) {
  const s = (D().stds || SAMPLE.stds || {})[code]; if (!s) return "";
  return `<details><summary>성취기준별 성취수준</summary><table class="c6lv">${LV.map(L => `<tr><th style="background:${COL[L]}">${L}</th><td>${esc(s.lv[L])}</td></tr>`).join("")}</table></details>`;
}
function sel5(no, w, v, fin) {
  return `${fin ? "" : "<td class='c'>"}<select class="c6sel${v ? " has" : ""}" data-no="${esc(no)}" data-w="${w}" aria-label="${esc(no)}번 ${fin ? "협의" : "위원" + (w + 1)} 목표 성취수준"><option value="">–</option>${LV.map(L => `<option${v === L ? " selected" : ""}>${L}</option>`).join("")}</select>${fin ? "" : "</td>"}`;
}
/* ---------- 조별 작성 ---------- */
const NOS = () => D().items.map(i => i.no);
const dsKey = () => D().items.length + "문항" + Math.round(D().items.reduce((a, i) => a + i.pt, 0));
const recs = (pid, team) => (window.STORE ? STORE.list(r => r.pid === pid && (team == null || r.group === team)) : []).map(r => { try { return Object.assign({ _name: r.name, _group: r.group, _ts: r.ts }, JSON.parse(r.data)); } catch (e) { return null; } }).filter(Boolean);
// 내 위원 칸을 공유 저장소에 저장 (조원 모두 실시간으로 봄)
function pushMine() {
  if (!window.STORE || !S.team || !S.me) return;
  STORE.save("c6w", "개인", S.team, S.me, { ds: dsKey(), myw: S.myw, str: NOS().map(no => (S.tgt[no] || [])[S.myw] || "-").join("") });
}
function teamPanel() {
  const filled = NOS().filter(no => (S.tgt[no] || [])[S.myw]).length;
  const mem = recs("c6w", S.team).filter(m => m.ds === dsKey()).sort((a, b) => a.myw - b.myw);
  const st = window.STORE ? STORE.status() : { mode: "local" };
  return `<div class="c6card c6team-card"><h3>조별 작성 · ${S.team ? esc(S.team) + "조" : "조 없음"} ${esc(S.me)}</h3>
  <ol class="c6ol"><li><b>각자</b> 내 위원 번호를 정하고 표의 <b>내 위원 칸</b>만 채웁니다. 적는 대로 저장되어 조원에게 바로 보입니다.</li><li><b>조장</b>은 '조원 판단 불러오기'로 위원1~4 칸을 채우고 '협의'칸을 정합니다.</li><li>조장은 ② 분할점수 산출 아래에서 <b>조 결과 제출</b>을 누릅니다. 강사 화면에 바로 모입니다.</li></ol>
  <div class="c6row"><label>내 위원 번호 <select class="c6sel" data-set="myw">${[0, 1, 2, 3].map(w => `<option value="${w}"${S.myw === w ? " selected" : ""}>위원${w + 1}</option>`).join("")}</select></label><span class="c6mut">내 칸 ${filled}/${NOS().length}문항 · ${st.mode === "shared" ? "실시간 공유 중" : "이 기기에만 저장됩니다"}</span></div>
  <h4 style="margin-top:12px">우리 조 위원 판단 <small class="c6mut">실시간</small></h4>
  ${mem.length ? `<div class="c6tblw"><table class="c6tbl sm"><thead><tr><th>위원</th><th>이름</th><th>입력</th></tr></thead><tbody>${mem.map(m => `<tr><th>위원${m.myw + 1}</th><td>${esc(m._name)}</td><td class="c">${m.str.replace(/-/g, "").length}/${NOS().length}</td></tr>`).join("")}</tbody></table></div>` : `<p class="c6mut">아직 저장된 조원 판단이 없습니다.</p>`}
  <div class="c6row"><button class="c6btn sm" data-act="pullM" ${mem.length ? "" : "disabled"}>조원 판단 불러오기 (위원 칸 채우기)</button><span class="c6mut" id="c6paste-m"></span></div></div>`;
}
function groupObj(e) {
  return { v: 1, ds: dsKey(), team: S.team || "?", by: S.me || "", tgt: NOS().map(no => finalTgt(no) || "-").join(""),
    who: [0, 1, 2, 3].map(w => NOS().map(no => (S.tgt[no] || [])[w] || "-").join("")), cut: e.miss ? null : e.cut };
}
function groupOut(e) {
  const mine = recs("c6g", S.team)[0];
  return `<div class="c6card c6team-card"><h3>조 결과 제출 <small class="c6mut">${S.team ? esc(S.team) + "조" : "조가 없습니다"}</small></h3>
  <p>협의한 목표 성취수준, 위원별 판단, 추정분할점수를 강사 화면으로 보냅니다. 다시 누르면 새 내용으로 바뀝니다.</p>
  ${e.miss ? `<p class="c6bad">목표 성취수준을 모두 정해야 분할점수가 함께 들어갑니다.</p>` : ""}
  <div class="c6row"><button class="c6btn" data-act="sendG" ${S.team ? "" : "disabled"}>조 결과 제출</button><span class="c6mut" id="c6grp-m">${mine ? `제출됨 · ${esc(mine.by)} · ${mine._ts ? new Date(mine._ts).toLocaleTimeString("ko-KR", { hour: "2-digit", minute: "2-digit" }) : ""}` : "아직 제출하지 않았습니다"}</span></div></div>`;
}
function tGroups() {
  const G = recs("c6g"), nos = NOS(), items = D().items;
  const wrong = G.filter(g => g.ds !== dsKey());
  let body = "";
  if (G.length) {
    const sorted = [...G].sort((a, b) => (+a.team || 99) - (+b.team || 99));
    body += `<div class="c6card"><h3>조별 목표 성취수준 <small class="c6mut">한 문항에서 조끼리 두 단계 이상 차이 나면 붉게 표시 · 토의 거리</small></h3><div class="c6tblw"><table class="c6tbl sm"><thead><tr><th>번호</th><th>난이도</th><th>배점</th>${sorted.map(g => `<th>${esc(g.team)}조</th>`).join("")}<th>범위</th></tr></thead><tbody>
    ${items.map((it, k) => { const v = sorted.map(g => g.tgt[k]).filter(x => LV.includes(x)).map(x => LV.indexOf(x)); const sp = v.length ? Math.max(...v) - Math.min(...v) : 0;
      return `<tr class="${sp >= 2 ? "c6split" : ""}"><th>${esc(it.no)}</th><td class="c">${it.diff}</td><td class="c">${f1(it.pt)}</td>${sorted.map(g => { const L = g.tgt[k]; return `<td class="c">${LV.includes(L) ? `<span class="c6lv1" style="background:${COL[L]}">${L}</span>` : "–"}</td>`; }).join("")}<td class="c ${sp >= 2 ? "c6bad" : ""}">${v.length ? LV[Math.min(...v)] + "~" + LV[Math.max(...v)] : ""}</td></tr>`; }).join("")}
    </tbody></table></div></div>`;
    const withCut = sorted.filter(g => Array.isArray(g.cut));
    const dists = withCut.map(g => distWith(g.cut));
    body += `<div class="c6card"><h3>조별 추정분할점수와 성취도 분포</h3><div class="c6tblw"><table class="c6tbl sm"><thead><tr><th>조</th><th>A/B</th><th>B/C</th><th>C/D</th><th>D/E</th><th>E/미도달</th>${[...LV, "미도달"].map(L => `<th>${L}</th>`).join("")}</tr></thead><tbody>
    ${withCut.map((g, i) => `<tr><th>${esc(g.team)}조</th>${g.cut.map(x => `<td class="c"><b>${f2(x)}</b></td>`).join("")}${[...LV, "미도달"].map(L => `<td class="c">${dists[i][L]}</td>`).join("")}</tr>`).join("")}
    ${withCut.length > 1 ? `<tr class="sum"><th>평균</th>${[0, 1, 2, 3, 4].map(k => `<td class="c"><b>${f2(withCut.reduce((a, g) => a + g.cut[k], 0) / withCut.length)}</b></td>`).join("")}${[...LV, "미도달"].map(() => "<td></td>").join("")}</tr>` : ""}
    <tr><th>고정</th>${FIX.map(x => `<td class="c">${x}</td>`).join("")}${(() => { const d = distWith(FIX); return [...LV, "미도달"].map(L => `<td class="c">${d[L]}</td>`).join(""); })()}</tr></tbody></table></div>
    <p class="c6mut">성취도 분포는 이 화면의 정오표(${D().students.length}명)에 각 조의 분할점수를 적용한 인원입니다.</p></div>`;
  }
  return `<div class="c6card c6help"><b>강사용 · 조별 모아보기</b> 각 조가 '조 결과 제출'을 누르면 여기에 실시간으로 모입니다.
  <div class="c6row"><span class="c6mut">지금 ${G.length}개 조</span><button class="c6btn ghost" data-act="clearG" data-sure="한 번 더 누르면 과목6 조 결과와 위원 판단이 모두 지워집니다">과목6 기록 모두 지우기</button></div>
  ${wrong.length ? `<p class="c6bad">${wrong.map(g => esc(g.team) + "조").join(", ")}는 다른 시험 자료로 만든 결과입니다.</p>` : ""}</div>${body}`;
}
function distWith(cut) {
  const keep = S.mode; S.mode = "fixed"; const saved = FIX.slice(); FIX.splice(0, 5, ...cut); const a = analyze(); FIX.splice(0, 5, ...saved); S.mode = keep; return a.dist;
}
function tCut() {
  const e = estCuts();
  const blocks = ["선택형", "서답형"].map(t => {
    const { b, out } = rateTab(t), m = S.mat[t];
    const part = DF.reduce((a, d) => a.map((x, k) => x + (out[d][k].v == null ? 0 : b[d].tot * out[d][k].v / 100)), [0, 0, 0, 0, 0]);
    const lvlOK = DF.map(d => { const v = out[d].map(r => r.v); return v.some(x => x == null) ? "" : v.every((x, k) => k === 0 || v[k - 1] > x) ? "정상" : "수준 역전"; });
    const difOK = LV.map((K, k) => { const v = DF.map(d => out[d][k].v).filter(x => x != null); return v.length < 2 ? "" : v.every((x, j) => j === 0 || v[j - 1] >= x) ? "정상" : "난이도 역전"; });
    return `<div class="c6card"><h3>${t}</h3>
    <h4>1단계 · 난이도 × 목표 성취수준 배점합</h4><table class="c6tbl sm"><thead><tr><th>난이도</th><th>문항 수</th>${LV.map(L => `<th>${L} 문항</th>`).join("")}<th>배점합</th></tr></thead><tbody>${DF.map(d => `<tr><th>${d}</th><td class="c">${b[d].n}${b[d].miss ? ` <span class="c6bad">(${b[d].miss} 미정)</span>` : ""}</td>${LV.map(L => `<td class="c">${b[d][L] ? f1(b[d][L]) : ""}</td>`).join("")}<td class="c"><b>${f1(b[d].tot)}</b></td></tr>`).join("")}</tbody></table>
    <h4>2단계 · 최소 능력자 예상정답률 매트릭스 (%) <small class="c6mut">칸을 고칠 수 있습니다</small></h4><table class="c6tbl sm"><thead><tr><th>최소 능력자</th>${LV.map(L => `<th>${L} 문항</th>`).join("")}</tr></thead><tbody>${LV.map((K, k) => `<tr><th>${K}수준</th>${LV.map((L, j) => `<td class="c"><input class="c6num${j === k ? " own" : ""}" data-mat="${t}" data-k="${k}" data-j="${j}" value="${m[k][j]}" inputmode="decimal" aria-label="${t} ${K}수준 최소 능력자의 ${L} 문항 예상정답률"></td>`).join("")}</tr>`).join("")}</tbody></table>
    <h4>3단계 · 난이도별 최소 능력자 예상정답률 (%) <small class="c6mut">나이스에 넣는 값 · 고치면 굵게 표시</small></h4><table class="c6tbl sm"><thead><tr><th>난이도</th><th>배점합</th>${LV.map(L => `<th>${L}수준</th>`).join("")}<th>수준 점검</th></tr></thead><tbody>${DF.map((d, di) => `<tr><th>${d}</th><td class="c">${f1(b[d].tot)}</td>${out[d].map((r, k) => `<td class="c"><input class="c6num${r.ov ? " ov" : ""}" data-ovr="${t}" data-d="${d}" data-l="${LV[k]}" value="${r.v == null ? "" : f1(r.v)}" ${b[d].tot ? "" : "disabled"} aria-label="${t} ${d} ${LV[k]}수준 예상정답률"></td>`).join("")}<td class="c ${lvlOK[di] === "정상" ? "c6okc" : "c6bad"}">${lvlOK[di]}</td></tr>`).join("")}
    <tr><th>난이도 점검</th><td></td>${difOK.map(x => `<td class="c ${x === "정상" ? "c6okc" : "c6bad"}">${x}</td>`).join("")}<td></td></tr>
    <tr class="sum"><th>${t} 분할점수</th><td></td>${part.map(x => `<td class="c"><b>${f2(x)}</b></td>`).join("")}<td><button class="c6btn ghost sm" data-act="resetO" data-t="${t}">3단계 되돌리기</button></td></tr></tbody></table></div>`;
  }).join("");
  return `<div class="c6card c6help"><b>2교시 실습 · 추정분할점수</b> 분할점수 = 난이도별 (배점합 × 최소 능력자 예상정답률 ÷ 100)의 합. ① 문항 검토에서 정한 목표 성취수준으로 1단계가 채워집니다. ${e.miss ? `<p class="c6bad">목표 성취수준이 정해지지 않은 문항이 ${e.miss}개 있습니다. ① 문항 검토에서 먼저 정하세요.</p>` : ""}</div>
  ${blocks}
  <div class="c6card"><h3>종합 · 추정분할점수</h3><table class="c6tbl"><thead><tr><th>구분</th><th>A/B</th><th>B/C</th><th>C/D</th><th>D/E</th><th>E/미도달</th></tr></thead><tbody>
  <tr><th>추정분할점수 (점)</th>${e.cut.map(x => `<td class="c"><b>${e.miss ? "–" : f2(x)}</b></td>`).join("")}</tr>
  <tr><th>참고: 고정분할점수 (점)</th>${FIX.map(x => `<td class="c">${x}</td>`).join("")}</tr></tbody></table>
  <p class="c6mut">E수준 예상정답률을 지나치게 낮춰 E/미도달 분할점수를 낮게 잡지 않습니다. 결과는 교과협의(2라운드 이상)로 확정하고 나이스에 입력합니다. 출처: 경기도교육청 「추정분할점수 이렇게 산출해요(실전편)」</p>
  <div class="c6row"><button class="c6btn" data-act="useEst" ${e.miss ? "disabled" : ""}>이 추정분할점수로 결과 분석하기 →</button><button class="c6btn ghost" data-act="resetM">매트릭스 기본값으로</button></div></div>
  ${groupOut(e)}`;
}
function bars(dist, n) {
  return `<div class="c6dist">${[...LV, "미도달"].map(L => `<div class="c6dcol"><em>${dist[L]}명<br><small>${pct(dist[L] / n)}</small></em><i style="height:${Math.max(2, dist[L] / n * 220)}px;background:${COL[L]}"></i><b>${L}</b></div>`).join("")}</div>`;
}
function tResult() {
  const a = analyze(), e = estCuts();
  const other = (() => { const keep = S.mode; S.mode = keep === "est" ? "fixed" : "est"; const ok = S.mode === "fixed" || !e.miss; const r = ok ? analyze() : null; S.mode = keep; return r; })();
  const bans = [...new Set(a.st.map(s => s.ban))].sort((x, y) => x - y);
  const flag = x => { const f = []; if (x.p < 0.3) f.push("정답률 낮음"); if (x.p > 0.9) f.push("정답률 높음"); if (x.D < 0.2) f.push("변별도 낮음"); if (x.rpb < 0) f.push("음(-)의 상관"); if (x.opt[x.wrong] > x.opt[x.it.ans]) f.push(`오답 ${x.wrong}번이 정답보다 많음`); return f; };
  const stdAgg = {}; a.items.forEach(x => { const c = x.it.std; stdAgg[c] = stdAgg[c] || { pt: 0, got: 0, n: 0 }; stdAgg[c].pt += x.it.pt; stdAgg[c].got += x.p * x.it.pt; stdAgg[c].n++; });
  return `<div class="c6card c6help"><b>결과 분석</b> 지금 분할점수: <b>${S.mode === "est" && !e.miss ? "추정" : "고정"}</b> ${a.cut.map((x, k) => `${LV[k]} ${f2(x)}`).join(" · ")} ${S.mode === "est" && e.miss ? `<span class="c6bad">(목표 성취수준이 다 정해지지 않아 고정분할점수로 계산)</span>` : ""}</div>
  <div class="c6grid2"><div class="c6card"><h3>전체 성취도 분포</h3>${bars(a.dist, a.n)}<p class="c6mut">응시 ${a.n}명 · 평균 ${f1(a.mean)}점 · 표준편차 ${f1(a.sd)} · 선택형 신뢰도(KR-20) ${f2(a.kr20)}</p></div>
  <div class="c6card"><h3>${S.mode === "est" ? "고정" : "추정"}분할점수였다면</h3>${other ? bars(other.dist, other.n) + `<p class="c6mut">${other.cut.map((x, k) => `${LV[k]} ${f2(x)}`).join(" · ")}</p>` : `<p class="c6mut">① 문항 검토에서 목표 성취수준을 모두 정하면 추정분할점수 결과와 나란히 비교합니다.</p>`}</div></div>
  <div class="c6card"><h3>반별 성취도 분포</h3><div class="c6tblw"><table class="c6tbl sm"><thead><tr><th>반</th><th>인원</th><th>평균</th>${[...LV, "미도달"].map(L => `<th>${L}</th>`).join("")}</tr></thead><tbody>${bans.map(b => { const g = a.st.filter(s => s.ban === b); const m = g.reduce((x, s) => x + s.tot, 0) / g.length;
    return `<tr><th>${b}반</th><td class="c">${g.length}</td><td class="c">${f1(m)}</td>${[...LV, "미도달"].map(L => { const c = g.filter(s => s.lv === L).length; return `<td class="c"><span class="c6pill" style="--w:${c / g.length * 100}%;--c:${COL[L]}">${c}</span></td>`; }).join("")}</tr>`; }).join("")}</tbody></table></div></div>
  <div class="c6card"><h3>선택형 문항 분석</h3><p class="c6mut">변별도 = 상위 27% 정답률 − 하위 27% 정답률 · 상관 = 그 문항을 뺀 총점과의 상관 · 답지 비율의 진한 칸이 정답</p>
  <div class="c6tblw"><table class="c6tbl sm"><thead><tr><th>번호</th><th>난이도</th><th>목표</th><th>정답률</th><th>변별도</th><th>상관</th>${[1, 2, 3, 4, 5].map(o => `<th>${o}번</th>`).join("")}<th>무응답</th><th>살펴볼 점</th></tr></thead><tbody>
  ${a.items.map(x => { const f = flag(x); return `<tr><th><button class="c6lnk" data-pick="${esc(x.it.no)}">${esc(x.it.no)}</button></th><td class="c">${x.it.diff}</td><td class="c">${finalTgt(x.it.no) || "–"}</td><td class="c">${pct(x.p)}</td><td class="c ${x.D < 0.2 ? "c6bad" : ""}">${f2(x.D)}</td><td class="c ${x.rpb < 0.2 ? "c6bad" : ""}">${f2(x.rpb)}</td>${[1, 2, 3, 4, 5].map(o => `<td class="c ${o === x.it.ans ? "ans" : ""}">${pct(x.opt[o])}</td>`).join("")}<td class="c">${x.opt[0] ? pct(x.opt[0]) : ""}</td><td>${f.map(t => `<span class="c6tag">${t}</span>`).join("")}</td></tr>`; }).join("")}
  </tbody></table></div></div>
  <div class="c6card"><h3>성취수준별 정답률 <small class="c6mut">□ 표시가 목표 성취수준 · 목표 수준 학생의 정답률이 선택형 기준값(65%)과 얼마나 다른지 봅니다</small></h3><div class="c6tblw"><table class="c6tbl sm"><thead><tr><th>번호</th><th>목표</th>${[...LV, "미도달"].map(L => `<th>${L} (${a.dist[L]}명)</th>`).join("")}</tr></thead><tbody>
  ${a.items.map(x => { const T = finalTgt(x.it.no); return `<tr><th><button class="c6lnk" data-pick="${esc(x.it.no)}">${esc(x.it.no)}</button></th><td class="c">${T || "–"}</td>${[...LV, "미도달"].map(L => { const v = x.byLv[L]; return `<td class="c heat${T === L ? " tg" : ""}" style="--h:${v == null ? 0 : v}">${v == null ? "" : pct(v)}</td>`; }).join("")}</tr>`; }).join("")}
  </tbody></table></div></div>
  <div class="c6card"><h3>성취기준별 정답률 (선택형)</h3>${Object.entries(stdAgg).map(([c, v]) => `<div class="c6bar"><span>${c.replace("10통과2-", "")} · ${v.n}문항</span><b><i style="width:${v.got / v.pt * 100}%"></i></b><em>${pct(v.got / v.pt)}</em></div>`).join("")}<p class="c6mut">서답형은 문항별 점수가 정오표에 없어 합계만 반영했습니다. 서답형 평균 ${f1(a.st.reduce((x, s) => x + s.es, 0) / a.n)}점 / 30점</p></div>`;
}
function tDeep() {
  const a = analyze(), x = a.items.find(y => y.it.no === S.pick) || a.items[0]; const it = x.it; const T = finalTgt(it.no);
  const nt = S.note[it.no] || {};
  return `<div class="c6card c6help"><b>3교시 실습 · 문항 하나 깊이 읽기</b> 문항을 골라 성취수준별 정답률과 답지반응을 읽고, 해석과 다음 수업·평가에 반영할 점을 적습니다. 적은 내용은 이 브라우저에 저장됩니다.</div>
  <div class="c6row"><label>문항 <select class="c6sel big" id="c6pick">${a.items.map(y => `<option value="${esc(y.it.no)}"${y.it.no === it.no ? " selected" : ""}>${esc(y.it.no)}번 · ${esc(y.it.area)}</option>`).join("")}</select></label></div>
  <div class="c6grid2"><div class="c6card"><h3>${esc(it.no)}번 · ${esc(it.area)}</h3><p><span class="c6code">${esc(it.std)}</span> · ${it.diff} · ${f1(it.pt)}점 · 정답 ${it.ans} · 목표 성취수준 <b>${T || "미정"}</b></p>${it.q ? `<pre class="c6q">${esc(it.q)}</pre><small class="c6mut">수식·그림은 평가원안 원본을 보세요.</small>` : ""}${stdBox(it.std)}
  <p>정답률 <b>${pct(x.p)}</b> · 변별도 <b>${f2(x.D)}</b> · 상관 <b>${f2(x.rpb)}</b></p></div>
  <div class="c6card"><h3>성취수준별 답지반응</h3><table class="c6tbl sm"><thead><tr><th>수준</th>${[1, 2, 3, 4, 5].map(o => `<th>${o}번${o === it.ans ? " (정답)" : ""}</th>`).join("")}</tr></thead><tbody>${[...LV, "미도달"].map(L => `<tr class="${L === T ? "tgrow" : ""}"><th>${L} (${a.dist[L]})</th>${x.optLv[L].map((v, j) => `<td class="c heat${j + 1 === it.ans ? " ans" : ""}" style="--h:${v == null ? 0 : v}">${v == null ? "" : pct(v)}</td>`).join("")}</tr>`).join("")}</tbody></table>
  <p class="c6mut">목표 성취수준 줄이 강조됩니다. 그 줄의 정답률이 예상정답률(선택형 기본 65%)보다 많이 낮거나 높으면 난이도·목표 성취수준·답지를 다시 봅니다.</p></div></div>
  <div class="c6card"><h3>활동지</h3>
  ${[["see", "관찰: 눈에 띄는 점"], ["why", "해석: 왜 그랬을까? (매력적인 오답, 수준 간 차이)"], ["next", "다음 수업·평가에서 고칠 점"]].map(([k, l]) => `<label class="c6lab">${l}<textarea data-note="${k}" rows="3">${esc(nt[k] || "")}</textarea></label>`).join("")}</div>`;
}

/* ---------- 이벤트 ---------- */
function bind() {
  root.querySelectorAll("[data-tab]").forEach(b => b.onclick = () => { S.tab = +b.dataset.tab; save(); render(); root.scrollIntoView({ block: "start" }); });
  root.querySelectorAll("[data-mode]").forEach(b => b.onclick = () => { S.mode = b.dataset.mode; save(); render(); });
  root.querySelectorAll("select.c6sel[data-no]").forEach(s => s.onchange = () => { const t = S.tgt[s.dataset.no] = S.tgt[s.dataset.no] || ["", "", "", "", ""]; t[+s.dataset.w] = s.value; save(); if (+s.dataset.w === S.myw) pushMine(); render(); });
  root.querySelectorAll("[data-mat]").forEach(i => i.onchange = () => { const v = parseFloat(i.value); if (!isNaN(v)) S.mat[i.dataset.mat][+i.dataset.k][+i.dataset.j] = v; save(); render(); });
  root.querySelectorAll("[data-ovr]").forEach(i => i.onchange = () => { const o = S.ovr[i.dataset.ovr] = S.ovr[i.dataset.ovr] || {}; o[i.dataset.d] = o[i.dataset.d] || {}; if (i.value.trim() === "") delete o[i.dataset.d][i.dataset.l]; else o[i.dataset.d][i.dataset.l] = parseFloat(i.value); save(); render(); });
  root.querySelectorAll("[data-pick]").forEach(b => b.onclick = () => { S.pick = b.dataset.pick; S.tab = 4; save(); render(); });
  const pk = root.querySelector("#c6pick"); if (pk) pk.onchange = () => { S.pick = pk.value; save(); render(); };
  root.querySelectorAll("[data-note]").forEach(t => t.oninput = () => { const n = S.note[S.pick || D().items[0].no] = S.note[S.pick || D().items[0].no] || {}; n[t.dataset.note] = t.value; save(); });
  root.querySelectorAll("[data-act]").forEach(b => b.onclick = () => {
    if (b.dataset.sure && !b.classList.contains("armed")) { const t0 = b.textContent; b.classList.add("armed"); b.textContent = b.dataset.sure; setTimeout(() => { if (b.isConnected) { b.classList.remove("armed"); b.textContent = t0; } }, 4000); return; }
    act(b.dataset.act, b); });
  const up = root.querySelector("#c6up"); if (up) up.onchange = () => upload(up.files);
  root.querySelectorAll("[data-set]").forEach(el => el.onchange = () => { const k = el.dataset.set; S[k] = k === "myw" ? +el.value : el.value.replace(/[|\[\]]/g, "").trim(); save(); pushMine(); render(); });
}
function act(a, b) {
  if (a === "demo") { D().items.forEach(i => { const L = { 쉬움: "D", 보통: "C", 어려움: "B" }[i.diff]; S.tgt[i.no] = ["", "", "", "", L]; }); }
  if (a === "clearT") { S.tgt = {}; pushMine(); }
  if (a === "resetO") delete S.ovr[b.dataset.t];
  if (a === "resetM") { S.mat = JSON.parse(JSON.stringify(MAT0)); S.ovr = {}; }
  if (a === "useEst") { S.mode = "est"; S.tab = 3; }
  if (a === "pullM") {
    const mem = recs("c6w", S.team).filter(m => m.ds === dsKey()); let ok = 0;
    mem.forEach(m => { if (m.myw == null || !m.str || m.str.length !== NOS().length) return; NOS().forEach((no, k) => { const t = S.tgt[no] = S.tgt[no] || ["", "", "", "", ""]; t[m.myw] = m.str[k] === "-" ? "" : m.str[k]; }); ok++; });
    save(); render(); const m = root.querySelector("#c6paste-m"); if (m) m.textContent = `${ok}명 판단을 위원 칸에 채웠습니다`; return;
  }
  if (a === "sendG") {
    if (!window.STORE || !S.team) return;
    const m = root.querySelector("#c6grp-m"); if (m) m.textContent = "보내는 중…";
    STORE.save("c6g", "조", S.team, "", groupObj(estCuts())).then(r => { const mm = root.querySelector("#c6grp-m"); if (mm) mm.textContent = r === "shared" ? "제출했습니다 · 강사 화면에 모였습니다" : "공유 저장소에 연결되지 않아 이 기기에만 저장했습니다"; });
    return;
  }
  if (a === "clearG") { if (window.STORE) STORE.removeAll(r => r.pid === "c6g" || r.pid === "c6w").then(render); return; }
  if (a === "sample") { S.data = null; S.src = "sample"; S.tgt = {}; S.note = {}; S.pick = "16"; }
  save(); render();
}


/* ---------- 나이스 엑셀 읽기 ---------- */
function loadXLSX() { return window.XLSX ? Promise.resolve() : new Promise((ok, no) => { const s = document.createElement("script"); s.src = "https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js"; s.onload = ok; s.onerror = () => no(new Error("엑셀 읽기 도구를 불러오지 못했습니다.")); document.head.appendChild(s); }); }
async function upload(files) {
  const msg = root.querySelector("#c6msg"); msg.textContent = "읽는 중…";
  try {
    await loadXLSX();
    let info = null, oxo = null;
    for (const f of files) {
      const wb = XLSX.read(await f.arrayBuffer()); const rows = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { header: 1, defval: "" });
      const flat = rows.map(r => r.join("|")).join("\n");
      if (flat.includes("정오표") || flat.includes("반/번호")) oxo = rows; else if (flat.includes("문항") && flat.includes("성취기준")) info = rows;
    }
    if (!info || !oxo) throw new Error("문항정보표와 정오표를 함께 골라 주세요.");
    const items = parseInfo(info); const st = parseOxo(oxo, items);
    const title = (oxo.flat().find(v => /정기시험/.test(String(v))) || "올린 자료").toString().replace(/\s+/g, " ").trim();
    S.data = { title, items, students: st }; S.src = "upload"; S.tgt = {}; S.note = {}; S.pick = items[0].no; save(); render();
    root.querySelector("#c6msg").textContent = `읽었습니다: ${items.length}문항 · ${st.length}명`;
  } catch (e) { msg.textContent = e.message; }
}
function parseInfo(rows) {
  const items = []; let sec = "선택형", dcol = null, ptc = 6, anc = 7;
  rows.forEach(r => {
    const a = String(r[0]).trim();
    if (/서답형/.test(a)) sec = "서답형";
    if (r.includes("어려움") && r.includes("쉬움")) dcol = { 어려움: r.indexOf("어려움"), 보통: r.indexOf("보통"), 쉬움: r.indexOf("쉬움") };
    if (r.includes("배점")) { ptc = r.indexOf("배점"); anc = r.indexOf("정답") >= 0 ? r.indexOf("정답") : ptc + 1; }
    const sc = r.findIndex(v => /^\[\d{2}[가-힣0-9]+-\d{2}-\d{2}\]/.test(String(v)));
    if (/^\d+$/.test(a) && sc > 0 && dcol) {
      const m = String(r[sc]).match(/^\[(.+?)\]/); const diff = DF.find(d => String(r[dcol[d]]).trim() === "○") || "보통";
      items.push({ no: sec === "선택형" ? a : "서" + a, type: sec, area: String(r[1]).trim(), std: m[1], diff, pt: parseFloat(r[ptc]) || 0, ans: sec === "선택형" ? parseInt(r[anc]) || 0 : 0 });
    }
  });
  if (!items.length) throw new Error("문항정보표에서 문항을 찾지 못했습니다.");
  return items;
}
function parseOxo(rows, items) {
  const hi = rows.findIndex(r => r.some(v => String(v).includes("반/번호"))); if (hi < 0) throw new Error("정오표 머리글(반/번호)을 찾지 못했습니다.");
  const hdr = rows[hi]; const sel = items.filter(i => i.type === "선택형");
  const qc = sel.map(i => hdr.findIndex(v => String(v).trim() === i.no)); const esC = hdr.findIndex(v => String(v).includes("서답형점수"));
  const st = [];
  for (let i = hi + 1; i < rows.length; i++) {
    const r = rows[i]; const bn = r.find(v => /^\d+\s*\/\s*\d+$/.test(String(v).trim())); if (!bn) continue;
    const [b, n] = String(bn).split("/").map(x => parseInt(x));
    const resp = sel.map((it, k) => { const v = String(r[qc[k]]).trim(); return v === "." ? it.ans : /^[1-5]$/.test(v) ? +v : 0; }).join("");
    st.push([b, n, resp, esC >= 0 ? parseFloat(r[esC]) || 0 : 0]);
  }
  if (!st.length) throw new Error("정오표에서 학생 답을 찾지 못했습니다.");
  return st;
}

/* ---------- 스타일 ---------- */
const css = `
.c6{margin-top:6px}.c6 h3{font-size:18px;margin:0 0 10px}.c6 h4{font-size:14px;margin:16px 0 8px;color:var(--vi)}.c6 p{margin:6px 0}
.c6top{display:flex;justify-content:space-between;align-items:flex-end;gap:12px;flex-wrap:wrap;margin-bottom:12px}.c6top small{display:block;color:var(--mut);font-weight:700;font-size:12px}.c6top b{font-size:18px;display:block}.c6top span{color:var(--mut);font-size:13px}
.c6mode{display:flex;align-items:center;gap:6px;background:var(--side);padding:5px;border-radius:12px}.c6mode span{font-size:12px;color:var(--mut);padding:0 6px}.c6mode button{border:0;background:transparent;color:var(--ink);padding:8px 12px;border-radius:9px;font:inherit;font-size:14px;cursor:pointer;min-height:38px}.c6mode button.on{background:var(--vi);color:#fff;font-weight:700}
.c6tabs{display:flex;gap:6px;flex-wrap:wrap;border-bottom:1px solid var(--line);margin-bottom:14px;position:sticky;top:0;background:var(--bg);z-index:5;padding-top:6px}.c6tabs button{border:0;background:transparent;color:var(--mut);font:inherit;font-weight:700;padding:10px 14px;border-bottom:3px solid transparent;cursor:pointer;min-height:44px}.c6tabs button.on{color:var(--ink);border-color:var(--vi)}
.c6card{background:var(--side);border-radius:16px;padding:18px;margin-bottom:12px}.c6help{background:var(--vs)}
.c6grid2{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:12px}.c6grid3{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px}.c6grid2>.c6card,.c6grid3>.c6card{margin-bottom:0}.c6grid2,.c6grid3{margin-bottom:12px}
.c6btn{display:inline-flex;align-items:center;min-height:42px;padding:8px 16px;border-radius:10px;border:0;background:var(--vi);color:#fff;font:inherit;font-weight:700;text-decoration:none;cursor:pointer}.c6btn.ghost{background:var(--bg);color:var(--ink);border:1px solid var(--line)}.c6btn.sm{min-height:32px;padding:4px 10px;font-size:12px}.c6btn:disabled{opacity:.45;cursor:not-allowed}
.c6row{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:10px}.c6mut{color:var(--mut);font-size:13px}.c6ok,.c6okc{color:var(--A);font-weight:700}.c6bad{color:#D14343;font-weight:700}
.c6dl{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}.c6dl a{padding:8px 12px;border-radius:10px;background:var(--bg);border:1px solid var(--line);color:var(--ink);text-decoration:none;font-size:14px;font-weight:600}
.c6file{display:inline-flex;align-items:center;min-height:42px;padding:8px 16px;border-radius:10px;background:var(--ink);color:var(--bg);font-weight:700;cursor:pointer}.c6file input{position:absolute;opacity:0;width:1px;height:1px}.c6msg{margin-top:8px;font-size:14px;font-weight:600}
.c6ol{margin:0;padding-left:20px}.c6ol li{margin:6px 0}
.c6bar{display:grid;grid-template-columns:auto minmax(60px,1fr) 56px;gap:8px;align-items:center;margin:6px 0;font-size:13px}.c6bar>span{min-width:64px}.c6bar b{display:block;height:14px;border-radius:7px;background:var(--line);overflow:hidden}.c6bar i{height:14px;border-radius:7px;background:var(--vi);display:block}.c6bar em{font-style:normal;color:var(--mut);text-align:right}
.c6warn{margin:0;padding-left:18px;color:#D14343;font-size:14px}
.c6tblw{overflow-x:auto;border-radius:12px;border:1px solid var(--line);background:var(--bg)}.c6tbl{border-collapse:collapse;width:100%;font-size:14px}.c6tbl th,.c6tbl td{border-bottom:1px solid var(--line);padding:8px;vertical-align:top;text-align:left}.c6tbl thead th{background:var(--side);font-size:12px;color:var(--mut);position:sticky;top:0;white-space:nowrap}.c6tbl .c{text-align:center;vertical-align:middle}.c6tbl.sm{font-size:13px}.c6tbl.sm th,.c6tbl.sm td{padding:6px}.c6card>.c6tbl{background:var(--bg);border-radius:12px;overflow:hidden}
.c6tbl tr.sum th,.c6tbl tr.sum td{background:var(--vs)}
.c6code{font-size:12px;color:var(--vi);font-weight:700}
.c6tbl details{margin-top:4px}.c6tbl summary,.c6card summary{cursor:pointer;font-size:12px;color:var(--mut)}.c6tbl pre,.c6q{white-space:pre-wrap;font:inherit;font-size:13px;background:var(--side);padding:10px;border-radius:8px;margin:6px 0;max-width:620px}
.c6lv{border-collapse:collapse;font-size:12px;margin-top:4px;max-width:620px}.c6lv th{color:#fff;width:26px;text-align:center;border-radius:4px}.c6lv td{padding:3px 6px}
.c6sel{font:inherit;font-size:14px;padding:6px;border-radius:8px;border:1px solid var(--line);background:var(--bg);color:var(--ink);min-height:36px}.c6sel.has{border-color:var(--vi);font-weight:800}.c6sel.big{min-width:260px}
.c6num{width:64px;font:inherit;font-size:13px;padding:5px;border-radius:7px;border:1px solid var(--line);background:var(--bg);color:var(--ink);text-align:center}.c6num.own{background:#FFE3C2;color:#111318}.c6num.ov{font-weight:800;border-color:var(--vi)}
.c6dist{display:flex;align-items:flex-end;gap:10px;height:290px;padding-top:10px}.c6dcol{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:6px}.c6dcol i{width:100%;max-width:64px;border-radius:8px 8px 0 0;display:block}.c6dcol em{font-style:normal;font-size:13px;text-align:center;font-weight:700}.c6dcol em small{color:var(--mut);font-weight:500}.c6dcol b{font-size:14px}
.c6pill{display:inline-block;min-width:44px;padding:2px 6px;border-radius:6px;background:linear-gradient(90deg,var(--c) var(--w),transparent var(--w));border:1px solid var(--line);font-weight:700}
.c6tbl td.ans{background:color-mix(in srgb,var(--A) 22%,transparent);font-weight:800}
.c6tbl td.heat{background:color-mix(in srgb,var(--vi) calc(var(--h)*60%),transparent)}.c6tbl td.heat.ans{outline:2px solid var(--A);outline-offset:-2px}.c6tbl td.tg{outline:3px solid var(--ink);outline-offset:-3px;font-weight:800}.c6tbl tr.tgrow th{background:var(--li);color:#111318}
.c6tag{display:inline-block;font-size:11px;padding:2px 6px;border-radius:6px;background:#FDE2E2;color:#9B1C1C;margin:1px 2px;font-weight:700;white-space:nowrap}
.c6lnk{border:0;background:none;color:var(--vi);font:inherit;font-weight:800;cursor:pointer;text-decoration:underline;padding:0}
.c6lab{display:block;font-weight:700;font-size:14px;margin:10px 0}.c6lab textarea{display:block;width:100%;margin-top:6px;font:inherit;font-size:15px;padding:10px;border-radius:10px;border:1px solid var(--line);background:var(--bg);color:var(--ink)}
.c6team{color:var(--vi)}.c6tbl thead th.c6me{background:var(--li);color:#111318}.c6team-card{border:2px solid var(--vi)}.c6in{font:inherit;font-size:14px;padding:6px 8px;border-radius:8px;border:1px solid var(--line);background:var(--bg);color:var(--ink);min-height:36px;width:130px}
.c6btn.armed{background:#C0392B!important;color:#fff!important;border-color:#C0392B!important}
.c6code-box{display:block;width:100%;font:13px/1.4 ui-monospace,Menlo,Consolas,monospace;padding:8px;border-radius:10px;border:1px solid var(--line);background:var(--bg);color:var(--ink);margin:6px 0;word-break:break-all}
.c6row label{display:flex;align-items:center;gap:6px;font-size:14px;font-weight:700}.c6file.sm{min-height:42px}
.c6lv1{display:inline-block;width:26px;border-radius:6px;color:#fff;font-weight:800}.c6split th,.c6split td{background:color-mix(in srgb,#D14343 10%,transparent)}
@media(max-width:820px){.c6dist{height:240px}}
`;
window.renderC6 = function (el, o) {
  root = el; o = o || {};
  TEACH = !!o.teacher; if (!TEACH && S.tab === 5) S.tab = 0;
  if (o.team) S.team = String(o.team); if (o.me) S.me = String(o.me);
  if (o.tab != null && o.first) S.tab = o.tab;
  if (!document.getElementById("c6css")) { const s = document.createElement("style"); s.id = "c6css"; s.textContent = css; document.head.appendChild(s); }
  if (S.src !== "sample" && !S.data) S.src = "sample";
  render();
  if (window.STORE) { const off = STORE.on(() => { if (!el.isConnected || root !== el) return off();
    if (el.contains(document.activeElement) && document.activeElement.matches("input,textarea")) return;
    if (S.tab === 5 || S.tab === 1 || S.tab === 2) { const y = window.scrollY; render(); window.scrollTo(0, y); } }); }
};
})();
