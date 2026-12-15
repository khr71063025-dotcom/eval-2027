"""이미지 PDF(+OCR 글자층) → 코드 슬라이드: 글자는 코드로, 글자를 지운 바탕은 그림으로"""
import pymupdf, numpy as np, cv2, io, base64, json, sys, re
from PIL import Image
SRC, OUT = sys.argv[1], sys.argv[2]
W, H = 1280, 720
PUA = re.compile(r'[-]')
def hexc(c): return '#%02x%02x%02x' % tuple(int(v) for v in c)
ARROW = '<svg viewBox="0 0 26 14" style="width:1.05em;height:.6em;vertical-align:.05em;overflow:visible"><path d="M1 7h21M16 1.5l6.5 5.5-6.5 5.5" stroke="currentColor" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>'
def esc(s): return s.replace('&','&amp;').replace('<','&lt;').replace('>','&gt;').replace('→', ARROW)
doc = pymupdf.open(SRC)
slides, imgs = [], {}
for pn, page in enumerate(doc):
    sc = W / page.rect.width
    pix = page.get_pixmap(matrix=pymupdf.Matrix(sc*2, sc*2))
    big = np.frombuffer(pix.samples, np.uint8).reshape(pix.height, pix.width, pix.n)[:, :, :3].copy()
    img = cv2.resize(big, (W, H), interpolation=cv2.INTER_AREA)  # RGB
    mask = np.zeros((H, W), np.uint8)
    els = []
    for b in page.get_text('rawdict')['blocks']:
        for l in b.get('lines', []):
            if l['dir'][0] < 0.99: continue  # 세로 글자 등은 그림으로 둠
            chars = [dict(ch, sz=sp['size']) for sp in l['spans'] for ch in sp['chars']]
            size = max(sp['size'] for sp in l['spans']) * sc
            if size < 11: continue
            # 줄 바탕색
            lx0, ly0, lx1, ly1 = [v * sc for v in l['bbox']]
            LX0, LY0, LX1, LY1 = int(max(0, lx0 - 2)), int(max(0, ly0 - 1)), int(min(W, lx1 + 3)), int(min(H, ly1 + 2))
            ring = np.concatenate([img[max(0, LY0-3):LY0, LX0:LX1].reshape(-1, 3), img[LY1:LY1+3, LX0:LX1].reshape(-1, 3),
                                   img[LY0:LY1, max(0, LX0-3):LX0].reshape(-1, 3), img[LY0:LY1, LX1:LX1+3].reshape(-1, 3)]).astype(np.int16)
            if not len(ring): continue
            bg = np.median(ring, 0)
            # 글자마다 색을 재고, 같은 색끼리 묶음
            groups = []
            for ch in chars:
                c = ch['c']
                if PUA.match(c): groups.append(None); continue  # 아이콘은 그림으로 남김
                x0, y0, x1, y1 = [v * sc for v in ch['bbox']]
                X0, Y0, X1, Y1 = int(max(0, x0)), int(max(0, ly0)), int(min(W, x1 + 1)), int(min(H, ly1 + 1))
                col = None
                if c.strip() and X1 > X0 and Y1 > Y0:
                    box = img[Y0:Y1, X0:X1].astype(np.int16); dist = np.sqrt(((box - bg) ** 2).sum(-1))
                    if dist.max() > 40:
                        m = dist > max(40, dist.max() * 0.45); far = box[dist >= np.percentile(dist[m], 60)] if m.sum() >= 3 else box[m]
                        if len(far): col = np.median(far, 0)
                g = groups[-1] if groups else None
                if g is not None and (col is None or g['col'] is None or np.sqrt(((col - g['col']) ** 2).sum()) < 75):
                    g['chars'].append(ch)
                    if col is not None: g['cols'].append(col); g['col'] = np.median(g['cols'], 0)
                else:
                    groups.append({'chars': [ch], 'cols': [col] if col is not None else [], 'col': col})
            for g in groups:
                if not g: continue
                txt = ''.join(ch['c'] for ch in g['chars']).replace('\xa0', ' ')
                if not txt.strip() or g['col'] is None: continue
                cs = [ch for ch in g['chars'] if ch['c'].strip()]
                x0 = min(ch['bbox'][0] for ch in cs) * sc; x1 = max(ch['bbox'][2] for ch in cs) * sc
                y0, y1 = ly0, ly1
                X0, Y0, X1, Y1 = int(max(0, x0 - 2 - size * 0.05)), int(max(0, y0 - 1)), int(min(W, x1 + 3 + size * 0.18)), int(min(H, y1 + 2))
                box = img[Y0:Y1, X0:X1].astype(np.int16); dist = np.sqrt(((box - bg) ** 2).sum(-1))
                mm = np.zeros((H, W), np.uint8); mm[Y0:Y1, X0:X1] = (dist > max(25, dist.max() * 0.22)).astype(np.uint8) * 255
                kd = max(3, int(round(size * 0.10)) | 1)
                mask |= cv2.dilate(mm, np.ones((kd, kd), np.uint8))
                frac = (dist > max(40, dist.max() * 0.45)).mean()
                gs = max(ch['sz'] for ch in cs) * sc
                # 같은 줄의 작은 글자(부제목 등)는 제 크기로: 글자 높이로 다시 잼
                ink = np.where((dist > max(40, dist.max() * 0.45)).any(1))[0]
                if len(ink) > 2: gs = min(gs, (ink[-1] - ink[0] + 1) / 0.78)
                bold = frac > 0.22 or gs >= 26
                yc = (Y0 + (ink[0] + ink[-1]) / 2) if len(ink) > 2 else (y0 + y1) / 2
                els.append({'t': 'tl', 'x': round(x0, 1), 'y': round(yc - gs / 2, 1), 'w': round(x1 - x0, 1), 'h': round(gs, 1),
                            's': esc(txt.strip()), 'fs': round(gs * 0.92, 1), 'c': hexc(g['col']), 'b': 1 if bold else 0})
    mask = cv2.dilate(mask, np.ones((3, 3), np.uint8), iterations=1)
    clean = cv2.inpaint(cv2.cvtColor(img, cv2.COLOR_RGB2BGR), mask, 4, cv2.INPAINT_TELEA)
    b = io.BytesIO(); Image.fromarray(cv2.cvtColor(clean, cv2.COLOR_BGR2RGB)).save(b, 'WEBP', quality=90, method=4)
    k = f'bg{pn+1}'; imgs[k] = 'data:image/webp;base64,' + base64.b64encode(b.getvalue()).decode()
    slides.append({'bg': {'img': k}, 'els': els})
    print(pn + 1, len(els), file=sys.stderr)
json.dump({'w': W, 'h': H, 'slides': slides, 'img': imgs}, open(OUT, 'w'), separators=(',', ':'), ensure_ascii=False)
