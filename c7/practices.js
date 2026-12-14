/* 과목 7 실습 정의 · 이 파일만 고치면 과목 7 실습이 바뀝니다 */
(function () {
const { add, PRINCIPLES, AUDIT, CHECK27, S7_ITEMS, S7_GUIDE, AI_CHECK, MATRIX0, ITEMS0, STD, STDS, LV, h, esc, fmt } = window.PRX;
// 실습이 열리는 슬라이드 번호: { 슬라이드: [실습 id] }
window.PRX.map(7, {"56": ["7-1"], "68": ["7-2"]});

/* ---------- 과목 7 ---------- */
add({ id: "7-1", c: 7, title: "실습 ① (정기시험) 서술형 문항 분석", mode: "조", time: "25분",
  intro: "1 네 문항 중 하나 선택 → 2 어느 성취수준을 고려한 문항인지 파악 → 3 채점기준표와 성취수준별 수행 특성 작성 → 4 문항의 개선점을 찾아 수정 제안 (단답형이 섞인 문항은 서술형이 되도록, 반응지시어 수정 등). 출처: 성취평가 평가도구 개발 예시-과학(경기도교육청)",
  fields: [
    { k: "item", type: "choice", label: "1 · 문항 선택", opts: S7_ITEMS.map(x => ({ v: x.no, l: `${x.no} ${x.t} · [${x.code}]` })) },
    { k: "lv", type: "stdlevels", label: "해당 성취기준별 성취수준 (평가원 원문)", fromField: "item", map: Object.fromEntries(S7_ITEMS.map(x => [x.no, x.code])) },
    { k: "aim", type: "textarea", label: "2 · 고려한 성취수준 (소문항별)", rows: 2 },
    { k: "rub", type: "table", label: "3 · 채점요소와 성취수준별 수행 특성", rows: ["A", "B", "C", "D", "E"], cols: [{ h: "수행 특성 (질적으로 구분)", type: "textarea" }, { h: "점수", type: "text", w: 70 }] },
    { k: "fix", type: "textarea", label: "4 · 개선점과 수정한 발문", rows: 3 },
  ],
  after: (d) => { const it = S7_ITEMS.find(x => x.no === d.item); return it ? "<b>강의 정리 · " + it.no + " " + it.t + "</b><table class='mini'>" + it.ref.map(r => `<tr><th>${r[0]}</th><td>${r[1]}</td></tr>`).join("") + "</table>" : ""; } });
add({ id: "7-2", c: 7, title: "실습 ② 생산형 AI로 서·논술형 문항 개발", mode: "개인·조", time: "40분",
  intro: "미션: 실생활과 연결된 서·논술형 문항 1개 개발. 단계마다 프롬프트를 만들어 생산형 AI(예: 제미나이)에 붙여 넣고, 결과를 가져와 제작 지침으로 검토합니다. <b>AI 활용 원칙</b> 막히는 단계에서만 도구로 사용 · 결과는 제작 지침으로 검토 후 사용 · 실제 출제 문항 원문은 입력하지 않기",
  fields: [
    { k: "std", type: "std", label: "성취기준", def: "10통과1-02-03" },
    { k: "pr", type: "prompt", label: "프롬프트 만들기" },
    { k: "ai", type: "textarea", label: "AI 결과 붙여 넣기 (필요한 부분만)", rows: 5 },
    { k: "chk", type: "grid", label: "AI 결과는 그대로 쓰지 않고, 제작 지침으로 검토하기", rows: AI_CHECK, opts: ["예", "아니요"], memo: true },
    { k: "item", type: "textarea", label: "완성 문항 (자료·발문·조건·배점)", rows: 6 },
    { k: "key", type: "textarea", label: "예시 답안·채점기준 (유사 답안, 부분 점수)", rows: 5 },
    { k: "guide", type: "guide", label: "서·논술형 문항 구조별 제작 지침" },
  ] });

})();
