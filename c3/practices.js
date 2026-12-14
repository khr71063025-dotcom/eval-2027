/* 과목 3 실습 정의 · 이 파일만 고치면 과목 3 실습이 바뀝니다 */
(function () {
const { add, PRINCIPLES, AUDIT, CHECK27, S7_ITEMS, S7_GUIDE, AI_CHECK, MATRIX0, ITEMS0, STD, STDS, LV, h, esc, fmt } = window.PRX;
// 실습이 열리는 슬라이드 번호: { 슬라이드: [실습 id] }
window.PRX.map(3, {"23": ["3-1"], "36": ["3-2"], "39": ["3-3"]});

/* ---------- 과목 3 ---------- */
add({ id: "3-1", c: 3, title: "성취기준별 성취수준으로 수업·평가 단계 구상", mode: "개인·조", time: "15분",
  intro: "1 성취기준 고르기 → 2 성취수준 읽고 A~E를 묶어 단계 정하기 → 3 단계별 수업 방법·평가 방법 적기",
  fields: [
    { k: "std", type: "std", label: "1 · 성취기준 고르기" },
    { k: "steps", type: "table", label: "2·3 · 단계별 구상", rows: ["1단계", "2단계", "3단계"], cols: [{ h: "묶은 수준 (예: E·D)", type: "text" }, { h: "수업 방법", type: "textarea" }, { h: "평가 방법", type: "textarea" }] },
  ] });
add({ id: "3-2", c: 3, title: "평가 도구 개발 (도구 유형 선정 및 방향 설정)", mode: "조", time: "15분",
  intro: "범주 분석으로 평가 요소를 정하고, 평가계획서의 도구와 비교해 보완할 도구 유형과 개발 방향을 정합니다.",
  fields: [
    { k: "std", type: "std", label: "성취기준", def: "10통과2-01-02" },
    { k: "act", type: "text", label: "탐구활동", ph: "예: 자연선택 과정에 대한 모의실험하기" },
    { k: "el", type: "table", label: "평가 요소와 보완할 평가 도구 유형 (범주별)", rows: ["지식·이해", "과정·기능", "가치·태도"], cols: [{ h: "평가 요소", type: "textarea" }, { h: "평가 도구 유형", type: "text" }] },
    { k: "dir", type: "textarea", label: "개발 방향·고려사항", rows: 3 },
  ] });
add({ id: "3-3", c: 3, title: "평가계획서 체크리스트 (27항목)", mode: "개인", time: "15분",
  intro: "가져온 평가계획서를 27개 항목으로 점검합니다. 출처: 고등학교 성취평가 컨설팅 서식, 계획서 점검 체크 리스트",
  fields: [
    { k: "subj", type: "text", label: "점검한 계획서 (과목·학년)" },
    { k: "g", type: "grid", label: "체크리스트", rows: CHECK27, opts: ["우수", "보통", "미흡"], num: true },
    { k: "fix", type: "textarea", label: "미흡 항목 보완 계획", rows: 3 },
  ] });

})();
