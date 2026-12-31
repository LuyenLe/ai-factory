"""Gộp kho tra cứu cho người lớn -> site/kho/<chữ cái>.js
Nguồn: a_c, d_k, l_q, r_y, cadao (tự biên soạn nghĩa); 120 câu của phần trẻ em; VIVID (MIT, ReML-AI, LREC 2026) nếu có vivid.csv."""
import csv, json, os, re, subprocess, unicodedata as u
os.chdir(os.path.dirname(os.path.abspath(__file__)))
DAU = {'\u0300': 1, '\u0309': 2, '\u0303': 3, '\u0301': 4, '\u0323': 5}; AZ = 'aăâbcdđeêfghijklmnoôơpqrstuưvwxyz'
def tieng(w):  # xếp như từ điển: từng tiếng một, so chữ cái trước, dấu thanh sau
    d = u.normalize('NFD', w); t = max([DAU.get(c, 0) for c in d] + [0]); g = u.normalize('NFC', ''.join(c for c in d if c not in DAU))
    return [AZ.find(c) for c in g], t
thu = lambda s: [tieng(w) for w in re.sub(r'[^\w ]', ' ', s.lower()).split()]
khoa = lambda s: re.sub(r'\W+', '', u.normalize('NFC', s.lower()).replace('uỷ', 'ủy').replace('oà', 'òa').replace('hoạ', 'họa').replace('kỳ', 'kì').replace('lý', 'lí').replace('quý', 'quí').replace('kỹ', 'kĩ').replace('mỹ', 'mĩ'))
sach = lambda s: re.sub(r'\s+', ' ', re.sub(r'\s+([,.;:)?!])', r'\1', u.normalize('NFC', s).replace('\n', ' / '))).strip()
hoa = lambda s: s[:1].upper() + s[1:]
cham = lambda s: s if not s or s[-1] in '.!?…”)' else s.rstrip(' ;,:') + '.'
K = {}
def them(s, n, loai, nguon):
    s = hoa(sach(s).rstrip(' .;,')); n = cham(hoa(sach(n)))
    if khoa(s) and khoa(s) not in K: K[khoa(s)] = [s, n, loai, nguon]
for d in json.loads(subprocess.check_output(['node', '-e', "const X=require('../cong-cu/nap');console.log(JSON.stringify(X.CAU.map(d=>[d.s,d.n,d.k])))"])): them(d[0], d[1], {'tn': 1, 'tu': 1, 'cd': 2}[d[2]], 0)
for f in ('a_c', 'd_k', 'l_q', 'r_y', 'cadao'):
    for l in open(f + '.txt', encoding='utf8'):
        if '|' in l: a, b = l.rstrip('\n').split('|'); them(a, b, 2 if f == 'cadao' else 1, 0)
tu = len(K); bo = []
TUC = re.compile(r'\b(cứt|đái|đĩ|trôn|lồn|cặc|buồi|đéo|địt|hiếp|mọi rợ|dâm|gái hoá|ỉa|đít|hơi trai)\b')
if os.path.exists('vivid.csv'):
    for r in csv.DictReader(open('vivid.csv', encoding='utf-8-sig')):
        s, m = sach(r['Idiom_Proverb']), sach(r['Meaning'])
        if re.match('(?i)cà răng căng tai|mắt lồi mắt trố', s) or TUC.search(s.lower() + ' ' + m.lower()) or len(m) < 6 or len(s) < 5 or not re.match(r'^\w', s): bo.append(s); continue
        m = re.sub(r'^\(\s*(?!.*?\).*?\w)', '', m); m = re.sub(r'\(\s+', '(', m); m = re.sub(r'\s+:', ':', m)
        g = re.match(r'^\((.*?)\)\.?\s*(.+)$', m)
        if g and ':' in g[1]: m = hoa(g[2].strip()) + ' (' + g[1].strip(' .') + '.)'
        m = re.sub(r'\s*“[^”]*(”|$)\s*(\([^)]*\))?\s*[.;,]?', ' ', m); m = re.sub(r'\((cd|TT\.?|tng)\)', '', m).strip(' .;')  # bỏ thơ văn trích dẫn, chỉ giữ phần giải nghĩa
        if len(m) > 260: m = re.sub(r'\s*\([^)]*(\)|$)', '', m)
        if len(m) > 260: m = re.split(r'(?<=[.;]) ', m)[0].rstrip(';')
        if len(m) < 6: bo.append(s); continue
        m = re.sub(r'^(Ý nói|Có nghĩa|Nghĩa là|Ý là)\s*:?\s*', '', m); m = re.sub(r'(?<=[.) ])(Ý nói|Có nghĩa)\s*:\s*', '', m); them(s, m.lstrip('. '), 1, 1)
R = sorted(K.values(), key=lambda x: thu(x[0])); A = {}
for r in R: A.setdefault(AZ[thu(r[0])[0][0][0]], []).append(r)
G = {}
for k, v in A.items(): G.setdefault({'ă': 'a', 'â': 'a', 'ê': 'e', 'ô': 'o', 'ơ': 'o', 'ư': 'u'}.get(k, k), []).extend(v)
os.makedirs('../site/kho', exist_ok=True); ten = lambda k: 'dd' if k == 'đ' else k
for f in os.listdir('../site/kho'): os.remove('../site/kho/' + f)
# mỗi câu: [câu, nghĩa, loại (1 thành ngữ tục ngữ, 2 ca dao), nguồn (0 tự biên soạn, 1 VIVID)]
for k, v in G.items():
    v.sort(key=lambda x: thu(x[0])); open(f'../site/kho/{ten(k)}.js', 'w', encoding='utf8').write(f'KHOTRA[{json.dumps(k, ensure_ascii=False)}] = [\n' + ',\n'.join(json.dumps(x, ensure_ascii=False) for x in v) + '\n];\n')
muc = sorted(((k, ten(k), len(v)) for k, v in G.items()), key=lambda x: AZ.find(x[0])); open('../site/kho/muc.js', 'w', encoding='utf8').write('const KHOTRA = {}, MUCTRA = ' + json.dumps(muc, ensure_ascii=False) + ';\n')
print('tự biên soạn', tu, '| cả kho', len(R), '| ca dao', sum(r[2] == 2 for r in R), '| bỏ', len(bo), bo[:12]); print(muc)
