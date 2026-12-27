/* 마을 공항: 방을 열 때 한 번 불러와요 */
(()=>{
const css=document.createElement("style");css.textContent=`#airport{color-scheme:light;--b:#0F569B;--ink:#231F1B;--bg:#FBF7F1;--r:#C62F2A}
#airport *{box-sizing:border-box;min-width:0;min-height:0}
#airport{margin:0;background:var(--bg);color:var(--ink);font:calc(20px*var(--k))/1.55 "Noto Sans KR","Apple SD Gothic Neo","Malgun Gothic",sans-serif;word-break:keep-all;overflow-x:clip}
:where(#airport) button{font:inherit;cursor:pointer;border:0;color:inherit}
#airport button:focus-visible{outline:4px solid #F2A900;outline-offset:2px}
#airport #air-app{max-width:1500px;margin:auto;padding:12px 16px 16px;height:100dvh;min-height:540px;display:flex;flex-direction:column;gap:10px}
#airport #air-bar{display:flex;align-items:center;gap:12px;flex:none}
#airport #air-bar b{font-size:calc(23px*var(--k));line-height:1.2;white-space:nowrap}
#airport #air-bar b small{display:block;font-size:calc(16px*var(--k));font-weight:700;color:#5D554C}
#airport #air-way{flex:1;display:flex;gap:4px;align-items:center;justify-content:center}
#airport #air-way i{flex:1;max-width:34px;height:9px;border-radius:9px;background:#DDD3C4}
#airport #air-way i.d{background:#7FA6CC}
#airport #air-way i.n{background:var(--b)}
#airport #air-snd{background:#fff;border:2px solid #CFC6B8;border-radius:30px;padding:4px 14px;font-size:calc(17px*var(--k));font-weight:700;min-height:46px;flex:none}
#airport #air-v{flex:1;display:flex;flex-direction:column;gap:12px}
#airport h1{font-size:calc(32px*var(--k));line-height:1.25;margin:0}
#airport h2{font-size:calc(28px*var(--k));line-height:1.3;margin:0 0 4px}
#airport p{margin:0}
#airport .a-go{background:var(--b);color:#fff;border-radius:18px;font-size:calc(24px*var(--k));font-weight:700;padding:10px 22px;min-height:62px;width:100%;flex:none}
#airport .a-go.red{background:var(--r)}
#airport .a-pic{flex:1 1 0;min-height:150px;position:relative;border-radius:20px;overflow:hidden;background:#D9D2C6}
#airport .a-pic img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .45s}
#airport .a-pic img.on{opacity:1}
#airport .a-cap{position:absolute;left:0;right:0;bottom:0;padding:34px 76px 10px 16px;color:#fff;font-weight:700;font-size:calc(19px*var(--k));line-height:1.35;background:linear-gradient(transparent,rgba(0,0,0,.72))}
#airport .a-nx{position:absolute;right:12px;bottom:12px;width:56px;height:56px;border-radius:50%;background:#fff;color:var(--b);display:grid;place-items:center;box-shadow:0 2px 8px #0005}
#airport .a-th{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:8px;flex:none;height:76px}
#airport .a-th button{border-radius:12px;background-size:cover;background-position:center;border:4px solid transparent;background-origin:border-box;background-repeat:no-repeat;opacity:.75}
#airport .a-th button.on{border-color:var(--b);opacity:1}
#airport .a-tx{flex:none}
#airport .a-board{background:#1D2A33;border-radius:20px;padding:14px;flex:1;display:flex;flex-direction:column}
#airport .a-board h2{color:#FFD979;font-size:calc(22px*var(--k));margin:0 6px 8px}
#airport .a-row{display:grid;grid-template-columns:1fr auto;align-items:center;gap:10px;width:100%;text-align:left;background:none;color:#A9B8C2;padding:4px 14px;border-top:1px solid #34454F;flex:1}
#airport .a-row b{font-size:calc(25px*var(--k));margin-right:10px}
#airport .a-row span span{font-size:calc(18px*var(--k))}
#airport .a-row i{font-style:normal;font-size:calc(17px*var(--k))}
#airport .a-row.on{color:#fff;border-radius:14px;border:3px solid #FFD979;flex:2.4;background:linear-gradient(90deg,rgba(10,25,38,.82),rgba(10,25,38,.25)),url(a/air/il-t1.jpg) center 45%/cover;text-shadow:0 1px 4px #000}
#airport .a-row.on b{font-size:calc(30px*var(--k))}
#airport .a-row.on i{color:#FFD979;font-weight:700}
#airport .a-win{flex:1;display:grid;place-items:center;background:#E9E4DB;border-radius:20px;overflow:hidden}
#airport .a-win svg{height:100%;width:100%}
#airport #air-ride{flex:1.25 1 0;border-radius:20px;overflow:hidden;position:relative;background:#7FBDE6}
#airport #air-ride>svg{position:absolute;inset:0;width:100%;height:100%}
#airport .a-alt{position:absolute;left:10px;top:10px;background:#fffffff0;border-radius:14px;padding:4px 14px;font-size:calc(18px*var(--k));line-height:1.35}
#airport .a-alt b{font-size:calc(25px*var(--k));font-variant-numeric:tabular-nums}
#airport .a-out{flex:1 1 0;min-height:120px;border:9px solid #A3262A;border-radius:24px;overflow:hidden;position:relative;background:#14181C;box-shadow:inset 0 0 0 3px #F2C230}
#airport .a-out img{position:absolute;inset:0;width:106%;max-width:none;height:100%;object-fit:cover;opacity:0;transition:opacity .9s}
#airport .a-out img.on{opacity:1}
#airport .a-out img{animation:air-pan 9s linear infinite alternate paused}
#airport .a-out.mv img{animation-play-state:running}
@keyframes air-pan{to{transform:translateX(-5%)}}
#airport .a-lamp{position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent 0 180px,#ffcf7a55 200px,transparent 235px 360px);animation:air-lamp 1.5s linear infinite paused;opacity:0;transition:opacity .6s}
#airport .a-lamp.on{opacity:1}
#airport .mv .a-lamp{animation-play-state:running}
#airport .a-out span:empty{display:none}
#airport .a-out img[data-w=w8]{animation:none;width:100%;object-position:74% 78%}
@keyframes air-lamp{from{background-position:0 0}to{background-position:360px 0}}
#airport .a-out span{position:absolute;left:0;right:0;bottom:0;padding:26px 14px 8px;color:#fff;font-size:calc(18px*var(--k));font-weight:700;background:linear-gradient(transparent,#000b)}
#airport .a-say{background:#FFF1D2;border:3px solid #E9B949;border-radius:18px;padding:10px 16px;display:grid;align-content:center;text-align:center}
#airport .a-say p,#airport .a-say h2{font-size:calc(25px*var(--k));line-height:1.35;font-weight:800;margin:0}
#airport .a-say h2{font-size:calc(28px*var(--k));color:#A8451F}
#airport .a-q{flex:1;border-radius:20px;overflow:hidden;position:relative;background:url(a/air/il-j1.jpg) center/cover}
#airport .a-frm{position:absolute;inset:7% 9% 9%;border:3px dashed #fff;border-radius:18px;display:grid;place-items:end center;padding:12px;color:#fff;font-weight:700;text-align:center;text-shadow:0 1px 5px #000}
#airport .a-ask{background:#F1ECF8;border-radius:20px;padding:16px 18px;flex:none}
#airport .a-ask small{color:#6A4A9C;font-weight:700;font-size:calc(18px*var(--k))}
#airport .a-ask .a-go{margin-top:10px}
#airport .a-pass{flex:1.1 1 0;background:#F4E9D2;border:2px solid #DCC9A0;border-radius:20px;padding:12px;display:flex;flex-direction:column;align-items:center;text-align:center}
#airport .a-pass svg{flex:1;width:100%}
#airport .a-stamp{transform-origin:150px 105px;animation:air-st .5s cubic-bezier(.2,.9,.3,1) .35s both}
@keyframes air-st{from{transform:scale(2.1);opacity:0}to{transform:none;opacity:1}}
#airport .a-alb{flex:1 1 0;display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:1fr;gap:7px}
#airport .a-alb div{border-radius:10px;background-size:cover;background-position:center;position:relative;overflow:hidden}
#airport .a-alb div:last-child{grid-column:span 2}
#airport .a-alb span{position:absolute;inset:auto 0 0;background:#000a;color:#fff;font-size:calc(13.5px*var(--k));line-height:1.3;padding:3px 2px;text-align:center;font-weight:700}
#airport .a-lb{font-size:calc(27px*var(--k))}
@media(min-width:700px){
#airport .a-lb{font-size:calc(21px*var(--k))}
}
#airport .a-note{font-size:calc(16px*var(--k));line-height:1.45;color:#6B6259}
#airport details{font-size:calc(15px*var(--k));color:#5D554C;flex:none}
#airport details[open]{max-height:40dvh;overflow:auto}
@media(max-height:700px) and (max-width:819px){
#airport{font-size:calc(18.5px*var(--k));line-height:1.48}
#airport h2{font-size:calc(24px*var(--k))}
#airport h1{font-size:calc(27px*var(--k))}
#airport #air-app{gap:7px;padding:8px 14px 10px}
#airport #air-v{gap:8px}
#airport .a-go{min-height:54px;font-size:calc(22px*var(--k));padding:6px 18px}
#airport .a-th{height:52px}
#airport .a-cap{font-size:calc(17px*var(--k))}
#airport .a-nx{width:48px;height:48px}
#airport .a-say{padding:7px 12px}
#airport .a-say p{font-size:calc(22px*var(--k))}
#airport .a-say h2{font-size:calc(24px*var(--k))}
}
@media(min-width:820px),(min-aspect-ratio:11/10){
#airport #air-v.two{display:grid;grid-template-columns:minmax(0,1.7fr) minmax(300px,1fr);grid-template-rows:minmax(0,1fr) auto auto auto;column-gap:26px}
#airport #air-v.two>.a-pic,#airport #air-v.two>.a-win,#airport #air-v.two>#air-ride,#airport #air-v.two>.a-q,#airport #air-v.two>.a-pass{grid-column:1;grid-row:1/-1}
#airport #air-v.two>:not(.a-pic,.a-win,#air-ride,.a-q,.a-pass){grid-column:2}
#airport #air-v.two>.a-tx{grid-row:2}
#airport #air-v.two>.a-th{grid-row:1;height:auto;grid-auto-flow:row;grid-auto-columns:auto;grid-auto-rows:1fr}
#airport #air-v.two>.a-go{grid-row:3}
#airport #air-v.two>.a-out{grid-row:1}
#airport #air-v.two>.a-ask{grid-row:1/3;align-self:center}
#airport #air-v.two>.a-alb{grid-row:1/3;grid-template-columns:repeat(3,1fr)}
#airport #air-v.two>.a-note{grid-row:4}
#airport #air-v.two>details{grid-row:4}
#airport #air-v.two.f>.a-tx{align-self:center;grid-row:1/3}
#airport .a-say p{font-size:calc(28px*var(--k))}
#airport h2{font-size:calc(32px*var(--k))}
#airport h1{font-size:calc(38px*var(--k))}
#airport .a-cap{font-size:calc(22px*var(--k))}
#airport{font-size:calc(21px*var(--k))}
}
@media(min-width:700px) and (max-aspect-ratio:1/1){
#airport{font-size:calc(24px*var(--k))}
#airport #air-v.two{display:flex}
#airport #air-v.two>.a-th{height:130px;grid-auto-flow:column;grid-auto-columns:1fr}
#airport .a-go{min-height:76px;font-size:calc(28px*var(--k))}
#airport .a-say p{font-size:calc(33px*var(--k))}
#airport .a-alb span{font-size:calc(18px*var(--k))}
#airport .a-alt{font-size:calc(23px*var(--k))}
#airport .a-alt b{font-size:calc(32px*var(--k))}
#airport .a-out span{font-size:calc(22px*var(--k))}
}
@media(prefers-reduced-motion:reduce){
#airport .a-stamp,#airport .a-out img,#airport .a-lamp{animation:none!important}
}
#airport.screen.on{display:block}#airport{--k:clamp(1,var(--s,1),1.12);min-height:100dvh}
#airport #air-back{width:48px;height:48px;border-radius:50%;background:#fff;border:2px solid #CFC6B8;display:grid;place-items:center;flex:none;padding:0}
#airport .a-go.a-wh{background:#fff;color:var(--b);border:3px solid var(--b)}
#airport .a-frm span{background:#000a;border-radius:12px;padding:4px 14px}
#airport #air-app:has(.tall){height:auto;min-height:100dvh}#airport .tall .a-q{flex:1 0 30dvh;min-height:170px}#airport .tall [data-talk]{margin-top:10px}#airport .tall [data-talk] button.primary{min-height:60px;width:100%;font-size:calc(23px*var(--k))}
#airport .a-ask{word-break:keep-all}
@media(max-width:479px){#airport #air-way i{display:none}#airport #air-way::after{content:attr(data-t);font-weight:800;font-size:18px;color:#5D554C;white-space:nowrap}#airport #air-snd{padding:4px 11px;font-size:16px}#airport #air-bar{gap:9px}#airport #air-bar b{font-size:20px}#airport #air-bar b small{font-size:14.5px}}
@media(min-width:820px),(min-aspect-ratio:11/10){#airport #air-v.two.tall>.a-q{height:auto;min-height:60dvh}}
@media(orientation:landscape) and (max-height:520px){#airport #air-app{min-height:300px;padding:6px 14px 8px;gap:6px}#airport #air-app:has(.a-board){height:auto}#airport .a-row{min-height:50px}#airport .a-row.on{min-height:84px}#airport{font-size:17px;line-height:1.42}#airport h1{font-size:25px}#airport h2{font-size:22px}#airport #air-bar b{font-size:19px}#airport #air-bar b small{font-size:14px;display:inline;margin-left:8px}#airport #air-snd{min-height:40px}#airport #air-back{width:42px;height:42px}#airport .a-go{min-height:48px;font-size:20px;padding:5px 16px}#airport #air-v.two{column-gap:16px;row-gap:7px;grid-template-columns:minmax(0,1.15fr) minmax(300px,1fr)}#airport #air-v.two>.a-th{grid-auto-flow:column;grid-auto-rows:auto;grid-auto-columns:1fr}#airport .a-pic{min-height:0}#airport .a-cap{font-size:17px}#airport .a-nx{width:46px;height:46px}#airport .a-say{padding:5px 10px}#airport .a-say p{font-size:19px}#airport .a-say h2{font-size:20px}#airport .a-out{min-height:0;border-width:6px}#airport .a-alb span{font-size:12px}}
`;document.head.appendChild(css);
document.getElementById("airport").innerHTML=`<div id="air-app"><div id="air-bar"><button id="air-back" data-go="lobby" aria-label="마을로 돌아가기"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#1F2329" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5 L8 12 L15 19"/></svg></button><b id="air-at">마을 공항</b><div id="air-way"></div><button id="air-snd">소리 끄기</button></div><div id="air-v"></div></div>`;

const root=document.getElementById('airport'),$=s=>root.querySelector(s),V=$('#air-v'),DIR='a/air/il-',KEY='mb.air';
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){return {}}},save=o=>{try{localStorage.setItem(KEY,JSON.stringify(Object.assign(load(),o)))}catch(e){}};
/* ───── 소리 ───── */
let A,G,buf={},mus,mute=false;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
async function audio(){
  if(A){A.resume();return}
  A=new (window.AudioContext||window.webkitAudioContext)();G=A.createGain();G.gain.value=mute?0:1;G.connect(A.destination);A.resume();
  for(const f of ['music'])fetch(DIR+f+'.mp3').then(r=>r.ok?r.arrayBuffer():0).then(b=>b&&A.decodeAudioData(b,d=>{buf[f]=d;if(f=='music'&&wantMus)music()})).catch(()=>{})
}
let wantMus=false;
function music(){wantMus=true;if(!A||mus||!buf.music)return;const s=A.createBufferSource(),g=A.createGain();s.buffer=buf.music;s.loop=true;g.gain.setValueAtTime(0,A.currentTime);g.gain.linearRampToValueAtTime(.8,A.currentTime+2.5);s.connect(g);g.connect(G);s.start();mus={s,g}}
function musTo(x,t=1){if(mus)mus.g.gain.setTargetAtTime(x,A.currentTime,t/3)}
function musStop(){wantMus=false;if(mus){const m=mus;mus=null;m.g.gain.setTargetAtTime(0,A.currentTime,.7);m.s.stop(A.currentTime+4)}}
function chime(){if(!A)return;[523.25,659.26,783.99,1046.5].forEach((f,i)=>{const o=A.createOscillator(),g=A.createGain(),t=A.currentTime+i*.33;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.16,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+1.8);o.connect(g);g.connect(G);o.start(t);o.stop(t+1.9)})}
function noise(){const b=A.createBuffer(1,A.sampleRate*3,A.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const s=A.createBufferSource();s.buffer=b;s.loop=true;return s}
let run=[];
function stopRun(){run.forEach(f=>f());run=[]}
function jet(sec){if(!A)return;const t=A.currentTime,s=noise(),f=A.createBiquadFilter(),g=A.createGain();f.type='lowpass';f.frequency.setValueAtTime(220,t);f.frequency.linearRampToValueAtTime(900,t+sec*.4);f.frequency.linearRampToValueAtTime(320,t+sec);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.24,t+sec*.35);g.gain.linearRampToValueAtTime(.05,t+sec);s.connect(f);f.connect(g);g.connect(G);s.start();run.push(()=>{g.gain.setTargetAtTime(0,A.currentTime,.3);s.stop(A.currentTime+1.5)})}
function horn(){if(!A)return;const t=A.currentTime;[415,523,622].forEach(f=>{const o=A.createOscillator(),g=A.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.06,t+.08);g.gain.setValueAtTime(.06,t+.7);g.gain.linearRampToValueAtTime(0,t+1);o.connect(g);g.connect(G);o.start(t);o.stop(t+1.1)})}
function clack(){if(!A)return ()=>{};const s=noise(),f=A.createBiquadFilter(),g=A.createGain();f.type='bandpass';f.frequency.value=260;f.Q.value=.8;g.gain.value=0;s.connect(f);f.connect(g);g.connect(G);s.start();
  let go=true,n=A.currentTime+.1;const id=setInterval(()=>{while(go&&n<A.currentTime+.3){for(const d of [0,.13]){g.gain.setValueAtTime(.05,n+d);g.gain.linearRampToValueAtTime(.3,n+d+.012);g.gain.exponentialRampToValueAtTime(.05,n+d+.1)}n+=.56}},90);
  const end=()=>{go=false;clearInterval(id);g.gain.cancelScheduledValues(A.currentTime);g.gain.setTargetAtTime(0,A.currentTime,.2);s.stop(A.currentTime+1)};run.push(end);return hz=>f.frequency.setTargetAtTime(hz,A.currentTime,.3)}
function bell(){if(!A||!buf.bell)return;const s=A.createBufferSource();s.buffer=buf.bell;s.connect(G);s.start();musTo(.2);const t=setTimeout(()=>musTo(.8),buf.bell.duration*1000-800);run.push(()=>{clearTimeout(t);try{s.stop()}catch(e){}musTo(.8)})}
$('#air-snd').onclick=()=>{mute=!mute;if(G)G.gain.setTargetAtTime(mute?0:1,A.currentTime,.05);$('#air-snd').textContent=mute?'소리 켜기':'소리 끄기'};

let raf;
const N=12;
function show(h,c){cancelAnimationFrame(raf);stopRun();V.className=c||'';V.innerHTML=h;scrollTo(0,0)}
function way(i){$('#air-way').dataset.t=i<0?'':Math.min(i+1,N)+' / '+N;$('#air-way').innerHTML=i<0?'':Array.from({length:N},(_,k)=>`<i class="${k<i?'d':k==i?'n':''}"></i>`).join('')}
function here(a,b){$('#air-at').innerHTML=a+(b?`<small>${b}</small>`:'')}
const on=(s,f)=>{const e=$(s);if(e)e.onclick=f};
const C=[['인터라켄','스위스',1],['파리','프랑스'],['로마','이탈리아'],['카이로','이집트'],['장자제','중국'],['그랜드캐니언','미국']];
/* 들르는 곳: 이름, 제목, 글, 사진[파일, 설명, 보여 줄 자리], 다음 단추, 다음 할 일 */
const S=[
['인터라켄','두 호수 사이에 있는 도시','인터라켄이라는 이름도 「호수 사이」라는 뜻이에요. 이곳 사람들은 만나면 「그뤼에세흐」 하고 인사해요.',[['t1','강가의 집들 뒤로 보이는 융프라우','35% 50%'],['t2','잔디밭 건너편에 있는 오래된 호텔'],['t3','호수로 나가는 유람선','60% 50%']],'전망대에 올라가기'],
['하더쿨름','산 위에서 내려다봐요','하더쿨름 전망대예요. 산비탈을 오르는 기차를 타면 10분이면 올라올 수 있어요. 양쪽으로 호수가 하나씩 보여요.',[['h1','뾰족지붕을 얹은 전망대 식당','90% 50%'],['h2','서쪽에 있는 튠 호수'],['h3','동쪽에 있는 브리엔츠 호수']],'호수에 배 타러 가기'],
['증기선','1914년에 만든 배를 타요','「뢰치베르크」라는 증기선이에요. 만든 지 백 년이 넘었는데, 지금도 브리엔츠 호수를 오가요.',[['b1','물살을 가르며 가는 증기선','60% 50%'],['b2','선착장에 들어온 증기선','75% 50%'],['b3','호수 건너편을 지나는 증기선','62% 50%']],'다음 마을에서 내리기'],
['이젤트발트','물빛이 청록색이에요','호숫가에 있는 이젤트발트 마을이에요. 빙하가 녹은 물이 흘러들어서 물빛이 이렇게 고와요.',[['i1','물가에 모여 있는 나무집들','50% 100%'],['i2','호숫가 언덕에 지은 제부르크 성','45% 50%'],['i3','풀숲 너머로 보이는 성','35% 50%']],'옆 호수로 가기'],
['오버호펜 성','물에 떠 있는 것 같은 성','튠 호숫가에 있는 오버호펜 성이에요. 물가에 바짝 붙여 지어서, 멀리서 보면 물 위에 떠 있는 것 같아요.',[['o1','호수에서 바라본 성','60% 50%'],['o2','붉은 꽃이 핀 호숫가','62% 50%'],['o3','불을 켠 밤 풍경','62% 50%']],'기차 타러 가기',()=>ride(0)],
['라우터브루넨','절벽에서 폭포가 떨어져요','라우터브루넨 골짜기에는 폭포가 일흔두 개나 있어요. 그중 이 슈타우프바흐 폭포는 높이가 297미터예요.',[['l1','노란 꽃이 핀 골짜기','78% 50%'],['l2','가까이에서 올려다본 폭포','60% 50%'],['l3','절벽 아래에 자리 잡은 마을']],'산속 폭포 보러 가기'],
['트뤼멜바흐','산속에 숨은 폭포','트뤼멜바흐 폭포는 바위산 속에 있어요. 빙하가 녹은 물이 바위를 깎으며 내려와요. 이런 폭포가 열 개나 이어져요.',[['r1','바위 사이로 쏟아지는 물'],['r2','좁은 바위틈 옆으로 낸 길'],['r3','불을 밝힌 굴속 폭포']],'다시 기차 타기',()=>ride(1)],
['클라이네 샤이덱','소들이 여름을 나는 풀밭','클라이네 샤이덱은 높이가 2,061미터예요. 여름이 되면 소를 몰고 여기까지 올라와요. 소마다 목에 방울을 달아 줘요.',[['k1','눈 덮인 산 앞에 선 소들','62% 50%'],['k2','구름보다 높은 풀밭을 걷는 소','62% 50%'],['k3','산꼭대기로 가는 빨간 기차','50% 50%']],'빨간 기차 타기',()=>ride(2)],
['융프라우요흐','얼음이 강처럼 흘러요','유럽에서 가장 높은 기차역이 있는 곳이에요. 눈앞에 알레치 빙하가 보여요. 알프스에서 가장 긴 빙하이고, 지금도 아주 천천히 흘러내려요.',[['j1','길게 뻗은 알레치 빙하'],['j2','바위 위에 세운 스핑크스 전망대','35% 50%'],['j3','부리가 노란 까마귀','40% 50%']],'산에서 내려가기'],
['그린델발트','내려오는 길에 들른 마을','그린델발트예요. 마을 어디에서나 큰 산이 보여요. 풀밭 여기저기에 나무로 지은 집들이 있어요.',[['g1','마을 뒤에 우뚝 선 베터호른 산','40% 50%'],['g2','눈 덮인 아이거 산'],['g3','풀밭에 자리 잡은 집들','35% 50%']],'밥 먹으러 가기'],
['스위스 음식','감자와 치즈를 맛봐요','「뢰스티」는 채 썬 감자를 팬에 눌러 노릇하게 부친 음식이에요. 「퐁뒤」는 녹인 치즈에 빵을 찍어 먹어요.',[['f1','노릇하게 부친 뢰스티','40% 100%'],['f2','여럿이 둘러앉아 먹는 퐁뒤','50% 50%']],'여행 한마디 남기기',()=>ask()]
];
function board(){stopRun();musStop();way(-1);here('마을 공항');const o=load(),st=(o.st||{}).il,at=o.at|0;
show(`<h1>어디로 떠나 볼까요?</h1><div class="a-board"><h2>출발 안내</h2>${C.map(c=>`<button class="a-row ${c[2]?'on':''}" ${c[2]?'id="air-n"':'disabled'}><span><b>${c[0]}</b><span>${c[1]}</span></span><i>${c[2]?(st?'도장 받음':'타는 곳 1번'):'준비 중'}</i></button>`).join('')}</div>
${at?`<button class="a-go" id="air-k">${S[at][0]}부터 이어서 가기</button>`:'<p class="a-p">가고 싶은 곳을 누르세요. 10분쯤이면 다녀올 수 있어요.</p>'}${st?'<button class="a-go a-wh" id="air-pp">내 여권 보기</button>':''}`);
on('#air-pp',()=>pass(1));on('#air-k',async()=>{await audio();music();stop(at)});
on('#air-n',async()=>{await audio();chime();fly()})}
function fly(){here("인터라켄","가는 길");
 show(`<div class="a-win"><svg viewBox="0 0 360 400" preserveAspectRatio="xMidYMid meet"><defs><clipPath id="air-w"><rect x="70" y="24" width="220" height="340" rx="105"/></clipPath><linearGradient id="air-s" x2="0" y2="1"><stop stop-color="#4E9AD6"/><stop offset="1" stop-color="#DDF0FA"/></linearGradient></defs>
 <rect x="-300" width="960" height="400" fill="#E9E4DB"/><rect x="48" y="2" width="264" height="388" rx="128" fill="#F9F6F0" stroke="#D3CBBD" stroke-width="3"/>
 <g clip-path="url(#air-w)"><rect x="70" y="24" width="220" height="340" fill="url(#air-s)"/>
 <g id="air-land"><path d="M-300 250Q60 214 180 246T700 236V900H-300Z" fill="#A9CB8E"/><path d="M-300 306Q100 268 210 300T700 290V900H-300Z" fill="#8DB874"/>
 <g fill="#fff" stroke="#B7A58C"><rect x="96" y="272" width="26" height="18"/><rect x="138" y="284" width="36" height="22"/><rect x="194" y="270" width="24" height="17"/><rect x="236" y="288" width="30" height="20"/></g><g fill="#C5532B"><path d="M91 272l18-13 18 13zM132 284l24-16 24 16zM189 270l17-12 17 12zM230 288l21-15 21 15z"/></g></g>
 <g id="air-cl" fill="#fff"><g><ellipse cx="110" cy="0" rx="60" ry="18"/><ellipse cx="134" cy="-14" rx="34" ry="20"/></g><g><ellipse cx="250" cy="90" rx="66" ry="18"/><ellipse cx="228" cy="76" rx="32" ry="20"/></g><g><ellipse cx="130" cy="190" rx="76" ry="20"/><ellipse cx="160" cy="174" rx="38" ry="22"/></g><ellipse cx="240" cy="250" rx="90" ry="22"/><ellipse cx="110" cy="286" rx="90" ry="24"/></g>
 <g id="air-wing"><path d="M330 236L168 262l12 11 150 8z" fill="#E3E8EC" stroke="#AEB8C0" stroke-width="1.5"/><path d="M170 262l-8-24 15 3 11 20z" fill="#0F569B"/></g></g>
 <rect x="70" y="24" width="220" height="340" rx="105" fill="none" stroke="#C9C0B1" stroke-width="6"/></svg></div>
 <div class="a-tx a-say"><h2 id="air-ft">인터라켄으로 떠나요</h2><p id="air-fp">창밖을 보세요. 우리 마을이 점점 작아져요.</p></div><button class="a-go" id="air-n" hidden>내리기</button>`,"two f");
 on('#air-n',()=>{music();stop(0)});
 const D=11000,t0=performance.now();setTimeout(()=>{if($('#air-cl'))jet(11)},900);
 const land=$('#air-land'),cl=$('#air-cl'),wing=$('#air-wing');let said=0;
 const st=n=>{const u=Math.min(1,(n-t0)/D),e=u*u*(3-2*u),k=1-.86*Math.min(1,e*1.35);
  land.setAttribute('transform',`translate(${180*(1-k)} ${300*(1-k)+e*230}) scale(${k})`);
  cl.setAttribute('transform',`translate(${Math.sin(n/2600)*8} ${-330+Math.max(0,(u-.3)/.7)*400})`);
  wing.setAttribute('transform',calm?'':`rotate(${Math.sin(n/900)*.8} 330 260)`);
  if(u>.62&&!said){said=1;$('#air-fp').textContent='구름 위로 올라왔어요. 이제 곧 스위스에 도착해요.'}
  if(u>=1&&$('#air-n').hidden){$('#air-n').hidden=false;chime()}
  raf=requestAnimationFrame(st)};raf=requestAnimationFrame(st)}

function stop(i){const s=S[i];save({at:i});way(i);here('인터라켄',i?s[0]:'스위스');
 show(`<div class="a-pic" id="air-pc">${s[3].map((p,k)=>`<img ${k?'data-':''}src="${DIR+p[0]}.jpg" alt="${p[1]}" style="object-position:${p[2]||'50% 50%'}" class="${k?'':'on'}">`).join('')}<div class="a-cap" id="air-cp" aria-live="polite">${s[3][0][1]}</div><button class="a-nx" id="air-nx" aria-label="다음 사진"><svg width="26" height="26" viewBox="0 0 26 26"><path d="M9 4l9 9-9 9" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>
 <div class="a-th">${s[3].map((p,k)=>`<button data-k="${k}" class="${k?'':'on'}" aria-label="${p[1]}" style="background-image:url(${DIR+p[0]}.jpg);background-position:${p[2]||'center'}"></button>`).join('')}</div>
 <div class="a-tx"><h2>${s[1]}</h2><p>${s[2]}</p></div><button class="a-go" id="air-n">${s[4]}</button>`,'two');
 let c=0;const im=[...V.querySelectorAll('.a-pic img')],b=[...V.querySelectorAll('.a-th button')];
 im.forEach(e=>{if(e.dataset.src)e.src=e.dataset.src});
 const to=k=>{c=(k+im.length)%im.length;im.forEach((e,j)=>e.classList.toggle('on',j==c));b.forEach((e,j)=>e.classList.toggle('on',j==c));$('#air-cp').textContent=s[3][c][1]};
 b.forEach((e,j)=>e.onclick=()=>to(j));on('#air-nx',()=>to(c+1));
 let x0=null;const pc=$('#air-pc');pc.style.touchAction='pan-y';pc.onpointerdown=e=>x0=e.clientX;pc.onpointerup=e=>{if(x0!=null&&Math.abs(e.clientX-x0)>40)to(c+(e.clientX<x0?1:-1));x0=null};im.forEach(e=>e.draggable=false);
 on('#air-n',s[5]||(()=>stop(i+1)));if(S[i+1])S[i+1][3].forEach(p=>{new Image().src=DIR+p[0]+'.jpg'})}
/* ───── 기차 ───── */
const P='M40 418C130 414 170 392 232 372S330 338 392 304S470 262 520 244C590 218 640 176 700 132L742 100';
const car=`<g transform="translate(-23 -31)"><rect width="46" height="27" rx="6" fill="#C62F2A"/><rect y="15" width="46" height="4" fill="#F2C230"/><g fill="#DDF0FA"><rect x="5" y="5" width="9" height="8" rx="1.5"/><rect x="18" y="5" width="9" height="8" rx="1.5"/><rect x="31" y="5" width="10" height="8" rx="1.5"/></g><circle cx="11" cy="28" r="4" fill="#333"/><circle cx="35" cy="28" r="4" fill="#333"/></g>`;

const LEG=[
 {a:.07,b:.32,h:[567,796],to:5,from:'인터라켄 역',end:'라우터브루넨 역',D:9000,t:['단추를 누르면 기차가 떠나요.','라우터브루넨에 도착했어요!'],w:[[0,'t1','인터라켄','기차가 골짜기로 들어가요.'],[.4,'w5','라우터브루넨 마을','저 아래에 마을이 보여요.']]},
 {a:.32,b:.545,h:[796,2061],to:7,from:'라우터브루넨 역',end:'클라이네 샤이덱 역',D:14000,t:['이번에는 산비탈을 올라가요.','기차를 갈아타는 역이에요. 잠깐 쉬었다 가요.'],w:[[0,'w6','슈타우프바흐 폭포','조금 전에 본 폭포가 또 보여요.'],[.34,'w4','라우터브루넨 골짜기','골짜기가 발아래로 내려다보여요.'],[.68,'w2','높은 산에 펼쳐진 풀밭','초록 풀밭이 넓게 펼쳐져 있어요.']]},
 {a:.545,b:1,h:[2061,3454],to:8,from:'클라이네 샤이덱 역',end:'융프라우요흐 역',D:16000,t:['이제 바위산 속으로 들어가요.','꼭대기 역이에요! 환영 표지판에 한글도 있어요.'],w:[[0,'w3','굴 앞에서 보이는 산','눈 덮인 산이 가까워졌어요.'],[.16,'','','깜깜한 굴속이에요. 굴 길이가 7킬로미터나 돼요.'],[.45,'w7','굴 중간에서 내다본 풍경','굴에 창이 나 있어요. 밖을 내다보세요.'],[.72,'','','거의 다 왔어요. 추우니 겉옷을 챙기세요.'],[1,'w8','','']]}];
function ride(k){const g=LEG[k];way(g.to-1);here('인터라켄','산악 기차');
 show(`<div id="air-ride"><svg id="air-cam" viewBox="0 0 800 460" preserveAspectRatio="xMidYMid slice" role="img" aria-label="산을 올라가는 기차 그림"><defs><linearGradient id="air-sk" x2="0" y2="1"><stop stop-color="#7FBDE6"/><stop offset="1" stop-color="#E6F4FB"/></linearGradient></defs>
<rect x="-400" y="-500" width="1700" height="501" fill="#7FBDE6"/><rect x="-400" width="1700" height="460" fill="url(#air-sk)"/><rect x="-400" y="459" width="960" height="600" fill="#6FA156"/><rect x="560" y="459" width="800" height="600" fill="#8C99A3"/><g fill="#fff" opacity=".85"><ellipse cx="150" cy="80" rx="60" ry="13"/><ellipse cx="176" cy="70" rx="30" ry="15"/><ellipse cx="380" cy="130" rx="52" ry="11"/></g>
<path d="M0 330L110 230 190 292 300 190 400 280 480 210 800 330V460H0Z" fill="#A9C3D3"/><path d="M110 230l-30 28 22-6 12 12 14-12 18 8zM300 190l-34 32 24-8 12 16 14-14 20 8z" fill="#fff"/>
<path d="M430 460L520 236 585 150 640 104 690 44 730 72 800 34V460Z" fill="#8C99A3"/><path d="M640 104L690 44 730 72 800 34V120L762 96 738 118 706 92 680 124 656 106 622 130 606 134Z" fill="#fff"/><path d="M560 240l40 60M620 190l30 70M700 180l-20 80M740 220l20 70" stroke="#76838D" stroke-width="5"/>
<path d="M0 436C130 428 170 408 232 388S330 354 392 320S470 278 530 256L560 460H0Z" fill="#86B56A"/><path d="M0 460V444C150 440 250 420 340 396S470 400 560 430V460Z" fill="#6FA156"/>
<g fill="#F5EFE4" stroke="#8C7A62" stroke-width="1.5"><rect x="14" y="396" width="26" height="22"/><rect x="66" y="386" width="22" height="18"/></g><g fill="#A9572F"><path d="M8 396l19-14 19 14zM61 386l16-12 16 12z"/></g>
<g fill="#4F8447">${[[150,378],[176,370],[268,336],[290,326],[330,312],[214,402],[380,372],[420,360]].map(([x,y])=>`<path d="M${x} ${y-34}l12 34h-24z"/>`).join('')}</g>
<path id="air-tr" d="${P}" fill="none" stroke="#5B4A3A" stroke-width="7"/><path d="${P}" fill="none" stroke="#D9CBB4" stroke-width="3" stroke-dasharray="3 7"/>
<g id="air-cut" opacity="0"><path d="M560 460L528 238 590 190 700 112 750 74 800 90V460Z" fill="#3E4850" opacity=".93"/><path d="M540 236C590 218 640 176 700 132L742 100" stroke="#C99A3C" stroke-width="34" opacity=".35" fill="none" stroke-linecap="round"/><path d="M540 236C590 218 640 176 700 132L742 100" stroke="#E9DCC0" stroke-width="4" fill="none"/></g>
<path d="M524 256v-24a14 14 0 0 1 28 0v14z" fill="#2B3238"/>
<g id="air-t1"></g><g id="air-t0"></g>
<g class="a-lb" font-weight="700" fill="#231F1B" stroke="#fff" stroke-width="5" paint-order="stroke"><text x="12" y="452">인터라켄</text><text x="545" y="352" text-anchor="end">클라이네 샤이덱</text><text x="292" y="404" text-anchor="middle">라우터브루넨</text><text x="792" y="22" text-anchor="end">융프라우요흐</text></g></svg><div class="a-alt"><span id="air-wh">${g.from}</span><br>높이 <b id="air-al">${g.h[0].toLocaleString('ko-KR')}</b>미터</div></div>
 <div class="a-out" id="air-ou">${g.w.filter(w=>w[1]).map(w=>`<img data-w="${w[1]}" src="${DIR+w[1]}.jpg" alt="${w[2]}">`).join('')}<div class="a-lamp"></div><span id="air-oc"></span></div>
 <div class="a-tx a-say" aria-live="polite"><p id="air-rp">${g.t[0]}</p></div><button class="a-go red" id="air-n">출발!</button>`,'two');
 const tr=$('#air-tr'),L=tr.getTotalLength(),t0=$('#air-t0'),t1=$('#air-t1'),cam=$('#air-cam'),ou=$('#air-ou');t0.innerHTML=t1.innerHTML=car;
 const put=(e,s)=>{const p=tr.getPointAtLength(s),q=tr.getPointAtLength(Math.max(0,s-6)),r=tr.getPointAtLength(Math.min(L,s+6));e.setAttribute('transform',`translate(${p.x} ${p.y}) rotate(${Math.atan2(r.y-q.y,r.x-q.x)*57.3})`);return p};
 const lb=[...cam.querySelectorAll('.a-lb text')].map(e=>[e,e.getBBox()]);
 let last=-1,go=0;
 const at=u=>{const s=(g.a+(g.b-g.a)*u)*L,p=put(t0,s);put(t1,Math.max(23,s-49));$('#air-al').textContent=Math.round(g.h[0]+(g.h[1]-g.h[0])*u).toLocaleString('ko-KR');
  const r=cam.clientWidth/Math.max(1,cam.clientHeight),h=Math.min(430,800/r),w=h*r;const x=Math.max(0,Math.min(800-w,p.x-w*.5)),y=Math.max(-20,Math.min(460-h,p.y-h*.55));cam.setAttribute('viewBox',`${x} ${y} ${w} ${h}`);
  lb.forEach(([e,q])=>e.style.opacity=q.x>=x-2&&q.x+q.width<=x+w+2&&q.y>=y-3&&q.y+q.height<=y+h+3?1:0);
  if(k==2)$('#air-cut').setAttribute('opacity',Math.min(1,Math.max(0,(u-.05)/.08)));
  let i=0;g.w.forEach((w,j)=>{if(u>=w[0])i=j});if(i!=last){last=i;ou.querySelectorAll('img').forEach(e=>e.classList.toggle('on',e.dataset.w==g.w[i][1]));ou.querySelector('.a-lamp').classList.toggle('on',!g.w[i][1]);$('#air-oc').textContent=g.w[i][2]}if(go&&u<1&&$('#air-rp').textContent!=g.w[i][3])$('#air-rp').textContent=g.w[i][3]};
 at(0);const rs=()=>document.contains(tr)?at(U):removeEventListener('resize',rs);let U=0;addEventListener('resize',rs);
 on('#air-n',()=>{const n=$('#air-n');go=1;const sy=$('.a-say'),two=V.className=='two'&&getComputedStyle(V).display=='grid';sy.style.minHeight=(two?sy.offsetHeight:n.getBoundingClientRect().bottom-sy.getBoundingClientRect().top)+'px';n.style.display='none';if(two)n.style.cssText='visibility:hidden';horn();musTo(.35);let snd;setTimeout(()=>{if(document.contains(tr)&&U<1)snd=clack()},900);$('#air-wh').textContent=k==2?'굴속을 지나는 중':'올라가는 중';ou.classList.add('mv');
  let low=0;const T0=performance.now()+900,D=g.D;
  const st=n2=>{const u=Math.min(1,Math.max(0,(n2-T0)/D));U=u<.12?(u*u/.24)/.88:u>.88?1-((1-u)*(1-u)/.24)/.88:(u-.06)/.88;at(U);
   if(k==2&&!low&&u>.1&&snd){low=1;snd(150)}
   if(u>=1){U=1;go=0;at(1);stopRun();musTo(.8);ou.classList.remove('mv');$('#air-wh').textContent=g.end;$('#air-rp').textContent=g.t[1];sy.style.minHeight='';n.style.cssText='';n.className='a-go';n.textContent=k==2?'밖으로 나가기':'내려서 둘러보기';n.onclick=()=>stop(g.to);return}
   raf=requestAnimationFrame(st)};raf=requestAnimationFrame(st)})}
function ask(){way(11);here('인터라켄','여행 한마디');save({at:0});const Q='스위스 인터라켄의 눈 덮인 산 앞에서 누구와 사진을 찍고 싶으세요? 왜 그분이 떠오르셨는지도 들려주세요.';
show(`<div class="a-q"><div class="a-frm"><span>여기에 누구와 서 볼까요?</span></div></div><div class="a-ask"><small>여행 한마디</small><h2>이 산 앞에서 누구와 사진을 찍고 싶으세요?</h2><p>왜 그분이 떠오르셨는지도 들려주세요.</p><div data-talk="scene" data-ch="8" data-q="${Q}"></div></div><button class="a-go a-wh" id="air-n">여권 도장 받기</button>`,'two tall');
if(window.MBTALK)MBTALK.mount(V);musTo(.25);on('#air-n',()=>{const o=load(),d=new Date();save({at:0,st:Object.assign({},o.st,{il:(o.st||{}).il||`${d.getFullYear()}. ${d.getMonth()+1}. ${d.getDate()}.`})});musTo(.8);try{document.dispatchEvent(new CustomEvent('mb:airstamp'))}catch(e){}pass()})}
function pass(old){const when=(load().st||{}).il||'';way(12);here("마을 공항","여권");show(`<div class="a-pass"><h2>내 여권</h2><svg viewBox="0 0 300 210" role="img" aria-label="인터라켄 도장"><g class="${old?'':'a-stamp'}"><g transform="rotate(-8 150 105)" fill="none" stroke="#B5432A"><circle cx="150" cy="105" r="94" stroke-width="5"/><circle cx="150" cy="105" r="84" stroke-width="2"/><path d="M84 122l42-52 20 25 20-24 50 51z" fill="#B5432A" fill-opacity=".14" stroke-width="4" stroke-linejoin="round"/><path d="M114 85l12-15 11 14-7 5-6-4z" fill="#B5432A" stroke="none"/><g fill="#B5432A" stroke="none" text-anchor="middle" font-weight="800"><text x="150" y="52" font-size="16">스위스</text><text x="150" y="150" font-size="25">인터라켄</text><text x="150" y="172" font-size="14">${when}</text></g></g></g></svg><p>인터라켄 도장을 받았어요.</p></div><div class="a-alb">${S.map(s=>`<div style="background-image:url(${DIR+s[3][0][0]}.jpg)"><span>${s[0]}</span></div>`).join('')}</div><button class="a-go" id="air-n">출발 안내판으로</button>
<details><summary>사진과 음악 출처</summary><p>사진(위키미디어 공용, 크기를 줄여 썼어요): Ru.brueg (CC BY-SA 4.0) · Barbara Steinemann (CC BY-SA 4.0) · Maria Feofilova (CC BY-SA 4.0) · Gzzz (CC BY-SA 4.0) · Armineaghayan (CC BY-SA 4.0) · Brücke-Osteuropa (CC0) · Richter Frank-Jurgen (CC BY-SA 2.0) · JoachimKohler-HB (CC BY-SA 4.0) · Suicasmo (CC BY-SA 4.0) · Oldschooler95 (CC BY-SA 4.0) · Martin Abegglen (CC BY-SA 2.0) · oatsy40 from London (CC BY 2.0) · Adrian Michael (CC BY-SA 3.0) · Andrew Bossi (CC BY-SA 2.5) · Fanny88 und Sheepy86 (CC BY-SA 3.0) · Falado60 (CC0) · Shesmax (CC BY-SA 4.0) · Giles Laurent (CC BY-SA 4.0) · Oleg Yunakov (CC BY-SA 4.0) · Eric Hill from Boston, MA, USA (CC BY-SA 2.0) · user ChiSci (Public domain) · Murray Foubister (CC BY-SA 2.0) · Roy Egloff (CC BY-SA 4.0) · Ariane Totzke (CC BY-SA 4.0) · W. Bulach (CC BY-SA 4.0) · Norbert Aepli, Switzerland (User:Noebu) (CC BY 3.0)<br>음악: 로시니 「Ranz des Vaches」, 케빈 매클라우드(incompetech.com), CC BY</p></details>`,"two");
 setTimeout(()=>{if(A&&!old){const t=A.currentTime,o=A.createOscillator(),g=A.createGain();o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(55,t+.12);g.gain.setValueAtTime(.4,t);g.gain.exponentialRampToValueAtTime(.001,t+.22);o.connect(g);g.connect(G);o.start(t);o.stop(t+.25)}},560);on('#air-n',board)}
board();
/* 방을 나가면 소리와 그림을 모두 멈추고, 다시 들어오면 안내판부터 */
document.addEventListener('mb:screen',e=>{if(e.detail=='airport')board();else if(V.innerHTML){cancelAnimationFrame(raf);stopRun();if(mus){const m=mus;mus=null;m.g.gain.setTargetAtTime(0,A.currentTime,.08);m.s.stop(A.currentTime+.5)}wantMus=false;V.innerHTML=''}});
document.addEventListener('visibilitychange',()=>{if(A){if(document.hidden)A.suspend();else if(root.classList.contains('on'))A.resume()}});

})();
