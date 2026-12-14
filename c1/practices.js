/* 과목 1 실습 정의 · 이 파일만 고치면 과목 1 실습이 바뀝니다 */
(function () {
const { add, PRINCIPLES, AUDIT, CHECK27, S7_ITEMS, S7_GUIDE, AI_CHECK, MATRIX0, ITEMS0, STD, STDS, LV, h, esc, fmt } = window.PRX;
// 실습이 열리는 슬라이드 번호: { 슬라이드: [실습 id] }
window.PRX.map(1, {"81": ["1-1"], "82": ["1-2"]});

/* ---------- 과목 1 ---------- */
add({ id: "1-1", c: 1, title: "감사 지적 사례, 어느 원칙을 어겼나", mode: "조", time: "15분",
  intro: "감사 지적 사례 하나를 골라 공정성·객관성·투명성·신뢰도 중 어느 원칙과 관련되는지 판단하고, 우리 학교에서 막을 방법을 적습니다.",
  fields: [
    { k: "case", type: "choice", label: "사례 고르기", opts: AUDIT.map((a, i) => ({ v: a.id, l: `사례 ${i + 1}`, d: a.t })), cards: true },
    { k: "pr", type: "choice", label: "관련 원칙 (여러 개 가능)", opts: PRINCIPLES, multi: true },
    { k: "why", type: "textarea", label: "그렇게 판단한 근거", rows: 3 },
    { k: "plan", type: "textarea", label: "우리 학교에서 막는 방법 (누가·언제·무엇을)", rows: 3 },
  ] });
add({ id: "1-2", c: 1, title: "우리 학교 네 가지 질문 점검", mode: "개인", time: "10분",
  intro: "학생평가의 질을 가르는 네 가지 질문으로 우리 학교를 점검합니다.",
  fields: [
    { k: "g", type: "grid", label: "점검", rows: ["공정성: 기회와 조건이 적절한가?", "객관성: 판단을 설명할 근거가 있는가?", "투명성: 기준과 절차를 알 수 있는가?", "신뢰도: 같은 기준이 일관되게 적용되는가?"], opts: ["잘 됨", "보통", "보완 필요"] },
    { k: "fix", type: "textarea", label: "가장 먼저 보완할 한 가지", rows: 3 },
  ] });

})();
