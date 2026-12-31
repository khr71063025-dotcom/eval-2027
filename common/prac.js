/* 과목 1~8 실습 정의와 필드 */
(function(){
/* 과목 1~8 실습 정의 — 강의안 원문에서 가져온 자료 */
const STATIONS = [
  { n: 1, name: "학생평가의 이해 및 실제", short: "학생평가의\n이해 및 실제", h: 3, who: "김경탁" },
  { n: 2, name: "성취수준과 학생평가 설계", short: "성취수준과\n학생평가 설계", h: 3, who: "김형래" },
  { n: 3, name: "평가계획서 작성 및 점검", short: "평가계획서\n작성·점검", h: 2, who: "문금현" },
  { n: 4, name: "수행평가 과제 개발 및 피드백", short: "수행평가 과제\n개발·피드백", h: 4, who: "김형래" },
  { n: 5, name: "정기시험 평가 도구 개발 및 검토", short: "정기시험\n평가 도구", h: 3, who: "문금현" },
  { n: 6, name: "성취평가 결과분석 웹 앱", short: "평가 시행·\n결과 산출", h: 3, who: "이동훈" },
  { n: 7, name: "서·논술형 평가 개발 및 채점", short: "서·논술형\n개발·채점", h: 4, who: "안보은" },
  { n: 8, name: "성취평가 결과 분석 및 피드백", short: "결과 분석\n·피드백", h: 2, who: "김경탁" },
];

const PRINCIPLES = ["공정성", "객관성", "투명성", "신뢰도"];
const AUDIT = [
  { id: "a61", t: "지필평가 및 수행평가 이의신청이 접수되거나 문항 오류가 발견된 경우 교과협의회 검토, 학업성적관리위원회 심의 등의 절차를 통해 결과 처리하여야 함에도 교과협의회와 학업성적관리위원회 심의 없이 복수정답을 처리한 사실이 확인되었다" },
  { id: "a65", t: "고등학교는 평가계획 수립 시 교과목 특성상 수업활동과 연계한 수행평가만으로 평가가 필요한 경우 학업성적관리위원회 규정으로 정하거나 학업성적관리위원회 심의를 통해 실시하여야 함에도 2023학년도~2024학년도 수행평가만으로 평가를 실시한 과목에 대해 학업성적관리위원회 심의 없이 실시한 사실이 확인되었다." },
  { id: "a66", t: "고등학교는 수행평가 반영비율이 50% 이상인 경우에 한해 수행평가만으로 서술·논술형 평가를 실시할 수 있음에도 2024학년도 3학년 2학기 ‘확률과 통계’ 과목에서 수행평가 비율이 40%임에도 불구하고 수행평가만으로 서술·논술형 평가를 운영한 사실이 있다." },
  { id: "a68", t: "(학업성적관리위원회 회의록 작성 절차 미준수) 고등학교는 학업성적관리위원회 회의록 작성 후 위원들의 확인을 받아 보관하여야 함에도, 2022학년도 25회 전체, 2023학년도 18회 전체, 2024학년도 16회 전체의 학업성적관리위원회 후 위원들의 확인 없이 등록부로 대체하여 회의록을 보관한 사실이 확인되었다." },
  { id: "a72", t: "정규교육과정 외에 학생이 수행한 결과물에 대해 점수를 부여하는 과제형 수행평가는 실시하지 않는다고 되어 있음에도 2022학년도 ‘한국사’ 과목, 2024학년도 ‘체육’ 등 4개 과목, 총 5개 과목에서 과제형 수행평가를 실시한 사실이 확인되었다." },
  { id: "a73", t: "수행평가는 해당 과목의 성취기준에 기반하여 점수화가 가능한 영역의 점수만 반영해야 함에도, 2022학년도 ‘과학탐구실험’ 등 10개, 2023학년도 ‘음악’ 등 6개, 2024학년도 ‘과학탐구실험’ 등 4개, 2025학년도(1학기) ‘영어독해와 작문’ 포함, 총 21개 과목에서 수행평가의 채점 기준을 명확하게 확인할 수 없는 평가를 실시한 사실이 확인되었다." },
];

const CHECK27 = [
  "평가의 목적, 평가의 방향과 방침, 평가 유의사항 등을 작성하였는가?",
  "교수·학습 및 평가 운영 방법에 해당 과목의 성취기준을 모두 기재하였는가?",
  "정기시험과 수행평가를 모두 실시하고 있는가? (수행평가로만 실시하는 경우 해당 과목이 학업성적관리규정에 명시)",
  "정기시험 및 수행평가의 평가 영역·요소·방법·시기·횟수·반영 비율을 명시하였는가?",
  "정기시험 총 배점 및 수행평가 영역별 배점이 100점 만점으로 되어 있는가?",
  "수행평가의 반영 비율을 전체 평가의 30% 이상으로 하였는가?",
  "정기시험 및 수행평가에서 서술·논술형 평가 비율을 30% 이상으로 하였는가?",
  "국어·영어·수학·사회(역사 포함)/도덕·과학 교과(군)의 경우 서술·논술형 평가의 반영 비율을 전체 평가의 30% 이상으로 하였는가?",
  "국어·영어·수학·사회(역사 포함)/도덕·과학 교과(군)의 경우 정기시험에 서술·논술형 평가를 실시하고 있는가? (단, 수행평가 비율이 50% 이상인 경우 수행평가만으로 실시 가능)",
  "수행평가로 서술·논술형 평가를 실시하는 경우 해당 수행과제가 타당한가?",
  "정기시험을 1회만 실시하는 경우 수행평가 비율을 상향하여 다양한 수행평가를 실시하고 있는가?",
  "성취기준이 타당한가?",
  "측정하고자 하는 성취기준이 명확한가? ※ 여러 개의 성취기준을 제시하고 학생마다 다른 성취기준을 기준으로 평가하지 않아야 함",
  "수행과제 및 채점기준이 제시된 성취기준을 측정하기에 타당한가?",
  "일제식 수행평가는 없는가? (단, 영어과의 경우 관련된 성취기준을 근거로 영어듣기평가를 수행평가로 실시하는 것은 가능)",
  "과제형 수행평가는 없는가? (제출기한에 따라 점수를 차등 부여하는 평가는 과제형 수행평가로 간주)",
  "태도영역을 독립된 수행평가로 실시한 사례는 없는가? (성취기준의 인지적 영역에 대한 평가 없이 정의적 영역만을 평가하는 수행평가는 태도평가로 간주)",
  "모둠활동을 평가 시 학생 개개인의 노력 정도 및 성과에 대한 평가를 반영하였는가?",
  "수행평가 응시학생의 기본 점수를 부여한 경우 해당 내용이 학업성적관리규정에 명시되어 있는가? (미응시자에 대한 기본 점수 부여 불가)",
  "수행평가 미응시 학생에 대한 인정점 부여 방법을 작성하였는가?",
  "수행평가 점수 구조는 학생의 학업성취도를 측정하기에 타당한가? (계획단계에서 하위 수준 성취도가 나오지 않도록 계획된 평가 불가)",
  "성취기준별 성취수준, 영역별 성취수준, 학기 단위 성취수준을 진술하였는가?",
  "최소 성취수준 진술문(교육과정평가원 양식 권장)을 적절하게 작성하였는가?",
  "성취율 및 성취도(분할점수 산출방식 포함)를 작성하였는가? (정기시험과 수행평가를 구분하여 분할점수 산출방식을 제시하지 않음에 유의)",
  "동점자 처리 우선순위를 작성하였는가?",
  "이의신청 절차 및 기간을 작성하였는가?",
  "평가 결과분석 및 활용 방안을 작성하였는가?",
];

const S7_ITEMS = [
  { no: "1번", t: "물질 X의 전기 전도성 [4점]", code: "10통과1-02-04",
    ref: [["고려한 성취수준", "(1) 이온 결합과 공유 결합 구분 → D 수준 / (2) 이온 결합 화합물의 전기 전도성 설명 → B 수준 ※ C 수준은 전기 전도성이 \"다름을 말할 수\" 있는 정도, B 수준부터 \"설명\""],
          ["모범 답안", "(1) 이온 결합 물질 (2) 고체(결정) 상태에서는 이온이 자유롭게 이동할 수 없지만, 수용액 상태에서는 이온이 자유롭게 이동할 수 있기 때문이다."],
          ["부분 점수", "(1) 1점: 이온 결합 물질 (2) 3점: 수용액 상태와 결정 상태의 전기 전도성을 구분하여 설명 / 1점: 상태 구분 없이 \"이온 결합 물질이기 때문\"만 서술 ※ \"이온이 움직일 수 있다\" 등 인정"]] },
  { no: "2번", t: "피나투보 화산 [4점]", code: "10통과1-03-01",
    ref: [["고려한 성취수준", "(1) 권역들이 상호작용하는 예 → D 수준 / (2) 태양 복사 에너지 변화로 기후 변화를 설명 → C 수준"],
          ["모범 답안", "(1) 지권이 기권에 영향을 미친 상호작용이다. (2) 화산재는 태양 복사 에너지를 반사하여 지구에 유입되는 태양 복사 에너지 양을 줄어들게 한다. 그러므로 지구의 기온은 낮아진다."],
          ["부분 점수", "(1) 2점: 원인 권역과 영향을 받은 권역을 옳게 서술 / 1점: 권역은 옳으나 영향 관계가 없음 (예: \"지권과 기권의 상호작용\") (2) 2점: 태양 복사 에너지 변화와 기온 변화를 모두 서술 / 1점: 둘 중 1가지만 ※ \"화산 가스, 에어로졸\" 등도 인정 가능"]] },
  { no: "3번", t: "인공위성과 쇠구슬의 운동 [5점]", code: "10통과1-03-03",
    ref: [["고려한 성취수준", "(1)·(2) 모두 B 수준 ※ 성취수준 B의 \"가속도 비교\"를 학생이 답하기 쉬운 \"운동 방향과 속력의 변화\"로 풀어서 물음 (출제 자료 개발 방향)"],
          ["모범 답안", "(1) 인공위성은 운동 방향은 계속 변하고 있으나 속력은 일정하고, 쇠구슬은 운동 방향은 일정하나 속력은 점점 빨라진다. (2) 인공위성은 중력이 지구 중심 방향으로 작용하여 운동 방향과 수직이므로 속력은 일정하고 방향이 변한다. 쇠구슬은 운동 방향과 중력이 나란하므로 방향은 변하지 않고 속력이 빨라진다."],
          ["부분 점수", "(1) 2점: 방향과 속력의 차이를 모두 설명 / 1점: 둘 중 1개만 설명 (2) 3점: 두 물체 모두 중력 방향과 운동 방향을 관련지어 설명 / 2점: 한 물체만 / 1점: 중력의 방향만 언급"]] },
  { no: "4번", t: "식혜와 효소 [5점]", code: "10통과1-03-05",
    ref: [["고려한 성취수준", "출제 자료: 성취수준 A 학생이 해결할 수 있도록 구성 ((1) 효소의 개념, (2) 활성화 에너지 측면) ※ 같은 자료에서 \"성취율 90~100% 학생\"을 설명할 때는 B 수준 문장을 인용 → 자료 안의 서술이 어긋남"],
          ["모범 답안", "(1) ㉡: 효소 / 초기 반응 속도: 증가한다. (2) ⓐ: 활성화 에너지 / ㉠의 화학 반응에서 활성화 에너지가 감소한다."],
          ["부분 점수", "(1) 2점: 명칭과 반응 속도 증가 모두 / 1점: 둘 중 하나만 (2) 3점: 명칭과 활성화 에너지 감소 모두 / 2점: 명칭은 틀렸으나 감소를 서술 / 1점: 명칭만 맞고 변화는 틀림"]] },
];
const S7_GUIDE = {
  "발문": ["학생이 무엇을 어떻게 응답할지 명확하게 안내함.", "능력을 나타내는 명확한 반응 지시어를 사용함.", "평가 요소가 둘 이상일 경우 명확히 구분하여 안내함.", "평가 요소가 명확하게 표현되도록 간결히 작성함.", "정답에 포함될 핵심 단어를 발문에 그대로 넣지 않음.", "배점을 문장 끝에 명확하게 표시함."],
  "조건": ["답안의 내용과 형식 범위를 적절히 한정함.", "평가 요소와 조건을 유기적으로 연계함.", "조건에서 정답 전체나 일부가 암시되지 않음.", "정답 인정범위가 모호하지 않도록 필수 조건 모두 포함함."],
  "자료": ["자료와 발문을 명확히 구분하여 체계적으로 배치함.", "자료, 발문, 평가 요소가 상호 긴밀히 연관됨.", "불필요한 정보가 포함되지 않도록 함.", "자료가 신뢰성있고 정확함."],
};
const AI_CHECK = ["조건이 정답을 암시하지 않는가?", "채점기준이 유사 답안을 인정하는가?", "평가 요소가 적절한 수인가?", "교사가 직접 풀어 보았는가?", "출제 보안을 지켰는가?"];

const MATRIX0 = { A: [65, 80, 90, 95, 97.5], B: [50, 65, 80, 90, 95], C: [40, 50, 65, 80, 90], D: [35, 40, 50, 65, 80], E: [32.5, 35, 40, 50, 65] };
const ITEMS0 = [
  ["1번", 2, "쉬움", "E"], ["2번", 2, "쉬움", "E"], ["3번", 2, "쉬움", "B"], ["4번", 2, "쉬움", "E"], ["5번", 2, "쉬움", "C"],
  ["7번", 3.2, "쉬움", "A"], ["10번", 3, "쉬움", "B"], ["18번", 3, "쉬움", "C"], ["22번", 3, "쉬움", "B"],
  ["19번", 3.8, "어려움", "C"], ["20번", 3.8, "어려움", "D"], ["어려움 A 문항(묶음)", 11.8, "어려움", "A"],
];

const P = [];
const PBY = {};
const add = (o) => { P.push(o); PBY[o.id] = o; };
const MAPS = {};

/* 학생평가 연수 실습실 — 화면과 저장 */
const STDS = window.__STDS__;
const STD = Object.fromEntries(STDS.map(s => [s.code, s]));
const LV = ["A", "B", "C", "D", "E"];
const $ = (s, el = document) => el.querySelector(s);
const h = (tag, attrs = {}, ...kids) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === "class") e.className = v; else if (k === "html") e.innerHTML = v;
    else if (k.startsWith("on")) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v === true ? "" : v);
  }
  kids.flat().forEach(c => { if (c == null || c === false) return; e.append(c.nodeType ? c : document.createTextNode(String(c))); });
  return e;
};
const ap = (el, ...k) => el.append(...k.filter(x => x != null && x !== false));
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const fmt = (n, d = 1) => (Math.round(n * 10 ** d) / 10 ** d).toFixed(d);


/* ---- 저장소 (공유 DB · store.js) ---- */
const API = { list: async (pid) => STORE.list(r => r.pid === pid) };
let WHO = { name: "", group: "" };

/* ---------------- 필드 그리기 ---------------- */
const stdLevelsTable = (code, only, hi) => {
  const s = STD[code]; if (!s) return h("div", { class: "muted" }, "성취기준을 고르세요");
  return h("div", { class: "lvbox" },
    h("div", { class: "std" }, h("b", {}, `[${s.code}] `), s.std),
    h("table", { class: "lv" }, ...(only ? [only] : LV).map(l => h("tr", { class: hi === l ? "hi" : "" }, h("th", { class: "lv" + l }, l), h("td", {}, s.lv[l])))),
    h("div", { class: "src" }, "출처: 한국교육과정평가원 「2022 개정 교육과정에 따른 성취수준」(과학, 공통과목) · 원문 그대로"));
};

function stdPicker(val, onPick) {
  const subj = h("select", {}, ...["통합과학1", "통합과학2"].map(x => h("option", { value: x }, x)));
  const sel = h("select", { class: "grow" });
  const fill = () => { sel.innerHTML = ""; STDS.filter(s => s.subj === subj.value).forEach(s => sel.append(h("option", { value: s.code }, `[${s.code}] ${s.area} · ${s.std.slice(0, 38)}…`))); };
  const v = STD[val] ? val : STDS[0].code; subj.value = STD[v].subj; fill(); sel.value = v;
  subj.onchange = () => { fill(); onPick(sel.value); }; sel.onchange = () => onPick(sel.value);
  return h("div", { class: "row" }, subj, sel);
}

function renderField(f, val, set, ctx) {
  const wrap = h("div", { class: "field f-" + f.type });
  if (f.label && f.type !== "note") ap(wrap, h("div", { class: "flabel" }, f.label));
  const T = f.type;
  if (T === "note") { ap(wrap, f.plain ? h("div", { html: f.html }) : h("div", { class: "note", html: f.html })); return wrap; }
  // 위에서 고른 값에 따라 보여 주는 글 (예: 고른 문항의 원문)
  if (T === "showmap") { const sv = ctx.data[f.fromField]; ap(wrap, sv && f.map[sv] ? h("div", { class: "itembox", html: f.map[sv] }) : h("div", { class: "muted" }, f.empty || "위에서 먼저 고르세요")); return wrap; }
  if (T === "text") { const i = h("input", { value: val || "", placeholder: f.ph || "" }); i.oninput = () => set(i.value); ap(wrap, i); return wrap; }
  if (T === "textarea") {
    const t = h("textarea", { rows: f.rows || 3, placeholder: f.ph || "" }); t.value = val || "";
    const cnt = f.counter ? h("div", { class: "counter" }) : null;
    const upd = () => { if (cnt) { const n = t.value.length; cnt.textContent = `${n}자 / ${f.counter}자 안팎`; cnt.classList.toggle("over", n > f.counter * 1.25); } };
    t.oninput = () => { set(t.value); upd(); }; upd(); ap(wrap, t); if (cnt) ap(wrap, cnt); return wrap;
  }
  if (T === "choice") {
    const opts = f.opts.map(o => (typeof o === "string" ? { v: o, l: o } : o));
    const cur = f.multi ? new Set(val || []) : val;
    const box = h("div", { class: f.cards ? "cards" : "chips" });
    opts.forEach(o => {
      const on = f.multi ? cur.has(o.v) : cur === o.v;
      const b = h(f.cards ? "div" : "button", { class: (f.cards ? "ccard" : "chip") + (on ? " on" : ""), type: "button", onclick: () => {
        if (f.multi) { cur.has(o.v) ? cur.delete(o.v) : cur.add(o.v); set([...cur]); } else set(o.v);
        ctx.rerender();
      } }, f.cards ? [h("b", {}, o.l), h("div", {}, o.d)] : o.l);
      box.append(b);
    });
    ap(wrap, box); return wrap;
  }
  if (T === "grid") {
    const v = val || {};
    const tb = h("table", { class: "grid" }, h("tr", {}, h("th", {}, ""), ...f.opts.map(o => h("th", { class: "c" }, o)), f.memo ? h("th", {}, "메모") : null));
    f.rows.forEach((r, i) => {
      const tr = h("tr", {}, h("td", { class: "q" }, f.num ? h("span", { class: "num" }, i + 1) : null, r));
      f.opts.forEach(o => tr.append(h("td", { class: "c" }, h("button", { type: "button", class: "dot" + (v[i] === o ? " on" : ""), onclick: () => { v[i] = v[i] === o ? undefined : o; set({ ...v }); ctx.rerender(); } }, o))));
      if (f.memo) { const m = h("input", { value: v["m" + i] || "" }); m.oninput = () => { v["m" + i] = m.value; set({ ...v }); }; tr.append(h("td", {}, m)); }
      tb.append(tr);
    });
    ap(wrap, h("div", { class: "scroll" }, tb)); return wrap;
  }
  if (T === "table") {
    const v = val || f.rows.map(() => f.cols.map(() => ""));
    const tb = h("table", { class: "tbl" }, h("tr", {}, h("th", {}, ""), ...f.cols.map(c => h("th", { style: c.w ? `width:${c.w}px` : "" }, c.h))));
    f.rows.forEach((r, i) => {
      const tr = h("tr", {}, h("th", { class: "rh " + (LV.includes(r) ? "lv" + r : "") }, r));
      f.cols.forEach((c, j) => {
        const inp = c.type === "textarea" ? h("textarea", { rows: 2 }) : h("input", {});
        inp.value = (v[i] && v[i][j]) || ""; inp.oninput = () => { v[i] = v[i] || []; v[i][j] = inp.value; set(v.map(x => [...(x || [])])); };
        tr.append(h("td", {}, inp));
      });
      tb.append(tr);
    });
    ap(wrap, h("div", { class: "scroll" }, tb)); return wrap;
  }
  if (T === "std") {
    const code = val || f.def || "10통과1-03-04";
    if (!val) set(code, true);
    ap(wrap, stdPicker(code, (c) => { set(c); ctx.rerender(); }), h("details", { open: true }, h("summary", {}, "성취기준별 성취수준 A~E 보기"), stdLevelsTable(code)));
    return wrap;
  }
  if (T === "stdlevels") {
    if (f.codes) {
      ap(wrap, h("table", { class: "lv" }, ...f.codes.map(c => h("tr", {}, h("th", { class: "code" }, c.replace("10통과1-", "")), h("td", {}, STD[c]?.lv[f.lv] || "")))),
        h("div", { class: "src" }, `${f.lv} 수준 · 출처: 한국교육과정평가원 「2022 개정 교육과정에 따른 성취수준」 · 원문 그대로`));
    } else {
      const sv = ctx.data[f.fromField]; const code = f.map ? f.map[sv] : sv;
      ap(wrap, code ? stdLevelsTable(code) : h("div", { class: "muted" }, "위에서 먼저 고르세요"));
    }
    return wrap;
  }
  if (T === "group") {
    const v = val || {};
    const inner = h("div", { class: "groupbox" });
    f.fields.forEach(sf => inner.append(renderField(sf, v[sf.k], (x) => { v[sf.k] = x; set({ ...v }); }, ctx)));
    ap(wrap, inner); return wrap;
  }
  if (T === "peer") {
    const v = val || {};
    const sel = h("select", {}, h("option", { value: "" }, "점검할 조 고르기"));
    const show = h("div", { class: "peerbox muted" }, "옆 조의 실습 1 결과를 불러옵니다");
    API.list(f.from).then(rs => {
      rs.filter(r => r.mode === "조" && r.group !== WHO.group).forEach(r => sel.append(h("option", { value: r.group }, `${r.group}조`)));
      sel.value = v.group || "";
      const paint = () => { const r = rs.find(x => x.mode === "조" && x.group === sel.value); show.textContent = r ? (JSON.parse(r.data)[f.show] || "(비어 있음)") : "옆 조의 실습 1 결과를 불러옵니다"; show.classList.toggle("muted", !r); };
      sel.onchange = () => { const r = rs.find(x => x.mode === "조" && x.group === sel.value); set({ group: sel.value, text: r ? JSON.parse(r.data)[f.show] : "" }); paint(); };
      paint();
    });
    ap(wrap, sel, show); return wrap;
  }
  if (T === "blueprint") {
    const v = val || {};
    const tb = h("table", { class: "tbl bp" }, h("tr", {}, h("th", {}, "성취기준"), h("th", {}, "A 수준 (평가원 원문)"), h("th", {}, "A 핵심 행동(동사)"), h("th", { class: "c" }, "정기시험"), h("th", { class: "c" }, "수행평가")));
    f.codes.forEach(c => {
      const r = v[c] || {};
      const verb = h("input", { value: r.verb || "" }); verb.oninput = () => { v[c] = { ...r, verb: verb.value }; r.verb = verb.value; set({ ...v }); };
      const pick = (k) => { const s = h("select", {}, ...["", "●", "○"].map(o => h("option", { value: o }, o || "–"))); s.value = r[k] || ""; s.onchange = () => { r[k] = s.value; v[c] = { ...r }; set({ ...v }); }; return s; };
      tb.append(h("tr", {}, h("th", { class: "code" }, c.replace("10통과1-", "")), h("td", { class: "small" }, STD[c].lv.A), h("td", {}, verb), h("td", { class: "c" }, pick("exam")), h("td", { class: "c" }, pick("perf"))));
    });
    ap(wrap, h("div", { class: "scroll" }, tb), h("div", { class: "src" }, "A 수준 출처: 한국교육과정평가원 「2022 개정 교육과정에 따른 성취수준」 · 원문 그대로"));
    return wrap;
  }
  if (T === "cutcalc") {
    const ITEMS = [["장치 설계", 25], ["시험·개선", 25], ["원리 설명", 30], ["공유·적용", 20]];
    const L6 = ["A최대", "A최소", "B", "C", "D", "E"], PC = [1, 0.9, 0.8, 0.7, 0.6, 0.4];
    const sc = (b, k) => Math.round(b * PC[k] * 10) / 10;
    const FIX = { A: [1, 2, 1, 2], C: [3, 4, 3, 3], E: [4, 5, 5, 5] }; // 칸 번호 (0=A최대)
    // 달걀을 지켜라 채점표 (과목 4 슬라이드 24·25쪽) · [짧은 말, 기술어]
    const RUB = [
      [["두 방법을 함께 설계, 이유를 충격량·운동량으로", "충돌 시간을 늘리는 방법과 힘을 나누는 방법을 함께 정해 설계안을 그리고, 재료·구조를 고른 이유를 충격량과 운동량의 관계로 씀"],
       ["한 방법 설계, 이유를 충격량과 연결", "충돌 시간을 늘리거나 힘을 나누는 방법을 정해 설계안을 그리고, 재료·구조를 고른 이유를 충격량과 연결해 씀"],
       ["충격 줄이는 방법 설계, 재료 고른 이유", "충격을 줄이는 방법을 정해 설계안을 그리고 재료를 고른 이유를 씀"],
       ["설계안을 그리고 재료·구조를 정함", "설계안을 그림으로 그리고 재료와 구조를 정함"],
       ["예시를 참고해 설계안·재료를 정함", "안내된 예시를 참고해 설계안을 그리고 재료를 정함"],
       ["예시 설계를 따라 그림", "안내된 예시 설계를 따라 그림"]],
      [["고쳐 다시 시험하고 두 결과를 비교", "같은 높이·조건에서 시험하고 결과를 근거로 설계를 고쳐 다시 시험한 뒤, 두 결과를 비교해 개선 효과를 씀"],
       ["결과를 근거로 고쳐 다시 시험", "같은 높이·조건에서 시험하고, 결과를 근거로 설계를 고쳐 다시 시험함"],
       ["시험·기록하고 고칠 점을 찾음", "같은 높이·조건에서 시험하고 결과(실패 포함)를 기록한 뒤 고칠 점을 찾음"],
       ["같은 조건에서 시험하고 기록", "같은 높이·조건에서 시험하고 결과(실패 포함)를 기록함"],
       ["시험해 보고 기록", "시험해 보고 결과를 기록함"],
       ["도움 받아 시험, 결과 일부 기록", "도움을 받아 시험하고 결과 일부를 기록함"]],
      [["충격량=운동량 변화로 결과와 연결, 조건 바꿔 예측", "충격량이 운동량의 변화와 같음을 써서 충돌 시간과 평균 힘의 관계를 자신이 만든 장치의 시험 결과(실패 포함)와 연결해 설명하고, 낙하 높이·재료를 바꿀 때 평균 힘이 어떻게 달라질지 예측함"],
       ["충격량=운동량 변화, 평균 힘 감소를 결과와 연결", "충격량이 운동량의 변화와 같음을 써서, 충돌 시간이 늘면 평균 힘이 줄어듦을 자신이 만든 장치의 시험 결과(실패 포함)와 연결해 설명함"],
       ["충격량·운동량 변화 관계로 원리 설명", "충격량과 운동량 변화의 관계로 자신이 만든 장치가 달걀을 보호하는 원리를 설명함"],
       ["충돌 시간↑ 충격↓를 구조와 연결해 말함", "충돌 시간이 길수록 충격이 줄어든다는 것을 장치 구조와 연결해 말함"],
       ["용어를 바르게 써서 원리를 말함", "'충격량', '운동량'을 바르게 써서 장치의 원리를 말함"],
       ["깨졌는지·과학 원리가 쓰였다만 말함", "달걀이 깨졌는지와 '과학 원리가 쓰였다'는 것만 말함"]],
      [["대책을 새로 고안·발표, 의견으로 보완", "시험 결과를 근거로 생활 속 안전사고 예방 대책이나 장치를 새로 고안해 제안하고, 발표로 공유한 뒤 다른 모둠의 의견으로 보완함"],
       ["대책을 제안하고 발표로 공유", "시험 결과를 근거로 생활 속 안전사고 예방 대책이나 장치를 제안하고 발표로 공유함"],
       ["안전장치 원리를 충격량·운동량으로 설명", "에어백·헬멧 등 안전장치에 쓰인 원리를 충격량과 운동량으로 설명함"],
       ["적용 사례를 조사해 발표", "안전장치나 스포츠에 충격량과 운동량의 관계가 적용된 사례를 조사해 발표함"],
       ["같은 원리를 쓰는 예를 듦", "같은 원리를 쓰는 안전장치나 스포츠 예를 듦"],
       ["과학 원리가 쓰인다는 것만 말함", "안전장치나 스포츠에 과학 원리가 쓰인다는 것만 말함"]],
    ];
    const v = val || { B: [null, null, null, null], D: [null, null, null, null] };
    const sum = (a) => a.every(x => x != null && x !== "") ? Math.round(a.reduce((s2, x, j) => s2 + sc(ITEMS[j][1], Number(x)), 0) * 10) / 10 : null;
    // ① 채점표 (접어 보기)
    const rt = h("table", { class: "tbl rub" }, h("tr", {}, h("th", {}, "칸"), ...ITEMS.map(([n, m]) => h("th", {}, `${n} (${m})`))));
    L6.forEach((L, k) => rt.append(h("tr", {}, h("th", { class: "rh lv" + L[0] }, `${L} ${Math.round(PC[k] * 100)}%`),
      ...ITEMS.map(([n, m], j) => h("td", {}, h("b", {}, sc(m, k) + "점 "), RUB[j][k][1])))));
    const rub = h("details", { class: "rubbox", open: true }, h("summary", {}, "채점표 보기 · 달걀을 지켜라 (100점, 슬라이드 24·25쪽)"), h("div", { class: "scroll" }, rt));
    // ② 칸 고르기
    const tb = h("table", { class: "tbl calc" }, h("tr", {}, h("th", {}, "띠"), ...ITEMS.map(([n, m]) => h("th", { class: "c" }, `${n} (${m})`)), h("th", { class: "c" }, "합계 (100)")));
    LV.forEach(l => {
      const tr = h("tr", { class: FIX[l] ? "fixed" : "edit" }, h("th", { class: "rh lv" + l }, l, h("div", { class: "rsub" }, FIX[l] ? "강의 값" : "직접 고르기")));
      if (FIX[l]) { FIX[l].forEach((k, j) => tr.append(h("td", { class: "c" }, h("div", {}, `${sc(ITEMS[j][1], k)} ${L6[k]}`), h("div", { class: "cdesc" }, RUB[j][k][0])))); tr.append(h("td", { class: "c b" }, sum(FIX[l]))); }
      else {
        ITEMS.forEach(([n, m], j) => {
          const sl = h("select", { "aria-label": `${l} 학생 · ${n}` }, h("option", { value: "" }, "칸 고르기"), ...L6.map((L, k) => h("option", { value: String(k) }, `${L} ${sc(m, k)} · ${RUB[j][k][0]}`)));
          sl.value = v[l][j] ?? "";
          sl.onchange = () => { v[l][j] = sl.value === "" ? null : Number(sl.value); set({ B: [...v.B], D: [...v.D], sumB: sum(v.B), sumD: sum(v.D) }); ctx.rerender(); };
          const k = v[l][j];
          tr.append(h("td", { class: "c" }, sl, k != null && k !== "" ? h("div", { class: "cdesc on" }, RUB[j][k][1]) : null));
        });
        const t = sum(v[l]); tr.append(h("td", { class: "c b big" }, t == null ? "–" : t));
      }
      tb.append(tr);
    });
    const sB = sum(v.B), sD = sum(v.D);
    const cuts = { A: sum(FIX.A), B: sB, C: sum(FIX.C), D: sD, E: sum(FIX.E) }, fixed = { A: 90, B: 80, C: 70, D: 60, E: 40 };
    const ok = sB != null && sD != null && cuts.A > sB && sB > cuts.C && cuts.C > sD && sD > cuts.E;
    const cmp = h("table", { class: "tbl" }, h("tr", {}, h("th", {}, ""), ...LV.map(l => h("th", { class: "c lv" + l }, l))),
      h("tr", {}, h("th", {}, "우리 맞춤선"), ...LV.map(l => h("td", { class: "c b" }, cuts[l] ?? "–"))),
      h("tr", {}, h("th", {}, "고정선 (100점)"), ...LV.map(l => h("td", { class: "c" }, fixed[l]))));
    ap(wrap, rub,
      h("div", { class: "note" }, "위에 쓴 B·D 학생 한 문장을 보며, 그 학생이 항목마다 채점표의 어느 칸에 해당할지 고릅니다. 고른 칸의 기술어가 아래에 나오니 학생 모습과 맞는지 확인하세요. A·C·E 줄은 강의(45·46쪽)에서 함께 매긴 값입니다."),
      h("div", { class: "scroll" }, tb), h("div", { class: "note" }, "칸 점수 = 항목 배점 × 기준 성취율 (A최대 100 · A최소 90 · B 80 · C 70 · D 60 · E 40%). 모든 항목이 B칸이면 정확히 80점입니다."),
      h("div", { class: "flabel" }, "우리 조의 선"), h("div", { class: "scroll" }, cmp),
      sB != null && sD != null ? h("div", { class: "note " + (ok ? "good" : "warn") }, ok ? "선이 A > B > C > D > E 순서로 잘 놓였습니다. 조마다 값이 조금씩 다를 거예요. 그래서 협의가 필요합니다." : `선의 순서를 확인하세요: A(${cuts.A}) > B > C(${cuts.C}) > D > E(${cuts.E})`) : null);
    return wrap;
  }
  if (T === "matrix") {
    const v = val || { items: ITEMS0.map(r => [...r]), mx: JSON.parse(JSON.stringify(MATRIX0)) };
    const DIF = ["쉬움", "보통", "어려움"];
    const calc = () => {
      const cut = {}; const cell = {};
      LV.forEach(L => { cut[L] = v.items.reduce((s, it) => s + (Number(it[1]) || 0) * (Number(v.mx[L][LV.indexOf(it[3])]) || 0) / 100, 0); });
      DIF.forEach(d => { const its = v.items.filter(it => it[2] === d); const tot = its.reduce((s, it) => s + (Number(it[1]) || 0), 0); cell[d] = { tot }; LV.forEach(L => { cell[d][L] = tot ? its.reduce((s, it) => s + v.mx[L][LV.indexOf(it[3])] * (Number(it[1]) || 0) / tot, 0) : null; }); });
      return { cut, cell, total: v.items.reduce((s, it) => s + (Number(it[1]) || 0), 0) };
    };
    const push = (quiet) => { const c = calc(); set({ items: v.items.map(r => [...r]), mx: v.mx, cut: c.cut, total: c.total }, quiet); };
    const it = h("table", { class: "tbl" }, h("tr", {}, h("th", {}, "문항"), h("th", {}, "배점"), h("th", {}, "난이도"), h("th", {}, "목표 성취수준"), h("th", {}, "")));
    v.items.forEach((r, i) => {
      const a = h("input", { value: r[0] }), b = h("input", { value: r[1], type: "number", step: "0.1", style: "width:80px" });
      const c = h("select", {}, ...DIF.map(x => h("option", {}, x))), d = h("select", {}, ...LV.map(x => h("option", {}, x)));
      c.value = r[2]; d.value = r[3];
      a.oninput = () => { r[0] = a.value; push(); }; b.oninput = () => { r[1] = b.value; push(); ctx.rerenderSoft(); };
      c.onchange = () => { r[2] = c.value; push(); ctx.rerender(); }; d.onchange = () => { r[3] = d.value; push(); ctx.rerender(); };
      it.append(h("tr", {}, h("td", {}, a), h("td", {}, b), h("td", {}, c), h("td", {}, d), h("td", {}, h("button", { type: "button", class: "x", onclick: () => { v.items.splice(i, 1); push(); ctx.rerender(); } }, "✕"))));
    });
    const addb = h("button", { type: "button", class: "btn ghost", onclick: () => { v.items.push([`${v.items.length + 1}번`, 3, "보통", "C"]); push(); ctx.rerender(); } }, "+ 문항 추가");
    const mt = h("table", { class: "tbl" }, h("tr", {}, h("th", {}, "최소 능력자"), ...LV.map(l => h("th", { class: "c" }, `${l} 문항`))));
    LV.forEach(L => { const tr = h("tr", {}, h("th", { class: "rh lv" + L }, `${L}수준`)); LV.forEach((_, j) => { const inp = h("input", { value: v.mx[L][j], type: "number", step: "0.5", class: L === LV[j] ? "self" : "" }); inp.oninput = () => { v.mx[L][j] = Number(inp.value); push(); ctx.rerenderSoft(); }; tr.append(h("td", { class: "c" }, inp)); }); mt.append(tr); });
    const c = calc();
    const ct = h("table", { class: "tbl" }, h("tr", {}, h("th", {}, "난이도 (배점합)"), ...LV.map(l => h("th", { class: "c" }, `${l}수준`))));
    DIF.forEach(d => ct.append(h("tr", {}, h("th", {}, `${d} (${fmt(c.cell[d].tot)})`), ...LV.map(L => h("td", { class: "c" }, c.cell[d][L] == null ? "–" : fmt(c.cell[d][L]) + "%")))));
    const names = { A: "A/B", B: "B/C", C: "C/D", D: "D/E", E: "E/미도달" };
    const fin = h("table", { class: "tbl" }, h("tr", {}, ...LV.map(l => h("th", { class: "c" }, names[l]))), h("tr", {}, ...LV.map(l => h("td", { class: "c b big" }, fmt(c.cut[l], 2)))));
    ap(wrap, h("div", { class: "flabel" }, "① 문항별 배점·난이도·목표 성취수준"), h("div", { class: "scroll" }, it), addb,
      h("div", { class: "flabel" }, "② 최소 능력자 예상정답률 매트릭스 (%) · 자기 수준 문항 65%"), h("div", { class: "scroll" }, mt),
      h("div", { class: "src" }, "출발점 = 자기 수준 문항 65% · 문항의 목표 성취수준이 높으면 낮게, 낮으면 높게 · 출처: 한국교육과정평가원(2024), 「성취평가에 따른 평가도구 예시 - 과학」 5쪽 · 경기도교육청, 「추정분할점수 이렇게 산출해요(실전편)」"),
      h("div", { class: "flabel" }, "③ 15칸 예상정답률 (난이도 묶음 안)"), h("div", { class: "scroll" }, ct),
      h("div", { class: "flabel" }, `④ 분할점수 (선택형 ${fmt(c.total)}점 중)`), h("div", { class: "scroll" }, fin),
      h("div", { class: "note" }, "목표 성취수준이 같으면 난이도만 바꿔도 15칸은 달라지지만 최종 분할점수는 그대로입니다. 난이도를 바꿔 확인해 보세요."));
    if (!val) push(true);
    return wrap;
  }
  if (T === "prompt") {
    const v = val || { step: 0, el: "", topic: "" };
    const STEPS = ["① 평가요소 추출", "② 실생활 소재 찾기", "③ 문항 초안 만들기", "④ 예시 답안·채점기준", "⑤ 반별 동형 문항 (유출 대비)"];
    const s = STD[ctx.data.std] || STD["10통과1-02-03"];
    const head = `다음은 2022 개정 교육과정 ${s.subj} 성취기준과 성취기준별 성취수준(한국교육과정평가원)이다.\n[성취기준] [${s.code}] ${s.std}\n[성취수준]\n` + LV.map(l => `${l}: ${s.lv[l]}`).join("\n") + "\n\n";
    const bodies = [
      "이 성취기준으로 고등학교 서·논술형 문항을 개발하려고 한다. 성취수준 A~E를 구분할 수 있는 핵심 평가요소를 4가지 이내로 추출해 표로 정리해 줘. 열: 구분, 평가요소, 세부 평가 내용(학생의 수행 행동), 관련 성취수준.",
      `평가요소 [${v.el || "평가요소를 적으세요"}]가 자연스럽게 드러나는 실생활 소재를 3가지 제안해 줘. 표 열: 소재, 학생이 마주치는 장면, 연결되는 평가요소, 성취수준. 소재마다 다음을 점검해 줘: ① 학생이 실제로 보거나 겪은 장면인가? ② 개념을 써야만 설명할 수 있는가? ③ 상반된 요구나 궁금증이 들어 있는가?`,
      `평가요소 [${v.el || "평가요소 2개"}]와 소재 [${v.topic || "소재"}]로 서·논술형 문항 1개를 만들어 줘. 구성: 해석이 필요한 자료(표·그래프·모식도), 소문항 (1)·(2)로 구분한 발문(반응 지시어, 문장 끝 배점), 내용 조건과 형식 조건. 지킬 것: 정답에 포함될 핵심 단어를 발문에 넣지 않기, 조건에서 정답을 암시하지 않기, ㉠·㉡ 표시로 자료와 발문을 연결하기.`,
      "위 문항의 예시 답안과 채점기준표를 만들어 줘. 소문항별 배점과 부분 점수, 정답으로 인정할 유사 표현을 구체적으로 적고, 성취수준 A~E별 수행 특성을 질적으로 구분해 함께 제시해 줘.",
      "반별로 시험 시간이 달라도 불이익이 없도록, 평가요소와 채점기준은 그대로 두고 자료의 수치·조합만 바꾼 동형 문항 2개를 만들어 줘. 자료 해석형, 가상의 대상·조건(원소 A, B, C 등), 반론·오류 수정형 중 알맞은 방식을 써 줘.",
    ];
    const tabs = h("div", { class: "chips" }, ...STEPS.map((t, i) => h("button", { type: "button", class: "chip" + (v.step === i ? " on" : ""), onclick: () => { v.step = i; set({ ...v }); ctx.rerender(); } }, t)));
    const el = h("input", { value: v.el, placeholder: "평가요소 (②·③에 들어감)" }); el.oninput = () => { v.el = el.value; set({ ...v }); out.value = head + bodies[v.step]; };
    const tp = h("input", { value: v.topic, placeholder: "실생활 소재 (③에 들어감)" }); tp.oninput = () => { v.topic = tp.value; set({ ...v }); out.value = head + bodies[v.step]; };
    const out = h("textarea", { rows: 9, readonly: true, class: "prompt" }); out.value = head + bodies[v.step];
    const cp = h("button", { type: "button", class: "btn primary", onclick: async () => { try { await navigator.clipboard.writeText(out.value); cp.textContent = "복사했어요 ✓"; } catch (e) { out.select(); document.execCommand("copy"); cp.textContent = "복사했어요 ✓"; } setTimeout(() => (cp.textContent = "프롬프트 복사"), 1500); } }, "프롬프트 복사");
    ap(wrap, tabs, h("div", { class: "row" }, el, tp), out, h("div", { class: "row" }, cp, h("span", { class: "muted" }, "실제 정기시험 문항 원문은 외부 AI에 입력하지 않습니다.")));
    if (!val) set(v, true);
    return wrap;
  }
  if (T === "guide") {
    ap(wrap, h("details", {}, h("summary", {}, "펼쳐 보기"), h("div", { class: "guide" }, ...Object.entries(S7_GUIDE).map(([k, a]) => h("div", {}, h("b", {}, k), h("ul", {}, ...a.map(x => h("li", {}, x))))))), h("div", { class: "src" }, "※ 출처: 2026년 학생평가 전문가 기본과정(과학) 연수자료"));
    return wrap;
  }
  ap(wrap, h("div", { class: "muted" }, "알 수 없는 칸: " + T));
  return wrap;
}

/* ---------------- 결과 요약 (모아 보기) ---------------- */
function summarize(p, d) {
  const out = [];
  const one = (f, v) => {
    if (v == null || v === "" || f.type === "note" || f.type === "guide" || f.type === "stdlevels" || f.type === "showmap") return;
    const L = `<div class="sl">${esc(f.label)}</div>`;
    if (f.type === "text" || f.type === "textarea") out.push(L + `<div class="sv">${esc(v)}</div>`);
    else if (f.type === "choice") { const opts = f.opts.map(o => (typeof o === "string" ? { v: o, l: o } : o)); const lab = (x) => opts.find(o => o.v === x)?.l || x; out.push(L + `<div class="sv">${esc([].concat(v).map(lab).join(", "))}</div>`); }
    else if (f.type === "std") out.push(L + `<div class="sv">[${esc(v)}] ${esc(STD[v]?.std || "")}</div>`);
    else if (f.type === "grid") out.push(L + `<table class="mini">${f.rows.map((r, i) => v[i] || v["m" + i] ? `<tr><td>${esc(r)}</td><td class="c">${esc(v[i] || "")}</td>${f.memo ? `<td>${esc(v["m" + i] || "")}</td>` : ""}</tr>` : "").join("")}</table>`);
    else if (f.type === "table") out.push(L + `<table class="mini">${f.rows.map((r, i) => (v[i] || []).some(x => x) ? `<tr><th>${esc(r)}</th>${f.cols.map((_, j) => `<td>${esc((v[i] || [])[j] || "")}</td>`).join("")}</tr>` : "").join("")}</table>`);
    else if (f.type === "group") f.fields.forEach(sf => { const vv = v[sf.k]; if (vv) { out.push(`<div class="sl">${esc(f.label)} · ${esc(sf.label)}</div><div class="sv">${esc([].concat(vv).join(", "))}</div>`); } });
    else if (f.type === "peer") out.push(L + `<div class="sv">${esc(v.group ? v.group + "조" : "")}${v.text ? `<div class="muted small">${esc(v.text)}</div>` : ""}</div>`);
    else if (f.type === "blueprint") out.push(L + `<table class="mini"><tr><th></th><th>A 동사</th><th>정기</th><th>수행</th></tr>${Object.entries(v).map(([c, r]) => `<tr><th>${esc(c.replace("10통과1-", ""))}</th><td>${esc(r.verb || "")}</td><td class="c">${esc(r.exam || "")}</td><td class="c">${esc(r.perf || "")}</td></tr>`).join("")}</table>`);
    else if (f.type === "cutcalc") out.push(L + `<div class="sv big">B ${v.sumB ?? "–"}점 · D ${v.sumD ?? "–"}점</div><div class="muted small">B ${esc((v.B || []).map(k => ["A최대","A최소","B","C","D","E"][k] || "?").join("·"))} / D ${esc((v.D || []).map(k => ["A최대","A최소","B","C","D","E"][k] || "?").join("·"))}</div>`);
    else if (f.type === "matrix" && v.cut) out.push(L + `<table class="mini"><tr>${["A/B", "B/C", "C/D", "D/E", "E/미도달"].map(x => `<th>${x}</th>`).join("")}</tr><tr>${LV.map(l => `<td class="c b">${fmt(v.cut[l], 2)}</td>`).join("")}</tr></table>`);
    else if (f.type === "prompt") { if (v.el || v.topic) out.push(L + `<div class="sv">${esc([v.el, v.topic].filter(Boolean).join(" · "))}</div>`); }
  };
  p.fields.forEach(f => one(f, d[f.k]));
  return out.join("");
}

/* ---------------- 실습별 통계 ---------------- */
function stats(p, rs) {
  if (!rs.length) return null;
  const D = rs.map(r => JSON.parse(r.data || "{}"));
  const bar = (label, n, max) => h("div", { class: "bar" }, h("span", { class: "bl" }, label), h("span", { class: "bt" }, h("i", { style: `width:${max ? (n / max) * 100 : 0}%` })), h("b", {}, n));
  if (p.id === "2-2") { const o = D.filter(d => d.ox === "O").length, x = D.filter(d => d.ox === "X").length; return h("div", { class: "stat" }, bar("O", o, o + x), bar("X", x, o + x)); }
  if (p.id === "1-1") { const c = PRINCIPLES.map(k => [k, D.filter(d => (d.pr || []).includes(k)).length]); const m = Math.max(...c.map(x => x[1]), 1); return h("div", { class: "stat" }, ...c.map(([k, n]) => bar(k, n, m))); }
  if (p.id === "4-2") {
    const B = D.map(d => d.calc?.sumB).filter(x => x != null), Dd = D.map(d => d.calc?.sumD).filter(x => x != null);
    const avg = (a) => a.length ? fmt(a.reduce((s, x) => s + x, 0) / a.length) : "–";
    return h("div", { class: "stat" }, h("div", {}, h("b", {}, "B선 "), `평균 ${avg(B)}점 · 범위 ${B.length ? Math.min(...B) + "~" + Math.max(...B) : "–"}`), h("div", {}, h("b", {}, "D선 "), `평균 ${avg(Dd)}점 · 범위 ${Dd.length ? Math.min(...Dd) + "~" + Math.max(...Dd) : "–"}`), h("div", { class: "muted small" }, "강의 예시: B 80점 · D 60점"));
  }
  if (p.id === "8-3") {
    const c = (k, v) => D.filter(d => d[k] === v).length;
    return h("div", { class: "stat" }, h("table", { class: "mini" }, h("tr", {}, h("th", {}, ""), h("th", { class: "c" }, "있음"), h("th", { class: "c" }, "없음")),
      h("tr", {}, h("th", {}, "고등학교 ‘가’"), h("td", { class: "c" }, c("ga", "있음")), h("td", { class: "c" }, c("ga", "없음"))),
      h("tr", {}, h("th", {}, "고등학교 ‘나’"), h("td", { class: "c" }, c("na", "있음")), h("td", { class: "c" }, c("na", "없음")))));
  }
  if (p.id === "8-1") {
    const tot = D.filter(d => d.s1 != null && d.s2 != null).map(d => Number(d.s1) + Number(d.s2));
    const cnt = [0, 1, 2, 3, 4].map(k => tot.filter(x => x === k).length); const m = Math.max(...cnt, 1);
    const mode = cnt.indexOf(Math.max(...cnt));
    return h("div", { class: "stat" }, ...cnt.map((n, k) => bar(`${k}점`, n, m)), h("div", { class: "muted small" }, tot.length ? `가장 많은 점수(${mode}점)와 같은 사람 ${Math.round((cnt[mode] / tot.length) * 100)}% — 일치하지 않는 근거를 함께 읽어 봅시다` : ""));
  }
  if (p.id === "5-1") {
    const rows = rs.map((r, i) => [whoLabel(r), D[i].m?.cut]).filter(x => x[1]);
    if (!rows.length) return null;
    return h("div", { class: "stat" }, h("table", { class: "mini" }, h("tr", {}, h("th", {}, ""), ...["A/B", "B/C", "C/D", "D/E", "E/미도달"].map(x => h("th", {}, x))), ...rows.map(([w, c]) => h("tr", {}, h("th", {}, w), ...LV.map(l => h("td", { class: "c" }, fmt(c[l], 1)))))));
  }
  if (p.id === "2-4" || p.id === "1-2" || p.id === "4-3" || p.id === "8-4") {
    const f = p.fields.find(x => x.type === "grid");
    return h("div", { class: "stat" }, h("table", { class: "mini" }, h("tr", {}, h("th", {}, ""), ...f.opts.map(o => h("th", { class: "c" }, o))), ...f.rows.map((r, i) => h("tr", {}, h("td", {}, r.length > 28 ? r.slice(0, 28) + "…" : r), ...f.opts.map(o => h("td", { class: "c" }, D.filter(d => d.g && d.g[i] === o).length))))));
  }
  return null;
}

/* ---- 슬라이드 아래 실습 패널 ---- */
const stText = () => { const s = STORE.status(); return s.mode === "shared" ? (s.err || "실시간 공유 중") : s.mode === "read" ? "공유 저장 권한이 없어 이 기기에만 저장됩니다" : (s.err || "이 기기에만 저장됩니다 (공유 저장소에 연결되지 않음)"); };
function live(el, f) { const off = STORE.on(() => { if (!el.isConnected) return off(); f(); }); }
function twoStep(label, sure, run) {
  let armed = false, t;
  const b = h("button", { class: "btn ghost danger", onclick: async () => {
    if (!armed) { armed = true; b.textContent = sure; b.classList.add("armed"); t = setTimeout(() => { armed = false; b.textContent = label; b.classList.remove("armed"); }, 4000); return; }
    clearTimeout(t); b.disabled = true; b.textContent = "지우는 중…"; await run(); b.disabled = false; armed = false; b.textContent = label; b.classList.remove("armed");
  } }, label);
  return b;
}
function recCard(p, r, del) {
  const d = (() => { try { return JSON.parse(r.data || "{}"); } catch (e) { return {}; } })();
  const t = r.ts ? new Date(r.ts) : null;
  return h("div", { class: "gcard" }, h("div", { class: "gw" }, whoLabel(r), t ? h("span", { class: "muted small" }, ` · ${t.getHours()}:${String(t.getMinutes()).padStart(2, "0")}`) : "",
    del ? h("button", { class: "x", title: "지우기", "aria-label": "이 기록 지우기", onclick: () => STORE.remove([r.key]) }, "×") : ""),
    h("div", { html: summarize(p, d) || `<div class="muted small">아직 적은 내용이 없습니다</div>` }));
}
function renderPractice(el, pid, opt) {
  const p = PBY[pid]; if (!p) return;
  WHO = { name: opt.name || "", group: opt.group || "" };
  if (opt.teacher) { el.innerHTML = ""; const box = h("div", { class: "prx" },
      h("div", { class: "phead" }, h("div", {}, h("div", { class: "kicker" }, `실습 ${p.id} · ⏱ ${p.time} · 권장 ${p.mode}`), h("h2", { class: "ptitle" }, p.title))),
      h("div", { class: "intro", html: p.intro }));
    const pv = h("details", { class: "peerin" }, h("summary", {}, "참가자 화면 미리 보기 (강사 입력은 저장되지 않음)"));
    const fb = h("div", { class: "form" }); const tmp = {}; const ctx = { get data() { return tmp; }, rerender: () => d0(), rerenderSoft: () => d0() };
    const d0 = () => { fb.innerHTML = ""; p.fields.forEach(f => fb.append(renderField(f, tmp[f.k], v => { tmp[f.k] = v; }, ctx))); };
    pv.addEventListener("toggle", () => { if (pv.open && !fb.childElementCount) d0(); }); pv.append(fb);
    box.append(pv, gallery(p)); el.append(box); return; }
  // 개인 탭: 내가 적는 칸 / 조 탭: 조원 결과 보기 + 조 종합
  let tab = opt.tab === "조" && WHO.group ? "조" : "개인";
  el.innerHTML = "";
  const box = h("div", { class: "prx" });
  const tabs = h("div", { class: "seg big", role: "tablist", "aria-label": "개인 또는 조" },
    ...[["개인", "개인 · 내 기록"], ["조", WHO.group ? `조 · ${WHO.group}조 결과와 종합` : "조 (조 없음)"]].map(([m, l]) =>
      h("button", { type: "button", role: "tab", "aria-selected": tab === m ? "true" : "false", class: tab === m ? "on" : "", disabled: m === "조" && !WHO.group ? true : null,
        onclick: () => { if (tab !== m) { opt.tab = m; renderPractice(el, pid, opt); } } }, l)));
  // 한 장(개인 또는 조 종합)의 입력 칸
  function sheet(m) {
    let data = STORE.mine(pid, m, WHO.group, WHO.name) || {};
    const formBox = h("div", { class: "form" });
    const status = h("span", { class: "muted small" }, stText());
    let editing = 0;
    const ctx = { get data() { return data; }, rerender: () => draw(), rerenderSoft: () => { clearTimeout(ctx._t); ctx._t = setTimeout(draw, 400); } };
    const save = () => { editing = Date.now(); status.textContent = "저장하는 중…";
      STORE.save(pid, m, WHO.group, WHO.name, data).then(r => { status.textContent = r === "shared" ? "저장됨 · 실시간 공유 중" : stText(); }); };
    const draw = () => { formBox.innerHTML = ""; p.fields.forEach(f => formBox.append(renderField(f, data[f.k], (v, quiet) => { data[f.k] = v; if (!quiet) save(); }, ctx))); };
    draw();
    return { formBox, status, get data() { return data; }, set data(v) { data = v; }, draw, save, busy: () => Date.now() - editing < 4000 || formBox.contains(document.activeElement) };
  }
  const after = h("div", {});
  const reveal = (d) => { after.innerHTML = ""; if (p.reveal) after.append(h("div", { class: "note good", html: p.reveal })); if (p.after) { const x = p.after(d); if (x) after.append(h("div", { class: "note", html: x })); } if (!after.childElementCount) after.append(h("div", { class: "note good" }, "저장되었습니다. 강사 화면에 바로 모입니다.")); };
  box.append(
    h("div", { class: "phead" }, h("div", {}, h("div", { class: "kicker" }, `실습 ${p.id} · ⏱ ${p.time} · 권장 ${p.mode}`), h("h2", { class: "ptitle" }, p.title))),
    h("div", { class: "intro", html: p.intro }), tabs);
  if (tab === "개인") {
    const sh = sheet("개인");
    box.append(h("div", { class: "tabnote" }, `내 이름(${WHO.name || "이름 없음"})으로 저장되는 나만의 기록입니다. 다 적은 뒤 '조' 버튼을 누르면 조원들의 기록을 보고 조 종합을 할 수 있습니다.`),
      sh.formBox,
      h("div", { class: "codebar" }, h("div", { class: "flabel" }, "제출 · 적는 대로 자동 저장됩니다"), h("div", { class: "row" },
        h("button", { class: "btn primary", onclick: () => reveal(sh.data) }, p.reveal || p.after ? "제출하고 해설 보기" : "제출 확인"), sh.status)),
      after);
    el.append(box);
    live(el, () => { if (!sh.busy()) sh.status.textContent = stText(); });
    return;
  }
  // 조 탭
  const members = h("div", { class: "gallery" });
  const paintMembers = () => {
    members.innerHTML = "";
    const rs = STORE.list(r => r.pid === pid && r.group === WHO.group && r.mode === "개인").sort((a, b) => String(a.name).localeCompare(String(b.name), "ko"));
    members.append(h("div", { class: "ghead" }, h("b", {}, `① ${WHO.group}조 조원 기록 · ${rs.length}명`), h("span", { class: "muted small" }, "조원이 적는 대로 실시간으로 바뀝니다")));
    const grid = h("div", { class: "tgrid" }); rs.forEach(r => grid.append(recCard(p, r, false)));
    members.append(rs.length ? grid : h("div", { class: "muted" }, "아직 조원 기록이 없습니다. 각자 '개인'에서 먼저 적어 주세요."));
  };
  const sh = sheet("조");
  // 글 칸은 조원 답을 모아 넣을 수 있게
  const texts = p.fields.filter(f => f.type === "textarea" || f.type === "text");
  const gather = texts.length ? h("button", { class: "btn ghost", onclick: () => {
    const rs = STORE.list(r => r.pid === pid && r.group === WHO.group && r.mode === "개인");
    texts.forEach(f => {
      const add = rs.map(r => { try { const v = JSON.parse(r.data)[f.k]; return v ? `[${r.name}] ${v}` : ""; } catch (e) { return ""; } }).filter(Boolean);
      if (!add.length) return;
      const cur0 = sh.data[f.k] ? String(sh.data[f.k]) : "";
      const merged = [cur0, ...add.filter(x => !cur0.includes(x))].filter(Boolean).join("\n");
      sh.data[f.k] = merged;
    });
    sh.draw(); sh.save();
  } }, "조원 글 모아 넣기") : "";
  box.append(h("div", { class: "tabnote" }, `${WHO.group}조 조원들의 개인 기록을 보고, 아래 '조 종합'에 조의 결론을 함께 정리합니다.`),
    members,
    h("div", { class: "gsheet" },
      h("div", { class: "ghead" }, h("b", {}, `② ${WHO.group}조 종합`), gather),
      h("div", { class: "note" }, `조 종합은 ${WHO.group}조가 함께 쓰는 한 장입니다. 여럿이 같은 칸을 동시에 고치면 마지막에 저장한 내용이 남으니, 한 사람이 대표로 적거나 칸을 나누어 적으세요.`),
      sh.formBox,
      h("div", { class: "codebar" }, h("div", { class: "flabel" }, "조 종합 · 적는 대로 자동 저장되어 조원과 강사 화면에 바로 보입니다"), h("div", { class: "row" },
        h("button", { class: "btn primary", onclick: () => reveal(sh.data) }, p.reveal || p.after ? "조 종합 제출하고 해설 보기" : "조 종합 제출 확인"), sh.status)),
      after));
  el.append(box); paintMembers();
  live(el, () => {
    paintMembers();
    if (!sh.busy()) {
      sh.status.textContent = stText();
      const nd = STORE.mine(pid, "조", WHO.group, WHO.name);
      if (nd && JSON.stringify(nd) !== JSON.stringify(sh.data)) { sh.data = nd; sh.draw(); }
    }
  });
}
function gallery(p) {
  const g = h("div", { class: "gallery" });
  const paint = () => {
    g.innerHTML = "";
    const rs = STORE.list(r => r.pid === p.id);
    rs.sort((a, b) => (a.mode === b.mode ? String(a.group).localeCompare(String(b.group), "ko", { numeric: true }) || String(a.name).localeCompare(String(b.name), "ko") : a.mode === "조" ? -1 : 1));
    g.append(h("div", { class: "ghead" }, h("b", {}, `강사 · 모아 보기 · ${rs.length}건`), h("span", { class: "muted small" }, stText()),
      twoStep("이 실습 기록 지우기", "한 번 더 누르면 이 실습 기록이 모두 지워집니다", () => STORE.removeAll(r => r.pid === p.id))));
    const st = stats(p, rs); if (st) g.append(st);
    const groups = [...new Set(rs.map(r => r.group || "조 없음"))];
    groups.forEach(gr => {
      const sub = rs.filter(r => (r.group || "조 없음") === gr);
      const grid = h("div", { class: "tgrid" }); sub.forEach(r => grid.append(recCard(p, r, true)));
      g.append(h("div", { class: "gsub" }, h("div", { class: "flabel" }, `${gr === "조 없음" ? gr : gr + "조"} · ${sub.length}건`), grid));
    });
    if (!rs.length) g.append(h("div", { class: "muted" }, "아직 들어온 기록이 없습니다. 참가자가 적는 대로 실시간으로 모입니다."));
  };
  paint(); live(g, paint); return g;
}
const whoLabel = (r) => (r.mode === "조" ? `${r.group}조 종합` : `${r.name}${r.group ? ` (${r.group}조)` : ""}`);
window.PR = { render: renderPractice, P, PBY, twoStep };
window.PRX = { add, map: (c, m) => { MAPS[c] = m; }, MAPS, PRINCIPLES, AUDIT, CHECK27, S7_ITEMS, S7_GUIDE, AI_CHECK, MATRIX0, ITEMS0, STATIONS, STD, STDS, LV, h, esc, fmt };

})();
