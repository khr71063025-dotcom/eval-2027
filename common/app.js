/* 연수 사이트 화면 (모든 과목 공통) */
{
const S = [
  ["학생평가의 이해 및 실제", 3, "김경탁", "광주경신여자고등학교", 83],
  ["성취수준과 학생평가 설계", 3, "김형래", "광주인성고등학교", 66],
  ["평가계획서 작성 및 점검", 2, "문금현", "광주숭일고등학교", 43],
  ["수행평가 과제 개발 및 피드백", 4, "김형래", "광주인성고등학교", 73],
  ["정기시험 평가 도구 개발 및 검토", 3, "문금현", "광주숭일고등학교", 77],
  ["정기시험 시행 및 성취결과 산출", 3, "이동훈", "송원여자고등학교", 13],
  ["서·논술형 평가 개발 및 채점", 4, "안보은", "수완고등학교", 69],
  ["성취평가 결과 분석 및 피드백", 2, "김경탁", "광주경신여자고등학교", 40]];
// 실습이 열리는 슬라이드 (과목: {슬라이드: [실습]})
// 실습 위치는 각 과목 폴더의 practices.js 에서 정합니다
const MAP = PRX.MAPS;
const BASE = window.BASE || "./", ONLY = window.ONLY || 0;
const C6TAB = { 3: 0, 8: 3 };
let landLast = false;
const PW = "1234", LKEY = "eval_login_v1", HKEY = "eval_navhide_v1";
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const get = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
const put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
let ME = get(LKEY);
const pTitle = id => id === "c6" ? "과목 6 실습 프로그램 (문항 검토 · 분할점수 · 결과 분석)" : (PR.PBY[id] ? `${id} ${PR.PBY[id].title}` : id);

/* 목차 */
const cHref = n => ONLY ? (n === ONLY ? `#c${n}` : `${BASE}c${n}/`) : `#c${n}`;
$("list").innerHTML = S.map(([n, h], i) => `<a href="${cHref(i + 1)}" data-v="c${i + 1}"><span class="n">${i + 1}</span>${n}<span class="h">${h}h</span></a>`).join("");
if (ONLY) { const cv = document.querySelector('nav a[data-v="cover"]'); if (cv) cv.href = BASE; }
const app = $("app"), mob = () => matchMedia("(max-width:820px)").matches;
if (get(HKEY)) app.classList.add("hide");
$("tog").onclick = () => { if (mob()) app.classList.toggle("open"); else { app.classList.toggle("hide"); put(HKEY, app.classList.contains("hide")); } };

/* 로그인 */
function gate() {
  const g = $("gate"); let tab = "p";
  const draw = (err) => {
    g.innerHTML = `<div class="gcardx" role="dialog" aria-modal="true" aria-labelledby="gt"><h2 id="gt">학생평가 전문가 연수</h2><p>참가자는 조와 이름으로, 강사는 비밀번호로 들어갑니다.</p>
    <div class="gtabs"><button data-t="p" class="${tab === "p" ? "on" : ""}">참가자</button><button data-t="t" class="${tab === "t" ? "on" : ""}">강사</button></div>
    ${tab === "p" ? `<label for="gg">조</label><select id="gg"><option value="">조를 고르세요</option>${Array.from({ length: 12 }, (_, i) => `<option${ME && ME.g === String(i + 1) ? " selected" : ""}>${i + 1}</option>`).join("")}</select>
    <label for="gn">이름</label><input id="gn" maxlength="12" placeholder="예: 김선생" value="${esc(ME && ME.role === "p" ? ME.n : "")}">`
    : `<label for="gp">강사 비밀번호</label><input id="gp" type="password" inputmode="numeric" autocomplete="off">`}
    <button class="go" id="go">들어가기</button><div class="err">${esc(err || "")}</div></div>`;
    g.querySelectorAll("[data-t]").forEach(b => b.onclick = () => { tab = b.dataset.t; draw(); });
    const go = () => {
      if (tab === "p") { const gg = $("gg").value, nn = $("gn").value.replace(/[|\[\]{}]/g, "").trim(); if (!gg) return draw("조를 고르세요"); if (!nn) return draw("이름을 적으세요"); ME = { role: "p", g: gg, n: nn }; }
      else { if ($("gp").value !== PW) return draw("비밀번호가 맞지 않습니다"); ME = { role: "t", g: "", n: "강사" }; }
      put(LKEY, ME); g.hidden = true; route();
    };
    $("go").onclick = go; g.querySelectorAll("input").forEach(i => i.onkeydown = e => { if (e.key === "Enter") go(); });
    (g.querySelector("input,select") || $("go")).focus();
  };
  g.hidden = false; draw();
}
function whoBar() {
  $("who").innerHTML = ME ? `${ME.role === "t" ? `<b class="t">강사</b>` : `<b>${esc(ME.g)}조 · ${esc(ME.n)}</b>`}${ME.role === "t" ? (location.hash === "#admin" ? `<a href="${backHash()}" class="adm">← 강의로 돌아가기</a>` : `<a href="#admin" class="adm">전체 관리</a>`) : ""}<button id="out">${ME.role === "t" ? "나가기" : "바꾸기"}</button>` : "";
  const o = $("out"); if (o) o.onclick = () => { if (ME.role === "t") ME = null; put(LKEY, ME); gate(); };
}

/* 표지 */
const metro = cur => `<div class="line">${S.map(([n, h], i) => `<a class="st${cur === i ? " on" : ""}" href="${cHref(i + 1)}"><i>${i + 1}</i><div><b>${n}</b><span>${h}시간</span></div></a>`).join("")}</div>`;
const cover = () => `<section class="hero"><div class="k">2027 학생평가 전문가(중등 과학) 기본과정 직무연수</div><h1>성취수준에서<br>피드백까지</h1>
  <p class="sub">성취평가의 원리부터 평가계획, 수행평가·정기시험·서논술형 평가 도구 개발, 결과 분석과 피드백까지 여덟 과목을 한 노선으로 걷습니다.</p>
  <div class="pills"><span style="background:var(--A)">A</span><span style="background:var(--B)">B</span><span class="C" style="background:var(--C)">C</span><span style="background:var(--D)">D</span><span style="background:var(--E)">E</span></div></section>
  <section class="pad"><h2>연수 노선도 · 과목 1~8 · 24시간 · 역을 누르면 강의가 열립니다</h2>${metro(-1)}</section>
  <section class="pad howto"><h2>이렇게 사용합니다</h2><div class="hgrid">
    <div class="hc"><span>1</span><b>조와 이름으로 들어가기</b><p>처음 한 번만 입력하면 이 기기에서 계속 유지됩니다.</p></div>
    <div class="hc"><span>2</span><b>강의 슬라이드 함께 보기</b><p>← → 키나 '다음'으로 넘기고, F 키로 전체 화면을 켜고 끕니다.</p></div>
    <div class="hc"><span>3</span><b>실습은 개인 → 조 종합</b><p>실습 쪽에서 '개인'에 먼저 적고, '조'에서 조원 기록을 보며 함께 정리합니다.</p></div>
    <div class="hc url"><span>↗</span><b>url.kr/9d7j78</b><p>이 사이트 주소입니다. 적는 내용은 자동으로 저장되어 강사 화면에 모입니다.</p></div>
  </div></section>`;

/* 강의 */
let cur = { c: 0, k: 1, st: 0, S: 0 };
function lecture(c, k) {
  const [name, hrs, who, org, N] = S[c - 1]; k = Math.min(Math.max(1, k || 1), N);
  const back = landLast; landLast = false;
  cur = { c, k, st: 0, S: 0, deck: null };
  const map = MAP[c] || {}, here = map[k], next = map[k + 1];
  const marks = Object.keys(map).map(Number);
  $("ttl").textContent = `과목 ${c} · ${name}`;
  $("main").innerHTML = `<div class="lec"><div class="lhead"><small>과목 ${c}</small><h2>${esc(name)}</h2><span>강사 ${esc(who)} · ${esc(org)} · ${hrs}시간</span></div>
  <div class="stage" role="img" aria-label="과목 ${c} 슬라이드 ${k}"><div class="host" id="sl"><div class="load">슬라이드를 불러오는 중…</div></div><button class="hit l" aria-label="이전 슬라이드" data-go="-1"></button><button class="hit r" aria-label="다음 슬라이드" data-go="1"></button></div>
  <div class="ctrl"><button data-go="-1" id="bprev">← 이전</button><button class="pri" data-go="1" id="bnext">다음 →</button>
  <span class="cnt"><input id="kin" value="${k}" inputmode="numeric" aria-label="슬라이드 번호"> / ${N}</span><span class="stp" id="stp" aria-live="polite"></span><button id="allst" class="sm" hidden>전체 보기</button><button id="fsb" class="fsb" title="전체 화면 (F)">${FS.on ? "✕ 전체 화면 끝내기" : "⛶ 전체 화면"}</button><span style="flex:1"></span>${c > 1 ? `<a href="${cHref(c - 1)}" style="color:var(--mut)">← 과목 ${c - 1}</a>` : ""}${c < 8 ? `<a href="${cHref(c + 1)}" style="color:var(--mut)">과목 ${c + 1} →</a>` : ""}</div>
  <div class="prog"><i style="width:${k / N * 100}%"></i>${marks.map(m => `<b style="left:calc(${(m - .5) / N * 100}% - 2px)" title="실습 · 슬라이드 ${m}"></b>`).join("")}</div>
  ${marks.length ? `<div class="jump"><span style="font-size:13px;color:var(--mut);align-self:center">실습 바로 가기</span>${marks.map(m => `<a href="#c${c}/${m}" class="${m === k ? "on" : ""}">${m}쪽 · ${esc(map[m].map(pTitle).join(", ").slice(0, 34))}</a>`).join("")}</div>` : ""}
  ${!here && next ? `<div class="nexthint">다음 슬라이드는 <b>실습</b>입니다 · ${esc(next.map(pTitle).join(", "))}</div>` : ""}
  ${here ? here.map((id, j) => `<div class="pbox"><span class="tag">실습</span><div id="pb${j}"></div></div>`).join("") : ""}</div>`;
  $("main").querySelectorAll("[data-go]").forEach(b => b.onclick = () => go(+b.dataset.go));
  const kin = $("kin"); kin.onchange = () => { const v = parseInt(kin.value); if (v) location.hash = `#c${c}/${Math.min(Math.max(1, v), N)}`; };
  const ab = $("allst"); if (ab) ab.onclick = () => setStep(cur.S - 1);
  $("fsb").onclick = () => FS.toggle();
  if (FS.on) window.scrollTo(0, 0);
  SL.load(c).then(deck => {
    if (cur.c !== c || cur.k !== k) return;
    const sd = deck.slides[k - 1]; if (!sd) return;
    cur.deck = deck; cur.S = sd.n || 1; cur.st = back ? cur.S - 1 : 0;
    SL.render($("sl"), deck, k - 1, cur.st); $("allst").hidden = cur.S < 2; stepUI();
  }).catch(() => { const h = $("sl"); if (h) h.innerHTML = `<div class="load">슬라이드를 불러오지 못했습니다. 새로 고침해 주세요.</div>`; });
  stepUI();
  if (here) here.forEach((id, j) => {
    const el = $("pb" + j);
    if (id === "c6") window.renderC6(el, { teacher: ME.role === "t", team: ME.g, me: ME.n, tab: C6TAB[k], first: true });
    else PR.render(el, id, { group: ME.g, name: ME.n, teacher: ME.role === "t" });
  });
}
function place(st) { const h = $("sl"); if (h && cur.deck) SL.setStep(h, st); }
window.addEventListener("resize", () => { const h = $("sl"); if (h && cur.deck) SL.scale(h, cur.deck); });
function stepUI() {
  const e = $("stp"); if (!e) return; if (cur.S < 2) { e.innerHTML = ""; return; }
  e.innerHTML = Array.from({ length: cur.S }, (_, i) => `<i class="${i <= cur.st ? "on" : ""}"></i>`).join("") + `<small>${cur.st + 1}/${cur.S}</small>`;
  const ab = $("allst"); if (ab) ab.disabled = cur.st >= cur.S - 1;
}
function setStep(st) { cur.st = st; place(st); stepUI(); }
function go(d) {
  if (cur.S) {
    if (cur.S > 1 && d > 0 && cur.st < cur.S - 1) return setStep(cur.st + 1);
    if (d < 0 && cur.st > 0) return setStep(cur.st - 1);
  }
  const N = S[cur.c - 1][4], k = cur.k + d;
  if (k >= 1 && k <= N) { if (d < 0) landLast = true; location.hash = `#c${cur.c}/${k}`; }
}
/* 전체 화면 모드: 브라우저 전체 화면(F11과 같은 효과) + 슬라이드를 화면 가득 */
const FS = {
  on: false, native: false, t: 0,
  async enter() {
    this.on = true; document.body.classList.add("fs"); this.label();
    const el = document.documentElement, rq = el.requestFullscreen || el.webkitRequestFullscreen;
    if (rq && !(document.fullscreenElement || document.webkitFullscreenElement)) { try { await rq.call(el); this.native = true; } catch (e) { this.native = false; } }
    window.scrollTo(0, 0); this.poke(); this.fit();
  },
  async exit() {
    this.on = false; document.body.classList.remove("fs", "fs-ui"); this.label();
    const ex = document.exitFullscreen || document.webkitExitFullscreen;
    if ((document.fullscreenElement || document.webkitFullscreenElement) && ex) { try { await ex.call(document); } catch (e) {} }
    this.native = false; this.fit();
  },
  toggle() { this.on ? this.exit() : this.enter(); },
  label() { const b = $("fsb"); if (b) b.textContent = this.on ? "✕ 전체 화면 끝내기" : "⛶ 전체 화면"; },
  fit() { setTimeout(() => { const h = $("sl"); if (h && cur.deck) SL.scale(h, cur.deck); }, 60); },
  // 마우스를 움직이면 조작 막대와 끝내기 버튼이 잠깐 보임
  poke() { if (!this.on) return; document.body.classList.add("fs-ui"); clearTimeout(this.t); this.t = setTimeout(() => document.body.classList.remove("fs-ui"), 2500); },
};
const onFsChange = () => { const isFs = !!(document.fullscreenElement || document.webkitFullscreenElement); if (!isFs && FS.on && FS.native) FS.exit(); else FS.fit(); };
document.addEventListener("fullscreenchange", onFsChange); document.addEventListener("webkitfullscreenchange", onFsChange);
document.addEventListener("mousemove", () => FS.poke()); document.addEventListener("touchstart", () => FS.poke(), { passive: true });
const fsx = document.createElement("button"); fsx.className = "fsx"; fsx.type = "button"; fsx.textContent = "✕ 전체 화면 끝내기 (Esc)"; fsx.onclick = () => FS.exit(); document.body.append(fsx);
document.addEventListener("keydown", e => {
  if (!cur.c || !location.hash.startsWith("#c") || $("gate").hidden === false) return;
  const t = e.target; if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable)) return;
  if (e.key === "f" || e.key === "F" || e.key === "ㄹ") { e.preventDefault(); FS.toggle(); return; }
  if (e.key === "Escape" && FS.on) { FS.exit(); return; }
  if (e.key === "ArrowRight" || e.key === "PageDown" || e.key === " ") { e.preventDefault(); go(1); }
  if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); go(-1); }
});

/* 강사 · 전체 관리 */
// 전체 관리에서 돌아갈 곳: 마지막으로 보던 강의 슬라이드
let lastLec = "";
function backHash() { return lastLec || (ONLY ? `#c${ONLY}` : "#cover"); }
function admin() {
  $("ttl").textContent = "강사 · 전체 관리";
  const box = document.createElement("div"); box.className = "adminp";
  $("main").innerHTML = ""; $("main").append(box);
  const NAME = { c6w: "과목6 · 위원 판단", c6g: "과목6 · 조 결과" };
  const paint = () => {
    if (!box.isConnected) return off();
    const st = STORE.status(), rs = STORE.list();
    const by = {}; rs.forEach(r => { (by[r.pid] = by[r.pid] || []).push(r); });
    const ids = Object.keys(by).sort((a, b) => a.localeCompare(b, "ko", { numeric: true }));
    const groups = [...new Set(rs.map(r => r.group).filter(Boolean))].sort((a, b) => a - b);
    box.innerHTML = `<p style="margin:0 0 10px"><a href="${backHash()}" class="adm" style="display:inline-block">← 강의로 돌아가기</a></p><h2>전체 관리</h2><p style="color:var(--mut);margin:0">${st.mode === "shared" ? "실시간 공유 중 · 참가자가 적는 대로 바로 늘어납니다" : st.mode === "read" ? "이 계정은 공유 저장 권한이 없습니다 · 아래는 이 기기 기록입니다" : "공유 저장소에 연결되지 않았습니다 · 아래는 이 기기 기록입니다"}${st.err ? " · " + esc(st.err) : ""}</p>
    <table class="atbl"><thead><tr><th>실습</th><th class="c">기록</th>${groups.map(g => `<th class="c">${esc(g)}조</th>`).join("")}</tr></thead><tbody>
    ${ids.map(id => `<tr><td>${esc(NAME[id] || pTitle(id))}</td><td class="c"><b>${by[id].length}</b></td>${groups.map(g => `<td class="c">${by[id].filter(r => r.group === g).length || ""}</td>`).join("")}</tr>`).join("") || `<tr><td colspan="2" style="color:var(--mut)">아직 들어온 기록이 없습니다</td></tr>`}
    </tbody></table><p style="font-size:14px">모두 ${rs.length}건 · 조 ${groups.length}개</p><div id="delw" class="prx"></div>`;
    $("delw").append(PR.twoStep("전체 삭제", `한 번 더 누르면 모든 실습 기록 ${rs.length}건이 지워집니다 (되돌릴 수 없음)`, () => STORE.removeAll()));
  };
  const off = STORE.on(paint); paint();
}
function route() {
  if (/^#c[1-8]/.test(location.hash) || location.hash === "#cover") lastLec = location.hash;
  whoBar();
  if (!ME) { gate(); }
  const h = location.hash.slice(1), m = /^c([1-8])(?:\/(\d+))?$/.exec(h);
  if (h === "admin" && ME && ME.role === "t") { document.querySelectorAll("nav a").forEach(a => a.classList.remove("on")); cur = { c: 0, k: 1 }; return admin(); }
  document.querySelectorAll("nav a").forEach(a => a.classList.toggle("on", a.dataset.v === (m ? "c" + m[1] : "cover")));
  app.classList.remove("open");
  const same = m && cur.c === +m[1];
  if (m && ONLY && +m[1] !== ONLY) { location.href = `${BASE}c${m[1]}/${m[2] ? "#c" + m[1] + "/" + m[2] : ""}`; return; }
  if (!m && ONLY && ME) { location.replace(`#c${ONLY}`); return; }
  if (m && ME) lecture(+m[1], +(m[2] || 1));
  else { cur = { c: 0, k: 1 }; $("ttl").textContent = "표지"; $("main").innerHTML = cover(); }
  if (!same) window.scrollTo(0, 0);
}
window.addEventListener("hashchange", route); route();
}
