import json, re, sys
n, src, old_path = sys.argv[1], sys.argv[2], sys.argv[3]
d = json.load(open(src)); old = json.load(open(old_path))
qr = [e for e in old['slides'][0]['els']]  # 표지 QR 카드
d['slides'][0]['els'] += qr
for e in qr:
    if e.get('src'): d['img'][e['src']] = old['img'][e['src']]
last = old['slides'][-1]; d['slides'].append(last)
for k in set(re.findall(r'"(?:src|img)":"([^"]+)"', json.dumps(last))): d['img'][k] = old['img'][k]
json.dump(d, open(f'/home/claude/eval-2027/c{n}/slides.json', 'w'), separators=(',', ':'), ensure_ascii=False)
print(n, len(d['slides']))
