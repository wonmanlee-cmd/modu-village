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

def merge(previous, incoming):
    old=previous.get('items',[])
    known={r['url']:r['published'] for r in old}
    new=[i for i in incoming if i['published']>known.get(i['url'],'') and
         (not old or i['published']>=old[-1]['published'])]
    if not new:return previous
    chosen=[]
    for item in sorted(old+new,key=lambda n:n['published'],reverse=True):
        if any(any(item[k]==o[k] for k in ('url','title','ask')) for o in chosen):continue
        chosen.append(item)
        if len(chosen)==5:break
    if len(chosen)<max(3,len(old)):return previous
    if any(a['published']<b['published'] for a,b in zip(chosen,old)):return previous
    return {'version':1,'items':chosen}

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
        incoming=[i for rows in pool.map(fetch,FEEDS) for i in rows]
    print(f"Found {len(incoming)} eligible notices in {len(FEEDS)} feeds.")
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
