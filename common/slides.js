/* 코드로 그리는 슬라이드 · s/과목.json 을 읽어 HTML로 그립니다 */
(function () {
const cache = {};
const FONT = '"Malgun Gothic","맑은 고딕",Pretendard,"Apple SD Gothic Neo","Noto Sans KR",sans-serif';
function load(c) {
  if (!cache[c]) cache[c] = fetch(`${window.BASE || "./"}c${c}/slides.json`).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); });
  return cache[c];
}
const px = v => `${v}px`;
function box(e) { return `left:${e.x}px;top:${e.y}px;width:${e.w}px;height:${e.h}px;` + (e.r || e.fh || e.fv ? `transform:${e.r ? `rotate(${e.r}deg)` : ""}${e.fh ? " scaleX(-1)" : ""}${e.fv ? " scaleY(-1)" : ""};` : ""); }
function svgShape(e) {
  const w = Math.max(e.w, 1), h = Math.max(e.h, 1), sw = e.sw || 0, f = e.f || "none", s = e.s || "none";
  let d = "";
  if (e.g === "line" || e.g === "straightConnector1" || /Connector/.test(e.g || "")) return `<svg class="sv" style="${box(Object.assign({}, e, { w: w, h: h }))}overflow:visible"><line x1="0" y1="0" x2="${e.w}" y2="${e.h}" stroke="${s}" stroke-width="${sw || 1}" stroke-linecap="butt"/></svg>`;
  if (e.g === "diamond") d = `M${w / 2} 0L${w} ${h / 2}L${w / 2} ${h}L0 ${h / 2}Z`;
  else if (e.g === "chevron") { const a = Math.min(w, h) * .5; d = `M0 0L${w - a} 0L${w} ${h / 2}L${w - a} ${h}L0 ${h}L${a} ${h / 2}Z`; }
  else if (e.g === "homePlate") { const a = Math.min(w, h) * .5; d = `M0 0L${w - a} 0L${w} ${h / 2}L${w - a} ${h}L0 ${h}Z`; }
  else if (e.g === "triangle") d = `M${w / 2} 0L${w} ${h}L0 ${h}Z`;
  else if (e.g === "rightArrow") { const a = Math.min(w, h) * .5; d = `M0 ${h * .25}L${w - a} ${h * .25}L${w - a} 0L${w} ${h / 2}L${w - a} ${h}L${w - a} ${h * .75}L0 ${h * .75}Z`; }
  else if (e.g === "path") d = e.path;
  else return null;
  return `<svg class="sv" style="${box(e)}overflow:visible" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none"><path d="${d}" fill="${f}" stroke="${s}" stroke-width="${sw}"/></svg>`;
}
function txHtml(e) {
  const an = { t: "flex-start", ctr: "center", b: "flex-end" }[e.an || "t"] || "flex-start";
  const [l, t, r, b] = e.pad || [0, 0, 0, 0];
  return `<div class="tx" style="padding:${t}px ${r}px ${b}px ${l}px;justify-content:${an};${e.nw ? "white-space:nowrap;" : ""}${e.k0 ? `--k:${e.k0};` : ""}${e.vert ? "writing-mode:vertical-rl;" : ""}"><div class="in">${e.tx}</div></div>`;
}
function el(e, imgs) {
  const cls = `class="el${e.in ? " st" : ""}" data-in="${e.in || 0}" data-out="${e.out || 0}"`;
  // 한 줄 글자 (PDF에서 옮긴 글자): 원래 자리 너비에 맞춰 가로로만 늘이거나 줄임
  if (e.t === "tl") return `<div ${cls} style="left:${e.x}px;top:${e.y}px;width:${e.w}px;height:${e.h}px;overflow:visible"><span class="tl" data-w="${e.w}" style="font-size:${e.fs}px;color:${e.c};${e.b ? "font-weight:700;" : ""}">${e.s}</span></div>`;
  if (e.t === "p") {
    const src = imgs[e.src]; if (!src) return "";
    let inner;
    if (e.crop) {
      const [l, t, r, b] = e.crop, W = 100 / (100 - l - r), H = 100 / (100 - t - b);
      inner = `<img src="${src}" alt="" style="position:absolute;width:${W * 100}%;height:${H * 100}%;left:${-l * W}%;top:${-t * H}%">`;
    } else inner = `<img src="${src}" alt="" style="width:100%;height:100%;display:block">`;
    return `<div ${cls} style="${box(e)}overflow:hidden;${e.g === "ellipse" ? "border-radius:50%;" : e.rr ? `border-radius:${e.rr}px;` : ""}">${inner}</div>`;
  }
  if (e.t === "tb") {
    const cg = e.cols.map(w => `<col style="width:${w}px">`).join("");
    const rows = e.rows.map(r => `<tr style="height:${r.h}px">` + r.c.map(c => {
      if (!c) return "";
      const b = c.b || {}, bd = ["t", "r", "b", "l"].map(k => b[k] ? `border-${{ t: "top", r: "right", b: "bottom", l: "left" }[k]}:${b[k][1]}px solid ${b[k][0]};` : "").join("");
      const pad = c.pad ? `padding:${c.pad[1]}px ${c.pad[2]}px ${c.pad[3]}px ${c.pad[0]}px;` : "";
      return `<td${c.cs ? ` colspan="${c.cs}"` : ""}${c.rs ? ` rowspan="${c.rs}"` : ""} style="${c.f ? `background:${c.f};` : ""}${bd}${pad}vertical-align:${{ t: "top", ctr: "middle", b: "bottom" }[c.an || "t"]}">${c.tx}</td>`;
    }).join("") + "</tr>").join("");
    return `<div ${cls} style="${box(e)}"><table class="stb"><colgroup>${cg}</colgroup>${rows}</table></div>`;
  }
  // 도형
  const sv = (e.g && !["rect", "roundRect", "ellipse"].includes(e.g)) ? svgShape(e) : null;
  let bgc = "";
  if (!sv) {
    if (e.f) bgc += `background:${e.f};`;
    if (e.s) bgc += `box-shadow:inset 0 0 0 ${e.sw}px ${e.s};`;
    if (e.g === "ellipse") bgc += "border-radius:50%;";
    else if (e.rr) bgc += `border-radius:${e.rr}px;`;
  }
  const t = e.tx ? txHtml(e) : "";
  if (sv && !t) return sv.replace('class="sv"', cls);
  return `<div ${cls} style="${box(e)}${bgc}">${sv ? sv.replace(/style="[^"]*"/, 'style="position:absolute;inset:0;width:100%;height:100%;overflow:visible"') : ""}${t}</div>`;
}
/* 글자가 상자를 넘치면 글씨를 줄여 겹치지 않게 */
function fit(root) {
  root.querySelectorAll(".tl").forEach(t => {
    t.style.transform = ""; const w = t.offsetWidth, want = +t.dataset.w;
    if (w > 0 && want > 0) t.style.transform = `scaleX(${Math.min(1.25, Math.max(.6, want / w)).toFixed(3)})`;
  });
  root.querySelectorAll(".tx").forEach(tx => {
    const inn = tx.firstElementChild; if (!inn) return;
    const k0 = parseFloat(tx.style.getPropertyValue("--k")) || 1;
    let k = k0;
    const over = () => inn.scrollHeight > tx.clientHeight - parseFloat(getComputedStyle(tx).paddingTop) - parseFloat(getComputedStyle(tx).paddingBottom) + 1.5 || inn.scrollWidth > inn.clientWidth + 1.5;
    let guard = 0;
    while (over() && k > .5 && guard++ < 12) { k = Math.round((k - .04) * 100) / 100; tx.style.setProperty("--k", k); }
  });
  root.querySelectorAll(".stb td").forEach(td => {
    // 표 칸: 행 높이를 넘치면 줄임
    const k0 = 1; let k = k0, g = 0;
    const tr = td.parentElement, want = parseFloat(tr.style.height) || 0;
    if (!want) return;
    while (td.scrollHeight > want * (td.rowSpan || 1) + 2 && k > .6 && g++ < 10) { k -= .05; td.style.setProperty("--k", k.toFixed(2)); }
  });
}
function render(host, deck, i, step) {
  const s = deck.slides[i], imgs = deck.img;
  const bg = s.bg.img ? `background:url(${imgs[s.bg.img]}) center/100% 100% no-repeat;` : `background:${s.bg.c};`;
  host.innerHTML = `<div class="sl" style="width:${deck.w}px;height:${deck.h}px;${bg}">${s.els.map(e => el(e, imgs)).join("")}</div>`;
  setStep(host, step);
  scale(host, deck);
  const doFit = () => fit(host.firstElementChild);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(doFit); else doFit();
}
function setStep(host, step) {
  host.querySelectorAll(".el").forEach(e => {
    const a = +e.dataset.in, o = +e.dataset.out;
    e.classList.toggle("hid", (a && step < a) || (o && step >= o));
  });
}
function scale(host, deck) {
  const sl = host.firstElementChild; if (!sl) return;
  const k = host.clientWidth / deck.w;
  sl.style.transform = `scale(${k})`;
  host.style.height = deck.h * k + "px";
}
const css = `.sl{position:relative;transform-origin:0 0;overflow:hidden;font-family:${FONT};color:#111318;word-break:keep-all;line-height:1.2}
.sl .el{position:absolute;box-sizing:border-box}.sl .sv{position:absolute}
.sl .tx{position:absolute;inset:0;display:flex;flex-direction:column;box-sizing:border-box;overflow:visible}
.sl .tx .in{width:100%}.sl p{margin:0}.sl a{color:inherit}
.sl .stb{border-collapse:collapse;table-layout:fixed;width:100%;height:100%}.sl .stb td{box-sizing:border-box;overflow:hidden}
.sl .el.hid{visibility:hidden}
.sl .tl{position:absolute;left:0;top:50%;white-space:nowrap;line-height:1;transform-origin:0 50%;translate:0 -50%;letter-spacing:-.01em}`;
const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
window.SL = { load, render, setStep, scale };
})();
