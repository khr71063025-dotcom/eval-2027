/* 과목 6 실습 정의 · 이 파일만 고치면 과목 6 실습이 바뀝니다 */
(function () {
const { add, PRINCIPLES, AUDIT, CHECK27, S7_ITEMS, S7_GUIDE, AI_CHECK, MATRIX0, ITEMS0, STD, STDS, LV, h, esc, fmt } = window.PRX;
// 실습이 열리는 슬라이드 번호: { 슬라이드: [실습 id] }
window.PRX.map(6, {"3": ["c6"], "8": ["c6"]});

/* ---------- 과목 6 ---------- */
add({ id: "6-1", c: 6, title: "문항 분석 결과 읽기", mode: "조", time: "20분",
  intro: "결과분석 웹 앱의 '성취수준별 답지반응·부분점수 분포'에서 문항 하나를 골라 읽고, 해석과 다음 수업·평가에 반영할 점을 정리합니다.",
  fields: [
    { k: "no", type: "text", label: "문항 번호와 성취기준", ph: "예: 문16 · 10통과1-02-02" },
    { k: "target", type: "choice", label: "문항의 목표 성취수준", opts: ["A", "B", "C", "D", "E"] },
    { k: "rate", type: "table", label: "성취수준별 정답률 (%)", rows: ["A", "B", "C", "D", "E"], cols: [{ h: "정답률", type: "text", w: 90 }, { h: "가장 많이 고른 오답", type: "text" }] },
    { k: "see", type: "textarea", label: "관찰: 눈에 띄는 점", rows: 2 },
    { k: "why", type: "textarea", label: "해석: 왜 그랬을까?", rows: 2 },
    { k: "next", type: "textarea", label: "다음 수업·평가에서 고칠 점", rows: 2 },
  ] });

})();
