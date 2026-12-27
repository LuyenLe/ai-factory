#!/usr/bin/env python3
"""Dựng nội dung: content/src/*.txt -> content/tNN.json + tools/clips.json (danh sách âm thanh).
Cần: pip install pypinyin jieba"""
import re,json,glob,os,hashlib,sys
import jieba
from pypinyin import pinyin,Style,load_phrases_dict
from pypinyin.contrib.tone_convert import to_tone3
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HAN=re.compile(r'[\u4e00-\u9fff]')
VOICE={'小阮':'ruan','李静':'li','王经理':'wang','小林':'lin','张工':'zhang','陈总':'chen','客户':'khach','供应商':'khach','司机':'chen',
'妈妈':'li','爸爸':'chen','老师':'wang','店员':'li','服务员':'zhang','朋友':'lin','医生':'chen','邻居':'wang','路人':'wang','售票员':'li','师傅':'chen','前台':'li','工作人员':'zhang','房东':'wang','对方':'chen'}
WORDS='''人事部 技术部 越南人 越南盾 越南文 小阮 小林 李静 李姐 张工 陈总 王经理 新来的 说一遍 一下 一点儿 有点儿 早点儿 快点儿 慢一点儿 没听懂 听不懂 听清楚 听不清楚
看不清楚 看清楚 来不了 去不了 连不上 找不到 打不开 做不完 来得及 来不及 还可以 不好意思 没问题 没关系 没错 怎么样 怎么回事 自我介绍 试用期 百分之 贵公司 月薪 工程师 总经理
销售数据 会议室 会议记录 截止日期 会后 下班前 下个月 上个月 下周 上周 下周一 下周四 下下周 星期一 星期二 星期三 星期四 星期五 星期天 星期日 半个小时 安全帽 工作服 不良率
不合格 送货单 送货 点数 物流 单号 订单号 报价单 工资条 加班费 劳动合同 辞职 续签 以茶代酒 生意兴隆 身体健康 牛肉面 面馆 服务员 千万别 幸好 过奖 差得远 输入法 单字 词组 收到
回头见 到时候 多关照 哪里人 哪儿 这儿 那儿 三号 二号 新员工 贸易公司 胡志明市 河内大学 工商管理 您贵姓 贵姓 刚毕业 备用 对不起 太好了 谢谢你 辛苦了 打印机 手机 AA制 一刻 送终 送钟'''.split()
for w in WORDS: jieba.add_word(w,freq=200000)
for w in ['好的','在的','的吗','了吗','是在','你说','您说','还没','我姓','这家','哪家','有没有','能不能','忙不忙','是不是','可不可以']:
    jieba.del_word(w)
P={'点数':'diǎn shǔ','来不了':'lái bu liǎo','去不了':'qù bu liǎo','听不懂':'tīng bu dǒng','找不到':'zhǎo bu dào','打不开':'dǎ bu kāi','连不上':'lián bu shàng','做不完':'zuò bu wán','来不及':'lái bu jí','来得及':'lái de jí',
'看不清楚':'kàn bu qīng chu','听不清楚':'tīng bu qīng chu','听清楚':'tīng qīng chu','清楚':'qīng chu','不良率':'bù liáng lǜ','人事部':'rén shì bù','生意兴隆':'shēng yi xīng lóng','差得远':'chà de yuǎn','送货':'sòng huò','行':'xíng',
'怎么':'zěn me','什么':'shén me','什么时候':'shén me shí hou','时候':'shí hou','到时候':'dào shí hou','有时候':'yǒu shí hou','有的':'yǒu de','为什么':'wèi shén me','名字':'míng zi','意思':'yì si','好意思':'hǎo yì si','不好意思':'bù hǎo yì si','认识':'rèn shi','明白':'míng bai','知道':'zhī dào','告诉':'gào su','麻烦':'má fan','舒服':'shū fu','休息':'xiū xi','关系':'guān xi','没关系':'méi guān xi','客气':'kè qi','东西':'dōng xi','事情':'shì qing','先生':'xiān sheng','漂亮':'piào liang','称呼':'chēng hu','我们':'wǒ men','你们':'nǐ men','他们':'tā men','生意':'shēng yi','早上':'zǎo shang','晚上':'wǎn shang','衣服':'yī fu','工作服':'gōng zuò fú','谢谢':'xiè xie','谢谢你':'xiè xie nǐ','哪里':'nǎ lǐ','那儿':'nàr','这儿':'zhèr','哪儿':'nǎr','办法':'bàn fǎ','主意':'zhǔ yi','对不起':'duì bu qǐ','怎么样':'zěn me yàng','消息':'xiāo xi','骗子':'piàn zi','单子':'dān zi','例子':'lì zi','听起来':'tīng qǐ lái','过来':'guò lái','送过来':'sòng guò lái','停下来':'tíng xià lái','记下来':'jì xià lái','写下来':'xiě xià lái','上面':'shàng miàn','喜欢':'xǐ huan','地方':'dì fang','朋友':'péng you','那位':'nà wèi','还有':'hái yǒu','还是':'hái shi','还剩':'hái shèng','还差':'hái chà','还差得远':'hái chà de yuǎn','好好':'hǎo hǎo','重启':'chóng qǐ','重新':'chóng xīn','考虑':'kǎo lǜ','考虑考虑':'kǎo lü kǎo lü','晚到':'wǎn dào','下次':'xià cì','教我':'jiāo wǒ','教':'jiāo','看看':'kàn kan','试试':'shì shi','想想':'xiǎng xiang','等等':'děng deng','太太':'tài tai','妈妈':'mā ma','爸爸':'bà ba','哥哥':'gē ge','弟弟':'dì di','姐姐':'jiě jie','妹妹':'mèi mei','奶奶':'nǎi nai','爷爷':'yé ye','哎呀':'āi yā','卡了':'kǎ le','长':'cháng','供应商':'gōng yìng shāng','答复':'dá fù','得很好':'de hěn hǎo','了解':'liǎo jiě','一会儿':'yí huìr','人家':'rén jia','大夫':'dài fu','便宜':'pián yi','多久':'duō jiǔ','招待':'zhāo dài','大家':'dà jiā','参加':'cān jiā','注意':'zhù yì','损坏':'sǔn huài','运输':'yùn shū','AA':'','查一下':'chá yí xià'}
load_phrases_dict({k:[[x] for x in v.split()] for k,v in P.items() if v and 'r' not in [s[-1] for s in v.split() if len(s)>2 and s[-1]=='r']})
for k in P:
    if v:=P[k]: jieba.add_word(k,freq=50000) if len(k)>1 and k not in('得很好','卡了','教我','查一下','送过来','还差得远','有的') else None
TONES={c:t for t,s in enumerate(['āēīōūǖ','áéíóúǘ','ǎěǐǒǔǚ','àèìòùǜ'],1) for c in s}
tone=lambda s: next((TONES[c] for c in s if c in TONES),0)
SPLIT={k.replace(' ',''):k.split() for k in '''你 好|您 好|谢谢 你|请 等 一下|我 会|还 要|很 快|想 来|慢慢 来|别 着急|坐 电梯|往 右 走|往 右|往前 走|往 左|把 门|说 一遍|看 一遍|新来 的|多 关照|太 好 了|这 位|那 位|这 次|多 花|
哪里 人|越南 人|哪 家|这 件|那 件|有 件 事|有事|马上 发|太 小|太 晚|发给 您|都 行|晚 了|久 等|祝 您|我 就要|不 太 能|咖啡 吧|真 不错|不 想|千万 别|自我 介绍|胡志明市|河内 大学|贸易 公司|劳动 合同|销售 数据|会议 记录|截止 日期|
错误 代码|新年 快乐|合作 愉快|还 剩|年 假|辛苦 了|差 得 远|不 合格|以 茶 代 酒|生意 兴隆|身体 健康|能 不 能|一直 往前 走|先 交|发 到|两 件 事|百分之 十|人事 部|技术 部|慢 一点儿|还 可以|下班 前|对 不 对|不 好意思|不 好|说 错|选 错|看 完|做 完|下 个 月|上 个 月|半 个 小时|贵 公司'''.replace('\n','').split('|')}
NAME={'小阮':'Xiǎo Ruǎn','小林':'Xiǎo Lín','小陈':'Xiǎo Chén','王经理':'Wáng jīnglǐ','张工':'Zhāng gōng','陈总':'Chén zǒng','李静':'Lǐ Jìng','李姐':'Lǐ jiě','阮明':'Ruǎn Míng','阮':'Ruǎn','陈':'Chén','张':'Zhāng','文安':"Wén'ān",'越南':'Yuènán','越南文':'Yuènánwén','越南盾':'Yuènándùn','河内':'Hénèi','上海':'Shànghǎi','胡志明市':'Hú Zhìmíng Shì','中文':'Zhōngwén','英文':'Yīngwén','英语':'Yīngyǔ','微信':'Wēixìn','钉钉':'Dīngdīng','下个月':'xià ge yuè','上个月':'shàng ge yuè','拼音':'pīnyīn'}
DIG='零一二三四五六七八九十百千万两第号月'
def han_py(text):
    """pinyin từng chữ (đã biến điệu 不/一), theo từ đã tách; hỗ trợ {字|yīn}"""
    forced={};clean='';i=0
    for m in re.finditer(r'\{([^|{}]+)\|([^}]+)\}|(.)',text,re.S):
        if m[1]:
            for c,p in zip(m[1],m[2].split()): forced[len(clean)]=p;clean+=c
        else: clean+=m[3]
    toks=[t for t in jieba.cut(clean,HMM=False)]
    toks=[y for t in toks for y in SPLIT.get(t,[t])]
    py=[];
    for t in toks:
        r=[x[0] for x in pinyin(t,style=Style.TONE,errors=lambda x:list(x))]
        if len(r)!=len(t): r=[pinyin(c,style=Style.TONE,errors=lambda x:list(x))[0][0] for c in t]
        py+=r
    assert len(py)==len(clean),(clean,py)
    for k,v in forced.items(): py[k]=v
    for k,c in enumerate(clean):
        nx=next((py[j] for j in range(k+1,len(clean)) if HAN.match(clean[j])),'') if k+1<len(clean) and HAN.match(clean[k+1]) else ''
        pv=clean[k-1] if k else '';nc=clean[k+1] if k+1<len(clean) else ''
        if k in forced: continue
        if c=='不' and py[k]!='bu':
            py[k]='bú' if tone(nx)==4 or nc=='个' else 'bù'
            if pv and pv==nc and HAN.match(pv) and (k<2 or clean[k-2]!='不'): py[k]='bu'
        if c=='一':
            nt=tone(nx)
            if (pv in '第十期周月' and pv) or nc in '月号楼二三四五六七八九' and nc or not nx or (nc=='、'): py[k]='yī'
            elif pv and pv==nc: py[k]='yi'
            elif nc=='个' or nt==4: py[k]='yí'
            else: py[k]='yì'
    at=0
    for t in toks:   # chữ đa âm theo vai trò trong câu
        if at not in forced:
            if t=='得': py[at]='de'
            if t=='假' : py[at]='jià'
            if t=='谁': py[at]='shéi'
            if t=='哦': py[at]='ò'
            if t=='啊' and at+1<len(clean) and clean[at+1]=='，': py[at]='ā'
            if t=='过' and at and clean[at-1] in '试做实习过去到吃看听': py[at]='guo'
        at+=len(t)
    return clean,toks,py
def zh(text):
    clean,toks,py=han_py(text);out=[];i=0
    for t in toks:
        p=py[i:i+len(t)];i+=len(t)
        if not HAN.search(t):
            if out and not HAN.search(out[-1][0]) and False: pass
            out.append([t]);continue
        q=[]
        for c,s in zip(t,p):
            if c=='儿' and q and t not in('儿子','女儿'): q[-1]+='r'
            else: q.append(s)
        j=''
        for s in q: j+=("'" if j and s[0] in 'aāáǎàeēéěèoōóǒò' else '')+s
        if t=='明' and out and out[-1][0]=='阮': j='Míng'
        out.append([t,NAME.get(t,j)])
    m=[]
    for t in out:  # gộp dấu câu và chữ Latin liền nhau
        if len(t)==1 and m and len(m[-1])==1: m[-1][0]+=t[0]
        else: m.append(t)
    return {'t':clean,'w':m}
clips={}
def clip(text,voice,lesson):
    t=re.sub(r'\{([^|{}]+)\|[^}]+\}',r'\1',text)
    if not HAN.search(t): return None
    k=hashlib.md5((voice+t).encode()).hexdigest()[:8]
    _,toks,py=han_py(text);ph=[];i=0      # âm đọc từng từ, dạng ni3 hao3, để đưa thẳng vào giọng đọc
    for w in toks:
        ph.append([to_tone3(x,neutral_tone_with_five=True) if HAN.match(c) else c for c,x in zip(w,py[i:i+len(w)])]);i+=len(w)
    clips.setdefault(lesson,{})[k]=[t,voice,ph];return k
def pair(s):
    a,b=s.split('=',1);return a.strip(),b.strip()
def parse(path):
    T=None;L=None;S=None;turn=None;alt=0
    for n,line in enumerate(open(path,encoding='utf-8'),1):
        line=line.rstrip('\n')
        if not line.strip(): continue
        try:
            if line.startswith('#T '):
                parts=[x.strip() for x in line[3:].split('|')];a,b,c=parts[0],parts[1],parts[2];lv=parts[3] if len(parts)>3 else ''
                T={'id':int(a),'name':b,'desc':c,**({'level':lv} if lv else {}),'lessons':[]};continue
            if line.startswith('## '):
                a,b,c=[x.strip() for x in line[3:].split('|')];L={'id':a,'name':b,'goal':c,'dialog':[],'vocab':[],'points':[],'quiz':[]};T['lessons'].append(L);S=None;continue
            i=L['id'];h=line[0];r=line[1:].strip()
            def Z(t,v): z=zh(t);z['a']=clip(t,v,i);return z
            if h=='~': L['scene']=r
            elif h=='+' :
                a,vi=pair(r);w,hv=[x.strip() for x in a.split('^')];vi,_,note=vi.partition(';');alt+=1
                L['vocab'].append({**Z(w,'li' if alt%2 else 'wang'),'hv':hv,'vi':vi.strip(),**({'note':note.strip()} if note else {})})
            elif h=='*':
                head,_,rest=r.partition(': ');parts=rest.split(' || ');ex=[]
                for e in parts[1:]:
                    a,b=pair(e);alt+=1;ex.append({**Z(a,'lin' if alt%2 else 'wang'),'vi':b})
                L['points'].append({'h':head,'x':parts[0].strip(),'ex':ex})
            elif h=='?':
                parts=[x.strip() for x in r.split(' :: ')];opts=[]
                for o in parts[1:]:
                    a,b=pair(o);ok=a.startswith('*');a=a.lstrip('*').strip()
                    opts.append({'x':a,'fb':b,**({'ok':1} if ok else {}),**({'a':clip(a,'lin',i)} if ok and HAN.match(a[0]) else {})})
                assert sum('ok' in o for o in opts)==1
                L['quiz'].append({'q':parts[0],'o':opts})
            elif h=='!': L['tip']=r
            elif h=='=': L.setdefault('text',[]).append(r)
            elif line.startswith('<>'):
                a,b=line[2:].split(' / ');b,_,note=b.partition(' ; ');x,y=pair(a),pair(b)
                L.setdefault('pairs',[]).append({'a':{**Z(x[0],'li'),'vi':x[1]},'b':{**Z(y[0],'li'),'vi':y[1]},'note':note.strip()})
            elif h=='$':
                a,b=[x.strip() for x in r.split('|')];S=L['play']={'name':a,'goal':b,'turns':[]}
            elif h=='>':
                who,rest=r.split(': ',1);a,b=pair(rest);turn={'who':who,**Z(a,VOICE[who]),'vi':b,'o':[]};S['turns'].append(turn)
            elif h=='-' and S:
                g,rest=r[0],r[1:].strip();rest,fb=rest.split(' -> ');a,b=pair(rest)
                o=Z(a,'ruan') if g!='x' else zh(a);turn['o'].append({'g':g,**o,'vi':b,'fb':fb.strip()})
            else:
                who,rest=line.split(': ',1);a,b=pair(rest);assert who in VOICE,who
                L['dialog'].append({'who':who,**Z(a,VOICE[who]),'vi':b})
        except Exception as e:
            sys.exit(f'{path}:{n}: {e!r}\n  {line}')
    return T
if __name__=='__main__':
    idx=[]
    for f in sorted(glob.glob(ROOT+'/content/src/[0-9]*.txt')):
        T=parse(f);json.dump(T,open(f"{ROOT}/content/t{T['id']:02d}.json",'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
        idx.append({k:T[k] for k in('id','name','desc')}|({'level':T['level']} if 'level' in T else {})|{'lessons':[{k:l[k] for k in('id','name','goal')}|{'play':1 if 'play' in l else 0,'v':len(l['vocab'])} for l in T['lessons']]})
    json.dump(idx,open(ROOT+'/content/index.json','w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
    json.dump(clips,open(ROOT+'/tools/clips.json','w',encoding='utf-8'),ensure_ascii=False,indent=0)
    print(sum(len(t['lessons']) for t in idx),'bài;',sum(len(c) for c in clips.values()),'đoạn âm thanh;',sum(len(v[0]) for c in clips.values() for v in c.values()),'chữ')
