// 아이콘은 표시만 담당한다. 기존 단추, 이름, 이벤트와 저장값은 그대로 둔다.
(()=>{
'use strict';
const rooms={library:'book',radio:'radio',mind:'heart',news:'list',hall:'music',club:'art',gallery:'camera',gameroom:'game',airport:'plane',market:'basket',garden:'flower',welfare:'school',uvmain:'cap',uvlang:'music',uvart:'art',uvsci:'science',uvhum:'book',uvsoc:'globe',uvlib:'book',uvpractice:'phone',uvdailychk:'basket',uvsafechk:'shield',uvartchk:'pen',mail:'mail',week:'clock',dq:'talk','my-home':'home',village:'home',myinfo:'profile',town:'map',study:'pen'};
const ids={memoSave:'save',memoLoad:'book',memoContinueDraft:'pen',bkOpen:'book',cvBig:'zoom',qNext:'next',qPrev:'back',hallPrev:'back',hallNext:'next',storyDeleteConfirm:'delete',storyDiscard:'delete',storyContinue:'pen',storyMicWrite:'pen',replyDiscard50:'delete',bigger:'zoom',cheer:'heart',vList:'list',vMeBtn:'profile',vLocate:'map',vPeek:'list',vHomeQuick:'home',vHiBtn:'talk',vHelpBtn:'help',mkSK:'stamp',qListen:'sound',mic:'mic',wTog:'pen',bkPrn:'save',big25:'zoom',cover25:'pen',bkPrev:'back',bkNext:'next',bkTitle:'pen',bkTo:'profile',bkOff:'list',replay:'play',storyBodyEditListen:'sound',tphBig:'zoom',tphNext:'next',clubPrev2:'back',clubNext2:'next',allPlay:'play',hallPlay:'play',fBack:'home',fQSend:'save',fMSend:'save',vDQWriteBtn:'pen',vDQSave:'save',vWklyShare:'mail',albumOpen:'camera',shelfOpen:'art',atlas:'globe',giftOpen:'basket',book:'id','air-back':'back','air-snd':'sound',btOpen:'plane',s2Ok:'save',s2YesBtn:'save',s2Fix:'pen',vFirstExplore:'map',mNextQ:'next'};
const symbols={'🍎':'apple','🐟':'fish','🌾':'rice','🧺':'basket','🌸':'flower','🍡':'cake','🎓':'cap','🎻':'music','📜':'book','🏯':'school','👑':'crown','🔬':'science','✨':'star','🌞':'sun','⚖':'coin','🥢':'globe','🖼':'art','📷':'camera','📱':'phone','📋':'list','🗺':'map','💌':'mail','📮':'mail','👤':'profile','🏅':'star','🌷':'flower','❓':'help','🌿':'leaf','🌼':'flower','📻':'radio','⛵':'plane','🔍':'zoom','✏':'pen','🎙':'mic','📖':'book','📚':'book','📒':'stamp','▶':'play','◀':'back','🔈':'sound','⏹':'stop','🧩':'game','🎨':'art','🏠':'home','🗑':'delete','💾':'save','☀':'sun','🔒':'shield','🌍':'globe','📝':'pen','✉':'mail'};
const known=new Map(Object.entries({'자유롭게 놀기':'game','게임방 들어가기':'game','물에 띄우기':'drop','공 굴리기':'globe','로봇 길찾기':'map','사과 담기':'apple','다리 놓기':'plane','블록 쌓기':'game','세상 구경':'globe','꽃 거두기':'flower','이 꽃 심기':'leaf','다른 꽃 보기':'flower','내 꽃밭으로':'back','꽃 이야기 보기':'book','여행 앨범 보기':'camera','자서전 보기':'book','수료증 보기':'id','사진 보기':'camera','창밖 풍경':'art','시작할게요':'play','다시 시작':'back','저장하고 닫기':'save','글자 보통으로':'zoom','새로 쓰기':'pen','본관 시간표 보기':'clock','책장에 담기':'save','말로 쓰기':'mic','글로 적기':'pen','글로 적을게요':'pen','목소리 녹음':'mic','이대로 저장':'save','다시 고르기':'back','이야기 지우기':'delete','지우기':'delete','제목 고치기':'pen','이야기 고치기':'pen','내 이야기 보기':'book','다시 하기':'back','글자 더 크게':'zoom','취소':'close','닫기':'close','마을로':'home','마을로 보기':'map','목록 보기':'list','들어가기':'next','복지관 들어가기':'school','이 크기로 할게요':'save','이걸로 할게요':'save','이렇게 할게요':'save','복지관으로':'school','마을로 나가기':'home','도와주세요':'help','내 정보':'profile','다시 듣기':'play','저장하기':'save','저장':'save','답장 쓰기':'pen','답장 수정':'pen','글자 크게':'zoom','글자 보통':'zoom','삭제':'delete','삭제하기':'delete','고치기':'pen','본문 고치기':'pen','글로 답하기':'pen','글로 묻기':'pen','말로 묻기':'mic','말로 답하기':'mic','이대로 남기기':'save','다시 할게요':'back','계속 쓰기':'book','액자 내리기':'back','우리 집에 걸기':'home','집 바꾸기':'home','마당 꾸미기':'flower','집 꾸미기':'art','거실 들어가기':'home','마당으로':'leaf','이 집으로 정하기':'save','벽에 걸기':'home','다시 고르기':'back','시작하기':'play','서예':'pen','그림':'art','사진':'camera','뜨개':'basket','시':'book','내 자서전':'book','책장 둘러보기':'book','첫 화면으로':'home','오늘의 퍼즐 풀기':'game','다른 퍼즐 풀기':'pen','노트 목록':'back','건강':'heart','복지':'home','생활':'basket','날씨':'sun','나눔':'heart','소식 공유하기':'mail','내 이야기 쓰기':'pen','방송 듣기':'play','처음부터 다시':'back','박수 치기':'heart','가족 우체통':'mail','출석부':'stamp','한눈에 보기':'list','물 주기':'drop','꽃씨 심기':'leaf','고향 지도':'map','방법 보기':'help','계속 하기':'play','한 판 더':'game','뒤로':'back','설정':'list','마을로 돌아가기':'home','크게 보기':'expand','숨 고르기':'leaf','라디오 듣기':'radio','마음 이야기 나누기':'talk','다음 동작':'next','이전 동작':'back','앞 칸':'back','다음 칸':'next','우리 집':'home','목록으로':'list','내 작품':'art','내 배지':'star','질문 듣기':'sound','다 말했어요':'stop','눌러서 말씀하기':'mic'}));
const actions='button,a[href^="ai-"]';
const ai={'safe-sms':'mail','safe-phone':'phone','safe-photo':'camera','safe-lens':'zoom','safe-check':'shield',shopping:'basket',town:'map',hometown:'art',film:'camera',abroad:'globe',dream:'home',card:'mail',kitchen:'apple',garden:'flower',notice:'list',smartphone:'phone',message:'mail',storybook:'book',daytrip:'map',portrait:'camera','travel-photo':'camera',restore:'art',era:'clock',pet:'heart',device:'phone'};
const mark=(el,key,mode)=>{
 if(!key)return;
 if(el.dataset.m7!==key)el.dataset.m7=key;
 if(el.dataset.m7kind!==mode)el.dataset.m7kind=mode;
};
function update(b){
 if(b.closest('svg,.bdg-box,.bdg,.mb-mural,.mu21-paper,.stamp24')||b.matches('.bdg,.avatar,.cthumb,.size-opt,[data-letter26],[data-choice],.qopt,.libnt,.booktop,.trip,.bdc,.mw,.mslp,[data-cert],.mphone,[data-r22="id"],[data-r22^="work-"]'))return;
 const d=b.dataset;
 if(b.matches('#lobby .uvfeat button')){
  const im=b.querySelector(':scope > span:first-child');if(im)mark(im,rooms[d.go],'glyph');return
 }
 if(b.matches('#lobby .room')){
  const key=rooms[d.go]||({'자서전 도서관':'book','방송실':'radio','게임방':'game','마을 공항':'plane','강당':'music','동아리방':'art','뉴스방':'list','마음 쉼터':'heart'})[d.room]
  const original=b.querySelector('svg')
  if(original&&key){
   let holder=b.querySelector('.m7room')
   if(!holder){holder=document.createElement('span');holder.className='m7room';holder.ariaHidden='true';original.before(holder)}
   mark(holder,key,'dot')
  }
  return
 }
 
 if(b.matches('.uvbld button,.mrest-btn')){
   const face=b.querySelector(':scope>span:first-child')
   if(face){mark(face,rooms[d.go]||symbols[Array.from(face.textContent)[0]],'glyph');return}
 }
 if(b.matches('#garden button')&&!b.matches('.back')&&b.querySelector('img,svg')){b.classList.add('m7flower');return}
 if(d.vgo||b.closest('.wfgrid')){
  const dot=b.querySelector(':scope>i');
  if(dot&&rooms[d.vgo||d.go]){mark(dot,rooms[d.vgo||d.go],'dot');return}
 }
 if(b.matches('.r2shop,.r2cls,[data-news],.mrest-btn,.clubgal')){
  const badge=b.querySelector('.e,.emoji');
  if(badge){
   let sym=Array.from(badge.textContent.trim())[0],key=symbols[sym];
   if(d.shop!=null)key=['apple','fish','rice','basket','flower','cake'][d.shop]
   if(b.classList.contains('r2cls'))key=({'1':'talk','2':'help','3':'mic','4':'phone','5':'camera'})[b.closest('#uvpractice')&&b.querySelector('small')?.textContent.match(/\d+/)?.[0]]||key||rooms[b.closest('.screen')?.id]
   if(key){mark(badge,key,'glyph');return}
  }
 }
 if(b.matches('.pcard,.rpg,.qstep')){
  const title=b.querySelector('b');
  const key=({hand:'profile',gym:'sun',calm:'heart',face:'profile',eve:'clock',sleep:'moon'})[d.prog]||['book','clock','list','mic'][d.step]||'radio';
  if(title)mark(title,key,'prefix');return
 }
 if(b.matches('.item[data-r22]')){
  if(b.matches('.toy.back')){mark(b,'back','prefix');return}
 const token=b.querySelector('.token');if(token)mark(token,({student:'cap',story:'book',market:'stamp',art:'art',work:'art',garden:'flower',letter:'mail'})[d.r22],'dot');return
 }
 if(b.matches('.r2jump,.r2shop,.r2cls,.galbook,.r2card button[data-answer],.gametile'))return;
 const text=b.textContent.trim().replace(/\s+/g,' '),label=b.getAttribute('aria-label')||'';
 const bare=text.replace(/^[^가-힣A-Za-z0-9]+/,'').trim();
 let key=ids[b.id]||known.get(text)||known.get(bare);
 if(b.matches('.back'))key='back'
 if(b.matches('[data-go=uvmain]')&&b.classList.contains('r2main'))key='school'
 if(b.matches('.toy.back'))key='back'
 
 if(key==='close'&&b.textContent.trim().length<=2&&b.closest('.lib-head,.vweek-head,.row,.vdHead,.bkPick,.vgo,#vDrawer,.galcard')===null&&!b.matches('.r2sub,.secondary,.vtool,.libv-x'))return
 if(b.matches('.toy')&&b.id==='stop')key='stop'
 if(b.matches('.r2main')&&b.dataset.go)key=rooms[b.dataset.go]||key
 if(b.matches('.mb-toggle'))key='people'
 if(b.matches('.mb-expand'))key='expand'
 if(b.matches('.moreb'))key='list'
 if(b.matches('.mbt-write-save,.mbt-keep,#reply26 [type=submit]'))key='save'
 if(b.matches('.mbt-mic,.mbt-write-back'))key='mic'
 if(b.matches('.bkplay,.mbt-play'))key='play'
 if(b.matches('[data-reply26]'))key='pen'
 if(b.matches('.nbtn[data-words]'))key='book'
 if(b.matches('[data-font26]'))key='zoom'
 if(b.matches('[data-libclose]'))key='back'
 if(b.matches('[data-uv="getid"]'))key='cap'
 if(b.matches('[data-uv^="xw-"]'))key=d.uv==='xw-other'?'pen':'game'
 if(b.matches('a'))key=ai[b.getAttribute('href').slice(3,-5)]||'next'
 if(b.matches('#studio #rec')&&/멈추|끝내/.test(text))key='stop'
 if(b.matches('.join .primary')&&!key)key='next'
 if(b.matches('#vHomeQuick'))key='home'
 if(b.matches('[data-gp]'))key=({plant:'leaf',seeds:'flower',back:'back',water:'drop',harvest:'flower',story:'book'})[d.gp]||key
 if(b.matches('.vweek-head button,.vtut-skip,.vgo button,.vtool')&&!key)return
 if(b.matches('.r2main,.r2sub,.cbtn,.wtog,.vmebtn,.tab,.mbtn,.mrest-btn,.clubgal,[data-metab]'))key=key||symbols[Array.from(text)[0]]
 if(b.matches('#air-snd'))key=/켜기/.test(text)?'mute':'sound'
 
 if(b.matches('.tchip'))key=({'서울 성북동':'home','전북 전주':'school','부산':'fish'})[text]||'map'
 if(b.matches('#allPlay,#hallPlay,.bkplay,.mbt-play')){
   key=/멈|정지/.test(label+' '+text)?'pause':'play'
 }
 if(b.matches('#mic,.mbt-mic,#qListen,#wTog,#vDQWriteBtn,.mbt-write-back')){
   if(/멈추|다 말했|그만|말씀 끝/.test(text))key='stop';else if(/말로/.test(text))key='mic'
 }
 if(!key&&d.m7&&b.querySelector(':scope>.m7original'))key=d.m7;
 if(!key){if(d.m7){delete d.m7;delete d.m7kind}return}
 if(b.matches('.toy.back')){mark(b,'back','prefix');return}
 const token=b.querySelector(':scope>span[aria-hidden="true"]:first-child,:scope>.e:first-child')
 if(token&&token.textContent.length<6&&!token.querySelector('svg')){delete d.m7;delete d.m7kind;mark(token,key,'glyph');return}
 const t=b.firstChild
 if(t?.nodeType===3){
  const m=t.data.match(/^(\s*(?:\p{Extended_Pictographic}\uFE0F?|[◀▶‹←])\s*)/u)
  if(m&&t.data.slice(m[0].length).trim()){
   const prev=document.createElement('span');prev.className='m7original';prev.ariaHidden='true';prev.textContent=m[0];t.deleteData(0,m[0].length);b.prepend(prev)
  }
 }
 mark(b,key,b.matches('.back:not(.toy),#allPlay,#hallPlay,#clubPrev2,#clubNext2,#air-back,#air-snd')?'solo':'prefix')
}
function scan(root){
 if(root.nodeType!==1||root.namespaceURI!=='http://www.w3.org/1999/xhtml')return
 if(root.matches(actions))update(root)
 root.querySelectorAll(actions).forEach(update)
}
scan(document.body)
new MutationObserver(changes=>{
 const set=new Set()
 for(const x of changes){
  if(x.target.namespaceURI==='http://www.w3.org/2000/svg')continue;
  const b=x.target.nodeType===1?x.target.closest(actions):x.target.parentElement?.closest(actions)
  if(b)set.add(b)
  if(x.type==='childList')for(const el of x.addedNodes)if(el.nodeType===1&&!el.closest('svg')&&!el.classList.contains('m7original'))set.add(el)
 }
 for(const el of set)if(el.isConnected)scan(el)
}).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['aria-label']})
})();
