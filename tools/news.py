"""Refresh only public notices. No visitor data, remote models or API keys."""
from datetime import datetime, timedelta, timezone
from pathlib import Path
import concurrent.futures as futures
import html, json, re, sys, time
import urllib.request
import xml.etree.ElementTree as ET

KST = timezone(timedelta(hours=9))
ROOT = Path(__file__).resolve().parents[1]
FILE = ROOT / "news.json"
FEEDS = "env gov economy welfare culture traffic safe".split()
HOST = "https://news.seoul.go.kr/"
# Match the subject of the headline before looking at the body.
TOPICS = [
 ("끼니|급식|세 끼|든든한끼|도시락","복지","식사와 돌봄","어릴 때 방학이면 집에서 어떤 음식을 자주 드셨어요?",1),
 ("한파|폭설|무더위|폭염|강추위|눈길|장마|폭우", "날씨", "날씨 소식", "날씨가 궂은 날, 식구들과 집에서 무엇을 하며 지내셨어요?",1),
 ("철도|기차|열차|지하철", "생활","기차와 전철","기차나 전철을 타고 떠난 여행 중 어디가 가장 기억나세요?",3),
 ("버스|교통|정류장|따릉이","생활","동네 교통","예전에 자주 타시던 버스는 어디까지 갔나요?",3),
 ("일자리|취업|직업|직장","생활","일자리 소식","처음 일하던 곳에서 누가 가장 많이 도와주셨어요?",3),
 ("한강|강변|하천","생활","강가 나들이","강가에 놀러 갔을 때 누구와 무엇을 하셨나요?",1),
 ("공원|숲길|산책|정원|나무|꽃길","생활","산책과 나들이","예전에 즐겨 걷던 길에 어떤 꽃이나 나무가 있었나요?",1),
 ("미술|공예|전시|박물관|사진전","생활","그림과 전시","집에 걸어 두었던 그림이나 사진 중 무엇이 생각나세요?",1),
 ("공연|음악|노래|연주|국악|축제|영화","생활","문화 나들이","동네 잔치나 공연에서 들었던 노래 중 어떤 곡이 생각나세요?",1),
 ("도서관|독서|책방|서점","생활","책 이야기","어릴 적 읽었던 책이나 들었던 이야기 중 무엇이 기억나세요?",1),
 ("시장|장보기|장터|김장|먹거리|전통음식|농산물","생활","장보기와 먹거리","장날에 꼭 사 오시던 먹거리는 무엇이었나요?",3),
 ("기부|기증|나눔|봉사|후원|이웃","나눔","이웃 소식","이웃과 음식을 나눠 드셨던 날이 기억나세요?",1),
 ("건강|병원|보건|치매|예방접종|운동|걷기|검진|체육","건강","건강한 생활","예전에 친구들과 즐기던 놀이나 운동은 무엇인가요?",1),
 ("어르신|노인|돌봄|복지|연금|경로당|장애인|지원금","복지","돌봄과 복지","살면서 큰 힘이 되어 준 분은 누구였나요?",3),
 ("서울생활|달라지는|주민센터|시민안내|생활정보","생활","우리 동네 소식","지금 사시는 동네에서 예전과 가장 달라진 곳은 어디인가요?",3),
 ("교육|배움|강좌|학교|수업|배우기","생활","배움의 즐거움","처음에는 서툴렀지만 배우고 나서 즐거웠던 일은 무엇인가요?",1),
 ("전통|한옥|역사|문화유산|고궁","생활","옛 모습","어릴 적 살던 집에서 가장 좋아한 곳은 어디였나요?",1),
]
WORDS = {
 "한파":"갑자기 찾아오는 심한 추위", "운행":"차나 열차가 정해진 길을 다니는 일",
 "휴관일":"문을 열지 않는 날","운영시간":"문을 열고 이용할 수 있는 시간",
 "정책":"시나 나라가 어떤 일을 하기로 정한 방침","시설":"여러 사람이 쓰도록 만든 건물이나 장소",
 "인공지능":"컴퓨터가 사람처럼 말을 알아듣거나 문제를 푸는 기술","모집":"함께할 사람을 모으는 일",
 "참여자":"함께하는 사람","일정":"일을 하기로 정한 때","행사":"여럿이 모여 함께하는 일",
 "지원":"도움이 필요한 사람이나 단체를 돕는 일","전시":"그림이나 물건을 사람들이 볼 수 있게 펼쳐 놓는 일",
 "시민":"그 도시에 사는 사람","공연":"여러 사람 앞에서 노래나 연극 등을 보여 주는 일",
 "무료":"돈을 내지 않아도 된다는 뜻","신청":"무엇을 하고 싶다고 알리는 일",
 "발행일":"소식을 처음 알린 날","출처":"소식을 처음 전한 곳"
}
BLOCK = re.compile(r"공모|명단|인사발령|입찰|공고|특별공급|당첨|합격|분양|조사$|채용|감사결과|처분|위반|범죄|사망|기자설명|속보|보도해명|설명자료|선거|당선|투표")
def clean(value):
    s = html.unescape(re.sub(r'<[^>]*>', ' ', value or ''))
    return re.sub(r'\s+', ' ', s).strip()

def easy(s):
    for k,v in [
        ("정책별 대상과 시행 시기는 서울시 누리집 등의 전자책에서 확인할 수 있습니다","어떤 분이 언제부터 도움을 받을 수 있는지는 서울시 홈페이지의 전자책에서 볼 수 있어요"),
        ("초등학생에게 겨울방학 세 끼와 돌봄을 제공하는 사업입니다","초등학생에게 겨울방학 동안 하루 세 끼를 주고 아이들을 돌봐요"),
        ("우선 선발합니다","먼저 뽑아요"),("까지이며, 맞벌이","까지예요. 맞벌이"),
        ("상·하행 운행이 중단될 예정입니다","는 양쪽 방향 모두 운행을 쉴 예정이에요"),
        ("운행이 중단될 수 있습니다","다니지 않을 수 있어요"),
        ("이용객 안전을 위해 기온이","안전을 위해 기온이"),
        ("선발할 예정입니다","뽑을 예정이에요"),("공개할 예정입니다","공개할 예정이에요"),
        ("운영합니다","운영해요"),
        ("알려드립니다","알려 드려요"),("확인할 수 있습니다","확인할 수 있어요"),
        ("부서 사정에 따라 일부 변경될 수 있습니다","바뀔 수 있어요"),
        ("세부 일정","자세한 일정"),("누리집","홈페이지"),("AI 직무교육이 의무화되며","인공지능 교육이 꼭 필요하며"),
        ("지원이 확대될 예정입니다","지원을 늘릴 예정이에요"),("휴관일은","쉬는 날은"),
        ("제공합니다","드려요"),("실시합니다","진행해요"),("개최합니다","열어요"),
        ("예정입니다","예정이에요"),("있습니다","있어요"),("없습니다","없어요"),
        ("됩니다","돼요"),("합니다","해요"),("입니다","이에요")]:
        s=s.replace(k,v)
    s=re.sub(r'([가-힣]) 는 양쪽',r'\1는 양쪽',s)
    s=re.sub(r'(\d+)~(\d+)시',r'\1시부터 \2시까지',s)
    s=s.replace("까지에 운영해요","까지 운영해요")
    s=re.sub(r'(\d+)시부터 (\d+)시까지',lambda m: ('오전 ' if 6<=int(m[1])<=11 else '')+m[0],s)
    s=re.sub(r'(\d+)~(\d+)월에는',r'\1월부터 \2월까지는',s)
    for a,b in [('화~일요일','화요일부터 일요일까지'),('화~목·일요일','화·수·목·일요일'),('금·토요일','금요일과 토요일'),('11~2월','11월부터 이듬해 2월까지')]:
        s=s.replace(a,b)
    s=re.sub(r'(?<!\d)(1[3-9]|2[0-3])시',lambda m:'오후 '+str(int(m[1])-12)+'시',s)
    return s

def summarize(body):
    parts=[]
    for sentence in re.split(r'(?<=[.!?])\s+',body):
        if not re.search(r'[다요][.!]$',sentence) or re.search(r'@|https?:|\.{3}|[<>]|\d{2,3}-\d{3,4}-\d{4}',sentence):continue
        s=easy(sentence)
        if not 9<=len(s)<=94 or "…" in s:continue
        if s not in parts:parts.append(s)
    if not parts or len(parts[0])<12:return []
    if len(parts)>2:
        if '쉬는 날' in body or '휴관일' in body:return parts[:3]
        if '정책별 대상' in body:return [parts[0],parts[-1]]
        if '모집' in parts[2]:return [parts[0],parts[2]]
    return parts[:2]

def parse(data,feed,now):
    if len(data)>1500000 or b'<!DOCTYPE' in data.upper():raise ValueError("unexpected XML")
    for i in ET.fromstring(data).findall('.//item')[:25]:
        url=(i.findtext("link") or "").strip()
        if not re.fullmatch(re.escape(HOST+feed)+r'/archives/[0-9]+',url):continue
        try: dt=datetime.strptime(i.findtext('pubDate','').strip(),'%Y-%m-%d %H:%M:%S').replace(tzinfo=KST)
        except ValueError:continue
        if not timedelta(0)<=now-dt<=timedelta(days=10):continue
        title=clean(i.findtext('title'))
        body=clean(i.findtext('description'))
        if not 5<=len(title)<=90 or BLOCK.search(title) or re.search(r'[<>@]|https?://',title) or len(body)>3000:continue
        topic=next((t for s in [title,body] for t in TOPICS if re.search(t[0],s)),None)
        lines=summarize(body)
        if not topic or not lines or len(lines)==1 and len(lines[0])<25:continue
        _,cat,sub,ask,ch=topic
        title=re.sub(r'^(?:\[[^]]+\]|\d+월호\s*[:：])\s*','',title)
        title=re.sub(r'\s*\([^()]*\d[^()]*\)\s*$','',title).strip()
        title=title.split('…')[-1].strip() if '…서울시,' in title else title
        title=re.sub(r'^내 일상에 닿는 서울의 변화 (\d+)가지, 「(\d+) 달라지는 서울생활」$',r'\2년, 서울에서 달라지는 \1가지',title)
        title=title.replace('주요 시민안내사항 및 행사계획','시민을 위한 안내와 행사 일정').replace('운행 중단 안내','운행 중단').strip(" '")
        if not 4<=len(title)<=56:continue
        if '한파' in body and '한파' not in title and '운행 중단' in title:cat='날씨'
        txt=title+" "+" ".join(lines)
        words=[[w,d] for w,d in WORDS.items() if w in txt or w in ('발행일','출처')][:2]
        yield dict(url=url,published=dt.isoformat(),title=title,lines=lines,cat=cat,ask=ask,ch=ch,words=words)

POLICY = "https://www.korea.kr/news/policyNewsView.do?newsId="
LIST = "https://www.korea.kr/news/policyNewsList.do"
KMA = "https://www.weather.go.kr/w/forecast/overall/short-term.do"
PRIORITY = ("건강","복지","생활","날씨")
RULES = [
 ("건강", r"건강검진|국가검진|암검진|건강진단", "건강을 챙기려고 오래 지켜 온 습관이 있으세요?", "건강검진", "몸에 이상이 있는지 알아보는 검사"),
 ("건강", r"예방접종|독감|인플루엔자|한랭질환|온열질환|대상포진|치매|보건소|건강보험|고혈압|당뇨|의료급여|만성질환", "예전에는 동네 보건소나 병원에 어떻게 다니셨어요?", "보건소", "주민의 건강을 돌보는 지역 기관"),
 ("복지", r"기초연금|주택연금|노령연금|기초생활|생계급여|노인일자리|노인 일자리|난방비|에너지바우처|주거급여", "처음 살림을 꾸릴 때 가장 아끼던 물건은 무엇이었나요?", "지원 대상", "도움을 받을 수 있는 사람"),
 ("복지", r"통합돌봄|돌봄|요양|장기요양|경로당|복지관|고령자|어르신|장애인연금|노인복지", "살던 동네에서 서로 도와가며 지낸 이웃이 생각나세요?", "돌봄", "혼자 하기 어려운 일상생활을 돕는 일"),
 ("생활", r"정부24|모바일 신분증|민원서류|무인발급|디지털 배움|디지털배움터", "예전에 동사무소에 가면 주로 어떤 일을 보셨어요?", "앱", "휴대전화에서 쓰는 프로그램"),
 ("생활", r"교통비|승차권|기차표|철도요금|시외버스|고속버스|무장애 관광|여행비|교통약자|고속도로 통행료", "가족과 함께 갔던 여행지 중 어디가 가장 기억나세요?", "교통약자", "이동할 때 도움이 필요한 사람"),
 ("생활", r"보이스피싱|전화금융사기|스미싱|소비자 피해", "어릴 때 멀리 있는 가족에게 어떤 방법으로 소식을 전하셨어요?", "문자", "휴대전화로 주고받는 글"),
 ("생활", r"전통시장|장보기|생활물가|농축산물|수산물 할인|분리배출|분리 배출|택배|보이스피싱|전화금융사기|스미싱|통신비|전기요금|가스요금|소비자 피해|장바구니", "예전 장날에 가장 기다리던 먹거리는 무엇이었나요?", "공공기관", "주민을 위해 공적인 일을 맡은 곳"),
]
def topic(title):
    if re.search('청년|영유아|아동|청소년|신약|연구개발|대통령|후보지|시설 종사자|정책 바로보기|임플란트|인사발령|수출|수상자',title):return None
    return next((rule for rule in RULES if re.search(rule[1],title)),None)

def read_page(url):
    for attempt in range(2):
        try:return download(url)
        except OSError:
            if attempt:raise
            time.sleep(1)

def download(url):
    req=urllib.request.Request(url,headers={"User-Agent":"ModuVillage/1.1 (public notices)"})
    with urllib.request.urlopen(req,timeout=13) as res:
        if res.url!=url:raise ValueError('redirect')
        raw=res.read(3000001)
        if len(raw)>3000000:raise ValueError('oversize')
        return raw.decode('utf-8')

def candidates(page):
    for key,chunk in re.findall(r'<a\s+href="/news/policyNewsView\.do\?newsId=(\d{9})"[^>]*>(.*?)</a>',page,re.S):
        if 'class="lead"' not in chunk:continue
        m=re.search(r'<strong>(.*?)</strong>',chunk,re.S)
        if m and topic(clean(m[1])):yield key

def short_policy(title,body,dt):
    # Only paraphrase verified combinations of facts. Never guess amounts or eligibility.
    year=dt.year+(dt.month==12)
    if "새해 1월 1일부터" in body and "66세 이상 의료급여 수급권자" in body and "건강검진 항목을 5개 늘려" in body and "혈압측정, 구강검진" in body:
        return "의료급여를 받는 66세 이상 어르신의 건강검진이 늘어요",[
            f"{year}년 1월 1일부터 검사를 다섯 가지 더 받을 수 있어요.",
            "혈압을 재고 입안 건강을 살피는 검사도 포함돼요."]
    if "새해 1월 1일부터" in body and "정부24 앱" in body and "내 지갑" in body and "모바일 신분증" in body and "공공시설 예약 내역" in body:
        return "정부24 앱에서 신분증과 예약 내역을 한눈에",[
            f"{year}년 1월 1일부터 정부24 앱의 ‘내 지갑’에서 여러 서비스를 함께 볼 수 있어요.",
            "휴대전화 신분증과 공공시설을 예약한 내역도 확인할 수 있어요."]
    goal=re.search(r'(20\d\d)년까지 [^.!?]{0,34}노인·장애인 (\d+)만 명에게 통합돌봄을 지원한다',body)
    if goal and '살던 지역' in body and '방문재활' in body:
        return "살던 동네에서 돌봄을 받을 수 있도록",[
            f"정부는 {goal[1]}년까지 돌봄이 꼭 필요한 어르신과 장애인 {goal[2]}만 명을 도울 계획이에요.",
            "집으로 찾아가 재활을 돕는 서비스도 늘릴 계획이에요."]
    lead=re.split(r'(?<=다\.)\s+',body)[0]
    if len(lead)>110 or not lead.endswith('다.') or re.search(r'사진|저작권|앵커|https?:|\.{3}|오늘|내일|올해|내년|새해|이날|[<>@]|부적합|사망',lead):return
    lead=re.sub(r'한다고 \d+일 밝혔다\.$','해요.',lead)
    for a,b in [('할 예정이다.','할 예정이에요.'),('할 계획이다.','할 계획이에요.'),('수 있다.','수 있어요.'),('시행된다.','시작돼요.'),('된다.','돼요.'),('늘어난다.','늘어나요.'),('한다.','해요.'),('밝혔다.','밝혔어요.'),('나선다.','나서요.'),('열린다.','열려요.')]:
        if lead.endswith(a):lead=lead[:-len(a)]+b;break
    if not lead.endswith('요.') or len(title)>60:return
    return title,[lead]

def policy_item(key,page,now):
    if "open_type_01.png" not in page:return
    date=re.search(r'"datePublished"\s*:\s*"(20[0-9T:+-]+)"',page)
    head=re.search(r'<div class="view_title">\s*<h1>(.*?)</h1>',page,re.S)
    if not date or not head or 'class="view_cont"' not in page:return
    dt=datetime.fromisoformat(date[1])
    if dt.utcoffset()!=timedelta(hours=9) or not timedelta(0)<=now-dt<=timedelta(days=14):return
    title=clean(head[1])
    rule=topic(title)
    if not rule:return
    cat,_,ask,word,meaning=rule
    part=page.split('class="view_cont"',1)[1].split('class="article_footer"',1)[0]
    body=' '.join(clean(p) for p in re.findall(r'<p\b[^>]*>(.*?)</p>',part,re.S) if '사진=' not in p and '<img' not in p)[:2000]
    summary=short_policy(title,body,dt)
    if not summary:return
    label,lines=summary
    if re.search(r'[<>@]|https?://',label):return
    pairs={'의료급여':'의료비 부담을 덜어 주는 공공 제도','재활':'몸의 기능을 회복하도록 돕는 활동','공공시설':'주민이 함께 이용하는 시설','신분증':'내가 누구인지 증명하는 문서',word:meaning,**WORDS}
    text=label+' '+' '.join(lines)
    words=[[k,v] for k,v in pairs.items() if k in text or k in ('발행일','출처')][:2]
    return dict(url=POLICY+key,published=dt.isoformat(),cat=cat,title=label,lines=lines,ask=ask,ch=1 if cat=='건강' else 3,words=words)

def fetch_policy():
    rows=[]; seen=set()
    for page in range(1,5):
        try: keys=list(candidates(read_page(LIST+('' if page==1 else '?pageIndex='+str(page)))))
        except Exception as err:
            print("policy list",page,type(err).__name__);continue
        for key in keys:
            if key in seen:continue
            if len(seen)>=12:return rows
            seen.add(key)
            try:
                result=policy_item(key,read_page(POLICY+key),datetime.now(KST))
                if result:rows.append(result)
            except Exception as err:print('policy detail',key,type(err).__name__)
        if len({r['cat'] for r in rows})==3:break
    if not rows:print('::warning::No eligible national policy notices. Retaining existing stories.')
    return rows

def forecast(page,now):
    meta=re.search(r'([0-9]{4})년 (\d+)월 (\d+)일 .{0,12}?(\d\d):(\d\d) 발표',page)
    head=re.search(r'<span class="depth_1">[^<]*?\(종합\)\s*([^<]+)</span>',page)
    if not meta or not head:return []
    dt=datetime(*map(int,meta.groups()),tzinfo=KST)
    if not timedelta(0)<=now-dt<timedelta(hours=12):return []
    text=clean(head[1])
    if not 6<=len(text)<=260 or re.search('[<>@]',text):return []
    text=re.sub('오늘|내일|모레',lambda m:(dt+timedelta(days=['오늘','내일','모레'].index(m[0]))).strftime('%m월 %d일').replace(' 0',' ').lstrip('0'),text)
    text=text.replace('유의','주의').replace('기온 낮아 춥겠음','기온이 낮아 추울 전망').replace('강풍.풍랑','강한 바람과 높은 파도')
    text=text.replace("지역 중심 비 또는 눈","지역에 비나 눈이 올 수 있어요.").replace("빙판길과 도로 살얼음 주의","빙판길과 도로 살얼음을 조심하세요.").replace("기온이 낮아 추울 전망, 강한 바람과 높은 파도 주의","날이 춥고 바람이 강해요. 바다에서는 높은 파도에 주의하세요.")
    lines=[v.strip() for v in re.split(r',\s+',text) if v.strip()]
    if len(lines)>3:lines=lines[:2]+[', '.join(lines[2:])]
    if any(len(x)>145 for x in lines):return []
    question='날씨가 추워지면 집에서 어떤 음식을 즐겨 드셨어요?' if re.search('추위|춥|눈|한파|빙판|추울',text) else '계절이 바뀌는 걸 어디에서 가장 먼저 느끼셨어요?'
    glossary={'도로 살얼음':'도로 위에 얇게 얼어 잘 보이지 않는 얼음','빙판길':'얼음이 얼어 미끄러운 길','폭염':'더위가 매우 심한 날씨','강수':'비나 눈이 내리는 일','예보':'앞으로의 날씨를 미리 알리는 것','기상청':'날씨를 살피고 알리는 기관'}
    return [dict(url=KMA,published=dt.isoformat(),cat='날씨',title='전국 날씨와 주의할 점',lines=lines,ask=question,ch=1,
                 words=[[w,v] for w,v in glossary.items() if w in text or w in ('예보','기상청')][:2])]

def fetch_weather():
    try:return forecast(read_page(KMA),datetime.now(KST))
    except Exception as err:
        print('weather',type(err).__name__);return []

def merge(previous,incoming):
    old=previous.get('items',[])
    if not incoming or all(r in old for r in incoming):return previous
    pool=sorted(old+incoming,key=lambda x:x['published'],reverse=True)
    chosen=[]
    def pick(pred):
        for r in pool:
            if pred(r) and not any(any(r[k]==c[k] for k in ('title','url','ask')) for c in chosen):
                chosen.append(r);return
    for cat in PRIORITY:
        pick(lambda r:r['cat']==cat and r['url'].startswith(KMA if cat=='날씨' else POLICY))
    pick(lambda r:r['url'].startswith(HOST) and r['cat'] in PRIORITY and (r['cat']!='날씨' or not any(c['url']==KMA for c in chosen)))
    for cat in PRIORITY:
        if len(chosen)<5 and not any(x['cat']==cat for x in chosen):pick(lambda r:r['cat']==cat)
    for _ in range(5-len(chosen)):pick(lambda r:r['cat'] in PRIORITY)
    for _ in range(5-len(chosen)):pick(lambda r:True)
    if len(chosen)<max(3,len(old)):return previous
    chosen.sort(key=lambda x:x['published'],reverse=True)
    if old and chosen[0]['published']<old[0]['published']:return previous
    if chosen==old:return previous
    return {'version':1,'items':chosen,'updated':datetime.now(KST).isoformat(timespec='seconds')}

def fetch(feed):
    url=HOST+feed+'/feed'
    for attempt in range(2):
        try:
            req=urllib.request.Request(url,headers={'User-Agent':'ModuVillage/1.0 (daily public notices)'})
            with urllib.request.urlopen(req,timeout=15) as response:
                if response.url.rstrip('/')!=url:raise ValueError("redirect")
                return list(parse(response.read(1500001),feed,datetime.now(KST)))
        except Exception as err:
            print(feed,type(err).__name__)
            if not attempt:time.sleep(2)
    print('::warning::Unable to refresh '+feed)
    return []

def update():
    previous=json.loads(FILE.read_text()) if FILE.exists() else {}
    with futures.ThreadPoolExecutor(3) as pool:
        national=pool.submit(fetch_policy)
        weather=pool.submit(fetch_weather)
        incoming=[i for rows in pool.map(fetch,FEEDS) for i in rows]
        print('National policy:',len(national.result()),'Weather:',len(weather.result()),'Seoul:',len(incoming))
        incoming.extend(national.result()+weather.result())
    result=merge(previous,incoming)
    if result==previous:
        print("No usable new stories. Keeping the previous edition.")
        return
    tmp=FILE.with_suffix('.tmp')
    tmp.write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
    tmp.replace(FILE)

def embed():
    # Publish a self-contained last good edition even if the follow-up fetch fails.
    path=ROOT/'index.html'
    marker='<script type="application/json" id="nSeed"></script>'
    text=path.read_text()
    if text.count(marker)!=1: raise ValueError("missing seed marker")
    payload=json.dumps(json.loads(FILE.read_text()),ensure_ascii=False).replace('<',r'\u003c')
    path.write_text(text.replace(marker,marker.replace('></script>','>'+payload+'</script>')))

if __name__=='__main__':
    if sys.argv[1:]==['--embed']:embed()
    else:update()
