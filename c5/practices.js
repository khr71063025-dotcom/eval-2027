/* 과목 5 실습 정의 · 이 파일만 고치면 과목 5 실습이 바뀝니다 */
(function () {
const { add, PRINCIPLES, AUDIT, CHECK27, S7_ITEMS, S7_GUIDE, AI_CHECK, MATRIX0, ITEMS0, STD, STDS, LV, h, esc, fmt } = window.PRX;
// 실습이 열리는 슬라이드 번호: { 슬라이드: [실습 id] }
window.PRX.map(5, {"57": ["5-1"], "63": ["5-2"]});

/* ---------- 과목 5 ---------- */
add({ id: "5-1", c: 5, title: "예상정답률 매트릭스로 분할점수 산출", mode: "조", time: "20분",
  intro: "① 문항마다 목표 성취수준과 난이도를 정하고 → ② 최소 능력자 예상정답률 매트릭스를 확인한 뒤 → ③ 15칸 예상정답률과 ④ 분할점수를 계산합니다. 한 칸 = (매트릭스 값 × 배점 비중)의 합. 예시 데이터는 실습 파일의 쉬움 9문항과 어려움 묶음 일부입니다.",
  fields: [{ k: "m", type: "matrix", label: "계산" }] });
add({ id: "5-2", c: 5, title: "보기 카드로 수준별 문항 만들기", mode: "조", time: "20분",
  intro: "1 문항 고르기 → 2 성취수준 A~E마다 옳은 보기·틀린 보기 카드 만들기 → 3 카드 3장으로 목표 성취수준이 다른 문항 만들기",
  fields: [
    { k: "item", type: "choice", label: "활동 재료 (2026학년도 10월 고1 전국연합학력평가 통합과학)", opts: [{ v: "10통과1-02-04", l: "화학 17번 [10통과1-02-04]" }, { v: "10통과1-03-05", l: "생명과학 11번 [10통과1-03-05]" }, { v: "10통과1-02-02", l: "지구과학 9번 [10통과1-02-02]" }] },
    { k: "lv", type: "stdlevels", label: "성취기준별 성취수준 (평가원 원문)", fromField: "item" },
    { k: "cards", type: "table", label: "수준별 보기 카드", rows: ["A", "B", "C", "D", "E"], cols: [{ h: "옳은 보기", type: "textarea" }, { h: "틀린 보기", type: "textarea" }] },
    { k: "target", type: "choice", label: "만든 문항의 목표 성취수준", opts: ["A", "B", "C", "D", "E"] },
    { k: "q", type: "textarea", label: "카드 3장(ㄱ·ㄴ·ㄷ)으로 만든 문항", rows: 5 },
  ] });

})();
