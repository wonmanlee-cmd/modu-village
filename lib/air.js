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
#airport .a-row span span{white-space:nowrap;font-size:calc(18px*var(--k))}
#airport .a-row i{font-style:normal;font-size:calc(17px*var(--k))}
#airport .a-row.on{color:#fff;border-radius:14px;border:3px solid #FFD979;flex:2;margin-bottom:6px;background:linear-gradient(90deg,rgba(10,25,38,.82),rgba(10,25,38,.3) 62%,rgba(10,25,38,.78)),var(--p) var(--pp,center 45%)/cover;text-shadow:0 1px 4px #000}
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
#airport #air-boat{flex:1.25 1 0;border-radius:20px;overflow:hidden;position:relative;background:#EDE5D2}
#airport #air-map{position:absolute;left:0;top:0;width:2000px;height:976px;transform-origin:0 0;will-change:transform}
#airport #air-map>*{position:absolute;left:0;top:0;width:2000px;height:976px;max-width:none}
#airport #air-map text{font-weight:800;fill:#231F1B;stroke:#fff;stroke-linejoin:round;paint-order:stroke}
#airport .a-out.bt{border-color:#1F4E79;box-shadow:inset 0 0 0 3px #fff}
#airport .a-film{position:absolute;left:0;top:0;height:100%;display:flex;will-change:transform}
#airport .a-out .a-film img{position:static;flex:none;height:100%;max-width:none;object-fit:cover;opacity:1;transition:none;animation:none}
@media(min-width:820px),(min-aspect-ratio:11/10){#airport #air-v.two>#air-boat{grid-column:1;grid-row:1/-1}}
@media(max-height:700px) and (max-width:819px){#airport #air-app:has(.a-board){height:auto}#airport .a-row{min-height:46px}#airport .a-row.on{min-height:74px}}
#airport #air-coin{flex:2.4 1 0;border-radius:20px;overflow:hidden;position:relative;background:#7FB3AE;touch-action:manipulation;cursor:pointer}
#airport #air-coin canvas{position:absolute;inset:0;width:100%;height:100%}
#airport .a-mn{background:#fff;border:2px solid #E3D9C6;border-radius:18px;padding:10px 12px;word-break:keep-all}
#airport .a-mn h2{margin:0 0 4px;font-size:calc(22px*var(--k));line-height:1.3;text-align:center}
#airport .a-mn p{margin:0;display:flex;align-items:center;gap:8px;font-size:calc(20px*var(--k));line-height:1.35;border-radius:12px;border:2px solid transparent}
#airport .a-mn p.on{background:#FFF0CF;border-color:#E5B545}
#airport .a-mn svg{flex:none;width:66px;height:26px}#airport .a-mn b{flex:none;min-width:2.2em}
#airport .a-two{display:flex;gap:8px}#airport .a-two>*{flex:1 1 0;margin:0}#airport .a-two [hidden]{display:none}
#airport .a-alt{pointer-events:none}
@media(min-width:820px),(min-aspect-ratio:11/10){#airport #air-v.two>#air-coin{grid-column:1;grid-row:1/-1}#airport #air-v.two:has(#air-coin){grid-template-columns:minmax(0,3fr) minmax(330px,1.2fr);grid-template-rows:1fr auto auto}#airport #air-v.two:has(#air-coin)>.a-mn{align-self:center;padding:18px}#airport .a-mn p{padding:12px 6px}}
@media(min-width:1000px) and (min-aspect-ratio:11/10){#airport #air-v.two:has(#air-coin){grid-template-columns:minmax(0,3fr) minmax(385px,1.3fr)}#airport .a-mn p{padding:12px 4px}}
@media(min-width:820px) and (min-height:501px){#airport .a-mn h2{font-size:calc(26px*var(--k))}#airport .a-mn p{font-size:calc(23px*var(--k))}}
@media(min-width:820px) and (max-aspect-ratio:11/10){#airport .a-mn{width:100%}#airport .a-mn p{width:max-content;margin:0 auto;padding:6px 16px}}
@media(max-height:500px){#airport #air-v.two:has(#air-coin)>.a-mn{padding:8px 10px}#airport .a-mn p{padding:3px 8px}}
#airport :is(#air-carve,#air-pup){flex:2.4 1 0;border-radius:20px;overflow:hidden;position:relative;background:#D9B478;touch-action:none;cursor:pointer}
#airport :is(#air-carve,#air-pup) canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none}
#airport #air-v:has(#air-carve,#air-pup) .a-say{min-height:calc(4.05em*1.25 + 26px)}@media(max-width:479px){#airport #air-v:has(#air-carve,#air-pup) .a-two .a-go{padding:8px 6px;font-size:calc(22px*var(--k))}}#airport .a-two .a-go:disabled{opacity:.45}
#airport .a-pick{display:flex;flex-direction:column;gap:5px}
#airport .a-pick button{display:flex;align-items:center;gap:10px;width:100%;min-height:48px;padding:3px 10px;background:#FBF7F1;border:2px solid #E3D9C6;border-radius:12px;text-align:left;font-size:calc(20px*var(--k));line-height:1.25;word-break:keep-all}
#airport .a-pick button.on{background:#FFF0CF;border-color:#C98A1B}
#airport .a-pick button svg{width:44px;height:38px}#airport .a-pick button b{min-width:0;flex:1;white-space:nowrap}#airport .a-pick button span{color:#5D554C}
#airport .a-pick button.ok span::before{content:'✓ ';color:#1E6B3A;font-weight:900}
@media(min-width:820px),(min-aspect-ratio:11/10){#airport #air-v.two>:is(#air-carve,#air-pup){grid-column:1;grid-row:1/-1}#airport #air-v.two:has(#air-carve,#air-pup){grid-template-columns:minmax(0,3fr) minmax(330px,1.2fr);grid-template-rows:1fr auto auto}#airport #air-v.two:has(#air-carve,#air-pup)>.a-mn{align-self:center;padding:16px}}
@media(min-width:1000px) and (min-aspect-ratio:11/10){#airport #air-v.two:has(#air-carve,#air-pup){grid-template-columns:minmax(0,3fr) minmax(385px,1.3fr)}}
@media(min-width:820px) and (min-height:501px){#airport .a-pick{gap:9px}#airport .a-pick button{min-height:72px;font-size:calc(24px*var(--k))}#airport .a-pick button svg{width:64px;height:58px}}
@media(max-height:500px){#airport .a-pick{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:6px 8px 8px}#airport .a-pick h2{grid-column:1/-1;margin:0}#airport .a-pick button{flex-direction:column;gap:0;min-height:44px;padding:4px 2px;text-align:center;font-size:18px}#airport .a-pick button svg{width:44px;height:34px}#airport .a-pick button b{flex:none}#airport .a-pick button span{font-size:15px}#airport #air-v:has(#air-carve,#air-pup) .a-say{min-height:0}#airport #air-v.two:has(#air-carve,#air-pup)>.a-mn{padding:5px 8px 7px;align-self:start}#airport #air-v:has(#air-carve,#air-pup) .a-say{height:66px}}
@media(max-height:640px) and (max-width:479px){#airport .a-pick{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:6px 8px 8px}#airport .a-pick h2{grid-column:1/-1;margin:0}#airport .a-pick button{flex-direction:column;gap:0;min-height:44px;padding:4px 2px;text-align:center;font-size:calc(19px*var(--k))}#airport .a-pick button svg{width:44px;height:34px}#airport .a-pick button b{flex:none}#airport .a-pick button span{font-size:calc(16px*var(--k))}}
#airport #air-lift{flex:2.4 1 0;border-radius:20px;overflow:hidden;position:relative;background:#4A4038}
#airport #air-lift canvas{position:absolute;inset:0;width:100%;height:100%}
#airport #air-lift .a-alt{left:24px;top:24px}
#airport #air-v:has(#air-lift) .a-say{min-height:calc(2.7em*1.25 + 26px)}
@media(max-width:479px){#airport #air-v:has(#air-lift) .a-two .a-go{padding:8px 6px;font-size:calc(22px*var(--k))}}
@media(min-width:820px),(min-aspect-ratio:11/10){#airport #air-v.two>#air-lift{grid-column:1;grid-row:1/-1}}
@media(max-height:500px){#airport #air-v:has(#air-lift) .a-say{min-height:0}#airport #air-lift .a-alt{left:16px;top:16px;padding:2px 10px}}
#airport .a-say{background:#FFF1D2;border:3px solid #E9B949;border-radius:18px;padding:10px 16px;display:grid;align-content:center;text-align:center}
#airport .a-say p,#airport .a-say h2{font-size:calc(25px*var(--k));line-height:1.35;font-weight:800;margin:0}
#airport .a-say h2{font-size:calc(28px*var(--k));color:#A8451F}
#airport .a-q{flex:1;border-radius:20px;overflow:hidden;position:relative;background:center/cover}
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
#airport #air-v.two>:not(.a-pic,.a-win,#air-ride,#air-boat,#air-coin,#air-carve,#air-lift,#air-pup,.a-q,.a-pass){grid-column:2}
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

const root=document.getElementById('airport'),$=s=>root.querySelector(s),V=$('#air-v'),KEY='mb.air';let X,DIR;const pick=c=>{X=CT[c];DIR=`a/air/${c}-`};
/* 이어서 갈 자리: 인터라켄은 at, 다른 도시는 ats 안에 */
const getAt=c=>{const o=load();return(c=='il'?o.at:(o.ats||{})[c])|0},setAt=n=>save(X.id=='il'?{at:n,ct:'il'}:{ats:Object.assign({},load().ats,{[X.id]:n}),ct:X.id});
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){return {}}},save=o=>{try{localStorage.setItem(KEY,JSON.stringify(Object.assign(load(),o)))}catch(e){}};
/* ───── 소리 ───── */
let A,G,buf={},mus,mute=false;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function claimSound(){if(!mute)document.dispatchEvent(new Event('mb:room-sound'))}
async function audio(){
  claimSound();
  if(A){A.resume();tune();return}
  A=new (window.AudioContext||window.webkitAudioContext)();G=A.createGain();G.gain.value=mute?0:1;G.connect(A.destination);A.resume();
  tune()
}
function tune(){const id=X.id;if(buf[id])return;fetch(DIR+'music.mp3').then(r=>r.ok?r.arrayBuffer():0).then(b=>b&&A.decodeAudioData(b,d=>{buf[id]=d;if(wantMus&&X.id==id)music()})).catch(()=>{})
}
let wantMus=false;
function music(){wantMus=true;if(!A||mus||!buf[X.id])return;const s=A.createBufferSource(),g=A.createGain();s.buffer=buf[X.id];s.loop=true;g.gain.setValueAtTime(0,A.currentTime);g.gain.linearRampToValueAtTime(.8,A.currentTime+2.5);s.connect(g);g.connect(G);s.start();mus={s,g}}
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
$('#air-snd').onclick=()=>{mute=!mute;if(A)claimSound();if(G)G.gain.setTargetAtTime(mute?0:1,A.currentTime,.05);$('#air-snd').textContent=mute?'소리 켜기':'소리 끄기'};

let raf;
const N=12;
function show(h,c){cancelAnimationFrame(raf);stopRun();V.className=c||'';V.innerHTML=h;scrollTo(0,0)}
function way(i){$('#air-way').dataset.t=i<0?'':Math.min(i+1,N)+' / '+N;$('#air-way').innerHTML=i<0?'':Array.from({length:N},(_,k)=>`<i class="${k<i?'d':k==i?'n':''}"></i>`).join('')}
function here(a,b){$('#air-at').innerHTML=a+(b?`<small>${b}</small>`:'')}
const on=(s,f)=>{const e=$(s);if(e)e.onclick=f};
const C=[['인터라켄','스위스','il'],['파리','프랑스','pa'],['로마','이탈리아','ro'],['카이로','이집트','ca'],['장자제','중국','zj'],['프라하','체코','pr']];
/* 들르는 곳: 이름, 제목, 글, 사진[파일, 설명, 보여 줄 자리], 다음 단추, 다음 할 일 */
const S_IL=[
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
function board(){stopRun();musStop();way(-1);here('마을 공항');const o=load(),st=o.st||{},ct=CT[o.ct]?o.ct:'il',at=getAt(ct);
 show(`<h1>어디로 떠나 볼까요?</h1><div class="a-board"><h2>출발 안내</h2>${C.map((c,i)=>`<button class="a-row ${c[2]?'on':''}" ${c[2]?`data-c="${c[2]}" style="--p:url(${CT[c[2]].bg});--pp:${CT[c[2]].bp}"`:'disabled'}><span><b>${c[0]}</b><span>${c[1]}</span></span><i>${c[2]?(st[c[2]]?'도장 받음':`타는 곳 ${i+1}번`):'준비 중'}</i></button>`).join('')}</div>
${at?`<button class="a-go" id="air-k">${ct=='il'?'':CT[ct].n+' '}${CT[ct].S[at][0]}부터 이어서 가기</button>`:'<p class="a-p">가고 싶은 곳을 누르세요. 10분쯤이면 다녀올 수 있어요.</p>'}${Object.keys(st).length?'<button class="a-go a-wh" id="air-pp">내 여권 보기</button>':''}`);
 on('#air-pp',()=>{pick(st[ct]?ct:Object.keys(st).pop());pass(1)});on('#air-k',async()=>{pick(ct);await audio();music();stop(at)});
 V.querySelectorAll('[data-c]').forEach(e=>e.onclick=async()=>{pick(e.dataset.c);await audio();chime();fly()})}
function fly(){here(X.n,"가는 길");
 show(`<div class="a-win"><svg viewBox="0 0 360 400" preserveAspectRatio="xMidYMid meet"><defs><clipPath id="air-w"><rect x="70" y="24" width="220" height="340" rx="105"/></clipPath><linearGradient id="air-s" x2="0" y2="1"><stop stop-color="#4E9AD6"/><stop offset="1" stop-color="#DDF0FA"/></linearGradient></defs>
 <rect x="-300" width="960" height="400" fill="#E9E4DB"/><rect x="48" y="2" width="264" height="388" rx="128" fill="#F9F6F0" stroke="#D3CBBD" stroke-width="3"/>
 <g clip-path="url(#air-w)"><rect x="70" y="24" width="220" height="340" fill="url(#air-s)"/>
 <g id="air-arr" opacity="0"><linearGradient id="air-fg" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="96"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#fff"/></linearGradient><mask id="air-fm" maskUnits="userSpaceOnUse" x="-600" y="0" width="1600" height="404"><rect x="-600" width="1600" height="404" fill="url(#air-fg)"/></mask><image href="${DIR+X.ar[0]}.jpg" x="${X.ar[3]}" y="0" width="${X.ar[2]}" height="404" preserveAspectRatio="none" mask="url(#air-fm)"/></g><g id="air-land"><path d="M-300 250Q60 214 180 246T700 236V900H-300Z" fill="#A9CB8E"/><path d="M-300 306Q100 268 210 300T700 290V900H-300Z" fill="#8DB874"/>
 <g fill="#fff" stroke="#B7A58C"><rect x="96" y="272" width="26" height="18"/><rect x="138" y="284" width="36" height="22"/><rect x="194" y="270" width="24" height="17"/><rect x="236" y="288" width="30" height="20"/></g><g fill="#C5532B"><path d="M91 272l18-13 18 13zM132 284l24-16 24 16zM189 270l17-12 17 12zM230 288l21-15 21 15z"/></g></g>
 <g id="air-cl" fill="#fff"><g><ellipse cx="110" cy="0" rx="60" ry="18"/><ellipse cx="134" cy="-14" rx="34" ry="20"/></g><g><ellipse cx="250" cy="90" rx="66" ry="18"/><ellipse cx="228" cy="76" rx="32" ry="20"/></g><g><ellipse cx="130" cy="190" rx="76" ry="20"/><ellipse cx="160" cy="174" rx="38" ry="22"/></g><ellipse cx="240" cy="250" rx="90" ry="22"/><ellipse cx="110" cy="286" rx="90" ry="24"/></g>
 <g id="air-wing"><path d="M330 236L168 262l12 11 150 8z" fill="#E3E8EC" stroke="#AEB8C0" stroke-width="1.5"/><path d="M170 262l-8-24 15 3 11 20z" fill="#0F569B"/></g></g>
 <rect x="70" y="24" width="220" height="340" rx="105" fill="none" stroke="#C9C0B1" stroke-width="6"/></svg></div>
 <div class="a-tx a-say"><h2 id="air-ft">${X.to} 떠나요</h2><p id="air-fp">창밖을 보세요. 우리 마을이 점점 작아져요.</p></div><button class="a-go" id="air-n" hidden>내리기</button>`,"two f");
 on('#air-n',()=>{music();stop(0)});
 const D=calm?9000:17000,t0=performance.now();setTimeout(()=>{if($('#air-cl'))jet(D/1000)},900);
 const land=$('#air-land'),cl=$('#air-cl'),wing=$('#air-wing'),arr=$('#air-arr');let said=0;
 const st=n=>{const U=Math.min(1,(n-t0)/D),u=Math.min(1,U/.6),e=u*u*(3-2*u),k=1-.86*Math.min(1,e*1.35),w=Math.max(0,(U-.56)/.44),w1=w*w*(3-2*w);
  land.setAttribute('transform',`translate(${180*(1-k)} ${300*(1-k)+e*230}) scale(${k})`);
  cl.setAttribute('transform',`translate(${Math.sin(n/2600)*8} ${-330+Math.max(0,(u-.3)/.7)*400-w1*470})`);
  /* 구름을 뚫고 내려가면 도시가 나타나요: 구름은 위로, 도시는 아래에서 다가와요 */
  if(w>0){const o=Math.min(1,w*3.2),z=calm?1.06:1+.16*w1;land.setAttribute('opacity',1-o);arr.setAttribute('opacity',o);arr.setAttribute('transform',`translate(${180*(1-z)} ${(1-w1)*150+200*(1-z)}) scale(${z})`)}
  wing.setAttribute('transform',calm?'':`rotate(${Math.sin(n/900)*.8} 330 260)`);
  if(u>.62&&!said){said=1;$('#air-fp').textContent='구름 위로 올라왔어요. '+X.at+'까지 날아가요.'}if(w>.42&&said<2){said=2;$('#air-ft').textContent=X.n+'에 다 왔어요';$('#air-fp').textContent='창밖을 보세요. '+X.ar[1]}
  if(U>=1&&$('#air-n').hidden){$('#air-n').hidden=false;chime()}
  raf=requestAnimationFrame(st)};raf=requestAnimationFrame(st)}

function stop(i){const S=X.S,s=S[i];setAt(i);way(i);here(X.n,i?s[0]:X.at);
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
function ask(){const K=X.K;way(11);here(X.n,'여행 한마디');setAt(0);
show(`<div class="a-q" style="background-image:url(${DIR+K.p}.jpg);background-position:${K.pp||'center'}"><div class="a-frm"><span>${K.f}</span></div></div><div class="a-ask"><small>여행 한마디</small><h2>${K.h}</h2><p>${K.s}</p><div data-talk="scene" data-ch="8" data-q="${K.q}"></div></div><button class="a-go a-wh" id="air-n">여권 도장 받기</button>`,'two tall');
if(window.MBTALK)MBTALK.mount(V);musTo(.25);on('#air-n',()=>{const o=load(),d=new Date();setAt(0);save({st:Object.assign({},o.st,{[X.id]:(o.st||{})[X.id]||`${d.getFullYear()}. ${d.getMonth()+1}. ${d.getDate()}.`})});musTo(.8);try{document.dispatchEvent(new CustomEvent('mb:airstamp'))}catch(e){}pass()})}
const mark=(c,when)=>{const Z=CT[c];return`<g transform="rotate(${Z.r} 150 105)" fill="none" stroke="${Z.c}"><circle cx="150" cy="105" r="94" stroke-width="5"/><circle cx="150" cy="105" r="84" stroke-width="2"/>${Z.d}<g fill="${Z.c}" stroke="none" text-anchor="middle" font-weight="800"><text x="150" y="${Z.y||52}" font-size="16">${Z.at}</text><text x="150" y="150" font-size="25">${Z.n}</text><text x="150" y="172" font-size="14">${when}</text></g></g>`};
function pass(old){const st=load().st||{},S=X.S,m=[...Object.keys(st).filter(c=>c!=X.id&&CT[c]),X.id];way(12);here("마을 공항","여권");show(`<div class="a-pass"><h2>내 여권</h2><svg viewBox="0 0 ${m.length>4?615:m.length>3?410:m.length>1?m.length*205:300} ${m.length>3?Math.ceil(m.length/(m.length>4?3:2))*205+5:210}" role="img" aria-label="${m.map(c=>CT[c].n).join(', ')} 도장">${m.map((c,i)=>`<g transform="translate(${m.length>4?i%3*205-47+(i>2?(6-m.length)*102:0):m.length>3?i%2*205-47:m.length>1?i*205-47:0} ${m.length>4?(i/3|0)*205:m.length>3?(i>>1)*205:0})"><g class="${old||c!=X.id?'':'a-stamp'}">${mark(c,st[c]||'')}</g></g>`).join('')}</svg><p>${old&&m.length>1?`지금까지 도시 ${['','한','두','세','네','다섯','여섯'][m.length]} 곳을 다녀왔어요.`:X.n+' 도장을 받았어요.'}</p></div><div class="a-alb">${S.map(s=>`<div style="background-image:url(${DIR+s[3][0][0]}.jpg);background-position:${X.id=='il'?'center':s[3][0][2]||'center'}"><span>${s[0]}</span></div>`).join('')}</div><button class="a-go" id="air-n">출발 안내판으로</button>
<details><summary>사진과 음악 출처</summary><p>${m.map(c=>`${m.length>1?`<b>${CT[c].n}</b><br>`:''}${CT[c].cr}`).join('<br>')}</p></details>`,"two");
 setTimeout(()=>{if(A&&!old){const t=A.currentTime,o=A.createOscillator(),g=A.createGain();o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(55,t+.12);g.gain.setValueAtTime(.4,t);g.gain.exponentialRampToValueAtTime(.001,t+.22);o.connect(g);g.connect(G);o.start(t);o.stop(t+.25)}},560);on('#air-n',board)}
/* ───── 파리 ───── */
const S_PA=[
['파리','센강이 가로지르는 도시','파리는 센강을 따라 생겨난 도시예요. 이곳 사람들은 낮에 만나면 「봉주르」 하고 인사해요.',[['t1','지붕들 너머로 보이는 에펠탑'],['t2','센강에 놓인 다리'],['t3','강가에 늘어선 헌책 가게']],'개선문 보러 가기'],
['개선문','길 열두 개가 모이는 곳','개선문은 높이가 50미터쯤 돼요. 계단 284개를 오르면 옥상이에요. 여기에서 길 열두 개가 사방으로 뻗어 나가요.',[['a1','앞에서 바라본 개선문'],['a2','옥상에서 내려다본 샹젤리제 거리'],['a3','샹젤리제 거리 끝에 선 개선문']],'에펠탑 보러 가기'],
['에펠탑','쇠로 지은 높은 탑','1889년 파리 박람회 때 세웠어요. 높이가 330미터예요. 처음에는 20년만 두고 헐 생각이었는데, 지금까지 남아 파리를 대표하는 탑이 되었어요.',[['e1','풀밭에서 바라본 에펠탑'],['e2','바로 아래에서 올려다본 모습'],['e3','탑 위에서 내려다본 파리']],'유람선 타러 가기',()=>boat(0)],
['오르세 미술관','기차역을 고쳐 만든 미술관','1900년에 지은 기차역이에요. 기차가 다니지 않게 된 뒤에 고쳐서 1986년에 미술관으로 문을 열었어요. 커다란 역 시계도 그대로 남아 있어요.',[['o1','옛 기차역 모습이 남은 전시실'],['o2','시계 너머로 보이는 파리'],['o3','밀레가 그린 「이삭 줍는 여인들」']],'다시 유람선 타기',()=>boat(1)],
['노트르담 대성당','지은 지 팔백 년이 넘은 성당','1163년에 짓기 시작했어요. 2019년에 불이 나서 지붕과 뾰족탑이 무너졌지만, 다섯 해 동안 고쳐서 2024년 12월에 다시 문을 열었어요.',[['n1','두 탑이 나란히 선 앞모습'],['n2','다시 문을 연 성당 안'],['n3','색유리로 꾸민 둥근 창']],'공원에서 쉬어 가기'],
['뤽상부르 공원','장난감 배를 띄우는 연못','연못가에서 작은 돛단배를 빌려줘요. 아이들은 긴 막대기로 배를 밀며 놀아요. 어른들은 의자에 앉아 햇볕을 쬐어요.',[['x1','연못에 뜬 장난감 돛단배'],['x2','꽃밭 뒤로 보이는 뤽상부르 궁전'],['x3','의자에 앉아 쉬는 사람']],'루브르 박물관 가기'],
['루브르 박물관','「모나리자」가 있는 곳','옛날에는 왕이 살던 궁전이었어요. 「모나리자」를 직접 보면 생각보다 작아요. 세로가 77센티미터쯤 돼요.',[['l1','「모나리자」 앞에 모인 사람들'],['l2','계단 위에 선 승리의 여신상'],['l3','왕이 살던 궁전 건물']],'옆 정원으로 나가기'],
['튈르리 정원','궁전 앞에 펼쳐진 넓은 정원','루브르 바로 옆에 있는 정원이에요. 돈을 내지 않고 들어가요. 연못가에 놓인 의자를 마음에 드는 자리로 옮겨 앉아도 돼요.',[['u1','연못가에 앉아 쉬는 사람들'],['u2','나무 옆에 놓인 의자'],['u3','정원 너머로 보이는 루브르']],'오페라 극장 가기'],
['오페라 극장','대리석 계단이 있는 극장','1875년에 문을 연 「팔레 가르니에」예요. 지금도 이곳에서 발레와 오페라를 공연해요. 극장 안이 궁전처럼 화려해요.',[['p1','금빛 조각을 얹은 극장'],['p2','대리석으로 만든 큰 계단'],['p3','쉬는 시간에 나와 거니는 큰 방']],'언덕 위로 올라가기'],
['몽마르트르','언덕 위의 하얀 성당','몽마르트르는 파리에서 가장 높은 언덕이에요. 꼭대기에 사크레쾨르 성당이 있어요. 옆 광장에는 그림을 그려 주는 화가들이 모여 있어요.',[['m1','언덕 위에 선 사크레쾨르 성당'],['m2','광장에서 그림 그리는 화가'],['m3','언덕을 오르내리는 작은 열차']],'밥 먹으러 가기'],
['파리 음식','갓 구운 빵이 맛있어요','「크루아상」은 버터를 켜켜이 넣어 구운 빵이에요. 「바게트」는 길쭉하고 겉이 바삭해요. 양파 수프에는 치즈를 얹어 노릇하게 구워요.',[['f1','빵집에 쌓아 둔 크루아상','20% 50%'],['f2','빵집에 놓인 바게트'],['f3','치즈를 얹은 양파 수프']],'여행 한마디 남기기',()=>ask()]
];
/* 센강 뱃길과 다리 자리는 실제 지도에서 가져왔어요 */
const RV={"brs":"M343 319L321 277M455 288L452 242M447 242L450 288M444 241L444 241L447 289M457 288L454 241M740 282L740 281L744 232M749 237L746 275M735 275L738 238L739 231M1818 675L1832 650L1833 648M1420 516L1420 516L1412 531L1409 535L1409 536M1454 455L1453 457L1452 458L1441 478M1441 478L1433 495M1601 678L1606 666M1676 723L1684 702M1699 669L1721 662L1722 662M1138 406L1155 372M1814 789L1860 768L1862 767M1742 639L1760 612L1760 611M1766 763L1781 738L1787 729M1504 625L1505 625L1514 610L1514 610M1501 623L1502 624L1503 624L1504 622L1504 622L1504 622L1504 622L1504 622L1504 623L1504 624L1503 625L1506 626L1506 626L1507 626L1507 626L1517 611L1517 610L1512 607L1512 607L1501 623L1501 623M1513 608L1502 623L1502 623M1556 534L1556 534L1562 518L1569 502L1569 501M1558 535L1565 519L1571 503L1571 502M1567 501L1561 517L1555 533L1554 534M665 285L663 236M662 285L661 235M1615 521L1602 555M880 291L880 289L892 266L901 248L901 248L902 245L902 245L902 244L903 244M883 292L902 251L905 245M900 242L882 279L877 289L877 290M77 524L101 560M101 560L111 575L116 583L122 592M124 586L123 585L88 532M88 532L81 520M1007 348L1014 337L1020 325L1026 312L1027 305M1027 305L1023 311L1017 323L1011 336L1007 348M1213 438L1228 397L1229 396M1214 443L1215 440L1215 438L1229 400L1231 397M1226 396L1226 397L1213 432L1210 439L1209 441M1327 476L1343 428M1650 576L1650 575L1662 551M46 680L42 682L40 683L38 683L39 684L38 684L38 684L38 684L38 683L33 684L33 685L33 685L33 684L32 685L32 684L28 685L27 686L27 686L27 686L25 686L25 686L24 686L24 686L15 687L14 687L13 687L13 687L10 687L-0 687L-1 687L-2 687L-2 687L-8 686L-10 686L-10 686L-11 686L-11 686L-14 686L-13 686L-17 685L-19 684L-19 684L-21 684L-21 683L-36 677L-48 673L-48 673L-51 672L-50 672L-51 672L-51 671L-51 671L-53 670L-55 670L-59 668L-60 668L-61 667L-61 667L-61 667L-66 663L-67 663L-67 663L-67 663L-67 663L-68 663L-68 663L-69 662L-69 662L-72 660L-73 659L-75 657L-76 656L-77 656L-77 656L-77 656L-77 656L-78 656L-78 654L-77 654L-76 653L-76 652L-75 652L-75 652L-74 653L-74 653L-74 653L-74 653L-69 657L-66 659L-66 660L-65 660L-65 660L-65 661L-64 661L-64 661L-59 664L-58 664L-57 665L-57 665L-53 667L-50 668L-48 669L-48 668L-47 668L-47 668L-47 668L-45 669L-45 669L-32 675L-18 680L-17 679L-15 680L-15 681L-14 681L-12 681L-10 682L-10 681L-7 682L-7 682L2 683L2 683L4 683L3 683L11 683L17 683L17 683L18 683L18 683L23 683L28 682L28 682L30 681L30 681L31 681L31 681L36 680L36 680L37 679L37 679L37 679L37 679L39 678L45 675L46 680M233 417L230 415L195 381L195 381M191 385L192 386L229 421M193 383L231 419","path":"M196.0 424.0L203.2 412.6L209.7 403.9L221.9 390.5L238.3 373.8L253.7 359.3L266.4 348.3L286.0 332.1L307.1 315.5L332.0 298.0L352.9 285.9L364.5 280.4L376.0 275.9L388.0 272.0L399.7 269.0L410.7 267.0L422.6 265.7L461.4 263.4L654.4 260.2L709.1 257.2L727.2 256.8L781.4 258.3L827.9 260.5L871.0 263.8L895.0 267.2L911.9 271.5L924.4 276.6L945.8 288.0L967.0 298.5L1010.0 322.0L1112.6 373.2L1161.0 395.7L1197.3 411.1L1215.4 417.8L1243.9 427.0L1310.4 445.7L1351.0 455.8L1429.8 471.8L1449.1 476.6L1465.6 481.4L1518.3 500.0L1551.5 512.7L1585.2 527.2L1621.7 544.6L1642.4 555.2L1659.3 565.1L1723.1 610.8L1740.6 622.3L1758.6 631.8L1820.2 659.5L1847.1 674.5L1859.0 682.1L1870.0 689.9L1883.2 700.8L1895.4 712.5L1903.5 721.5L1909.9 730.8L1914.0 740.0L1915.3 746.4L1915.3 756.7L1913.5 767.0L1911.4 773.4L1907.5 781.7L1904.4 786.1L1898.2 791.7L1890.6 796.0L1882.5 798.9L1874.5 800.0L1867.4 799.2L1861.0 796.1L1847.1 785.9L1838.0 780.0L1798.5 757.4L1776.0 746.0L1760.5 740.2L1731.9 732.2L1718.2 727.5L1680.0 712.0L1640.0 697.0L1612.0 684.0","cross":[[0.0123,"이에나 다리"],[0.0822,"드빌리 다리"],[0.1376,"알마 다리"],[0.2313,"앵발리드 다리"],[0.2663,"알렉상드르 3세 다리"],[0.3325,"콩코르드 다리"],[0.3942,"생고르 다리"],[0.4575,"루아얄 다리"],[0.4926,"카루젤 다리"],[0.5456,"예술의 다리"],[0.5943,"퐁뇌프"],[0.6504,"샹주 다리"],[0.6724,"노트르담 다리"],[0.6963,"아르콜 다리"],[0.7465,"루이 필리프 다리"],[0.783,"마리 다리"],[0.8923,"쉴리 다리"],[0.9222,"투르넬 다리"],[0.9674,"아르슈베셰 다리"]],"stop":0.3993589016250227};
const LB=[['에펠탑',300,540],['그랑 팔레',716,92],['앵발리드',712,624],['콩코르드 광장',931,110],['튈르리 정원',1050,214],['오르세 미술관',1062,512],['루브르',1322,284],['콩시에르주리',1535,616],['시청',1712,446],['노트르담',1606,754],['생루이섬',1786,714]];
const BT=[
 {a:.001,b:RV.stop,to:3,D:26000,from:'에펠탑 앞 나루',end:'오르세 앞 나루',t:['단추를 누르면 배가 떠나요.','오르세 미술관 앞에 닿았어요!'],w:[[0,'v1','에펠탑','에펠탑을 뒤로하고 떠나요.'],[.3,'v2','센강 유람선','다른 유람선도 지나가요. 손을 흔들어 볼까요?'],[.56,'v3','알렉상드르 3세 다리','금빛 조각이 있는 다리예요. 1900년에 놓았어요.'],[.84,'v4','오르세 미술관','커다란 시계가 달린 건물이 보여요.']]},
 {a:RV.stop,b:.995,to:4,D:38000,from:'오르세 앞 나루',end:'노트르담 앞 나루',t:['이번에는 섬을 한 바퀴 돌아요.','노트르담 대성당 앞에 닿았어요!'],w:[[0,'v5','루브르','왼쪽에 기다란 궁전이 이어져요. 루브르예요.'],[.24,'v6','퐁뇌프','「퐁뇌프」는 「새 다리」라는 뜻인데, 지금은 파리에서 가장 오래된 다리예요.'],[.41,'v7','콩시에르주리','뾰족한 탑이 있는 옛 왕궁이에요.'],[.6,'v8','생루이섬','강 가운데 있는 섬을 돌아가요.'],[.86,'v9','노트르담 대성당','성당의 뒷모습이 보여요.']]}];
function lap(){if(!A)return;const s=noise(),f=A.createBiquadFilter(),g=A.createGain(),o=A.createOscillator(),d=A.createGain();f.type='bandpass';f.frequency.value=520;f.Q.value=.5;g.gain.value=0;g.gain.setTargetAtTime(.085,A.currentTime,1);o.frequency.value=.32;d.gain.value=.045;o.connect(d);d.connect(g.gain);s.connect(f);f.connect(g);g.connect(G);s.start();o.start();
 run.push(()=>{g.gain.setTargetAtTime(0,A.currentTime,.4);d.gain.setTargetAtTime(0,A.currentTime,.4);s.stop(A.currentTime+2);o.stop(A.currentTime+2)});return hz=>f.frequency.setTargetAtTime(hz,A.currentTime,.25)}
function toot(){if(!A)return;const t=A.currentTime,g=A.createGain(),f=A.createBiquadFilter();f.type='lowpass';f.frequency.value=620;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.11,t+.12);g.gain.setValueAtTime(.11,t+1);g.gain.linearRampToValueAtTime(0,t+1.5);[146.8,185].forEach(h=>{const o=A.createOscillator();o.type='sawtooth';o.frequency.value=h;o.connect(f);o.start(t);o.stop(t+1.6)});f.connect(g);g.connect(G)}
function boat(k){const g=BT[k];way(g.to-1);here(X.n,'센강 유람선');
 show(`<div id="air-boat" role="img" aria-label="센강을 따라가는 유람선 그림"><div id="air-map"><img src="${DIR}map.jpg" alt=""><svg viewBox="0 0 2000 976"><path id="air-tr" d="${RV.path}" fill="none"/><g id="air-wk" fill="none" stroke="#fff" stroke-linecap="round"><path d="M-30 -7C-46 -9 -64 -13 -84 -20M-30 7C-46 9 -64 13 -84 20" stroke-width="3" opacity=".75"/><path d="M-32 0H-74" stroke-width="7" opacity=".4"/></g>
 <g id="air-bo"><path d="M-33 -9H16C28 -8 36 -4 40 0C36 4 28 8 16 9H-33Q-37 0 -33 -9Z" fill="#fff" stroke="#1F4E79" stroke-width="2.6"/><rect x="-26" y="-5.6" width="42" height="11.2" rx="3" fill="#8CC4E2" stroke="#1F4E79" stroke-width="1.6"/><path d="M-16 -5.6V5.6M-6 -5.6V5.6M4 -5.6V5.6" stroke="#fff" stroke-width="1.6"/><circle cx="24" cy="0" r="3" fill="#C62F2A"/></g>
 <g fill="none"><path d="${RV.brs}" stroke="#6E624F" stroke-width="13"/><path d="${RV.brs}" stroke="#EFE4CC" stroke-width="9.5"/><path d="${RV.brs}" stroke="#C9B994" stroke-width="1.6" stroke-dasharray="4 4"/></g>
 <g id="air-lb" text-anchor="middle">${LB.map(l=>`<text x="${l[1]}" y="${l[2]}">${l[0]}</text>`).join('')}</g></svg></div><div class="a-alt"><span id="air-wh">지금 있는 곳</span><br><b id="air-al">${g.from}</b></div></div>
 <div class="a-out bt" id="air-ou"><div class="a-film">${g.w.map(w=>`<img src="${DIR+w[1]}.jpg" alt="${w[2]}">`).join('')}</div><span id="air-oc"></span></div>
 <div class="a-tx a-say" aria-live="polite"><p id="air-rp">${g.t[0]}</p></div><button class="a-go" id="air-n">출발!</button>`,'two');
 const tr=$('#air-tr'),L=tr.getTotalLength(),bo=$('#air-bo'),wk=$('#air-wk'),box=$('#air-boat'),map=$('#air-map'),ou=$('#air-ou'),film=$('.a-film'),lb=$('#air-lb');
 const br=RV.cross.filter(c=>c[0]>g.a-.002&&c[0]<g.b+.002);let U=0,last=-1,go=0,done=-1,snd,two,lt=[];const alt=box.querySelector('.a-alt');
 /* 창밖: 사진 한 장을 따라 옆으로 흐르고, 끝나면 다음 사진이 옆에서 이어져 들어와요 */
 let pw=0,ow=0;const TR=2500/g.D,sm=v=>v*v*(3-2*v);
 const view=u=>{const n=g.w.length;let i=0;g.w.forEach((w,j)=>{if(u>=w[0]+TR/2&&j||!j)i=j});
  /* 넘어가는 때: 다음 사진 시작 시각의 앞뒤로 */
  let x=0;for(let j=0;j<n;j++){const a=j?g.w[j][0]+TR/2:0,b=j<n-1?g.w[j+1][0]-TR/2:1;x+=(pw-ow)*Math.min(1,Math.max(0,(u-a)/(b-a)));if(j<n-1)x+=ow*sm(Math.min(1,Math.max(0,(u-b)/TR)))}
  film.style.transform=`translate3d(${-x}px,0,0)`};
 const size=()=>{ow=film.parentNode.clientWidth;pw=Math.round(Math.max(ow*1.55,film.parentNode.clientHeight*1.6));film.style.width=pw*g.w.length+'px';[...film.children].forEach(e=>e.style.width=pw+'px');const w=box.clientWidth,h=box.clientHeight,z=Math.max(w/490,h/600,.7);box.z=z;const f=Math.max(21,Math.min(30,20/z));lb.setAttribute('font-size',f);lb.setAttribute('stroke-width',f/4.2);lt=[...lb.children].map(e=>[e,e.getBBox()])};
 const at=u=>{view(calm?(g.w.filter(w=>u>=w[0]).pop()[0]||0)+(u>0?TR/2+.001:0):u);const s=(g.a+(g.b-g.a)*u)*L,p=tr.getPointAtLength(s),q=tr.getPointAtLength(Math.max(0,s-9)),r=tr.getPointAtLength(Math.min(L,s+9)),d=Math.atan2(r.y-q.y,r.x-q.x)*57.3,m=`translate(${p.x} ${p.y}) rotate(${d}) scale(1.35)`;bo.setAttribute('transform',m);wk.setAttribute('transform',m);wk.setAttribute('opacity',go?Math.min(1,u*12,(1-u)*10):0);
  const z=box.z,W=box.clientWidth/z,H=box.clientHeight/z,x=Math.max(0,Math.min(2000-W,p.x-W/2)),y=Math.max(0,Math.min(976-H,p.y-H*.52));lt.forEach(([e,q])=>{const X0=(q.x-x)*z,Y0=(q.y-y)*z,X1=X0+q.width*z,Y1=Y0+q.height*z;e.style.opacity=X0>2&&X1<box.clientWidth-2&&Y0>2&&Y1<box.clientHeight-2&&!(X0<alt.offsetWidth+14&&Y0<alt.offsetHeight+12)?1:0});map.style.transform=`translate3d(${-x*z}px,${-y*z}px,0) scale(${z})`;
  if(go){const t=g.a+(g.b-g.a)*u;let i=-1;br.forEach((c,j)=>{if(t>=c[0]-.006)i=j});
   if(i!=done){done=i;if(i>=0){$('#air-wh').textContent='지금 지나는 다리';$('#air-al').textContent=br[i][1];if(snd){snd(240);const S=snd;setTimeout(()=>S(520),900)}}}}
  let i=0;g.w.forEach((w,j)=>{if(u>=w[0])i=j});if(i!=last){last=i;$('#air-oc').textContent=g.w[i][2]}if(go&&u<1&&$('#air-rp').textContent!=g.w[i][3])$('#air-rp').textContent=g.w[i][3]};
 size();at(0);const rs=()=>{if(document.contains(tr)){size();at(U)}else removeEventListener('resize',rs)};addEventListener('resize',rs);
 on('#air-n',()=>{const n=$('#air-n');go=1;const sy=$('.a-say');two=getComputedStyle(V).display=='grid';sy.style.minHeight=(two?sy.offsetHeight:n.getBoundingClientRect().bottom-sy.getBoundingClientRect().top)+'px';n.style.cssText=two?'visibility:hidden':'display:none';toot();musTo(.5);setTimeout(()=>{if(document.contains(tr)&&U<1)snd=lap()},700);ou.classList.add('mv');rs();
  const T0=performance.now()+900,D=g.D;const st=n2=>{const u=Math.min(1,Math.max(0,(n2-T0)/D));U=u<.08?(u*u/.16)/.92:u>.92?1-((1-u)*(1-u)/.16)/.92:(u-.04)/.92;at(U);
   if(u>=1){U=1;go=0;at(1);stopRun();musTo(.8);ou.classList.remove('mv');$('#air-wh').textContent='지금 있는 곳';$('#air-al').textContent=g.end;$('#air-rp').textContent=g.t[1];sy.style.minHeight='';n.style.cssText='';n.textContent='내려서 둘러보기';n.onclick=()=>stop(g.to);return}
   raf=requestAnimationFrame(st)};raf=requestAnimationFrame(st)})}
/* ───── 로마 ───── */
const S_RO=[
['로마','옛 건물이 그대로 남은 도시','로마는 이탈리아의 수도예요. 거리를 걷다 보면 이천 년이 넘은 건물이 나와요. 이곳 사람들은 낮에 만나면 「본조르노」 하고 인사해요.',[['t1','언덕에서 내려다본 로마'],['t2','로마를 가로지르는 테베레강'],['t3','지붕들 위로 솟은 성당']],'콜로세움 보러 가기'],
['콜로세움','돌로 둥글게 쌓은 경기장','서기 80년에 문을 열었어요. 오만 명쯤 들어갈 수 있을 만큼 커요. 한쪽 벽은 무너졌지만, 반대쪽은 지금도 옛 높이 그대로 서 있어요.',[['c1','밖에서 바라본 콜로세움'],['c2','층층이 남아 있는 관중석 자리'],['c3','관중이 드나들던 통로']],'옛 광장으로 가기'],
['포로 로마노','옛 로마 사람들이 모이던 광장','이천 년 전에는 이곳이 로마에서 가장 붐볐어요. 장이 서고 재판도 열렸어요. 지금은 돌기둥과 큰 문이 남아 있어요.',[['r1','언덕에서 내려다본 옛 광장'],['r2','신전 자리에 남은 기둥들'],['r3','뒤쪽으로 콜로세움이 보이는 모습']],'진실의 입 보러 가기'],
['진실의 입','손을 문다는 돌 얼굴','성당 입구 벽에 세워 둔 커다란 대리석 조각이에요. 거짓말을 한 사람이 손을 넣으면 꽉 문다는 이야기가 전해 와요. 그래서 다들 손을 넣고 사진을 찍어요.',[['b1','벽에 세워 둔 진실의 입'],['b2','옆에서 가까이 본 모습'],['b3','진실의 입이 있는 성당']],'판테온 가기'],
['판테온','지붕 한가운데가 뚫린 신전','천구백 년쯤 전에 지은 건물이에요. 둥근 지붕 한가운데에 폭이 9미터쯤 되는 구멍이 있어요. 비가 오면 안으로 떨어지고, 바닥에 낸 작은 구멍으로 빠져나가요.',[['p1','앞에서 바라본 판테온'],['p2','지붕 한가운데 뚫린 구멍'],['p3','구멍으로 햇빛이 드는 안쪽']],'나보나 광장 가기'],
['나보나 광장','옛 경기장 자리에 생긴 광장','옛날에 달리기를 하던 경기장 자리라서 광장이 길쭉해요. 분수가 세 개 있어요. 가운데 분수에는 큰 강 네 개를 사람 모습으로 조각했어요.',[['n1','넓고 길쭉한 나보나 광장'],['n2','강 네 개를 조각한 가운데 분수'],['n3','광장 한쪽 끝에 있는 분수']],'트레비 분수 가기'],
['트레비 분수','동전을 던지는 분수','1762년에 완성한 분수예요. 높이가 26미터쯤 돼요. 이 분수에 동전을 던지면 로마에 다시 온다는 이야기가 있어요. 우리도 던져 볼까요?',[['v1','건물 한 면을 가득 채운 분수'],['v2','가운데 선 바다의 신'],['v3','바다의 말과 말을 끄는 사람']],'동전 던지러 가기',()=>coin()],
['스페인 계단','계단 135개가 이어지는 언덕길','이탈리아에 있지만, 가까이에 스페인 대사관이 있어서 이런 이름이 붙었어요. 지금은 계단을 아끼려고 앉지 못하게 해요.',[['s1','위쪽 성당까지 이어지는 계단'],['s2','계단 아래에 있는 배 모양 분수'],['s3','계단 위에서 내려다본 광장']],'천사의 성 가기'],
['천사의 성','강가에 서 있는 둥근 성','로마 황제의 무덤으로 지었는데, 나중에 성으로 쓰다가 지금은 박물관이 되었어요. 앞에 놓인 다리에는 천사 조각이 줄지어 서 있어요.',[['g1','강 건너에서 바라본 천사의 성'],['g2','천사 조각이 서 있는 다리'],['g3','다리 위 천사와 둥근 성']],'성 베드로 대성당 가기'],
['성 베드로 대성당','바티칸에 있는 큰 성당','바티칸은 로마 안에 있는 나라예요. 세계에서 가장 작아요. 성당의 둥근 지붕은 「미켈란젤로」가 설계했어요.',[['k1','광장에서 바라본 성당'],['k2','지붕 위에서 내려다본 광장'],['k3','안에서 올려다본 둥근 지붕']],'밥 먹으러 가기'],
['로마 음식','맛있는 면 요리와 젤라토','「카르보나라」는 달걀과 치즈를 넣은 면 요리예요. 로마에는 네모나게 구워 잘라 파는 피자도 많아요. 「젤라토」는 쫀득한 아이스크림이에요.',[['f2','치즈를 뿌린 카르보나라'],['f3','네모나게 자른 피자'],['f1','여러 가지 맛 젤라토']],'여행 한마디 남기기',()=>ask()]
];
/* 트레비 분수: 물을 누른 자리로 동전이 날아가요. 자리는 사진(1280×853)에 맞춰 잡았어요 */
const TW=[[0,648],[240,614],[430,602],[700,574],[770,540],[1040,536],[1280,540],[1280,853],[0,853]],TF=[[772,398],[1008,402],[1034,518],[762,518]];
function ting(){if(!A)return;const t=A.currentTime;[2349,3520,5274].forEach((h,i)=>{const o=A.createOscillator(),g=A.createGain();o.frequency.value=h;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime([.07,.045,.02][i],t+.004);g.gain.exponentialRampToValueAtTime(.0008,t+.7-i*.15);o.connect(g);g.connect(G);o.start(t);o.stop(t+.8)})}
function plop(){if(!A)return;const t=A.currentTime,o=A.createOscillator(),g=A.createGain(),s=noise(),f=A.createBiquadFilter(),h=A.createGain();o.frequency.setValueAtTime(320,t);o.frequency.exponentialRampToValueAtTime(860,t+.09);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.2,t+.012);g.gain.exponentialRampToValueAtTime(.001,t+.2);o.connect(g);g.connect(G);o.start(t);o.stop(t+.25);f.type='bandpass';f.frequency.value=1700;f.Q.value=.6;h.gain.setValueAtTime(.12,t);h.gain.exponentialRampToValueAtTime(.001,t+.28);s.connect(f);f.connect(h);h.connect(G);s.start(t);s.stop(t+.3)}
function falls(){if(!A)return;const s=noise(),f=A.createBiquadFilter(),g=A.createGain();f.type='bandpass';f.frequency.value=1150;f.Q.value=.35;g.gain.value=0;g.gain.setTargetAtTime(.075,A.currentTime,.8);s.connect(f);f.connect(g);g.connect(G);s.start();run.push(()=>{g.gain.setTargetAtTime(0,A.currentTime,.35);s.stop(A.currentTime+2)})}
function coin(){way(6);here(X.n,'트레비 분수');
 const MN=[['하나','로마에 다시 온다'],['둘','사랑이 찾아온다'],['셋','결혼하게 된다']],SAY=['하나를 던졌어요. 로마에 다시 온다고 해요.','둘을 던졌어요. 사랑이 찾아온다고 해요.','셋을 던졌어요. 결혼하게 된다고 해요.'];
 const ic=k=>`<svg viewBox="0 0 66 26" aria-hidden="true">${Array.from({length:k},(_,i)=>`<g transform="translate(${33+(i-(k-1)/2)*19} 13)"><circle r="11" fill="#F2BE3A" stroke="#8A5E10" stroke-width="2"/><circle r="7" fill="none" stroke="#A8751A" stroke-width="1.4"/></g>`).join('')}</svg>`;
 show(`<div id="air-coin" role="img" aria-label="트레비 분수. 물 위를 누르면 동전이 날아가요"><canvas></canvas><div class="a-alt">던진 동전 <b id="air-cn">0개</b></div></div><div class="a-mn"><h2>몇 개를 던질까요?</h2>${MN.map((m,i)=>`<p>${ic(i+1)}<b>${m[0]}</b><span>${m[1]}</span></p>`).join('')}</div><div class="a-tx a-say" aria-live="polite"><p id="air-rp">물 위를 누르면 그 자리로 동전이 날아가요.</p></div><div class="a-two"><button class="a-go" id="air-n">동전 던지기</button><button class="a-go a-wh" id="air-end" hidden>그만 던지기</button></div>`,'two');
 const box=$('#air-coin'),cv=$('#air-coin canvas'),x=cv.getContext('2d'),im=new Image(),say=$('#air-rp'),bt=$('#air-n');let W,H,z,ox,oy,n=0,busy=0,fly=[],rip=[],drop=[],sunk=[];im.src=DIR+'w1.jpg';
 const size=()=>{const d=Math.min(2,devicePixelRatio||1);W=box.clientWidth;H=box.clientHeight;cv.width=W*d;cv.height=H*d;x.setTransform(d,0,0,d,0,0);z=Math.max(W/1280,H/853);ox=(W-1280*z)*.62;oy=H-853*z;if(H>W*.9)oy=Math.min(0,oy)};
 const px=p=>[ox+p[0]*z,oy+p[1]*z],path=P=>{x.beginPath();P.forEach((p,i)=>{const q=px(p);i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1])});x.closePath()};
 /* 물 윗선: 사진에서 물이 시작되는 높이 */
 const top=X0=>{for(let i=0;i<6;i++){const a=TW[i],b=TW[i+1];if(X0>=a[0]&&X0<=b[0])return a[1]+(b[1]-a[1])*(X0-a[0])/(b[0]-a[0])}return 648};
 const far=Y=>.42+.58*Math.min(1,Math.max(0,(Y-530)/300)),U=()=>Math.max(.8,Math.min(1.7,Math.min(W/420,H/420)));
 const face=(X1,Y1,r,a,sp,al)=>{const k=Math.cos(sp),h=Math.max(.12,Math.abs(k));x.save();x.globalAlpha=al;x.translate(X1,Y1);x.rotate(a);x.fillStyle='#9A6A12';x.beginPath();x.ellipse(0,r*.13,r,r*h,0,0,7);x.fill();const g=x.createLinearGradient(-r,-r,r,r);g.addColorStop(0,'#FFF3B0');g.addColorStop(.45,k>0?'#F2BE3A':'#E2A92B');g.addColorStop(1,'#B67E16');x.fillStyle=g;x.beginPath();x.ellipse(0,0,r,r*h,0,0,7);x.fill();x.strokeStyle='#8A5E10';x.lineWidth=Math.max(1,r*.09);x.stroke();if(h>.3&&r>7){x.strokeStyle='#A8751A';x.lineWidth=r*.07;x.beginPath();x.ellipse(0,0,r*.76,r*.76*h,0,0,7);x.stroke();x.fillStyle='#A8751A';x.save();x.scale(1,h);x.beginPath();for(let i=0;i<10;i++){const q=i%2?.2:.46,b=i*Math.PI/5-Math.PI/2;x.lineTo(Math.cos(b)*r*q,Math.sin(b)*r*q)}x.closePath();x.fill();x.restore()}x.restore()};
 const toss=(tx,ty)=>{if(busy)return;busy=1;n++;ting();fly.push({t:performance.now(),x0:ox+640*z+(Math.random()-.5)*W*.2,tx,ty,d:calm?700:1350});$('#air-cn').textContent=n+'개'};
 const hit=c=>{plop();const X1=ox+c.tx*z,Y1=oy+c.ty*z,k=far(c.ty)*U(),t=performance.now();for(let i=0;i<4;i++)rip.push({x:X1,y:Y1,t:t+i*260,k});for(let i=0;i<16;i++){const a=-Math.PI*(.12+.76*Math.random()),v=(70+Math.random()*150)*k;drop.push({x:X1,y:Y1,vx:Math.cos(a)*v*.7,vy:Math.sin(a)*v*1.35,t,r:(1.4+Math.random()*2.2)*k,f:Y1})}sunk.push({tx:c.tx,ty:c.ty,t,a:Math.random()*3});if(sunk.length>40)sunk.shift();
  V.querySelectorAll('.a-mn p').forEach((e,i)=>e.classList.toggle('on',i==Math.min(n,3)-1));say.textContent=n<=3?SAY[n-1]:'물속에서 동전이 반짝여요.';setTimeout(()=>{busy=0},350);
  if(n==1||n==2)bt.textContent='하나 더';if(n==1)$('#air-end').hidden=false;if(n==3)$('#air-end').hidden=true;if(n==3)setTimeout(()=>{if(!document.contains(cv))return;say.textContent='여기 모인 동전은 어려운 이웃을 돕는 데 쓰여요.';bt.textContent='스페인 계단 가기';bt.onclick=leave},3600)};
 const sp=[];for(let i=0;i<70;i++){const X0=Math.random()*1280,T=top(X0)+14;sp.push([X0,T+(853-T)*Math.random(),Math.random()*7,1+Math.random()*2.4])}
 const st=[];for(let i=0;i<60;i++)st.push([Math.random(),Math.random(),.5+Math.random()*.7,.05+Math.random()*.12]);
 const draw=now=>{if(!document.contains(cv))return;x.clearRect(0,0,W,H);if(im.complete&&im.naturalWidth)x.drawImage(im,ox,oy,1280*z,853*z);
  /* 떨어지는 물줄기 */
  if(!calm){x.save();path(TF);x.clip();x.strokeStyle='#fff';x.lineCap='round';st.forEach(s=>{const v=(s[1]+now/1000*s[2]*.75)%1.15,X0=772+s[0]*250,Y0=392+v*132;x.globalAlpha=.34*Math.sin(Math.min(1,v)*Math.PI*.9+.2);x.lineWidth=1.7*z;const a=px([X0+v*6,Y0]),b=px([X0+v*8,Y0+132*s[3]]);x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.stroke()});x.restore()}
  x.save();path(TW);x.clip();
  /* 물속에 가라앉은 동전 */
  sunk.forEach(s=>{const e=Math.min(1,(now-s.t)/1500),q=px([s.tx,s.ty+16*e]),r=9.5*far(s.ty)*U(),w=Math.sin(now/520+s.a);face(q[0]+w*1.3,q[1],r,.2,1.02+w*.05,.5+.28*e);x.globalAlpha=.75*Math.max(0,Math.sin(now/640+s.a*2));x.fillStyle='#fff';x.beginPath();x.ellipse(q[0]-r*.3,q[1]-r*.22,r*.26,r*.13,0,0,7);x.fill();x.globalAlpha=1});
  /* 물비늘 */
  sp.forEach(s=>{const a=Math.sin(now/480*(.6+s[3]*.2)+s[2]*3);if(a<.35)return;const q=px([s[0]+Math.sin(now/1700+s[2])*6,s[1]]),r=s[3]*far(s[1])*z*2.1;x.globalAlpha=(a-.35)*.75;x.fillStyle='#fff';x.beginPath();x.ellipse(q[0],q[1],r*2.1,r*.5,0,0,7);x.fill()});x.globalAlpha=1;
  /* 물결 */
  rip=rip.filter(r=>now-r.t<2500);rip.forEach(r=>{const e=(now-r.t)/2500;if(e<0)return;const R=(8+112*Math.sqrt(e))*r.k,a=(1-e)*.8;x.lineWidth=(3.4-2*e)*r.k;x.strokeStyle=`rgba(255,255,255,${a})`;x.beginPath();x.ellipse(r.x,r.y,R,R*.34,0,0,7);x.stroke();x.strokeStyle=`rgba(20,80,95,${a*.5})`;x.beginPath();x.ellipse(r.x,r.y+3*r.k,R*.97,R*.33,0,0,7);x.stroke()});x.restore();
  /* 튀는 물방울 */
  drop=drop.filter(d=>{const s=(now-d.t)/1000,Y=d.y+d.vy*s+430*s*s;if(s>.05&&Y>d.f+3)return false;x.fillStyle='rgba(240,253,255,.92)';x.beginPath();x.arc(d.x+d.vx*s,Y,d.r,0,7);x.fill();return true});
  /* 날아가는 동전 */
  fly=fly.filter(c=>{const e=Math.min(1,(now-c.t)/c.d),q=px([c.tx,c.ty]),u=U(),r=(34*(1-e)+9.5*far(c.ty)*e)*u,h=(H*.34+60*u)*4*e*(1-e),X1=c.x0+(q[0]-c.x0)*e,Y1=H+30+(q[1]-H-30)*e-h;if(e>=1){hit(c);return false}face(X1,Y1,r,e*1.4,calm?.6:e*17,1);return true});
  raf=requestAnimationFrame(draw)};
 const leave=()=>{stopRun();musTo(.8);stop(7)};on('#air-end',leave);
 size();const rs=()=>{if(document.contains(cv))size();else removeEventListener('resize',rs)};addEventListener('resize',rs);if(window.ResizeObserver){const ro=new ResizeObserver(()=>{if(!document.contains(cv))ro.disconnect();else if(box.clientWidth!=W||box.clientHeight!=H)size()});ro.observe(box)}
 box.addEventListener('pointerdown',e=>{const b=box.getBoundingClientRect(),X0=Math.min(1262,Math.max(18,(e.clientX-b.left-ox)/z)),Y0=(e.clientY-b.top-oy)/z,T=top(X0)+18,B=(H-14-oy)/z;toss(X0,Math.min(B,Math.max(T,Y0)))});
 bt.onclick=()=>{const a=Math.max(30,(W*.14-ox)/z),b=Math.min(1250,(W*.86-ox)/z),X0=a+(b-a)*Math.random(),T=top(X0)+30,B=(H-34-oy)/z;toss(X0,T+(B-T)*(.15+.7*Math.random()))};
 falls();musTo(.5);raf=requestAnimationFrame(draw)}
/* ───── 카이로 ───── */
const S_CA=[
['카이로','나일강이 흐르는 큰 도시','카이로는 이집트의 수도예요. 도시 한가운데로 나일강이 흘러요. 이곳 사람들은 만나면 「앗살라무 알라이쿰」 하고 인사해요. 「평안하세요」라는 뜻이에요.',[['t1','나일강에 놓인 다리와 카이로 탑'],['t2','탑 위에서 내려다본 나일강'],['t3','집들 사이로 탑이 솟은 옛 시가지']],'피라미드 보러 가기'],
['피라미드','돌을 쌓아 만든 왕의 무덤','지은 지 사천오백 년쯤 되었어요. 가장 큰 피라미드에는 돌이 이백만 개 넘게 들어갔다고 해요. 지금 높이는 138미터쯤이에요.',[['p1','피라미드 앞을 지나는 낙타','78% 50%'],['p2','가까이에서 본 가장 큰 피라미드'],['p3','꼭대기에 매끈한 돌이 남은 피라미드']],'스핑크스 보러 가기'],
['스핑크스','얼굴은 사람, 몸은 사자','커다란 바위를 깎아서 만들었어요. 길이가 73미터, 높이가 20미터예요. 뒤쪽으로 돌아가면 사자 꼬리도 보여요.',[['s2','피라미드 앞에 앉은 스핑크스','32% 50%'],['s1','옆에서 본 스핑크스 얼굴','38% 50%'],['s4','몸을 따라 말린 꼬리','center 80%']],'사카라 가기'],
['사카라','가장 먼저 지은 피라미드','카이로에서 남쪽으로 30킬로미터쯤 떨어져 있어요. 사천칠백 년 전에 지었어요. 돌을 계단처럼 여섯 층으로 쌓았어요.',[['d1','계단처럼 쌓은 피라미드와 낙타','35% 50%'],['d2','담장 위에 줄지어 선 뱀 조각','40% 50%'],['d3','들어가는 길에 선 돌기둥']],'그림 글자 보러 가기'],
['그림 글자','그림으로 쓰던 옛 글자','사카라의 무덤 벽에는 글자가 가득해요. 새, 뱀, 물결 그림이 모두 글자예요. 돌에 하나하나 새겼어요. 우리도 새겨 볼까요?',[['h1','새와 뱀, 물결 모양이 보이는 글자'],['h2','푸른색을 칠한 글자가 가득한 벽','55% 60%'],['h3','글자 옆에 새긴 소와 새']],'글자 새기러 가기',()=>carve()],
['이집트 대박물관','왕의 보물을 모아 둔 박물관','2025년 11월에 정식으로 문을 열었어요. 입구에는 높이가 11미터나 되는 왕의 조각상이 있어요. 투탕카멘 왕의 무덤에서 나온 보물도 오천 점 넘게 볼 수 있어요.',[['g1','입구에 서 있는 람세스 2세 조각상','center 12%'],['g2','금빛으로 빛나는 투탕카멘 왕','72% 50%'],['g3','사천오백 년 전에 만든 나무배']],'돛단배 타러 가기'],
['나일강','바람으로 가는 돛단배','「펠루카」라는 배예요. 엔진 없이 세모난 돛에 바람을 받아 움직여요. 저녁이면 강바람을 쐬러 나온 사람들이 많이 타요.',[['f1','저녁 강에 뜬 돛단배','center 60%'],['f2','카이로 탑 앞을 지나는 돛단배','center 85%'],['f3','강가의 높은 건물과 돛단배','center 85%']],'언덕 위 사원 가기'],
['언덕 위 사원','둥근 지붕이 겹겹이 얹힌 사원','「무함마드 알리 모스크」예요. 이슬람교를 믿는 사람들이 기도하는 곳이에요. 안에 들어갈 때는 신발을 벗어요.',[['c1','성 안 언덕에 지은 사원'],['c2','둥글게 매단 등불'],['c3','언덕에서 내려다본 카이로','30% 50%']],'공중 교회 가기'],
['공중 교회','성문 위에 지은 교회','옛 로마 성의 문 위에 지은 교회예요. 땅에서 높이 올라가 있어서 이런 이름이 붙었어요. 이집트에는 아주 오래전부터 교회에 다니는 사람들도 살아요.',[['k1','탑 두 개가 솟은 교회'],['k2','긴 나무 의자가 놓인 교회 안'],['k3','무늬를 가득 새긴 벽']],'시장 구경 가기'],
['칸엘칼릴리 시장','육백 년 넘게 이어진 시장','1382년에 생긴 시장이에요. 좁은 골목에 가게가 빽빽해요. 등과 그릇, 옷감과 신발을 팔아요. 물건값은 흥정해서 정해요.',[['m1','골목에 늘어선 가게'],['m2','불을 켜 놓은 등 가게','40% 50%'],['m3','반짝이는 실로 꾸민 신발']],'밥 먹으러 가기'],
['카이로 음식','콩이 많이 들어가는 밥상','「코샤리」는 밥과 콩, 국수를 섞어 토마토소스를 뿌려 먹어요. 「타메이야」는 콩을 갈아 튀긴 음식이에요. 빵은 「에이시」라고 하는데, 「삶」이라는 뜻도 있어요.',[['n1','여러 가지를 섞어 먹는 코샤리'],['n2','둥글납작한 빵 에이시'],['n3','콩을 갈아 튀긴 타메이야']],'여행 한마디 남기기',()=>ask()]
];
/* 돌에 그림 글자 새기기. f 면, hole 뚫린 곳, l 가는 선. 자리는 w×h 안에서 잡았어요 */
const GL=[
{n:'앙크',m:'생명',w:240,h:420,c:['#F6CF57','#C98A1B'],f:['M120 218C96 178 42 132 42 74C42 26 78 3 120 3C162 3 198 26 198 74C198 132 144 178 120 218Z','M8 196Q120 214 232 196V252Q120 234 8 252Z','M104 226H136L152 417H88Z'],hole:'M120 164C107 140 77 109 77 74C77 49 95 36 120 36C145 36 163 49 163 74C163 109 133 140 120 164Z',l:[],s:'「생명」이라는 글자예요. 옛날에는 이 모양을 부적으로 지니고 다녔어요.'},
{n:'네페르',m:'아름답다',w:240,h:420,c:['#4CC3C0','#157C86'],f:['M104 3H136V262H104Z','M50 38H190V72H50Z','M120 232C166 246 190 284 190 330C190 386 160 417 120 417C80 417 50 386 50 330C50 284 74 246 120 232Z'],l:['M76 322Q120 272 164 322','M88 396Q96 344 120 344Q144 344 152 396'],s:'「아름답다」라는 글자예요. 왕비 이름 「네페르티티」에도 들어가요.'},
{n:'호텝',m:'평안하다',w:420,h:200,c:['#E5714A','#A6361F'],f:['M4 128H416V194H4Z','M162 128L136 84L210 6L284 84L258 128Z'],l:['M136 84H284'],s:'「평안하다」라는 글자예요. 돗자리에 빵을 올려놓은 모양이에요.'}
];
function chip(){if(!A)return;const t=A.currentTime,s=noise(),f=A.createBiquadFilter(),g=A.createGain(),o=A.createOscillator(),h=A.createGain();f.type='bandpass';f.frequency.value=2100+Math.random()*1500;f.Q.value=1.3;g.gain.setValueAtTime(.34,t);g.gain.exponentialRampToValueAtTime(.001,t+.07);s.connect(f);f.connect(g);g.connect(G);s.start(t,Math.random()*2);s.stop(t+.09);o.type='triangle';o.frequency.setValueAtTime(900+Math.random()*250,t);o.frequency.exponentialRampToValueAtTime(420,t+.05);h.gain.setValueAtTime(.1,t);h.gain.exponentialRampToValueAtTime(.001,t+.08);o.connect(h);h.connect(G);o.start(t);o.stop(t+.1)}
function carve(){way(4);here(X.n,'글자 새기기');
 const svg=q=>`<svg viewBox="-12 -12 ${q.w+24} ${q.h+24}" aria-hidden="true"><g fill="#7A4E1C">${q.f.map((d,i)=>`<path d="${d}"/>`).join('')}</g>${q.hole?`<path fill="#fff" d="${q.hole}"/>`:''}${q.l.map(d=>`<path d="${d}" fill="none" stroke="#fff" stroke-width="13"/>`).join('')}</svg>`;
 show(`<div id="air-carve" role="img" aria-label="돌판. 글자 위를 문지르면 돌이 파여요"><canvas></canvas></div><div class="a-mn a-pick"><h2>어느 글자를 새길까요?</h2>${GL.map((q,i)=>`<button data-g="${i}">${svg(q)}<b>${q.m}</b><span>${q.n}</span></button>`).join('')}</div><div class="a-tx a-say" aria-live="polite"><p id="air-rp"></p></div><div class="a-two"><button class="a-go" id="air-n">저절로 새기기</button><button class="a-go a-wh" id="air-end" hidden>그만 새기기</button></div>`,'two');
 const box=$('#air-carve'),cv=$('#air-carve canvas'),x=cv.getContext('2d'),say=$('#air-rp'),bt=$('#air-n'),en=$('#air-end'),mk=()=>document.createElement('canvas');
 let W,H,D,z,ox,oy,k=0,q,F,HO,LI,pt,cut=[],got=0,fin=0,auto=0,half=0,down=0,last,tip=[0,0],hitT=0,dust=[],stone=mk(),E=mk(),P=mk(),M=mk(),T=mk(),mx=M.getContext('2d'),done=new Set();
 const R=()=>Math.max(26,24/z);
 /* 한 덩어리로 파인 모양: 면을 모두 합친 뒤 안쪽에 그늘을 넣어요 */
 const dig=(cn,cols)=>{cn.width=W*D;cn.height=H*D;const c=cn.getContext('2d'),s=mk();s.width=cn.width;s.height=cn.height;const a=s.getContext('2d'),u=1/z;a.setTransform(D*z,0,0,D*z,D*ox,D*oy);const g=a.createLinearGradient(0,0,0,q.h);g.addColorStop(0,cols[0]);g.addColorStop(1,cols[1]);a.fillStyle=g;F.forEach(f=>a.fill(f));if(HO){a.globalCompositeOperation='destination-out';a.fill(HO)}
  c.drawImage(s,0,0);
  const v=mk();v.width=cn.width;v.height=cn.height;const b=v.getContext('2d');b.fillStyle='#3E2206';b.fillRect(0,0,v.width,v.height);b.globalCompositeOperation='destination-out';b.drawImage(s,0,0);
  c.globalCompositeOperation='source-atop';c.shadowColor='rgba(48,24,2,.95)';c.shadowBlur=8*D;c.shadowOffsetX=5*D;c.shadowOffsetY=6*D;c.drawImage(v,0,0);c.shadowColor='transparent';
  if(q.l.length){c.setTransform(D*z,0,0,D*z,D*ox,D*oy);c.lineCap='round';c.strokeStyle='rgba(255,240,205,.5)';c.lineWidth=9*u+3;c.save();c.translate(1.5*u,1.5*u);LI.forEach(f=>c.stroke(f));c.restore();c.strokeStyle='rgba(62,34,6,.85)';c.lineWidth=6*u+2;LI.forEach(f=>c.stroke(f));c.setTransform(1,0,0,1,0,0)}
  c.globalCompositeOperation='destination-over';c.globalAlpha=.8;c.filter='none';const r=mk();r.width=cn.width;r.height=cn.height;const e=r.getContext('2d');e.drawImage(s,0,0);e.globalCompositeOperation='source-in';e.fillStyle='#FFF0CC';e.fillRect(0,0,r.width,r.height);c.drawImage(r,2*D,2.4*D);c.globalAlpha=1};
 const slab=()=>{stone.width=W*D;stone.height=H*D;const c=stone.getContext('2d');c.setTransform(D,0,0,D,0,0);const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,'#E9CC95');g.addColorStop(.55,'#D9B478');g.addColorStop(1,'#C2965A');c.fillStyle=g;c.fillRect(0,0,W,H);
  let r=7;const rnd=()=>(r=(r*16807)%2147483647)/2147483647;for(let i=0;i<34;i++){c.globalAlpha=.05+.06*rnd();c.fillStyle=rnd()>.5?'#FFF0CC':'#8A5A22';c.beginPath();c.ellipse(rnd()*W,rnd()*H,30+rnd()*W*.22,3+rnd()*13,-.05+rnd()*.1,0,7);c.fill()}
  for(let i=0;i<W*H/42;i++){c.globalAlpha=.1+.25*rnd();c.fillStyle=rnd()>.45?'#7E5320':'#FFF3D6';const e=.5+rnd()*1.3;c.fillRect(rnd()*W,rnd()*H,e,e)}
  c.globalAlpha=.28;c.strokeStyle='#6B4315';c.lineWidth=1.3;[[.04,.2,.17],[.83,.74,.16],[.74,.1,.12]].forEach(a=>{c.beginPath();let X0=a[0]*W,Y0=a[1]*H;c.moveTo(X0,Y0);for(let i=0;i<7;i++){X0+=a[2]*W/7;Y0+=(rnd()-.45)*12;c.lineTo(X0,Y0)}c.stroke()});
  c.globalAlpha=1;const e=c.createLinearGradient(0,0,0,H);e.addColorStop(0,'rgba(255,245,215,.55)');e.addColorStop(14/H,'rgba(255,245,215,0)');e.addColorStop(1-16/H,'rgba(80,45,10,0)');e.addColorStop(1,'rgba(80,45,10,.45)');c.fillStyle=e;c.fillRect(0,0,W,H)};
 const dab=(a,b)=>{mx.lineCap='round';mx.lineWidth=R()*2;mx.strokeStyle='#000';mx.beginPath();mx.moveTo(a[0],a[1]);mx.lineTo(b[0],b[1]+.01);mx.stroke()};
 const fit=()=>{D=Math.min(2,devicePixelRatio||1);W=box.clientWidth;H=box.clientHeight;cv.width=W*D;cv.height=H*D;z=Math.min(W*.8/q.w,H*.84/q.h);ox=(W-q.w*z)/2;oy=(H-q.h*z)/2;slab();dig(E,['#B78D55','#9A6F39']);dig(P,q.c);[M,T].forEach(c=>{c.width=W*D;c.height=H*D});mx.setTransform(D*z,0,0,D*z,D*ox,D*oy);cut.forEach(c=>dab(c[0],c[1]))};
 const sel=i=>{k=i;q=GL[i];F=q.f.map(d=>new Path2D(d));HO=q.hole?new Path2D(q.hole):0;LI=q.l.map(d=>new Path2D(d));cut=[];got=0;fin=0;auto=0;half=0;down=0;last=null;dust=[];pt=[];x.setTransform(1,0,0,1,0,0);let row=0;for(let Y=6;Y<q.h;Y+=13,row++){const L=[];for(let X0=4;X0<q.w;X0+=13)if(F.some(f=>x.isPointInPath(f,X0,Y))&&!(HO&&x.isPointInPath(HO,X0,Y)))L.push([X0,Y,0]);pt.push(...(row%2?L.reverse():L))}
  V.querySelectorAll('.a-pick button').forEach((e,j)=>{e.classList.toggle('on',j==i);e.classList.toggle('ok',done.has(j));e.setAttribute('aria-pressed',j==i)});say.textContent='글자 위를 손가락으로 문질러 보세요. 돌이 조금씩 파여요.';bt.disabled=false;bt.textContent='저절로 새기기';bt.onclick=()=>{auto=performance.now();bt.disabled=true;say.textContent='글자가 새겨지고 있어요.'};en.hidden=!done.size;if(W)fit()};
 const rub=(a,b)=>{const r=R(),dx=b[0]-a[0],dy=b[1]-a[1],L=dx*dx+dy*dy||1;let hit=0;cut.push([a,b]);dab(a,b);pt.forEach(p=>{if(p[2])return;const t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/L));if(Math.hypot(p[0]-a[0]-dx*t,p[1]-a[1]-dy*t)<r*.92){p[2]=1;got++;hit++}});
  if(hit){const n=performance.now();if(n-hitT>95){hitT=n;chip()}for(let i=0;i<Math.min(7,2+hit);i++)dust.push({x:ox+b[0]*z,y:oy+b[1]*z,vx:(Math.random()-.5)*130,vy:-30-Math.random()*90,t:n,r:1+Math.random()*2.6,c:Math.random()>.5?'#F3DDAF':'#A97C43'})}
  if(!half&&!auto&&got>pt.length*.5){half=1;say.textContent='절반쯤 새겼어요. 남은 곳도 문질러 보세요.'}
  if(got>=pt.length*.93&&!fin)end()};
 const end=()=>{fin=performance.now();auto=0;down=0;done.add(k);bt.disabled=true;setTimeout(()=>{if(!document.contains(cv)||!fin)return;chime();say.textContent=q.s;V.querySelectorAll('.a-pick button').forEach((e,j)=>e.classList.toggle('ok',done.has(j)));const nx=GL.findIndex((_,j)=>!done.has(j));bt.disabled=false;if(nx<0){bt.textContent='박물관 가기';bt.onclick=leave;en.hidden=true}else{bt.textContent='다른 글자';bt.onclick=()=>sel(nx);en.hidden=false}},calm?200:1500)};
 const leave=()=>{stopRun();musTo(.8);stop(5)};
 const at=e=>{const b=box.getBoundingClientRect();tip=[e.clientX-b.left,e.clientY-b.top];return[(tip[0]-ox)/z,(tip[1]-oy)/z]};
 cv.addEventListener('pointerdown',e=>{if(fin||auto)return;down=1;try{cv.setPointerCapture(e.pointerId)}catch(_){}last=at(e);rub(last,last)});
 cv.addEventListener('pointermove',e=>{if(!down||fin||auto)return;const p=at(e);rub(last,p);last=p});['pointerup','pointercancel'].forEach(n=>cv.addEventListener(n,()=>{down=0}));
 const chisel=(X0,Y0,n)=>{const u=Math.max(.8,Math.min(1.5,Math.min(W,H)/380)),j=calm?0:Math.abs(Math.sin(n/70))*5*u;x.save();x.translate(X0,Y0);x.rotate(.62);x.translate(0,-j);x.scale(u,u);x.shadowColor='rgba(40,20,0,.45)';x.shadowBlur=7*D;x.shadowOffsetX=5*D;x.shadowOffsetY=6*D;let g=x.createLinearGradient(-9,0,9,0);g.addColorStop(0,'#E9A868');g.addColorStop(.45,'#B8672E');g.addColorStop(1,'#7A3E16');x.fillStyle=g;x.beginPath();x.moveTo(-9,0);x.lineTo(9,0);x.lineTo(7,-46);x.lineTo(-7,-46);x.closePath();x.fill();x.shadowColor='transparent';g=x.createLinearGradient(-10,0,10,0);g.addColorStop(0,'#D7A667');g.addColorStop(.5,'#A06F35');g.addColorStop(1,'#6E4517');x.fillStyle=g;x.beginPath();x.roundRect(-10,-98,20,54,6);x.fill();x.restore()};
 const draw=n=>{if(!document.contains(cv))return;
  if(auto){const N=Math.ceil(pt.length/(calm?20:210));for(let i=0;i<N&&auto;i++){const p=pt.find(p=>!p[2]);if(!p)break;const a=last&&Math.hypot(last[0]-p[0],last[1]-p[1])<60?last:p;tip=[ox+p[0]*z,oy+p[1]*z];rub(a,p);last=p}}
  x.setTransform(1,0,0,1,0,0);x.drawImage(stone,0,0);
  if(!fin||n-fin<1200){x.setTransform(D*z,0,0,D*z,D*ox,D*oy);x.strokeStyle='rgba(78,44,8,.75)';x.lineWidth=2/z;x.setLineDash([8/z,6/z]);F.forEach(f=>x.stroke(f));if(HO)x.stroke(HO);x.setLineDash([]);x.setTransform(1,0,0,1,0,0)}
  const e=fin?Math.min(1,(n-fin)/(calm?1:500)):0,p=fin?Math.max(0,Math.min(1,(n-fin-(calm?0:450))/(calm?1:1100))):0;
  if(e<1){const t=T.getContext('2d');t.globalCompositeOperation='copy';t.drawImage(M,0,0);t.globalCompositeOperation='source-in';t.drawImage(E,0,0);x.drawImage(T,0,0)}if(e){x.globalAlpha=e;x.drawImage(E,0,0);x.globalAlpha=1}
  if(p){const y0=(oy+q.h*z+14)*D,h=(q.h*z+28)*D*p;x.save();x.beginPath();x.rect(0,y0-h,W*D,h+D);x.clip();x.drawImage(P,0,0);x.restore()}
  x.setTransform(D,0,0,D,0,0);dust=dust.filter(d=>{const s=(n-d.t)/1000;if(s>.8)return false;x.globalAlpha=1-s/.8;x.fillStyle=d.c;x.beginPath();x.arc(d.x+d.vx*s,d.y+d.vy*s+330*s*s,d.r,0,7);x.fill();return true});x.globalAlpha=1;
  if(down||auto)chisel(tip[0],tip[1],n);raf=requestAnimationFrame(draw)};
 V.querySelectorAll('.a-pick button').forEach(b=>b.onclick=()=>sel(+b.dataset.g));on('#air-end',leave);
 sel(0);fit();if(window.ResizeObserver){const ro=new ResizeObserver(()=>{if(!document.contains(cv))ro.disconnect();else if(box.clientWidth!=W||box.clientHeight!=H)fit()});ro.observe(box)}
 musTo(.5);raf=requestAnimationFrame(draw)}
/* ───── 장자제 ───── */
const S_ZJ=[
['장자제','「장가계」로 더 익숙한 도시','중국 후난성에 있는 도시예요. 우리에게는 「장가계」라는 이름이 더 익숙해요. 도시를 조금만 벗어나면 높은 돌기둥이 숲처럼 서 있어요. 만나면 「니하오」 하고 인사해요.',[['t2','안개 낀 숲에 솟은 돌기둥'],['t1','시내 지붕 위를 지나는 케이블카','78% 50%'],['t3','불을 밝힌 밤거리','30% 50%']],'케이블카 타러 가기'],
['천문산 케이블카','시내에서 산꼭대기까지','시내에서 천문산 꼭대기까지 이어진 케이블카예요. 길이가 7킬로미터가 넘어서 한 번 타면 30분 가까이 걸려요.',[['c1','골짜기 위를 지나는 케이블카','52% 50%'],['c2','구름 위로 올라온 케이블카','20% 50%'],['c3','산 위에서 돌아본 시내','30% 50%']],'산꼭대기 절에 가기'],
['천문산사','산꼭대기에 있는 절','천문산 위에 있는 절이에요. 옛 절터에 다시 지었어요. 처마 밑에 칠한 단청이 아주 화려해요.',[['s2','단청이 화려한 누각'],['s1','기와를 얹은 큰 법당'],['s3','넓은 절 마당','20% 50%']],'하늘로 난 문 보러 가기'],
['천문동','산에 뚫린 커다란 구멍','「하늘로 난 문」이라는 뜻이에요. 높이가 131미터나 돼요. 여기까지 오르는 계단이 999개예요. 요즘은 에스컬레이터를 타고도 올라가요.',[['g1','계단 아래에서 올려다본 천문동','42% 50%'],['g2','계단 끝에 보이는 구멍','52% 50%'],['g3','위에서 내려다본 계단']],'꼬부랑길 내려가기'],
['통천대로','아흔아홉 번 꺾이는 산길','천문산을 오르내리는 찻길이에요. 길이는 11킬로미터쯤 되고, 아흔아홉 번을 돌아야 끝까지 가요. 버스를 타면 몸이 이쪽저쪽으로 쏠려요.',[['r1','산허리를 감고 도는 길','60% 50%'],['r2','위에서 내려다본 꼬부랑길'],['r3','바위 밑을 지나는 버스 창밖']],'물가 걸으러 가기'],
['금편계곡','돌기둥 사이로 흐르는 개울','개울을 따라 걷는 길이에요. 길이 평평해서 천천히 걷기 좋아요. 이 근처 숲에는 원숭이도 많이 살아요.',[['w1','산이 비치는 맑은 개울'],['w2','물안개가 피어오르는 숲'],['w3','바위에 앉은 원숭이 두 마리','62% 50%']],'엘리베이터 타러 가기'],
['백룡 엘리베이터','절벽에 붙은 엘리베이터','높이가 326미터예요. 바깥에 있는 엘리베이터 가운데 세계에서 가장 높아요. 아래쪽 절반은 바위 속으로, 위쪽 절반은 절벽 밖으로 올라가요. 우리도 타 볼까요?',[['l1','절벽에 세운 엘리베이터','52% 50%'],['l2','숲에서 올려다본 엘리베이터','center 20%'],['l3','엘리베이터 타는 곳에서 본 산']],'엘리베이터 타기',()=>lift()],
['원가계','돌기둥이 숲처럼 선 곳','비와 바람에 바위가 깎여서 기둥처럼 남았어요. 이런 돌기둥이 장자제에 삼천 개가 넘어요. 오십 층 건물보다 높은 것도 많아요.',[['y1','나란히 솟은 돌기둥'],['y2','두 바위를 이어 주는 천연 다리'],['y3','꼭대기에 나무가 우거진 바위','center 35%']],'천자산 가기'],
['천자산','구름이 자주 끼는 산','비가 갠 뒤에는 골짜기에 구름이 가득 차요. 그러면 봉우리만 섬처럼 떠 보여요. 먹으로 그린 산수화를 보는 것 같아요.',[['z2','구름에 잠긴 봉우리'],['z1','전망대에서 본 겨울 풍경'],['z3','꼭대기에 소나무가 자란 돌기둥','center 25%']],'유리다리 건너러 가기'],
['유리다리','발밑이 훤히 보이는 다리','2016년에 대협곡 위에 놓은 다리예요. 길이가 430미터, 높이가 300미터쯤 돼요. 바닥 군데군데에 유리를 깔아서 아래 골짜기가 그대로 보여요.',[['b1','골짜기를 가로지르는 유리다리'],['b2','다리 바닥에 깔린 유리'],['b3','다리 아래 골짜기의 초록빛 물']],'밥 먹으러 가기'],
['장자제 음식','맵고 뜨끈한 냄비 요리','「싼샤궈」는 훈제한 고기와 두부, 무를 한 냄비에 넣고 맵게 끓인 음식이에요. 이곳에 오래 살아온 「투자족」이 즐겨 먹어요.',[['f1','밥과 함께 먹는 싼샤궈','38% 50%'],['f2','매콤하게 볶은 고기'],['f3','양념장에 찍어 먹는 물만두']],'여행 한마디 남기기',()=>ask()]
];
/* 백룡 엘리베이터: 바위 속 154미터, 절벽 밖 172미터 */
function hum(){if(!A)return ()=>{};const s=noise(),f=A.createBiquadFilter(),g=A.createGain(),o=A.createOscillator(),h=A.createGain(),t=A.currentTime;f.type='lowpass';f.frequency.value=240;g.gain.value=0;g.gain.setTargetAtTime(.2,t,.8);s.connect(f);f.connect(g);g.connect(G);s.start();o.type='triangle';o.frequency.setValueAtTime(62,t);o.frequency.linearRampToValueAtTime(96,t+3);h.gain.value=0;h.gain.setTargetAtTime(.05,t,.8);o.connect(h);h.connect(G);o.start();
 const end=()=>{const n=A.currentTime;g.gain.setTargetAtTime(0,n,.35);h.gain.setTargetAtTime(0,n,.35);s.stop(n+2.5);o.stop(n+2.5)};let off=0;const fin=()=>{if(!off){off=1;end()}};run.push(fin);return k=>k?f.frequency.setTargetAtTime(620,A.currentTime,.5):fin()}
function lift(){way(6);here(X.n,'백룡 엘리베이터');
 show(`<div id="air-lift" role="img" aria-label="엘리베이터 유리창 밖으로 보이는 풍경"><canvas></canvas><div class="a-alt">지금 높이 <b id="air-lm">0미터</b></div></div><div class="a-tx a-say" aria-live="polite"><p id="air-rp">단추를 누르면 올라가요. 처음에는 바위 속을 지나요.</p></div><div class="a-two"><button class="a-go" id="air-n">올라가기</button><button class="a-go a-wh" id="air-end" hidden>한 번 더 타기</button></div>`,'two f');
 const box=$('#air-lift'),cv=$('#air-lift canvas'),x=cv.getContext('2d'),say=$('#air-rp'),bt=$('#air-n'),en=$('#air-end'),im=new Image(),rock=document.createElement('canvas');im.src=DIR+'v1.jpg';
 const T1=calm?1:9.5,T2=calm?1:19,PX=11;let W,H,D,t0=0,h=0,said=0,snd,RH=900;
 const hi=s=>s<=0?0:s<T1?154*Math.pow(s/T1,1.35):s<T1+T2?154+172*(1-Math.pow(1-(s-T1)/T2,1.75)):326;
 const fit=()=>{D=Math.min(2,devicePixelRatio||1);W=box.clientWidth;H=box.clientHeight;cv.width=W*D;cv.height=H*D;rock.width=Math.ceil(W);rock.height=RH;const c=rock.getContext('2d');let r=11;const R=()=>(r=(r*16807)%2147483647)/2147483647;c.fillStyle='#4A4038';c.fillRect(0,0,W,RH);
  /* 층층이 쌓인 바위: 위아래가 이어지게 한 번 더 그려요 */
  for(let i=0;i<46;i++){const y=R()*RH,k=6+R()*34,p=[],n=9;for(let j=0;j<=n;j++)p.push((R()-.5)*14);c.globalAlpha=.16+R()*.3;c.fillStyle=['#6E5E50','#2C2520','#7F6D5B','#3B312A'][i%4];for(const o of[0,-RH,RH]){c.beginPath();p.forEach((v,j)=>c[j?'lineTo':'moveTo'](j*W/n,y+v+o));for(let j=n;j>=0;j--)c.lineTo(j*W/n,y+k+p[n-j]*.7+o);c.fill()}}
  for(let i=0;i<W*RH/260;i++){c.globalAlpha=.08+R()*.2;c.fillStyle=R()>.5?'#A08C76':'#17120E';const e=1+R()*2.4;c.fillRect(R()*W,R()*RH,e,e*.7)}
  c.globalAlpha=.5;c.strokeStyle='#1C1612';c.lineWidth=2;for(let i=0;i<9;i++){let a=R()*W,b=R()*(RH-140);c.beginPath();c.moveTo(a,b);for(let j=0;j<6;j++){a+=(R()-.5)*34;b+=22;c.lineTo(a,b)}c.stroke()}c.globalAlpha=1};
 const steel=(a,b,w,k)=>{const g=k?x.createLinearGradient(0,b,0,b+w):x.createLinearGradient(a,0,a+w,0);g.addColorStop(0,'#F3F6F8');g.addColorStop(.45,'#AEB9C1');g.addColorStop(1,'#6C7881');return g};
 const draw=n=>{if(!document.contains(cv))return;const s=t0?(n-t0)/1000:0,u=Math.min(1,W/520),end=t0&&s>=T1+T2;h=hi(s);x.setTransform(D,0,0,D,0,0);
  /* 바깥 풍경: 아래쪽부터 보이다가 산꼭대기까지 올라가요 */
  const b=Math.max(0,(h-154)/172);x.fillStyle='#BFD8E8';x.fillRect(0,0,W,H);
  if(im.complete&&im.naturalWidth){const z=Math.max(W/im.naturalWidth*1.04,H*1.5/im.naturalHeight),w=im.naturalWidth*z,q=im.naturalHeight*z;x.drawImage(im,(W-w)/2,(H-q)*(1-b*.97),w,q)}
  const off=h*PX,edge=(h-154)*PX;
  /* 절벽 밖 쇠기둥 */
  if(h>150){const G0=Math.max(250,H*.62),e0=((off%G0)+G0)%G0;x.save();x.beginPath();x.rect(0,Math.max(0,edge>0?-1:H),W,H);x.globalAlpha=.92;for(let y=e0-G0;y<H+G0;y+=G0){if(y>edge&&edge<H)continue;if((off-y)/PX<154-H/PX)continue;const l=11*u;x.fillStyle=steel(0,y,l,1);x.fillRect(0,y,W,l);x.strokeStyle='rgba(120,134,144,.55)';x.lineWidth=4*u;x.beginPath();x.moveTo(0,y+l);x.lineTo(W*.07,y+G0);x.moveTo(W,y+l);x.lineTo(W*.93,y+G0);x.stroke()}x.restore()}
  /* 바위 속 */
  if(edge<H){x.save();x.beginPath();x.rect(0,Math.max(0,edge),W,H);x.clip();for(let y=(off%RH)-RH;y<H;y+=RH)x.drawImage(rock,0,y,W,RH);
   const L=230;for(let y=(off%L)-L;y<H+L;y+=L)for(const X0 of[W*.13,W*.87]){const g=x.createRadialGradient(X0,y,2,X0,y,150*Math.max(.8,u));g.addColorStop(0,'rgba(255,214,140,.85)');g.addColorStop(.12,'rgba(255,196,110,.42)');g.addColorStop(1,'rgba(255,180,90,0)');x.fillStyle=g;x.fillRect(X0-160,y-160,320,320);x.fillStyle='#FFF3D0';x.beginPath();x.roundRect(X0-13*u,y-5*u,26*u,10*u,4);x.fill()}
   if(edge>0){const g=x.createLinearGradient(0,edge,0,edge+90);g.addColorStop(0,'rgba(255,248,225,.6)');g.addColorStop(1,'rgba(255,248,225,0)');x.fillStyle=g;x.fillRect(0,edge,W,90)}x.restore()}
  /* 어두운 곳에서 나올 때 눈이 부셔요 */
  const f=h>150&&h<200?Math.max(0,1-Math.abs(h-160)/ (h<160?10:40)):0;if(f&&!calm){x.fillStyle=`rgba(255,253,244,${f*.38})`;x.fillRect(0,0,W,H)}
  /* 엘리베이터 안: 유리창 틀과 손잡이 */
  const k=Math.max(9,15*u);x.fillStyle=steel(0,0,k);[0,W*.5-k/2,W-k].forEach(a=>{x.fillStyle=steel(a,0,k);x.fillRect(a,0,k,H)});x.fillStyle=steel(0,0,k,1);x.fillRect(0,0,W,k);
  x.globalAlpha=.1;x.fillStyle='#fff';for(let i=0;i<2;i++){const a=i*W/2;x.beginPath();x.moveTo(a+W*.06,k);x.lineTo(a+W*.15,k);x.lineTo(a+W*.07,H);x.lineTo(a-W*.02+k,H);x.fill()}x.globalAlpha=1;
  const fl=Math.max(26,H*.09);x.fillStyle='#39424A';x.fillRect(0,H-fl,W,fl);x.fillStyle=steel(0,H-fl,8,1);x.fillRect(0,H-fl,W,8);const rl=H-fl-Math.max(34,H*.1);x.fillStyle=steel(0,rl,k*.9,1);x.beginPath();x.roundRect(k*.6,rl,W-k*1.2,k*.9,k*.45);x.fill();
  /* 얼마나 올라왔는지 보여 주는 자 */
  const gw=Math.max(46,60*u),gx=W-gw-10-k*.4,gt=k+10,gh=rl-gt-14;x.fillStyle='rgba(255,255,255,.94)';x.beginPath();x.roundRect(gx,gt,gw,gh,12);x.fill();const a0=gt+30,a1=gt+gh-42,Y=v=>a1-(a1-a0)*v/326,cx=gx+gw/2;x.lineWidth=12;x.lineCap='butt';x.strokeStyle='#8B7461';x.beginPath();x.moveTo(cx,a1);x.lineTo(cx,Y(154));x.stroke();x.strokeStyle='#8EC3E6';x.beginPath();x.moveTo(cx,Y(154));x.lineTo(cx,a0);x.stroke();x.fillStyle='#231F1B';x.font='700 15px "Noto Sans KR",sans-serif';x.textAlign='center';x.fillText('위',cx,gt+20);x.fillText('아래',cx,gt+gh-11);x.fillStyle='#C62F2A';x.strokeStyle='#fff';x.lineWidth=3;x.beginPath();x.roundRect(cx-13,Y(h)-9,26,18,5);x.fill();x.stroke();
  $('#air-lm').textContent=Math.round(h)+'미터';
  if(t0&&said<1&&h>158){said=1;snd&&snd(1);say.textContent='바위 밖으로 나왔어요. 창밖에 돌기둥이 보여요.'}
  if(t0&&said<2&&h>272){said=2;say.textContent='숲이 발아래로 내려가요. 이제 거의 다 왔어요.'}
  if(end&&said<3){said=3;snd&&snd(0);chime();musTo(.8);say.textContent='꼭대기에 도착했어요. 326미터를 올라왔어요.';bt.disabled=false;bt.textContent='내리기';bt.onclick=()=>{stopRun();stop(7)};en.hidden=false}
  raf=requestAnimationFrame(draw)};
 const go=()=>{t0=performance.now();said=0;snd=hum();musTo(.4);say.textContent='바위 속을 올라가고 있어요.';bt.textContent='올라가는 중';bt.disabled=true;en.hidden=true};
 bt.onclick=go;en.onclick=go;fit();if(window.ResizeObserver){const ro=new ResizeObserver(()=>{if(!document.contains(cv))ro.disconnect();else if(box.clientWidth!=W||box.clientHeight!=H)fit()});ro.observe(box)}
 raf=requestAnimationFrame(draw)}
/* ───── 프라하 ───── */
const S_PR=[
['프라하','붉은 지붕이 가득한 도시','체코의 수도예요. 수백 년 된 건물이 많이 남아 있어서 골목마다 모습이 달라요. 이곳 사람들은 낮에 만나면 「도브리 덴」 하고 인사해요.',[['t1','하늘에서 내려다본 강과 옛 시가지'],['t2','언덕 아래로 이어지는 붉은 지붕','40% 70%'],['t3','바위 언덕에서 본 강','60% 50%']],'프라하성 가기'],
['프라하성','언덕 위에 있는 커다란 성','천백 년 전부터 왕들이 살던 성이에요. 옛 성 가운데 세계에서 가장 커요. 성안에 성당도 있고 골목도 있어서 작은 마을 같아요.',[['c1','강 건너에서 바라본 프라하성','center 30%'],['c2','조각상이 지키는 성문','45% 50%'],['c3','숲 너머로 보이는 성','40% 50%']],'성당 들어가 보기'],
['비투스 대성당','육백 년 가까이 걸려 지은 성당','1344년에 짓기 시작해서 1929년에야 다 지었어요. 안에 들어가면 천장이 아주 높아요. 햇빛이 들면 색유리 창이 알록달록하게 빛나요.',[['v1','뾰족탑이 솟은 대성당','center 40%'],['v3','색유리로 꾸민 창','center 60%'],['v2','높은 천장과 돌기둥','center 45%']],'작은 골목 가기'],
['황금소로','알록달록한 작은 집들','집이 워낙 작아서 문을 지날 때 고개를 숙여야 해요. 옛날에는 성을 지키던 병사와 금을 다루던 사람들이 살았어요. 지금은 구경하는 가게가 되었어요.',[['g1','색색으로 칠한 작은 집','25% 50%'],['g2','파란 벽에 초록 문이 달린 집','35% 50%'],['g3','불이 켜진 저녁 골목','center 75%']],'도서관 구경 가기'],
['스트라호프 도서관','천장에 그림을 그린 도서관','수도원 안에 있는 오래된 도서관이에요. 벽마다 책이 천장까지 꽂혀 있고, 높은 천장에는 커다란 그림이 있어요.',[['l3','햇빛이 드는 도서관','center 55%'],['l2','천장을 가득 채운 그림'],['l1','양쪽 벽을 메운 책장']],'다리 건너러 가기'],
['카를교','조각상이 줄지어 선 돌다리','1357년에 놓기 시작한 다리예요. 길이가 516미터예요. 양쪽에 조각상 서른 개가 서 있어요. 차는 다니지 않아서 천천히 걸어서 건너요.',[['b1','아침 햇살을 받은 카를교','68% 50%'],['b2','조각상 사이로 걷는 사람들','40% 50%'],['b3','다리 너머로 보이는 성','60% 50%']],'강가 가기'],
['블타바강','배가 천천히 오가는 강','프라하 한가운데를 흐르는 강이에요. 유람선도 있고, 직접 노를 젓는 작은 배도 있어요. 겨울에는 강가 나무에 하얗게 서리가 내려요.',[['r1','유람선이 떠 있는 블타바강','35% 50%'],['r2','다리 옆에 매어 둔 나무배','30% 60%'],['r3','서리가 내린 겨울 강가','45% 50%']],'광장 가기'],
['구시가지 광장','뾰족탑이 내려다보는 광장','구백 년쯤 전부터 장이 서던 곳이에요. 쌍둥이 탑이 있는 건물은 「틴 성당」이에요. 광장 둘레에는 분홍색, 노란색 집들이 나란히 서 있어요.',[['q1','틴 성당이 보이는 광장','58% 50%'],['q2','탑 위에서 내려다본 광장','45% 50%'],['q3','저녁 햇빛을 받은 광장','42% 50%']],'옛 시계 보러 가기'],
['천문 시계','육백 년 넘게 움직이는 시계','1410년에 만든 시계예요. 태양과 달이 어디쯤 있는지도 알려 줘요. 정각이 되면 작은 창문이 열리고 인형들이 차례로 지나가요.',[['k1','위아래로 나란한 시계판','center 60%'],['k2','창문에 나타난 인형','60% 30%'],['k3','시계 옆에 선 나무 조각상','center 70%']],'인형 가게 가기'],
['인형 가게','줄을 당겨 움직이는 나무 인형','체코에서는 이백 년 넘게 줄 인형으로 연극을 했어요. 나무를 깎아 만들고, 손과 발에 줄을 달아 움직여요. 우리도 한번 움직여 볼까요?',[['p1','가게에 걸린 줄 인형','60% 50%'],['p2','화려하게 차려입은 인형','58% 50%'],['p3','인형을 움직여 보이는 가게 주인','center 60%']],'인형 움직여 보기',()=>puppet()],
['체코 음식','든든한 고기 요리와 달콤한 빵','「굴라시」는 소고기를 푹 끓인 음식이에요. 폭신한 찐빵 같은 「크네들리키」를 국물에 찍어 먹어요. 「뜨르들로」는 막대에 감아 구운 달콤한 빵이에요.',[['f1','크네들리키를 곁들인 굴라시'],['f2','바구니에 담긴 뜨르들로'],['f3','막대에 반죽을 감는 모습','35% 50%']],'여행 한마디 남기기',()=>ask()]
];
/* 줄 인형: 점과 막대로 된 몸에 줄을 달았어요. 자리는 400×560 안에서 잡았어요 */
const PU=[
{n:'총각',d:'깃털 모자',v:'#B8322C',v2:'#8E211E',s:'#FBF3E2',l:'#2F4F86',b:'#3A2A20',h:0},
{n:'아가씨',d:'꽃 머리띠',v:'#2E7D5B',v2:'#1D5A40',s:'#FFFDF6',l:'#E9D9BF',b:'#A3322E',h:1},
{n:'임금님',d:'금빛 왕관',v:'#6A3D93',v2:'#4B2A6B',s:'#F3DFA8',l:'#C99A2E',b:'#5A2E1A',h:2}
];
function clop(k){if(!A)return;const t=A.currentTime,o=A.createOscillator(),g=A.createGain();o.type='triangle';o.frequency.setValueAtTime(k?620:360,t);o.frequency.exponentialRampToValueAtTime(k?330:170,t+.05);g.gain.setValueAtTime(k?.09:.2,t);g.gain.exponentialRampToValueAtTime(.001,t+.09);o.connect(g);g.connect(G);o.start(t);o.stop(t+.1)}
function puppet(){way(9);here(X.n,'줄 인형 놀이');
 const ic=q=>`<svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="36" r="17" fill="#E9B98A" stroke="#7A4A22" stroke-width="2"/><circle cx="24" cy="35" r="2.4" fill="#33211A"/><circle cx="36" cy="35" r="2.4" fill="#33211A"/><path d="M24 43q6 5 12 0" fill="none" stroke="#8E2B20" stroke-width="2.4" stroke-linecap="round"/>${['<path d="M11 26Q14 10 32 10Q48 12 50 26Z" fill="#2E6B3F"/><path d="M44 18Q54 8 56 2Q46 4 40 14Z" fill="#C62F2A"/>','<path d="M12 40Q8 16 30 16Q52 16 48 40Q46 24 30 23Q14 24 12 40Z" fill="#B87322"/><g fill="#D8433F"><circle cx="16" cy="22" r="4.500"/><circle cx="30" cy="17" r="5"/><circle cx="44" cy="22" r="4.500"/></g>','<path d="M13 25L11 6L22 14L30 3L38 14L49 6L47 25Z" fill="#E6AE2C" stroke="#96690F" stroke-width="2" stroke-linejoin="round"/><path d="M18 42Q30 64 42 42Q30 50 18 42Z" fill="#F4F0E8"/>'][q.h]}</svg>`;
 show(`<div id="air-pup" role="img" aria-label="무대 위의 줄 인형. 손이나 발을 끌면 따라 움직여요"><canvas></canvas></div><div class="a-mn a-pick"><h2>어느 인형과 놀까요?</h2>${PU.map((q,i)=>`<button data-g="${i}">${ic(q)}<b>${q.n}</b><span>${q.d}</span></button>`).join('')}</div><div class="a-tx a-say" aria-live="polite"><p id="air-rp"></p></div><div class="a-two"><button class="a-go" id="air-n">춤추게 하기</button><button class="a-go a-wh" id="air-end" hidden>그만 놀기</button></div>`,'two');
 const box=$('#air-pup'),cv=$('#air-pup canvas'),x=cv.getContext('2d'),say=$('#air-rp'),bt=$('#air-n'),en=$('#air-end'),bg=document.createElement('canvas');let W,H,D,z,ox,oy,q=PU[0],dance=0,grab=null,gp=[0,0],bx=200,by=62,tb=200,ty=62,last=0,acc=0,told='',L={},hitT=0;
 const FL=498,P={},S=[],pt=(k,a,b,m=1)=>P[k]={x:a,y:b,px:a,py:b,m},st=(a,b,s=1)=>S.push([P[a],P[b],Math.hypot(P[a].x-P[b].x,P[a].y-P[b].y),s]);
 pt('hd',200,176);pt('nk',200,218,1.2);pt('sl',168,232);pt('sr',232,232);pt('hp',200,322,1.6);pt('hl',182,326);pt('hr',218,326);pt('el',150,284);pt('er',250,284);pt('al',146,336,.7);pt('ar',254,336,.7);pt('kl',180,400);pt('kr',220,400);pt('fl',178,470,1.1);pt('fr',222,470,1.1);
 [['hd','nk'],['nk','sl'],['nk','sr'],['sl','sr'],['nk','hp'],['sl','hp'],['sr','hp'],['hp','hl'],['hp','hr'],['hl','hr'],['hl','sl'],['hr','sr'],['sl','el'],['el','al'],['sr','er'],['er','ar'],['hl','kl'],['kl','fl'],['hr','kr'],['kr','fr']].forEach(a=>st(...a));
 /* 줄: 손잡이 자리(가운데에서 떨어진 만큼), 달린 점, 길이 */
 const RO={hd:[0,'hd'],sl:[-20,'sl'],sr:[20,'sr'],al:[-92,'al'],ar:[92,'ar'],kl:[-46,'kl'],kr:[46,'kr']};for(const k in RO){const r=RO[k],p=P[r[1]];r[2]=Math.hypot(p.x-200-r[0],p.y-62)+(k=='hd'||k=='sl'||k=='sr'?0:3);L[k]=0}
 const lim={al:'al',ar:'ar',el:'al',er:'ar',kl:'kl',kr:'kr',fl:'kl',fr:'kr'};
 const step=(dt,n)=>{let sway=0;
  if(dance){const t=(n-dance)/1000,b=t*Math.PI*2/1.6,s=Math.sin(b);tb=200+Math.sin(b/4)*46;ty=62+Math.abs(Math.sin(b))*9-5;L.al=Math.max(0,s)*96;L.ar=Math.max(0,-s)*96;L.kl=Math.max(0,-s)*66;L.kr=Math.max(0,s)*66;if(t>16)stopD(1)}
  else{for(const k in L)L[k]*=.93;if(!grab||lim[grab])tb+=(200-tb)*.006;ty+=(62-ty)*.04}
  if(grab){const k=lim[grab];if(k){const p=P[k],r=RO[k],tx=(gp[0]-ox)/z,t2=(gp[1]-oy)/z,d=Math.hypot(tx-bx-r[0],t2-by);L[k]+=(Math.max(-4,Math.min(r[2]-44,r[2]-d))-L[k])*.3;p.x+=(tx-p.x)*.10;p.y+=(t2-p.y)*.10}else{tb=Math.max(96,Math.min(304,(gp[0]-ox)/z));ty=Math.max(26,Math.min(84,62+((gp[1]-oy)/z-250)*.3))}}
  bx+=(tb-bx)*.11;by+=(ty-by)*.14;
  for(const k in P){const p=P[k],vx=(p.x-p.px)*.972,vy=(p.y-p.py)*.972;p.px=p.x;p.py=p.y;p.x+=vx;p.y+=vy+.42*p.m}
  for(let i=0;i<14;i++){for(const s of S){const[a,b,l]=s,dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,f=(d-l)/d,wa=b.m/(a.m+b.m);a.x+=dx*f*wa;a.y+=dy*f*wa;b.x-=dx*f*(1-wa);b.y-=dy*f*(1-wa)}
   for(const k in RO){const r=RO[k],p=P[r[1]],ax=bx+r[0],dx=ax-p.x,dy=by-p.y,d=Math.hypot(dx,dy)||1,l=Math.max(36,r[2]-L[k]);if(d>l){const f=(d-l)/d;p.x+=dx*f;p.y+=dy*f}}
   for(const k of['fl','fr','kl','kr','al','ar']){const p=P[k];if(p.y>FL-4){if(i==0&&p.y-p.py>2.2&&(k=='fl'||k=='fr')&&performance.now()-hitT>110){hitT=performance.now();clop(0)}p.y=FL-4;p.px+=(p.x-p.px)*.35}}
   /* 무릎은 앞으로, 다리는 서로 엇갈리지 않게 */
   if(P.kl.x>P.kr.x-14){const m=(P.kl.x+P.kr.x)/2;P.kl.x=m-7;P.kr.x=m+7}if(P.fl.x>P.fr.x-14){const m=(P.fl.x+P.fr.x)/2;P.fl.x=m-7;P.fr.x=m+7}}};
 const fit=()=>{D=Math.min(2,devicePixelRatio||1);W=box.clientWidth;H=box.clientHeight;cv.width=bg.width=W*D;cv.height=bg.height=H*D;z=Math.min(W/372,H/540);ox=(W-400*z)/2;oy=H-540*z+Math.min(0,0);back()};
 /* 무대: 밤하늘과 성, 마룻바닥, 붉은 막 */
 const back=()=>{const c=bg.getContext('2d');c.setTransform(D,0,0,D,0,0);const fy=oy+(FL-34)*z,g=c.createLinearGradient(0,0,0,fy);g.addColorStop(0,'#1C2C54');g.addColorStop(.7,'#44608F');g.addColorStop(1,'#C8936B');c.fillStyle=g;c.fillRect(0,0,W,H);
  let r=9;const R=()=>(r=(r*16807)%2147483647)/2147483647;c.fillStyle='#FFF6D8';for(let i=0;i<46;i++){c.globalAlpha=.3+.6*R();c.beginPath();c.arc(R()*W,R()*fy*.5,.7+R()*1.3,0,7);c.fill()}c.globalAlpha=1;c.beginPath();c.arc(W*.76,fy*.27,17*z,0,7);c.fillStyle='#FFF1BE';c.fill();
  const cs=(X0,Y0,s,col)=>{c.fillStyle=col;const b=(a,w,h,t)=>{c.fillRect(X0+a*s,Y0-h*s,w*s,h*s+2);if(t){c.beginPath();c.moveTo(X0+(a-2)*s,Y0-h*s);c.lineTo(X0+(a+w/2)*s,Y0-(h+t)*s);c.lineTo(X0+(a+w+2)*s,Y0-h*s);c.fill()}};b(-150,300,26);b(-120,22,40,16);b(-60,16,62,40);b(-38,16,62,40);b(-22,60,46);b(-6,14,70,34);b(70,26,38,18);b(120,18,34,22)};
  cs(W*.5,fy-20*z,Math.max(z,W/420),'#24365F');c.fillStyle='#1A2748';for(let i=-1;i<14;i++){const a=i*W/12+R()*8,h=(16+R()*20)*z,w=W/12+3;c.fillRect(a,fy-h,w,h+2);c.beginPath();c.moveTo(a-2,fy-h);c.lineTo(a+w/2,fy-h-15*z);c.lineTo(a+w+2,fy-h);c.fill();c.fillStyle='#F6C765';if(R()>.35)c.fillRect(a+w*.4,fy-h*.6,4*z,5*z);c.fillStyle='#1A2748'}
  const f=c.createLinearGradient(0,fy,0,H);f.addColorStop(0,'#8A5A2C');f.addColorStop(1,'#C08A4C');c.fillStyle=f;c.fillRect(0,fy,W,H-fy);c.strokeStyle='rgba(70,38,12,.5)';c.lineWidth=1.5;for(let i=-7;i<=7;i++){c.beginPath();c.moveTo(W/2+i*W*.085,fy);c.lineTo(W/2+i*W*.15,H);c.stroke()}
  const cur=(a,b)=>{const n=5;for(let i=0;i<n;i++){const X0=a+(b-a)*i/n,w=(b-a)/n,g=c.createLinearGradient(X0,0,X0+w,0);g.addColorStop(0,'#7E1518');g.addColorStop(.45,'#C93434');g.addColorStop(1,'#74110F');c.fillStyle=g;c.beginPath();c.moveTo(X0,0);c.lineTo(X0+w+.6,0);c.lineTo(X0+w+.6,H-6*z);c.quadraticCurveTo(X0+w/2,H+4*z,X0,H-6*z);c.fill()}};const cw=Math.min(W*.13,Math.max(18*z,(W-372*z)/2+10*z));cur(0,cw);cur(W-cw,W);
  const vh=30*z,vn=Math.max(6,Math.round(W/(56*z)));for(let i=0;i<vn;i++){const X0=i*W/vn,w=W/vn,g=c.createLinearGradient(X0,0,X0+w,0);g.addColorStop(0,'#8A191B');g.addColorStop(.5,'#D23B39');g.addColorStop(1,'#82150F');c.fillStyle=g;c.beginPath();c.moveTo(X0,0);c.lineTo(X0+w+.6,0);c.lineTo(X0+w+.6,vh*.62);c.quadraticCurveTo(X0+w/2,vh*1.35,X0,vh*.62);c.fill();c.strokeStyle='#EDBB45';c.lineWidth=2.6*z;c.beginPath();c.moveTo(X0,vh*.62);c.quadraticCurveTo(X0+w/2,vh*1.35,X0+w,vh*.62);c.stroke()}};
 const seg=(a,b,w1,w2,col,line)=>{const an=Math.atan2(b.y-a.y,b.x-a.x),s=Math.sin(an),c=Math.cos(an);x.beginPath();x.arc(a.x,a.y,w1,an+Math.PI/2,an-Math.PI/2);x.lineTo(b.x+s*w2,b.y-c*w2);x.arc(b.x,b.y,w2,an-Math.PI/2,an+Math.PI/2);x.closePath();x.fillStyle=col;x.fill();x.strokeStyle=line||'rgba(50,24,8,.75)';x.lineWidth=1.8;x.stroke()},ball=(p,r,c)=>{x.beginPath();x.arc(p.x,p.y,r,0,7);x.fillStyle=c;x.fill();x.strokeStyle='rgba(50,24,8,.75)';x.lineWidth=1.8;x.stroke()};
 const WD='#E3AE7C',LN='#5B3315';
 const head=()=>{const h=P.hd,n=P.nk;x.save();x.translate(h.x,h.y);x.rotate(Math.atan2(n.y-h.y,n.x-h.x)-Math.PI/2);
  if(q.h==1){x.fillStyle='#A8651C';x.beginPath();x.ellipse(0,4,31,33,0,0,7);x.fill();for(const s of[-1,1]){x.beginPath();x.moveTo(s*24,12);x.quadraticCurveTo(s*36,38,s*27,58);x.quadraticCurveTo(s*17,50,s*16,22);x.fill();x.fillStyle='#D8433F';x.beginPath();x.ellipse(s*27,56,6,4,0,0,7);x.fill();x.fillStyle='#A8651C'}}
  const g=x.createRadialGradient(-8,-8,4,0,0,32);g.addColorStop(0,'#F6D0A4');g.addColorStop(1,'#D99A62');x.fillStyle=g;x.strokeStyle=LN;x.lineWidth=2;x.beginPath();x.ellipse(0,0,25,28,0,0,7);x.fill();x.stroke();
  x.fillStyle='rgba(214,84,62,.5)';for(const s of[-1,1]){x.beginPath();x.ellipse(s*14,8,6,4.5,0,0,7);x.fill()}
  for(const s of[-1,1]){x.fillStyle='#fff';x.beginPath();x.ellipse(s*9,-4,5.4,6,0,0,7);x.fill();x.strokeStyle=LN;x.lineWidth=1.4;x.stroke();x.fillStyle='#2B1A12';x.beginPath();x.arc(s*8.6,-3,3,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(s*8.6+1,-4.2,1,0,7);x.fill();x.strokeStyle=q.h==2?'#E9E3D8':'#6B3A14';x.lineWidth=2.6;x.lineCap='round';x.beginPath();x.moveTo(s*4.500,-13);x.quadraticCurveTo(s*9,-16.5,s*14.500,-12.5);x.stroke()}
  x.fillStyle='#DE9A66';x.strokeStyle=LN;x.lineWidth=1.5;x.beginPath();x.ellipse(0,5,4.2,5,0,0,7);x.fill();x.stroke();x.strokeStyle='#8E2B20';x.lineWidth=2.6;x.beginPath();x.moveTo(-8,14);x.quadraticCurveTo(0,20.500,8,14);x.stroke();
  /* 나무를 깎은 턱 이음매 */
  x.strokeStyle='rgba(91,51,21,.55)';x.lineWidth=1.2;x.beginPath();x.moveTo(-11,12);x.lineTo(-10,25);x.moveTo(11,12);x.lineTo(10,25);x.stroke();
  if(q.h==0){x.fillStyle='#2E6B3F';x.strokeStyle='#17391F';x.lineWidth=2;x.beginPath();x.moveTo(-25,-15);x.quadraticCurveTo(-20,-41,4,-42);x.quadraticCurveTo(24,-39,26,-15);x.closePath();x.fill();x.stroke();x.fillStyle='#24552F';x.beginPath();x.ellipse(0,-15,33,6,0,0,7);x.fill();x.stroke();x.fillStyle='#C62F2A';x.beginPath();x.moveTo(17,-20);x.quadraticCurveTo(35,-40,38,-58);x.quadraticCurveTo(20,-48,12,-24);x.closePath();x.fill();x.stroke()}
  if(q.h==1){x.strokeStyle='#A8651C';x.lineWidth=9;x.beginPath();x.arc(0,3,27,Math.PI*1.1,Math.PI*1.9);x.stroke();for(let i=0;i<7;i++){const a=Math.PI*(1.12+.76*i/6);x.save();x.translate(Math.cos(a)*29,2+Math.sin(a)*30);x.fillStyle=['#D8433F','#F3C64A','#fff','#E77FA0'][i%4];for(let j=0;j<5;j++){x.beginPath();x.arc(Math.cos(j*1.2566)*4,Math.sin(j*1.2566)*4,3.4,0,7);x.fill()}x.fillStyle=i%4==1?'#B5582A':'#F6D55C';x.beginPath();x.arc(0,0,2.6,0,7);x.fill();x.restore()}}
  if(q.h==2){x.fillStyle='#F2EEE4';x.strokeStyle='#A69E8D';x.lineWidth=1.500;x.beginPath();x.moveTo(-23,8);x.quadraticCurveTo(-22,44,0,50);x.quadraticCurveTo(22,44,23,8);x.quadraticCurveTo(12,24,0,21);x.quadraticCurveTo(-12,24,-23,8);x.fill();x.stroke();x.beginPath();x.moveTo(-13,11);x.quadraticCurveTo(-5,6,0,11);x.quadraticCurveTo(5,6,13,11);x.quadraticCurveTo(5,16,0,13);x.quadraticCurveTo(-5,16,-13,11);x.fill();x.stroke();x.fillStyle='#E9B22F';x.strokeStyle='#8C620E';x.lineWidth=2;x.lineJoin='round';x.beginPath();x.moveTo(-24,-15);x.lineTo(-29,-45);x.lineTo(-13,-32);x.lineTo(0,-52);x.lineTo(13,-32);x.lineTo(29,-45);x.lineTo(24,-15);x.quadraticCurveTo(0,-22,-24,-15);x.fill();x.stroke();[['#C62F2A',0,-26],['#2A6FB5',-14,-23],['#2A6FB5',14,-23]].forEach(a=>{x.fillStyle=a[0];x.beginPath();x.arc(a[1],a[2],3.500,0,7);x.fill()})}
  x.restore()};
 const draw=n=>{if(!document.contains(cv))return;if(!last)last=n;acc+=Math.min(60,n-last);last=n;while(acc>=16.6){step(16.6,n);acc-=16.6}
  x.setTransform(1,0,0,1,0,0);x.drawImage(bg,0,0);x.setTransform(D*z,0,0,D*z,D*ox,D*oy);const p=P;
  x.fillStyle='rgba(40,20,5,.28)';x.beginPath();x.ellipse((p.fl.x+p.fr.x)/2,FL+6,54,9,0,0,7);x.fill();
  /* 줄과 손잡이 */
  x.strokeStyle='rgba(255,250,235,.85)';x.lineWidth=1.5;for(const k in RO){const r=RO[k],e=r[1]=='hd'?{x:p.hd.x+(p.hd.x-p.nk.x)*.6,y:p.hd.y+(p.hd.y-p.nk.y)*.6}:p[r[1]],ax=bx+r[0],d=Math.hypot(e.x-ax,e.y-by),sl=Math.max(0,r[2]-L[k]-d-6);x.beginPath();x.moveTo(ax,by);x.quadraticCurveTo((ax+e.x)/2,(by+e.y)/2+sl*.7,e.x,e.y);x.stroke()}
  if(q.h==2){x.fillStyle='#A3262A';x.strokeStyle='#5E1013';x.lineWidth=2;x.beginPath();x.moveTo(p.sl.x-4,p.sl.y-4);x.quadraticCurveTo(p.hl.x-52,p.hl.y,p.hl.x-46,p.hl.y+92);x.lineTo(p.hr.x+46,p.hr.y+92);x.quadraticCurveTo(p.hr.x+52,p.hr.y,p.sr.x+4,p.sr.y-4);x.closePath();x.fill();x.stroke()}
  /* 다리 */
  for(const s of['l','r']){const h=p['h'+s],k=p['k'+s],f=p['f'+s],a=s=='l'?-1:1;seg(h,k,13,10,q.h==1?q.s:q.l);seg(k,f,10,8,q.h==1?q.s:q.l);ball(k,7.5,WD);x.save();x.translate(f.x,f.y);x.rotate(Math.max(-.7,Math.min(.7,Math.atan2(f.y-k.y,f.x-k.x)-Math.PI/2)));x.fillStyle=q.b;x.strokeStyle='rgba(30,12,4,.8)';x.lineWidth=1.8;x.beginPath();x.moveTo(-10,-16);x.lineTo(10,-16);x.lineTo(10,2);x.quadraticCurveTo(10+(a>0?14:0),4,10+(a>0?14:0),12);x.lineTo(-10-(a<0?14:0),12);x.quadraticCurveTo(-10-(a<0?14:0),4,-10,2);x.closePath();x.fill();x.stroke();x.restore()}
  /* 치마 */
  if(q.h==1){const a=p.hl,b=p.hr,kx=(p.kl.x+p.kr.x)/2,sw=Math.max(50,Math.abs(p.kr.x-p.kl.x)/2+34),y=Math.min(p.kl.y,p.kr.y)*.45+Math.max(p.kl.y,p.kr.y)*.55+10;x.fillStyle='#C23B36';x.strokeStyle='#6E1512';x.lineWidth=2;x.beginPath();x.moveTo(a.x-10,a.y-14);x.lineTo(b.x+10,b.y-14);x.quadraticCurveTo(b.x+30,b.y+24,kx+sw,y);x.quadraticCurveTo(kx,y+20,kx-sw,y);x.quadraticCurveTo(a.x-30,a.y+24,a.x-10,a.y-14);x.fill();x.stroke();x.strokeStyle='#F6D55C';x.lineWidth=4;x.beginPath();x.moveTo(kx-sw+3,y-7);x.quadraticCurveTo(kx,y+12,kx+sw-3,y-7);x.stroke();x.fillStyle='#FFFDF6';x.strokeStyle='#C9BFA8';x.lineWidth=1.5;x.beginPath();x.moveTo(a.x+4,a.y-12);x.lineTo(b.x-4,b.y-12);x.quadraticCurveTo(b.x+12,b.y+20,kx+22,y-12);x.quadraticCurveTo(kx,y-2,kx-22,y-12);x.quadraticCurveTo(a.x-12,a.y+20,a.x+4,a.y-12);x.fill();x.stroke()}
  /* 몸 */
  ball(p.nk,8,WD);x.fillStyle=q.s;x.strokeStyle='rgba(50,24,8,.75)';x.lineWidth=2;x.lineJoin='round';x.beginPath();x.moveTo(p.sl.x-8,p.sl.y-6);x.quadraticCurveTo(p.nk.x,p.nk.y-6,p.sr.x+8,p.sr.y-6);x.quadraticCurveTo(p.sr.x+6,(p.sr.y+p.hr.y)/2,p.hr.x+9,p.hr.y+6);x.lineTo(p.hl.x-9,p.hl.y+6);x.quadraticCurveTo(p.sl.x-6,(p.sl.y+p.hl.y)/2,p.sl.x-8,p.sl.y-6);x.fill();x.stroke();
  const mix=(a,b,k)=>({x:a.x+(b.x-a.x)*k,y:a.y+(b.y-a.y)*k});for(const s of['l','r']){const a=p['s'+s],h=p['h'+s],i=mix(p.nk,a,.42),j=mix(p.hp,h,.45),e=s=='l'?-1:1;x.fillStyle=q.v;x.beginPath();x.moveTo(a.x+e*8,a.y-6);x.lineTo(i.x,i.y-3);x.lineTo(j.x,j.y+2);x.lineTo(h.x+e*9,h.y+4);x.quadraticCurveTo(a.x+e*5,(a.y+h.y)/2,a.x+e*8,a.y-6);x.fill();x.stroke()}
  x.fillStyle='#F0C24B';for(let i=0;i<3;i++){const a=mix(p.nk,p.hp,.32+i*.22);for(const e of[-1,1]){x.beginPath();x.arc(a.x+e*11,a.y,2.8,0,7);x.fill()}}x.strokeStyle=q.v2;x.lineWidth=7;x.beginPath();x.moveTo(p.hl.x-9,p.hl.y+2);x.lineTo(p.hr.x+9,p.hr.y+2);x.stroke();x.fillStyle='#F0C24B';x.fillRect(p.hp.x-6,p.hp.y-3,12,10);
  /* 팔 */
  for(const s of['l','r']){const a=p['s'+s],e=p['e'+s],h=p['a'+s];seg(a,e,11,8.5,q.s);seg(e,h,8.5,7,q.h==2?q.v:q.s);ball(e,5.5,WD);x.save();x.translate(h.x,h.y);x.rotate(Math.atan2(h.y-e.y,h.x-e.x)-Math.PI/2);x.fillStyle=WD;x.strokeStyle=LN;x.lineWidth=1.8;x.beginPath();x.moveTo(-6,-3);x.quadraticCurveTo(-10,8,-6,19);x.quadraticCurveTo(0,25,6,19);x.quadraticCurveTo(10,8,6,-3);x.closePath();x.fill();x.stroke();x.beginPath();const e2=s=='l'?1:-1;x.moveTo(e2*6,3);x.quadraticCurveTo(e2*15,5,e2*13,13);x.quadraticCurveTo(e2*8,13,e2*6,10);x.fill();x.stroke();x.restore();x.fillStyle=q.h==0?'#B8322C':q.h==1?'#D8433F':'#F0C24B';x.save();x.translate(h.x,h.y);x.rotate(Math.atan2(h.y-e.y,h.x-e.x)-Math.PI/2);x.fillRect(-9,-8,18,6);x.restore()}
  head();
  /* 손잡이 */
  x.fillStyle='#A8713A';x.strokeStyle='#55330F';x.lineWidth=2;x.beginPath();x.roundRect(bx-104,by-7,208,14,7);x.fill();x.stroke();x.beginPath();x.roundRect(bx-9,by-20,18,34,7);x.fill();x.stroke();x.fillStyle='#F0D9A8';for(const k in RO){x.beginPath();x.arc(bx+RO[k][0],by,2.6,0,7);x.fill()}
  /* 잡을 수 있는 자리 */
  if(!dance&&!told){const a=.45+.4*Math.sin(n/330);x.strokeStyle=`rgba(255,226,120,${a})`;x.lineWidth=4;for(const k of['al','ar','fl','fr']){x.beginPath();x.arc(p[k].x,p[k].y+(k[0]=='a'?8:0),23,0,7);x.stroke()}}
  raf=requestAnimationFrame(draw)};
 const stopD=k=>{dance=0;bt.textContent='춤추게 하기';if(k){chime();say.textContent='춤이 끝났어요. 이번에는 직접 움직여 보세요.'}};
 const sel=i=>{q=PU[i];V.querySelectorAll('.a-pick button').forEach((e,j)=>{e.classList.toggle('on',j==i);e.setAttribute('aria-pressed',j==i)});if(!dance)say.textContent='손이나 발을 잡고 끌어 보세요. 줄이 당겨져요.'};
 const at=e=>{const b=box.getBoundingClientRect();gp=[e.clientX-b.left,e.clientY-b.top];return[(gp[0]-ox)/z,(gp[1]-oy)/z]};
 cv.addEventListener('pointerdown',e=>{if(dance)stopD();const[a,b]=at(e);let k='hd',d=1e9;for(const i of['al','ar','el','er','kl','kr','fl','fr','hd','hp','nk']){const c=Math.hypot(P[i].x-a,P[i].y+(i[0]=='a'?8:0)-b)-(i[0]=='a'||i[0]=='f'?14:0);if(c<d){d=c;k=i}}if(d>90)k='hd';grab=k;try{cv.setPointerCapture(e.pointerId)}catch(_){}clop(1);const m=lim[k];told=m||'b';say.textContent=!m?'인형이 이리저리 걸어요.':m[0]=='a'?'손에 달린 줄을 당겼어요. 위로도 끌어 보세요.':'다리에 달린 줄을 당겼어요. 무릎이 올라가요.';en.hidden=false});
 cv.addEventListener('pointermove',e=>{if(grab)at(e)});['pointerup','pointercancel'].forEach(k=>cv.addEventListener(k,()=>{grab=null}));
 bt.onclick=()=>{if(dance)return stopD();dance=performance.now();grab=null;bt.textContent='춤 멈추기';say.textContent='인형이 덩실덩실 춤을 춰요.';en.hidden=false;musTo(.8)};
 on('#air-end',()=>{stopRun();musTo(.8);stop(10)});V.querySelectorAll('.a-pick button').forEach(b=>b.onclick=()=>sel(+b.dataset.g));
 sel(0);fit();if(window.ResizeObserver){const ro=new ResizeObserver(()=>{if(!document.contains(cv))ro.disconnect();else if(box.clientWidth!=W||box.clientHeight!=H)fit()});ro.observe(box)}
 raf=requestAnimationFrame(draw)}
/* ───── 도시 ───── */
const CT={
il:{id:'il',ar:['t1','눈 덮인 산과 집들이 보여요.',539,-89],n:'인터라켄',at:'스위스',to:'인터라켄으로',S:S_IL,bg:'a/air/il-t1.jpg',bp:'center 45%',c:'#B5432A',r:-8,d:`<path d="M84 122l42-52 20 25 20-24 50 51z" fill="#B5432A" fill-opacity=".14" stroke-width="4" stroke-linejoin="round"/><path d="M114 85l12-15 11 14-7 5-6-4z" fill="#B5432A" stroke="none"/>`,
 K:{p:'j1',f:'여기에 누구와 서 볼까요?',h:'이 산 앞에서 누구와 사진을 찍고 싶으세요?',s:'왜 그분이 떠오르셨는지도 들려주세요.',q:'스위스 인터라켄의 눈 덮인 산 앞에서 누구와 사진을 찍고 싶으세요? 왜 그분이 떠오르셨는지도 들려주세요.'},cr:`사진(위키미디어 공용, 크기를 줄여 썼어요): Ru.brueg (CC BY-SA 4.0) · Barbara Steinemann (CC BY-SA 4.0) · Maria Feofilova (CC BY-SA 4.0) · Gzzz (CC BY-SA 4.0) · Armineaghayan (CC BY-SA 4.0) · Brücke-Osteuropa (CC0) · Richter Frank-Jurgen (CC BY-SA 2.0) · JoachimKohler-HB (CC BY-SA 4.0) · Suicasmo (CC BY-SA 4.0) · Oldschooler95 (CC BY-SA 4.0) · Martin Abegglen (CC BY-SA 2.0) · oatsy40 from London (CC BY 2.0) · Adrian Michael (CC BY-SA 3.0) · Andrew Bossi (CC BY-SA 2.5) · Fanny88 und Sheepy86 (CC BY-SA 3.0) · Falado60 (CC0) · Shesmax (CC BY-SA 4.0) · Giles Laurent (CC BY-SA 4.0) · Oleg Yunakov (CC BY-SA 4.0) · Eric Hill from Boston, MA, USA (CC BY-SA 2.0) · user ChiSci (Public domain) · Murray Foubister (CC BY-SA 2.0) · Roy Egloff (CC BY-SA 4.0) · Ariane Totzke (CC BY-SA 4.0) · W. Bulach (CC BY-SA 4.0) · Norbert Aepli, Switzerland (User:Noebu) (CC BY 3.0)<br>음악: 로시니 「Ranz des Vaches」, 케빈 매클라우드(incompetech.com), CC BY`},
pa:{id:'pa',ar:['t1','에펠탑과 지붕들이 보여요.',646,-53],n:'파리',at:'프랑스',to:'파리로',S:S_PA,bg:'a/air/pa-t1.jpg',bp:'center 60%',c:'#2B5C96',r:7,d:`<g transform="translate(18 10) scale(.88)"><path d="M133 132C143 112 147 92 148.500 66H151.500C153 92 157 112 167 132H159C157 122 154 118 150 118S143 122 141 132Z" fill="#2B5C96" fill-opacity=".16" stroke-width="3.400" stroke-linejoin="round"/><path d="M139 114H161M145 93H155M150 66V58" stroke-width="3.400"/></g>`,y:50,
 K:{p:'q1',f:'옆자리에 누구와 앉을까요?',h:'센강 유람선에 누구와 함께 타고 싶으세요?',s:'배를 타고 가며 무슨 이야기를 나누고 싶은지도 들려주세요.',q:'파리 센강의 유람선에 누구와 함께 타고 싶으세요? 배를 타고 가며 무슨 이야기를 나누고 싶은지도 들려주세요.'},cr:`사진(위키미디어 공용, 크기를 줄여 썼어요): Yann Caradec (CC BY-SA 2.0) · Johannes Reimer (CC BY 4.0) · Philippe Alès (CC BY-SA 3.0) · Jorge Láscar (CC BY 2.0) · Mister No (CC BY 3.0) · Ank Kumar (CC BY-SA 4.0) · APK (CC BY-SA 4.0) · Rijin S (CC BY-SA 4.0) · Ossiostborn (CC BY-SA 3.0) · GFreihalter (CC BY-SA 4.0) · 밀레 「이삭 줍는 여인들」 (퍼블릭 도메인) · Chabe01 (CC BY-SA 4.0) · Diego Delso (CC BY-SA 4.0) · The wub (CC BY-SA 4.0) · Guilhem Vellut (CC BY 2.0) · Tessa piccolina (CC BY-SA 4.0) · aconcagua (CC BY-SA 3.0) · Sergey Meniailenko (CC BY 2.0) · Fred Romero (CC BY 2.0) · Андрей Бобровский (CC BY 3.0) · Benh LIEU SONG (CC BY-SA 3.0) · Eric Pouhier, Rainer Zenz, Niabot (CC BY-SA 4.0) · Sebastian Bergmann (CC BY-SA 2.0) · Hop Phan (CC BY 2.0) · HJ Mitchell (CC BY 4.0) · Benoît Prieur (CC0) · Daderot (CC0) · Jean-Pierre (CC BY-SA 2.0) · Theodorekanjo (CC BY-SA 4.0) · Gordon Gartrell (CC BY-SA 2.0) · Jebulon (CC0) · Aliva Sahoo (CC BY-SA 4.0) · LPLT (CC BY-SA 3.0) · Antonin Subtil (CC BY-SA 4.0) · Michael Gaylard (CC BY 2.0)<br>지도: © OpenStreetMap 기여자(ODbL)의 자료를 보고 새로 그렸어요<br>음악: 「Parisian」, 사티 「짐노페디 1번」, 케빈 매클라우드(incompetech.com), CC BY 4.0`},
ro:{id:'ro',ar:['t1','둥근 지붕이 솟은 성당이 보여요.',539,-19],n:'로마',at:'이탈리아',to:'로마로',S:S_RO,bg:'a/air/ro-t1.jpg',bp:'center 60%',c:'#2C7A4B',r:-6,d:`<g stroke-width="3" stroke-linejoin="round" transform="translate(18 5) scale(.88)"><path d="M100 124V90Q100 84 108 81V69Q130 62 156 66V79Q190 80 200 92V124Q150 134 100 124Z" fill="#2C7A4B" fill-opacity=".14"/><path d="M100 107Q150 116 200 107M101 92Q150 100 199 93M108 81Q134 84 156 79" stroke-width="2.2"/><path d="M110 125v-7q3.500 -5 7 0v8M125 127v-7q3.500 -5 7 0v8M140 128v-7q3.500 -5 7 0v8M155 128v-7q3.500 -5 7 0v7M170 127v-7q3.500 -5 7 0v6M185 125v-7q3.500 -5 7 0v6M113 109v-6q3 -4 6 0v7M130 111v-6q3 -4 6 0v6M147 112v-6q3 -4 6 0v6M164 111v-6q3 -4 6 0v6M181 109v-6q3 -4 6 0v5" stroke-width="2"/></g>`,y:50,
 K:{p:'q1',pp:'center 70%',f:'무슨 소원을 빌까요?',h:'동전을 던지며 무슨 소원을 빌고 싶으세요?',s:'왜 그 소원이 떠오르셨는지도 들려주세요.',q:'로마의 트레비 분수에 동전을 던지며 무슨 소원을 빌고 싶으세요? 왜 그 소원이 떠오르셨는지도 들려주세요.'},cr:`사진(위키미디어 공용, 크기를 줄여 썼어요): Mister No (CC BY 3.0) · Emiliano Carchia (CC0) · Wilfredo Rodríguez (Wilfredor) (CC0) · Dietmar Rabich (CC BY-SA 4.0) · Suicasmo (CC BY-SA 4.0) · Jebulon (CC0) · Wolfgang Moroder (CC BY-SA 3.0) · SRP1998 (CC BY 4.0) · Stefano Lovato (CC BY 2.0) · Jorge Franganillo (CC BY 2.0) · Carlo Pelagalli (CC BY-SA 3.0) · Michael aus Halle (CC BY-SA 3.0) · Rabax63 (CC BY-SA 4.0) · Livioandronico2013 (CC BY-SA 4.0) · Mike McBey (CC BY 2.0) · Krzysztof Golik (CC BY-SA 4.0) · Ank Kumar (CC BY-SA 4.0) · Hervé Simon (CC BY-SA 2.0) · gnuckx (CC BY 2.0) · Joseolgon (CC BY 4.0) · Sonse (CC BY 2.0) · giggel (CC BY 3.0) · Adrian Pingstone (Arpingstone) (퍼블릭 도메인) · Julian Lupyan (CC0) · valyag (CC BY-SA 3.0) · Alvesgaspar (CC BY-SA 4.0) · Arnaud 25 (CC BY-SA 4.0) · Javier Somoza (CC BY-SA 4.0) · Jon Gudorf Photography (CC BY-SA 2.0) · Fczarnowski (CC BY-SA 3.0)<br>음악: 코렐리 「합주 협주곡 작품 6의 4번」 1악장, 어드벤트 체임버 오케스트라, CC BY-SA 2.0 · 「Bushwick Tarantella」, 케빈 매클라우드(incompetech.com), CC BY 4.0`},
ca:{id:'ca',ar:['t1','나일강과 카이로 시내가 보여요.',539,-73],n:'카이로',at:'이집트',to:'카이로로',S:S_CA,bg:'a/air/ca-p1.jpg',bp:'center 78%',c:'#8A5A14',r:6,d:`<g stroke-width="3" stroke-linejoin="round"><path d="M70 126L124 66L178 126Z" fill="#8A5A14" fill-opacity=".14"/><path d="M124 66L140 126M156 101L182 74L230 126H178" /><path d="M112 79.500L120 84L127 79L137 80.500" stroke-width="2.2"/><path d="M84 111H136M97 96H132M143 111H164M166 126L182 74" stroke-width="1.8" stroke-opacity=".7"/></g>`,y:50,
 K:{p:'q1',pp:'62% center',f:'무슨 말을 새길까요?',h:'오래오래 남을 돌에 무슨 말을 새기고 싶으세요?',s:'누가 그 글을 읽으면 좋을지도 들려주세요.',q:'이집트 사람들처럼 오래오래 남을 돌에 무슨 말을 새기고 싶으세요? 누가 그 글을 읽으면 좋을지도 들려주세요.'},cr:`사진(위키미디어 공용, 크기를 줄여 썼어요): Dennis G. Jarvis (CC BY-SA 2.0) · Ahmed Mohamed 50 (CC BY-SA 4.0) · Vyacheslav Argenberg (CC BY 4.0) · kallerna (CC BY-SA 3.0) · Warren LeMay (CC0) · Middle East Minorities (CC BY 4.0) · Petar Milošević (CC BY-SA 4.0) · kallerna (CC BY-SA 4.0) · Charles J. Sharp (CC BY-SA 3.0) · Mstyslav Chernov (CC BY-SA 3.0) · David Broad (CC BY 3.0) · Andrew®, JMCC1 (CC BY 2.0) · Aidan McRae Thomson (CC BY-SA 2.0) · Gerd Eichmann (CC BY-SA 4.0) · Slyronit (CC BY-SA 4.0) · Holger Uwe Schmitt (CC BY-SA 4.0) · Alena Belova for Exhibo (CC BY-SA 4.0) · Mo7amedsalim (퍼블릭 도메인) · Diego Delso (CC BY-SA 3.0) · Richard Mortel (CC BY 2.0) · Yasser.mahmoud (CC BY-SA 4.0) · Mohammed Moussa (CC BY-SA 4.0) · Hedwig Storch (CC BY-SA 3.0) · Dina Said (CC BY-SA 4.0) · Mohanad5ayman (CC BY-SA 4.0) · Losttraveller (CC BY-SA 3.0)<br>음악: 「Desert City」, 「Mystery Bazaar」, 케빈 매클라우드(incompetech.com), CC BY 4.0`},
zj:{id:'zj',ar:['q1','높이 솟은 돌기둥들이 보여요.',809,-225],n:'장자제',at:'중국',to:'장자제로',S:S_ZJ,bg:'a/air/zj-q1.jpg',bp:'center 45%',c:'#A3324B',r:-7,d:`<g stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M96 126V92Q98 82 106 80Q115 82 116 92V126M124 126V74Q127 62 137 60Q148 63 149 76V126M158 126V88Q160 78 168 76Q177 78 178 90V126M186 126V104Q188 96 195 95Q202 98 203 106V126" fill="#A3324B" fill-opacity=".14"/><path d="M99 83q-3 -7 4 -8q3 -6 8 -1q6 1 3 8M128 64q-4 -8 5 -9q5 -6 10 0q7 1 4 9M161 79q-3 -7 4 -8q4 -5 8 0q6 1 3 8" stroke-width="2.4"/><path d="M82 112q14 -8 26 0t26 0t26 0t26 0t28 0" stroke-width="2.6"/></g>`,y:48,
 K:{p:'q1',pp:'center',f:'뭐라고 외칠까요?',h:'산꼭대기에서 큰 소리로 뭐라고 외치고 싶으세요?',s:'누구와 함께 외치고 싶은지도 들려주세요.',q:'중국 장자제의 산꼭대기에서 큰 소리로 뭐라고 외치고 싶으세요? 누구와 함께 외치고 싶은지도 들려주세요.'},cr:`사진(위키미디어 공용, 크기를 줄여 썼어요): xiquinhosilva (CC BY 2.0) · JL Cogburn (CC BY-SA 2.0) · Kuruman (CC BY 2.0) · Qa003qa003 (CC BY-SA 4.0) · huangdan2060 (퍼블릭 도메인) · 王计 (CC BY 2.5) · gdczjkk (CC BY 3.0) · 江上清风1961 (CC BY 3.0) · Nyx Ning (CC BY-SA 3.0) · Codas (CC BY-SA 4.0) · SHdyroff (CC BY-SA 4.0) · ICOLEF / visualtravelguide.com (CC BY-SA 4.0) · Rocio Gil (CC BY-SA 4.0) · Glabb (CC BY-SA 3.0) · chensiyuan (CC BY-SA 4.0)<br>음악: 「Shenyang」, 「Ripples」, 케빈 매클라우드(incompetech.com), CC BY 4.0`},
pr:{id:'pr',ar:['t1','강과 붉은 지붕들이 보여요.',539,-90],n:'프라하',at:'체코',to:'프라하로',S:S_PR,bg:'a/air/pr-t1.jpg',bp:'center 55%',c:'#5B4696',r:8,d:`<g stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M112 126V92L119 66L126 92V126M174 126V92L181 66L188 92V126M126 126V98H174V126" fill="#5B4696" fill-opacity=".14"/><path d="M126 98L150 80L174 98M119 66V60M181 66V60" /><path d="M80 126H220M144 126V116Q150 108 156 116V126" stroke-width="2.6"/><path d="M116 102h6M178 102h6M137 104v6M163 104v6" stroke-width="2.4"/></g>`,y:50,
 K:{p:'p1',pp:'60% center',f:'어떤 장난감이 떠오르세요?',h:'어릴 때 가장 좋아하던 장난감이나 놀이는 무엇이었어요?',s:'누구와 함께 놀았는지도 들려주세요.',q:'어릴 때 가장 좋아하던 장난감이나 놀이는 무엇이었어요? 누구와 함께 놀았는지도 들려주세요.'},cr:`사진(위키미디어 공용, 크기를 줄여 썼어요): CucombreLibre (CC BY 2.0) · Tilman2007 (CC BY-SA 4.0) · Enfo (CC BY-SA 3.0) · Oleksandr Dede (CC BY-SA 4.0) · Richard Mortel (CC BY 2.0) · Ronavni (CC BY-SA 4.0) · Aconcagua (CC BY-SA 3.0) · Qrup133 (CC BY-SA 4.0) · Diego Delso (CC BY-SA 4.0) · Øyvind Holmstad (CC BY-SA 3.0) · Stavros Argyropoulos (CC BY-SA 2.0) · Nan Palmero (CC BY 2.0) · Skot (CC BY-SA 4.0) · VitVit (CC BY-SA 4.0) · Qaalvin (CC BY 3.0) · lienyuan lee (CC BY 3.0) · Christian David (CC BY-SA 4.0) · VANOCE2022 (CC0) · Matěj Baťha (CC BY-SA 3.0) · Davejblair at English Wikipedia (퍼블릭 도메인) · Andrew Milligan sumo (CC BY 2.0) · Bradley Weber (CC BY 2.0) · Jorge Láscar (CC BY 2.0) · Jerzy Strzelecki (CC BY-SA 3.0) · George Groutas (CC BY 2.0) · jimmyweee (CC BY 2.0) · Adam Jones, Ph.D. (CC BY-SA 3.0) · Dezidor (CC BY 3.0) · Tamorlan (CC BY-SA 3.0)<br>음악: 「Court of the Queen」, 「Teddy Bear Waltz」, 케빈 매클라우드(incompetech.com), CC BY 4.0`}
};
X=CT.il;DIR='a/air/il-';
board();
/* 방을 나가면 소리와 그림을 모두 멈추고, 다시 들어오면 안내판부터 */
document.addEventListener('mb:screen',e=>{if(e.detail=='airport')board();else if(V.innerHTML){cancelAnimationFrame(raf);stopRun();if(mus){const m=mus;mus=null;m.g.gain.setTargetAtTime(0,A.currentTime,.08);m.s.stop(A.currentTime+.5)}wantMus=false;V.innerHTML=''}});
document.addEventListener('visibilitychange',()=>{if(A){if(document.hidden)A.suspend();else if(root.classList.contains('on'))A.resume()}});

})();
