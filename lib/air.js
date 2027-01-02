/* 마을 공항: 방을 열 때 한 번 불러와요 */
(()=>{
const css=document.createElement("style");css.textContent=`.giftStore,.giftDetail{padding:0;border:0;color:#153c46;background:#fbf6eb;word-break:keep-all;font:19px/1.5 "Noto Sans KR",sans-serif;box-sizing:border-box;overscroll-behavior:contain;max-height:100dvh;max-width:none;text-align:center}
.giftStore{width:min(860px,100%);height:100dvh}
.giftStore::backdrop,.giftDetail::backdrop{background:#092535cf}
.giftStore *{box-sizing:border-box}
.giftStore .inside{padding:0 clamp(10px,3vw,28px) 18px}
.giftStore .inside:before{content:"";display:block;height:20px;border-bottom:3px solid #b5894c;background:repeating-linear-gradient(90deg,#106358 0 32px,#ffebc1 32px 64px);margin:0 calc(-1 * clamp(10px,3vw,28px)) 14px}
.giftStore header,.giftStore .switch,.giftStore .town{display:flex;align-items:center;justify-content:space-between;gap:8px}
.giftStore h1,.giftStore h2{margin:0;font-size:clamp(21px,5.7vw,32px);letter-spacing:-.04em}
.giftStore button{font:700 clamp(17px,2.4vw,21px)/1.35 sans-serif;min-height:48px;border:1px solid #b0bcb6;background:#fffefa;border-radius:13px;padding:8px;color:inherit;cursor:pointer;word-break:keep-all}
.giftStore button:focus-visible{outline:4px solid #ffa900;outline-offset:1px}
.giftStore button:active{transform:translateY(1px)}
.giftStore .switch{margin:14px 0}
.giftStore .switch button{flex:1;padding:10px 2px}
.giftStore .switch [aria-pressed=true],.giftStore .primary,.giftStore .more{background:#12564f;color:white;border-color:#12564f}
.giftStore .town{color:white;background-size:cover;background-position:center 53%;border-radius:16px;min-height:clamp(98px,17vh,166px);padding:12px;text-shadow:0 2px 6px #071932}
.giftStore .town h2{font-size:clamp(29px,6vw,42px);line-height:1.22}
.giftStore .town small{font-weight:700;font-size:18px}
.giftStore .town button{color:#194355;width:48px;font:34px/1 sans-serif;padding:0}
.giftStore nav{display:grid;grid-template-columns:repeat(6,1fr);gap:6px;margin:13px 0}
.giftStore nav button{padding:3px 1px;font-size:18px}
.giftStore nav [aria-pressed=true]{border:2px solid #a65c19;background:#ffe5b4;color:#683400}
.giftStore .pair{display:grid;grid-template-columns:1fr 1fr;gap:clamp(8px,2vw,20px);border-bottom:10px solid #bf8751;border-radius:10px;box-shadow:0 4px #805030,0 12px 14px -10px #663d1a66}
.giftStore .pair button{padding:14px 8px 10px;background:linear-gradient(#fffcf6,#fceacf);border:1px solid #d6b48b;border-radius:16px 16px 4px 4px}
.giftStore .figure{display:block;width:min(96%,235px,29vh);aspect-ratio:1;margin:0 auto 10px;background-image:url(a/air/keepsakes.webp);background-size:400% 300%;background-position:calc(var(--col)*100% / 3) calc(var(--row)*50%);filter:drop-shadow(0 4px 3px #4d2d1329)}
.giftStore .figure[style*="row:1"]{clip-path:inset(0 0 6% 0)}
.giftStore .figure[style*="row:2"]{background-size:400% 284%;background-position-y:100%}
.giftStore .pair strong{font-size:clamp(17px,3vw,24px)}
.giftStore .pick{display:block;margin-top:10px;padding:10px 1px;background:#185789;color:white;border-radius:10px}
.giftStore .help{font-size:16px;color:#565349;margin:20px auto}
.giftDetail{border-radius:22px;padding:20px;width:min(94%,430px);max-height:96dvh}
.giftDetail .figure{margin:14px auto}
.giftDetail small{color:#74431c;font-weight:bold}
.giftDetail p{margin:10px 0}
.giftDetail button,.giftStore .more{width:100%;margin-top:9px;font-size:20px}
.giftStore .caseTitle{font-weight:bold;margin:12px 0}
.giftStore .cabinet{display:grid;grid-template-columns:repeat(3,1fr);border:9px solid #94603a;border-radius:15px;background:#e4bb8a;overflow:hidden}
.giftStore .cabinet button{display:flex;align-items:center;flex-direction:column;justify-content:center;border:none;border-radius:0;border-bottom:11px solid #b87d48;box-shadow:inset 0 10px 14px -10px #4a280f;border-top:2px solid #85522a;background:linear-gradient(#e0b68b,#fff1cc);padding:10px 3px;min-width:0;min-height:150px;color:#412511}
.giftStore .cabinet .figure{width:min(95%,145px,20vh)}
.giftStore .cabinet .vacant{color:#714119}
.giftStore .vacant span{font-size:29px}
.giftStore .cabinet small{font-size:16px;color:#80512b}
.giftStore .cabinet .chosen{background:#fff1af;box-shadow:inset 0 0 0 3px #bf6926}
@media(max-width:650px){.giftStore nav{grid-template-columns:repeat(3,1fr)}.giftStore .cabinet{grid-template-columns:repeat(2,1fr);border-width:6px}.giftStore .pair strong{display:grid;place-items:center;min-height:46px}.giftStore .inside:before{height:12px}.giftStore .help{font-size:15px}}
#airport .air-hall .keepsakes button{padding:9px 3px;min-height:54px;letter-spacing:-.5px}
#airport .air-hall #shelfOpen{background:#12564f;border-color:#12564f;color:white}
@media(max-width:359px){#airport .air-hall .keepsakes{flex-direction:column;align-items:stretch}}

#airport .giftActions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;flex:none;grid-row:3}
#airport .giftActions button{font-size:clamp(17px,2vw,22px);padding:6px 2px}
#airport #cityGift{background:#12564f}
.postcard #toAlbum{width:100%;margin-top:8px;background:#164c63;color:white}
.album{box-sizing:border-box;width:min(960px,100%);max-width:none;height:100dvh;max-height:100dvh;padding:0 clamp(12px,3vw,30px);border:none;background:#faf6ed;color:#183e50;font:18px/1.45 sans-serif;word-break:keep-all;overscroll-behavior:contain}
.album::backdrop{background:#092b42cc}
.album *{box-sizing:border-box}
.album header,.album .row,.album .albumTabs{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:14px 0}
.album header{margin:0;padding:14px 0}
.album h1,.album h2{font-size:clamp(20px,5.5vw,32px);margin:0;letter-spacing:-.04em}
.album button,.album a,.album select{background:white;color:inherit;border:1px solid #9aaeb2;border-radius:13px;min-height:48px;font:bold 18px sans-serif;padding:8px 12px;cursor:pointer}
.album button:disabled{opacity:.45}
.album .albumTabs{margin-top:0}
.album .albumTabs button{flex:1}
.album [aria-pressed=true]{background:#154663;color:white}
.album .passport{background:#fffcf5;border:1px solid #deccb0;padding:12px 16px;border-radius:16px;color:#74431c}
.album .seals{display:grid;grid-template-columns:repeat(6,1fr);gap:10px;margin-top:8px;font-size:17px;font-weight:bold;color:#25404a;text-align:center}
.album .seals :is(svg,i){display:grid;margin:auto;width:min(86px,100%);aspect-ratio:1;place-items:center}
.album i{border:2px dashed #cebfa7;border-radius:100%;font:30px sans-serif;color:#b6aa98}
.album .photos,.album .places{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.album .photos button,.album .places button{min-width:0;padding:7px 7px 11px;border:1px solid #e5ded2;box-shadow:0 3px 6px #492c0714}
.album img{display:block;width:100%;border-radius:8px;margin-bottom:7px}
.album .places img{aspect-ratio:1.45;object-fit:cover}
.album time{display:block;color:#536369;font:16px sans-serif}
.album p{grid-column:1/-1;font-size:17px}
.album footer{position:sticky;bottom:0;background:#faf6ed;padding:10px 0 max(12px,env(safe-area-inset-bottom))}
.album .action{display:block;text-align:center;text-decoration:none;width:100%;background:#006860;color:white;padding:14px;font-size:21px}
.album .large{max-height:65dvh;object-fit:contain}
@media(max-width:640px){.album .photos,.album .places{grid-template-columns:repeat(2,1fr);gap:10px}.album .seals{grid-template-columns:repeat(3,1fr);gap:6px}.album .seals :is(svg,i){width:60px}.album button,.album select{padding:5px 8px;font-size:17px}.album .passport{padding:8px}.album .albumTabs{margin-bottom:9px}.album .row{margin:9px 0}}
#airport #air-camera{position:absolute;top:12px;right:12px;min-height:48px;padding:8px 12px;border:2px solid white;border-radius:14px;background:#075e5b;color:white;font-weight:bold;font-size:18px;z-index:3}
.postcard{border:none;border-radius:22px;color:#183b48;background:#f8f5ec;max-width:none;width:min(960px,100%);padding:0;max-height:100dvh;overflow:auto;font:18px/1.4 sans-serif;box-sizing:border-box}
.postcard::backdrop{background:#061e30dc}
.postcard .wrap{padding:14px}
.postcard header,.postcard .nav,.postcard #looks,.postcard #pos{display:flex;align-items:center;justify-content:space-between;gap:6px}
.postcard header{margin-bottom:12px;font-size:22px}
.postcard main{display:grid;grid-template-columns:1.45fr 1fr;align-items:center;gap:20px}
.postcard canvas{display:block;width:100%;max-height:56dvh;object-fit:contain;filter:drop-shadow(0 3px 5px #3525152b)}
.postcard h3{font-size:19px;margin:12px 0 7px}
.postcard button,.postcard a{display:grid;place-items:center;background:white;border:1px solid #8ca6a9;border-radius:12px;min-height:48px;padding:5px 10px;color:#103e54;font:700 17px sans-serif;cursor:pointer;text-decoration:none;box-sizing:border-box}
.postcard #looks button,.postcard #pos button{flex:1;padding:4px 0}
.postcard #looks img{height:56px;width:100%;object-fit:contain}
.postcard [aria-pressed=true]{background:#fff0bb;box-shadow:inset 0 0 0 3px #107270}
.postcard .nav{margin-top:12px}
.postcard p{font-size:16px;word-break:keep-all}
.postcard #take,.postcard #save{font-size:21px;width:100%;background:#095998;color:white;min-height:58px}
.postcard #save{background:#066c60}
.postcard #again{width:100%;margin-top:10px}
.postcard [hidden],.postcard.taken :is(.nav,h3,#pos,#looks){display:none!important}
.postcard button:disabled{opacity:.45}
@media(max-width:760px){.postcard{border-radius:0}.postcard main{display:block}.postcard .wrap{padding:10px}.postcard canvas{max-height:38dvh}.postcard header{font-size:20px}.postcard.taken canvas{max-height:60dvh}.postcard p{margin:9px 0}.postcard #looks img{height:46px}}

#airport{color-scheme:light;--b:#0F569B;--ink:#231F1B;--bg:#FBF7F1;--r:#C62F2A}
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
#airport #air-app:has(.air-hall){max-width:1140px;height:auto;padding:12px 18px 32px;gap:14px}
#airport .air-hall{color:#14394c;font-size:18px;line-height:1.4;gap:14px}
#airport .air-hall button,#airport #air-bar button{font:inherit;font-weight:750;color:#103e54;border:1.5px solid #b2c8c9;border-radius:14px;background:white;min-height:50px;padding:10px 15px}
#airport #air-bar button{font-size:17px;padding:7px 10px}
#airport #air-back{width:auto}
#airport .air-hall h2,#airport .air-hall p{margin:0;font-size:inherit;color:inherit}#airport .air-hall .hero{width:100%;aspect-ratio:3.55;object-fit:cover;object-position:50% 51%;border-radius:20px}
#airport .air-hall .strip,#airport .air-hall .tools,#airport .air-hall .fare,#airport .air-hall .head,#airport .air-hall .line{display:flex;align-items:center;gap:10px}
#airport .air-hall .strip,#airport .air-hall .head{justify-content:space-between}#airport .air-hall .tools>*{flex:1}
#airport .air-hall .strip h2{font-size:25px;letter-spacing:-1px}#airport .air-hall .strip span{font-weight:650;color:#45616a}
#airport .air-hall .board{border-radius:20px;background:#123952;padding:15px;box-shadow:0 4px 0 #092234;display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
#airport .air-hall button.trip{color:white;padding:0;border:1px solid #6c919e;display:flex;align-items:center;background:#204961;text-align:left;gap:12px;overflow:hidden;min-height:100px}
#airport .air-hall button.trip:hover{background:#28637a;border-color:#ffd27c}#airport .air-hall .trip img{width:38%;height:105px;object-fit:cover}#airport .air-hall .trip b,#airport .air-hall .trip small{display:block}#airport .air-hall .trip b{font-size:24px}#airport .air-hall .trip small{font-size:16px;color:#e0eef2}#airport .air-hall .trip i{font-style:normal;font-size:16px;color:#ffda88}
#airport .air-hall .primary{background:#095998;color:white;font-size:22px;border:0;min-height:62px}
#airport .air-hall .continue{background:#ffdf99;border-color:#e6c074;color:#442e12}
#airport .air-hall button:active{transform:translateY(1px)}#airport .air-hall .stub{background:white;border:1px solid #d2d3c8;border-radius:22px;overflow:hidden;box-shadow:0 6px 16px #60483012}#airport .air-hall .head{background:#0a6264;color:white;padding:14px 20px;font-weight:bold}#airport .air-hall .head strong{color:#ffdf99}#airport .air-hall .fare{padding:20px;justify-content:space-between;text-align:center}#airport .air-hall .fare b{font-size:28px;display:block;letter-spacing:-1px}#airport .air-hall .fare span{flex:1;color:#0a6264;font-size:30px;position:relative}#airport .air-hall .fare small,#airport .air-hall .line small{font-size:16px;display:block;color:#516a76}#airport .air-hall .line{justify-content:space-around;border-top:2px dashed #cbd5d6;padding:16px 10px;text-align:center;font-weight:bold;font-size:20px}
#airport .air-hall .sheet{width:min(100%,660px);align-self:center;display:grid;gap:14px}#airport .air-hall .scenic{width:100%;height:clamp(135px,30vh,275px);object-fit:cover;display:block}
#airport .air-hall .note{text-align:center;font-size:17px;color:#445d69}
#airport .air-hall .map{width:100%;border-radius:16px;background:#d5edf5}
#airport .air-hall .stamps{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}#airport .air-hall .stamps>div{text-align:center;background:white;padding:14px 4px;border:1px dashed #9fb6b8;border-radius:18px;font-weight:bold}#airport .air-hall .stamps svg{display:block;width:100%;height:105px}#airport .air-hall .stamps small{display:block;font-size:16px}
#airport .air-hall .picked{background:#ffdf99;border-color:#e6c074}
@media(max-width:800px){
#airport #air-app:has(.air-hall){padding:9px 12px 24px;gap:10px}
#airport .air-hall .board{grid-template-columns:1fr 1fr;padding:9px;gap:8px}
#airport .air-hall button.trip{gap:8px;min-height:88px;padding-right:3px}#airport .air-hall .trip img{height:94px;width:35%}#airport .air-hall .trip b{font-size:clamp(18px,5.2vw,22px);letter-spacing:-1px}#airport .air-hall .trip small,#airport .air-hall .trip i{font-size:15px}
#airport .air-hall .strip h2{font-size:22px}#airport .air-hall .strip span{font-size:16px}
#airport .air-hall{gap:11px}#airport .air-hall .hero{aspect-ratio:2.45;object-position:69% 50%}#airport .air-hall .fare{padding:17px 12px}#airport .air-hall .fare b{font-size:24px}
#airport .air-hall .tools button{padding:8px 3px}
#airport #air-bar{gap:6px}#airport #air-at{font-size:19px}
}
@media(max-width:365px){#airport .air-hall .trip img{width:30%}#airport .air-hall .strip{display:block}#airport .air-hall .board{padding:6px;gap:6px}#airport .air-hall .trip b{font-size:17px}#airport .air-hall .fare b{font-size:21px}}
#airport #air-bar #air-back[hidden]{display:none!important}
#airport #air-bar #air-back{display:flex;align-items:center;white-space:nowrap;width:auto;min-width:74px;justify-content:center;height:50px}
#airport #air-bar #air-snd{white-space:nowrap;flex-shrink:0}
#airport #air-bar #air-at{flex-shrink:0}
@media(max-width:540px){#airport #air-bar #air-way{overflow:hidden}#airport #air-bar #air-at{font-size:17px}#airport #air-bar #air-snd{padding:5px 7px;font-size:16px}}
#airport .stamps button{display:block;margin:auto}
#airport .stamps>button{width:100%}
#airport #air-bar #air-back[data-go]{min-width:46px;width:46px;padding:5px}#airport #air-v.air-hall{gap:12px}#airport #air-app:has(.air-hall){min-height:0}#airport .air-hall button{touch-action:manipulation}
#airport #air-big{position:absolute;top:12px;left:12px;background:#102f44ed;border:2px solid white;color:white;font-size:18px;font-weight:750;min-height:48px;padding:8px 15px;border-radius:14px;z-index:2}
#airport .airGallery[open]{margin:0;padding:0;position:fixed;inset:0;border:0;background:#081925;color:white;width:100%;height:100dvh;max-width:none;max-height:none;display:grid;grid-template-rows:auto minmax(0,1fr) auto;font-size:18px;line-height:1.35}
.airGallery::backdrop{background:#081925}
#airport .airGallery header,#airport .controls{display:flex;justify-content:space-between;align-items:center;gap:6px}
#airport .airGallery header{padding:calc(8px + env(safe-area-inset-top)) 14px 8px}
#airport .airGallery header span{white-space:nowrap;color:#ffe296}
#airport .airGallery button{background:#20435b;color:white;border:1px solid #7992a1;font:bold 18px sans-serif;border-radius:13px;min-height:50px;padding:0 12px;white-space:nowrap}
#airport .airGallery #close{background:white;color:#123952}
#airport .airGallery footer{padding:8px 8px calc(12px + env(safe-area-inset-bottom));text-align:center}
#airport .airGallery p{margin:0 0 12px;color:white;font-size:clamp(18px,2vw,26px)}
#airport .controls{max-width:610px;margin:auto}
#airport .controls button{padding:0;flex:1}
#airport .controls #prev,#airport .controls #next{flex:1.65;background:#126296}
#airport .controls #reset{flex:1.25;border:none;background:none;color:#ffe296}
#airport .controls #minus,#airport .controls #plus{font-size:26px}
#airport .controls button:disabled{opacity:.45}
#airport .stage{position:relative;overflow:hidden;touch-action:none;user-select:none}
#airport .stage img{width:100%;height:100%;object-fit:contain;display:block}
#airport .stage #retry{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%)}
@media(orientation:landscape) and (max-height:540px){#airport .airGallery header,#airport .airGallery footer{padding:3px 12px}#airport .airGallery p{margin-bottom:3px}#airport .airGallery button{min-height:42px}}`;document.head.appendChild(css);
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
const coords=[[7.86,46.7],[2.35,48.85],[12.5,41.9],[31.2,30],[110.5,29],[14.4,50.1]];
const home=$('#air-back');const arrow=home.innerHTML;
function nav(lobby){
 home.innerHTML=lobby?arrow:'‹ 로비';
 home.setAttribute('aria-label',lobby?'마을로 돌아가기':'공항 로비로');
 if(lobby)home.dataset.go='lobby';else home.removeAttribute('data-go');
 home.onclick=lobby?null:e=>{e.stopPropagation();board()};
 window.MBNAV?.labelBack();
}
function panel(title,h){stopRun();musStop();way(-1);here(title);nav(false);show(h,'air-hall');window.scrollTo(0,0)}
const plane18='<svg class="plane18" aria-hidden="true" viewBox="0 0 56 48"><path fill="currentColor" d="M2 12h5l8 8h9L15 2h7l15 18h11q10 4 0 8H37L22 46h-7l9-18h-9l-8 8H2l4-12z"/></svg>';
const globe18='<svg class="globe18" aria-hidden="true" viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="40" cy="40" r="35"/><circle cx="40" cy="40" r="30"/><ellipse cx="40" cy="40" rx="14" ry="30"/><path d="M10 40h60M40 10v60M15 23q25 12 50 0M15 57q25-12 50 0"/></svg>';
function board(){
 const {st={},ct}=load(),at=CT[ct]&&getAt(ct);
 panel('<img class="flight18" src="a/air/flight18.svg" alt="">마을 공항',`<div class="lounge18"><div data-hero="airport"><img class="hero" alt="마을 공항 대기실" src="a/air/lobby.webp"></div>
 <div class="r2who" data-who="airport"></div></div>
 ${at?`<button class="continue" id="air-k">${CT[ct].n} · ${CT[ct].S[at][0]}부터 이어서 가기</button>`:''}
 <div class="tools keepsakes"><button class="continue" id="albumOpen">나만의 여행 앨범</button><button id="shelfOpen">내 진열장</button></div>
 <div class="strip"><h2>어디로 떠날까요?</h2><span>한 곳에 약 10분</span></div>
 <div class="board">${C.map(([n,c,id],i)=>`<button class="trip" data-c="${id}"><img alt="" src="${CT[id].bg}"><i>${i+1}번 탑승구</i><span><small>${c}</small><b>${n}</b></span>${st[id]?'<em>✓ 도장 받음</em>':''}</button>`).join('')}</div>
 <div class="tools"><button id="atlas">세계지도</button><button id="book">내 여권 · ${Object.keys(st).length}곳</button></div>
 <button class="continue" id="giftOpen">세계 기념품 가게</button><p class="note">중간에 쉬었다가 이어서 가셔도 돼요.</p>
 <details style="font-size:15px"><summary>사진과 지도 출처</summary>Natural Earth<br>${C.map(([n,,id])=>n+' · '+CT[id].cr.split('<br>')[0]).join('<br>')}</details>`);
 // 여행에서 돌아올 때도 새 대기실에 현재 이웃과 옷차림을 그린다.
 document.dispatchEvent(new Event('mb:who'));
 nav(true);
 V.querySelectorAll('[data-c]').forEach(e=>e.onclick=()=>ticket(e.dataset.c));
 refreshShelf();on('#shelfOpen',()=>giftShop(null,true));on('#giftOpen',()=>giftShop());on('#albumOpen',()=>openAlbum());on('#atlas',()=>atlas('pa'));on('#book',book);on('#air-k',()=>{pick(ct);nav(false);audio().catch(()=>{});music();stop(at)})
}
function depart(id){
 pick(id);nav(false);audio().catch(()=>{});chime();
 fly();
}
function ticket(id){
 const i=C.findIndex(c=>c[2]===id),z=CT[id];
 panel('탑승권',`<div class="sheet"><div class="stub"><div class="head"><span><img class="flight18" src="a/air/flight18.svg" alt="">모두항공</span> <strong>MD 10${i+1}</strong></div>
 <img class="scenic" src="${CT[id].bg}" alt="${z.n} 풍경">
 <div class="fare"><div><small>출발</small><b>모두마을</b></div><span class="route18">${plane18}</span><div><small>${z.at}</small><b>${z.n}</b></div></div>
 <div class="line"><div><small>탑승구</small>${i+1}번</div><div><small>좌석</small>12A 창가</div><div><small>여행 시간</small>약 10분</div></div>
 <div class="tear18"><b>탑승권</b><span>${z.n}</span><i aria-hidden="true"></i></div></div>
 <button class="primary" id="air-depart">${z.to} 출발하기 →</button>
 <button id="other">다른 여행지 고르기</button></div>`);
 on('#air-depart',()=>depart(id));on('#other',board)
}
function book(){
 const st=load().st||{};
 panel('내 여권',`<div class="sheet book18"><div class="cover18"><div class="wings18">${globe18}</div><div><h2>모두마을 여행 여권</h2>
 <b>다녀온 도시 · ${C.filter(c=>st[c[2]]).length} / ${C.length}곳</b></div></div>
 <p>여행을 마치면 도장이 찍혀요.</p>
 <div class="stamps">${C.map(([n,c,id])=>`<div class="${st[id]?'visited18':'empty18'}"><small>${c}</small><b>${n}</b>
 ${st[id]?`<svg aria-label="${n} 도장" viewBox="40 0 220 210">${mark(id,st[id])}</svg>`:`<img alt="" src="${CT[id].bg}">`}<button data-trip="${id}">${st[id]?'사진 보기':'떠나기'}</button></div>`).join('')}</div><button id="ret">공항 로비로</button></div>`);
 V.querySelectorAll('[data-trip]').forEach(e=>e.onclick=()=>{const id=e.dataset.trip;if(st[id]){pick(id);pass(true)}else ticket(id)});on('#ret',board)
}
function atlas(id){
 const i=C.findIndex(c=>c[2]===id),[x,y]=coords[i],z=CT[id],u=x+180,v=90-y;
 panel('세계지도',`<div class="sheet"><h2>한국에서 ${z.to}</h2><svg class="map" viewBox="0 0 360 155" role="img" aria-label="한국에서 ${z.n}까지의 위치 안내"><path d="M120.4,170.0 120.1,170.5 119.8,171.0 117.7,170.9 115.5,170.9 114.3,170.6 114.3,170.5 113.7,170.3 116.0,170.3 118.1,170.4 118.9,170.0 119.4,169.6 120.4,170.0ZM20.8,169.5 18.9,169.6 17.6,169.3 17.0,168.9 16.9,168.9 16.3,168.6 16.3,168.6 16.9,168.2 18.8,168.4 19.8,168.7 20.5,169.0 20.8,169.5ZM134.8,168.0 136.1,168.5 136.5,169.1 136.6,169.5 136.7,170.0 135.1,170.3 133.5,170.6 131.6,170.8 129.5,171.0 127.1,171.0 125.8,170.6 126.0,170.2 128.1,169.9 129.0,169.6 129.6,169.2 130.1,168.8 130.7,168.5 131.3,168.0 131.3,168.0 131.8,168.0 133.3,167.8 134.8,168.0ZM58.8,163.5 60.1,163.7 61.3,163.5 60.7,163.8 59.8,164.1 58.4,164.0 57.4,163.7 57.4,163.7 57.6,163.3 58.8,163.5ZM54.4,163.5 56.0,163.9 55.4,163.8 54.1,163.7 52.7,163.5 52.7,163.5 53.4,163.2 54.4,163.5ZM81.0,161.9 82.1,162.1 83.2,162.0 83.8,162.5 83.0,162.4 81.8,162.5 80.6,162.4 79.2,162.5 78.2,162.3 77.7,161.9 77.7,161.9 78.3,161.7 79.6,161.9 81.0,161.9ZM111.5,161.0 111.7,161.4 111.5,161.8 111.2,162.2 110.0,162.3 108.9,162.5 107.6,162.5 108.1,162.1 106.9,162.2 105.8,162.4 105.0,162.1 105.0,161.7 106.1,161.3 106.1,161.3 106.8,161.2 107.9,161.2 108.2,160.7 108.3,160.3 108.3,159.5 108.8,159.0 109.7,158.9 110.3,159.3 110.5,159.6 110.9,160.1 111.3,160.5 111.5,161.0ZM121.4,154.2 121.0,154.4 120.2,154.2 119.4,154.3 118.7,154.5 118.0,154.8 117.5,155.1 117.4,155.5 117.4,155.9 117.9,156.2 117.2,156.4 116.3,156.5 115.7,156.8 115.1,157.2 114.5,157.6 114.3,158.0 114.7,158.4 115.2,158.7 116.0,158.9 116.8,159.2 117.2,159.6 117.4,160.0 117.7,160.4 118.2,160.7 118.5,161.1 118.6,162.0 118.9,162.4 119.0,162.8 119.3,163.2 119.2,163.7 118.6,164.1 118.0,164.4 116.7,164.6 116.3,164.9 115.6,165.3 114.1,165.6 112.8,165.8 111.6,166.0 110.2,166.2 109.4,166.6 107.8,166.7 106.0,166.6 104.4,166.7 102.8,166.7 103.1,167.1 104.6,167.3 105.7,167.6 106.3,167.9 105.2,168.2 103.5,168.1 102.1,168.4 102.0,168.8 102.0,169.2 103.2,169.5 103.4,169.9 104.6,170.3 106.8,170.4 108.6,170.7 110.0,171.0 111.8,171.3 114.3,171.5 116.7,171.7 118.4,172.0 120.3,172.4 121.3,172.8 121.8,173.2 123.0,172.9 124.6,172.6 126.4,172.3 128.5,172.0 130.2,171.7 132.7,171.7 135.2,171.8 137.2,172.1 137.8,171.7 139.2,171.4 141.8,171.3 143.7,171.1 145.6,170.9 147.7,170.8 149.9,170.6 151.5,170.3 150.7,170.0 150.3,169.6 150.3,169.3 148.4,169.3 146.3,169.5 144.4,169.5 144.1,169.1 144.2,168.3 144.7,168.1 146.1,167.9 147.8,167.7 149.0,167.4 150.2,167.1 151.1,166.7 152.5,166.5 153.8,166.4 154.5,166.3 156.1,166.2 157.5,166.1 158.8,165.9 160.0,165.7 161.1,165.4 162.5,165.1 163.4,164.8 164.3,164.5 164.6,164.1 163.5,163.9 163.9,163.5 164.6,163.1 165.6,163.0 166.7,162.7 167.7,162.4 168.5,162.0 169.0,161.5 169.7,161.3 170.9,161.3 171.4,161.7 172.6,161.7 172.6,161.3 173.1,160.9 174.2,161.0 174.5,161.4 175.7,161.5 177.0,161.3 178.2,161.2 179.3,161.2 179.8,161.6 180.9,161.3 181.9,161.1 183.0,161.0 184.1,160.9 185.2,160.6 186.3,160.5 187.1,160.2 187.7,159.9 188.5,160.1 189.5,160.0 190.2,160.5 190.8,160.8 192.0,160.6 192.4,160.2 193.4,160.0 194.7,160.0 195.1,160.4 195.9,160.0 197.0,159.9 198.2,159.9 199.3,159.9 200.4,160.0 201.5,160.1 201.9,160.4 202.6,160.7 203.7,160.5 204.8,160.5 206.0,160.5 207.1,160.5 208.1,160.3 209.2,160.2 210.0,159.9 211.0,159.8 212.0,159.7 212.8,159.4 213.3,158.8 213.9,158.5 214.9,158.7 215.3,159.0 216.2,159.2 217.2,159.2 217.9,159.5 218.6,159.8 219.7,159.5 220.0,159.1 220.9,158.9 222.0,158.6 222.9,158.5 224.1,158.3 224.9,158.1 225.7,157.8 226.5,157.6 227.4,157.7 228.3,157.4 229.0,157.1 229.9,157.1 230.8,156.9 230.9,156.5 231.8,156.2 232.6,156.1 233.6,155.9 234.5,155.8 235.4,155.9 236.4,156.0 237.2,156.2 237.3,156.7 238.1,157.0 238.7,157.3 239.9,157.4 240.6,157.7 241.4,158.0 242.4,158.0 243.2,157.8 244.1,157.4 245.0,157.6 246.0,157.7 246.9,157.9 247.9,157.9 248.9,157.9 249.7,159.0 249.7,159.2 249.6,159.7 248.6,159.9 247.8,160.3 247.9,160.7 249.1,160.7 248.9,161.1 248.4,161.4 247.9,161.9 248.7,162.2 249.9,162.3 251.0,162.1 251.6,161.7 251.9,161.3 252.5,161.0 253.1,160.7 253.3,160.4 253.9,159.9 254.5,159.8 255.6,159.7 256.6,159.6 257.6,159.5 258.1,159.1 258.4,158.7 259.1,158.3 260.1,158.1 260.9,157.9 261.5,157.5 262.1,157.4 262.8,157.2 263.8,157.3 264.7,157.2 265.7,157.1 266.8,157.2 267.5,156.9 268.0,156.2 268.4,156.5 268.8,157.0 269.7,157.2 270.6,157.2 271.6,157.1 272.6,157.2 273.5,157.2 274.2,157.1 275.0,157.2 275.8,157.4 276.7,157.2 277.8,157.2 278.7,157.1 279.7,157.2 280.4,156.9 280.9,156.6 281.6,156.3 282.8,155.6 283.5,155.7 284.2,156.0 284.9,156.3 286.2,156.9 287.2,157.0 288.1,157.0 289.2,156.8 290.2,156.7 291.1,156.4 291.7,156.1 292.9,156.1 293.6,155.9 294.4,156.1 294.9,156.4 295.6,156.7 296.7,156.7 297.4,156.9 298.6,157.2 299.8,157.3 300.9,157.2 301.7,156.9 302.3,156.6 303.2,156.5 304.1,156.6 305.2,156.7 306.1,156.6 307.0,156.6 307.9,156.7 308.8,156.8 309.7,156.6 310.8,156.4 311.8,156.4 312.9,156.4 313.9,156.3 314.8,156.2 315.0,155.7 315.1,155.3 315.7,155.6 315.9,156.0 316.2,156.4 316.6,156.8 317.5,157.0 318.6,156.9 319.9,156.9 320.8,156.8 322.1,156.8 323.1,156.8 324.4,156.8 325.5,156.9 326.2,157.2 326.0,157.6 326.6,157.9 327.7,158.1 328.8,158.4 330.1,158.6 331.5,158.7 332.5,158.9 333.6,158.9 334.3,158.6 335.2,158.8 335.9,159.1 336.8,159.4 338.0,159.5 339.2,159.6 339.7,160.0 340.8,160.2 341.6,160.6 342.7,160.7 343.8,160.7 344.9,160.8 346.1,160.8 347.3,160.8 348.4,161.0 349.5,161.2 350.5,161.4 351.2,161.7 351.1,162.1 350.6,162.4 350.1,162.9 349.8,163.2 349.3,163.7 348.0,163.8 347.4,164.2 346.1,164.4 345.6,164.8 345.0,165.1 344.2,165.5 343.8,165.9 343.6,166.2 343.5,166.7 343.5,167.1 344.1,167.5 344.3,167.8 344.7,168.2 346.6,168.3 347.0,168.8 345.2,168.9 343.7,169.1 341.8,169.2 340.9,169.7 340.7,170.2 340.3,170.6 339.8,170.9 341.1,171.3 341.6,171.7 342.5,172.1 343.7,172.4 345.1,172.7 346.6,173.0 348.9,173.3 349.4,173.8 352.3,174.0 352.5,174.1 353.2,174.4 356.0,174.2 358.3,174.5 360.0,174.7 360.0,180.0 0.0,180.0 0.0,174.7 0.1,174.7 0.9,174.1 2.7,174.5 2.9,174.4 3.1,174.3 3.5,174.2 3.8,174.1 3.9,174.1 4.1,174.1 4.2,174.1 5.6,174.5 6.9,174.1 7.1,174.1 10.0,173.9 11.0,174.1 11.5,174.2 13.0,174.6 15.8,174.8 18.1,175.1 21.9,175.4 24.8,175.1 29.1,175.3 31.5,175.6 34.1,175.3 36.9,175.0 37.1,174.6 33.2,174.5 29.9,174.3 29.1,173.9 26.4,173.7 26.6,173.2 27.0,172.8 27.3,172.5 27.1,172.0 25.5,171.8 24.7,171.4 23.2,171.1 25.6,171.2 27.9,171.0 29.4,171.3 31.1,171.0 32.8,170.7 33.6,170.3 33.2,169.9 31.9,169.7 30.5,169.4 28.4,169.3 26.6,169.2 24.7,169.1 24.0,168.7 22.7,168.4 21.9,168.0 21.6,166.9 22.1,167.0 23.0,167.3 24.7,167.2 26.3,167.1 27.1,167.5 28.7,167.4 30.0,167.2 31.3,166.9 32.4,166.6 33.9,166.5 33.9,166.1 33.5,165.7 33.8,165.4 35.1,165.2 35.7,165.5 37.2,165.3 38.4,165.1 39.8,165.1 41.1,165.0 42.5,164.7 43.6,164.5 44.8,164.3 45.6,164.4 46.3,164.4 47.7,164.3 49.1,164.5 50.4,164.5 51.8,164.3 53.1,164.4 54.6,164.5 56.0,164.5 57.4,164.5 58.9,164.5 60.3,164.5 61.3,164.2 62.5,164.0 63.8,164.2 65.0,164.1 66.1,163.7 66.7,164.0 67.1,164.4 67.7,164.7 68.7,164.4 69.9,164.8 71.3,164.9 72.4,165.2 73.9,165.1 75.1,164.9 76.6,165.0 78.0,165.1 79.4,165.3 79.9,164.9 79.2,164.5 78.7,164.2 77.5,164.1 76.9,163.7 76.7,163.4 76.3,162.6 77.1,162.8 78.4,162.8 79.7,162.8 80.9,162.9 81.9,163.2 82.3,163.6 83.7,163.6 85.0,163.5 86.3,163.3 87.6,163.2 88.6,163.4 89.9,163.3 90.8,162.6 91.6,163.0 92.7,163.2 94.0,163.1 94.8,163.5 96.1,163.5 97.3,163.6 98.5,163.9 99.3,163.5 99.7,163.1 100.7,163.5 102.1,163.4 103.1,163.6 103.8,164.0 105.1,163.9 106.1,163.7 107.2,163.4 108.4,163.3 109.8,163.1 111.1,163.0 112.0,162.8 112.6,162.5 112.9,162.0 112.7,161.6 112.4,161.2 112.1,160.9 111.8,160.5 111.5,160.1 111.5,159.7 111.6,159.3 112.0,159.0 112.4,158.5 112.6,158.1 112.4,157.7 112.3,157.3 112.7,156.9 113.3,156.6 113.9,156.2 114.6,155.9 115.4,155.6 115.8,155.2 116.4,154.9 117.0,154.6 118.0,154.6 118.6,154.3 119.3,154.1 120.1,154.0 120.8,153.7 121.4,153.4 122.2,153.3 122.8,153.5 122.4,153.9 121.4,154.2ZM112.2,143.8 113.5,144.4 115.0,144.7 114.5,145.2 113.5,145.2 113.0,144.9 112.7,145.3 111.9,145.6 110.8,145.5 110.0,145.2 109.0,145.1 107.7,144.5 106.7,144.0 105.3,142.8 106.2,143.0 107.6,143.7 108.9,144.1 109.4,143.6 109.7,142.9 110.7,142.5 111.4,142.6 111.4,142.6 111.8,143.1 112.2,143.8ZM121.5,141.1 122.2,141.6 122.0,141.9 120.6,142.2 120.2,141.8 119.3,142.3 118.8,141.8 120.0,141.2 120.8,141.5 121.5,141.1ZM250.3,139.7 248.7,139.8 248.7,139.2 248.9,138.8 248.9,138.6 249.6,138.9 250.5,139.1 250.6,139.3 250.3,139.7ZM325.4,130.8 326.4,131.1 326.9,131.0 327.7,130.8 328.3,130.9 328.4,132.1 328.0,132.4 327.9,133.2 327.6,132.9 326.9,133.6 326.7,133.6 326.0,133.5 325.4,132.7 325.3,132.0 324.7,131.2 324.7,130.7 325.4,130.8ZM353.0,130.9 353.2,131.3 354.0,130.9 354.2,131.3 354.2,131.8 353.9,132.2 353.2,133.0 352.7,133.4 353.1,133.9 352.3,133.9 351.5,134.2 351.2,134.9 350.6,135.9 349.8,136.4 349.3,136.6 348.4,136.6 347.8,136.3 346.7,136.2 346.5,135.9 347.0,135.1 348.3,134.1 348.9,133.9 349.7,133.6 350.5,133.0 351.1,132.5 351.6,131.8 351.9,131.5 352.1,131.0 352.8,130.5 353.0,130.9ZM354.6,126.2 355.3,127.2 355.4,126.5 355.8,126.8 356.0,127.6 356.8,127.9 357.4,128.0 358.0,127.6 358.5,127.7 358.3,128.6 358.0,129.2 357.2,129.1 356.9,129.4 357.0,129.9 356.9,130.1 356.5,130.6 356.0,131.3 355.2,131.7 355.1,131.4 354.7,131.3 355.2,130.5 354.9,129.9 353.8,129.5 353.9,129.1 354.6,128.8 354.7,128.0 354.7,127.4 354.3,126.7 354.3,126.5 353.8,126.1 353.1,125.2 352.6,124.5 353.0,124.5 353.6,125.0 354.3,125.3 354.6,126.2ZM347.1,112.2 346.7,112.4 346.2,112.1 345.5,111.7 344.8,111.1 344.2,110.4 344.0,110.1 344.5,110.1 345.0,110.5 345.5,110.8 345.8,111.1 346.6,111.7 347.1,112.2ZM358.4,107.3 358.7,107.6 358.6,108.2 357.9,108.3 357.4,108.2 357.3,107.7 357.7,107.4 358.1,107.5 358.4,107.3ZM359.4,106.8 358.7,107.0 358.6,106.6 359.1,106.4 359.4,106.4 360.0,106.1 360.0,106.6 359.4,106.8ZM0.1,106.5 0.0,106.6 0.0,106.1 0.2,106.0 0.1,106.5ZM347.8,106.5 347.5,106.6 347.2,106.2 347.2,105.9 347.8,106.5ZM347.1,104.9 347.3,105.7 347.0,105.6 346.8,105.7 346.6,105.4 346.6,104.6 347.1,104.9ZM230.1,103.6 230.2,104.8 230.5,105.2 230.4,105.7 230.2,106.0 229.9,105.4 229.7,105.7 229.9,106.5 229.8,106.9 229.5,107.1 229.4,108.0 229.0,109.1 228.5,110.5 227.9,112.4 227.5,113.8 227.1,114.9 226.3,115.2 225.4,115.6 224.8,115.3 224.0,115.0 223.8,114.5 223.7,113.6 223.3,112.8 223.3,112.1 223.4,111.3 223.9,111.2 223.9,110.8 224.4,110.1 224.5,109.4 224.2,109.0 224.0,108.3 224.0,107.4 224.3,106.9 224.4,106.2 224.9,106.2 225.5,106.0 225.9,105.8 226.3,105.8 226.9,105.2 227.7,104.6 228.0,104.1 227.9,103.7 228.3,103.8 228.8,103.1 228.9,102.5 229.2,102.0 229.5,102.5 229.8,102.9 230.1,103.6ZM323.6,103.8 323.9,104.5 324.6,104.2 324.9,104.6 325.4,105.0 325.3,105.4 325.5,106.3 325.6,106.8 325.9,106.9 326.2,107.8 326.1,108.3 326.4,109.0 327.5,109.5 328.2,110.0 328.8,110.4 328.7,110.6 329.3,111.3 329.7,112.3 330.1,112.1 330.5,112.6 330.7,112.4 330.9,113.5 331.6,114.1 332.1,114.5 332.9,115.3 333.1,116.1 333.2,116.6 333.1,117.3 333.6,118.1 333.5,119.0 333.3,119.5 333.1,120.4 333.1,120.9 332.9,121.6 332.5,122.6 331.7,123.0 331.3,123.8 331.0,124.3 330.7,125.2 330.3,125.7 330.1,126.4 329.9,127.1 330.0,127.4 329.4,127.8 328.3,127.8 327.4,128.2 326.9,128.6 326.3,129.0 325.5,128.6 324.9,128.4 325.0,127.9 324.5,128.1 323.6,128.8 322.7,128.5 322.2,128.4 321.6,128.3 320.6,128.0 320.0,127.4 319.8,126.6 319.6,126.1 319.1,125.7 318.1,125.6 318.4,125.1 318.2,124.4 317.7,125.1 316.8,125.3 317.4,124.7 317.5,124.1 317.9,123.6 317.8,122.9 317.0,123.8 316.4,124.1 316.0,124.9 315.2,124.5 315.2,123.9 314.6,123.2 314.1,122.8 314.3,122.6 313.0,122.0 312.3,122.0 311.3,121.5 309.5,121.6 308.2,121.9 307.1,122.3 306.1,122.2 305.1,122.7 304.2,123.0 304.0,123.5 303.7,123.9 302.8,123.9 302.2,124.0 301.3,123.8 300.6,123.9 299.9,124.0 299.3,124.5 299.0,124.5 298.5,124.7 298.0,125.1 297.3,125.0 296.6,125.0 295.6,124.4 295.0,124.2 295.0,123.6 295.5,123.5 295.7,123.3 295.7,122.9 295.8,122.2 295.7,121.6 295.2,120.6 295.0,120.0 295.0,119.5 294.6,118.8 294.6,118.5 294.2,118.1 294.0,117.3 293.5,116.5 293.3,116.1 293.8,116.5 293.4,115.6 293.9,115.9 294.2,116.3 294.2,115.8 293.7,115.0 293.6,114.7 293.4,114.4 293.5,113.8 293.7,113.6 293.8,113.1 293.7,112.5 294.1,111.8 294.2,112.5 294.6,111.8 295.5,111.5 295.9,111.1 296.7,110.7 297.2,110.6 297.4,110.7 298.2,110.4 298.8,110.3 299.0,110.0 299.3,110.0 299.8,110.0 300.9,109.7 301.4,109.2 301.7,108.7 302.2,108.2 302.3,107.8 302.3,107.3 303.0,106.4 303.4,107.3 303.9,107.1 303.5,106.6 303.8,106.1 304.3,106.3 304.4,105.6 304.9,105.1 305.2,104.7 305.7,104.5 305.7,104.2 306.1,104.3 306.1,104.1 306.6,104.0 307.1,103.8 307.8,104.3 308.4,104.9 309.0,104.9 309.6,105.0 309.4,104.4 309.9,103.6 310.3,103.4 310.2,103.1 310.6,102.5 311.2,102.2 311.7,102.3 312.6,102.1 312.6,101.6 311.8,101.3 312.4,101.1 313.0,101.4 313.6,101.8 314.4,102.0 314.7,101.9 315.3,102.2 315.9,102.0 316.3,102.0 316.5,101.9 317.0,102.4 316.7,102.9 316.3,103.3 316.0,103.3 316.1,103.7 315.8,104.2 315.4,104.7 315.5,105.0 316.3,105.6 317.1,105.9 317.6,106.2 318.3,106.8 318.6,106.8 319.1,107.1 319.3,107.4 320.2,107.7 320.9,107.4 321.1,106.8 321.3,106.4 321.4,105.8 321.7,105.0 321.6,104.6 321.6,104.3 321.5,103.7 321.7,102.9 321.8,102.7 321.7,102.4 321.9,101.9 322.1,101.3 322.1,101.0 322.5,100.7 322.8,101.2 322.9,101.8 323.1,101.9 323.2,102.3 323.5,102.8 323.6,103.4 323.6,103.8ZM342.1,100.5 342.4,100.8 341.7,100.8 341.3,100.2 341.9,100.4 342.1,100.5ZM300.7,100.2 300.3,100.3 299.0,99.6 299.9,99.4 300.4,99.7 300.8,100.0 300.7,100.2ZM340.9,99.9 340.5,99.9 339.8,99.8 339.6,99.6 339.7,99.2 340.4,99.4 340.7,99.6 340.9,99.9ZM341.7,99.6 341.5,99.8 340.8,98.9 340.6,98.3 340.9,98.3 341.3,99.1 341.7,99.6ZM304.4,100.1 303.6,100.4 303.5,100.2 303.6,99.9 304.0,99.3 305.0,98.9 305.1,98.7 305.9,98.4 306.6,98.4 307.0,98.3 307.3,98.4 307.0,98.7 305.9,99.1 305.1,99.4 304.4,100.1ZM297.9,98.1 298.3,98.4 298.9,98.3 299.1,98.7 298.0,98.9 297.3,99.0 296.7,99.0 297.1,98.5 297.6,98.4 297.9,98.1ZM302.9,98.1 302.8,98.6 301.3,98.9 299.9,98.8 299.9,98.4 300.7,98.2 301.3,98.5 302.0,98.5 302.9,98.1ZM339.9,98.3 339.9,98.5 339.1,98.1 338.6,97.8 338.2,97.4 338.4,97.3 338.8,97.6 339.6,98.0 339.9,98.3ZM337.5,97.3 337.3,97.4 336.9,97.2 336.5,96.8 336.5,96.6 337.1,97.0 337.5,97.3ZM288.6,96.8 290.5,96.9 290.8,96.5 292.6,96.9 293.0,97.6 294.5,97.8 295.7,98.4 294.6,98.8 293.5,98.3 292.6,98.4 291.5,98.3 290.6,98.1 289.4,97.7 288.7,97.6 288.3,97.8 286.5,97.4 286.3,96.9 285.4,96.9 286.1,95.9 287.3,96.0 288.1,96.3 288.5,96.4 288.6,96.8ZM314.7,96.2 314.2,96.9 314.1,96.1 314.3,95.8 314.5,95.4 314.7,95.7 314.7,96.2ZM335.9,96.8 335.6,96.9 335.2,96.5 334.7,95.9 334.5,95.1 334.7,95.0 334.8,95.3 335.1,95.6 335.5,96.2 336.0,96.5 335.9,96.8ZM332.0,95.5 331.5,95.6 331.3,95.8 330.8,96.1 330.2,96.3 329.7,96.3 328.9,96.0 328.3,95.7 328.4,95.4 329.3,95.6 329.8,95.5 330.0,95.0 330.1,95.0 330.2,95.5 330.8,95.5 331.1,95.1 331.6,94.8 331.5,94.2 332.1,94.1 332.3,94.3 332.3,94.9 332.0,95.5ZM307.2,93.5 306.9,93.8 306.2,93.6 306.0,93.2 307.0,93.1 307.2,93.5ZM310.5,93.1 310.8,93.9 310.0,93.4 309.2,93.4 308.6,93.4 307.9,93.4 308.1,92.8 309.4,92.8 310.5,93.1ZM333.1,94.5 332.8,94.8 332.6,94.2 332.4,93.8 332.0,93.5 331.4,93.0 330.7,92.7 330.9,92.5 331.5,92.8 331.8,93.0 332.2,93.2 332.6,93.7 333.0,94.0 333.1,94.5ZM314.1,91.2 314.4,92.8 315.5,93.4 316.3,92.3 317.4,91.7 318.3,91.7 319.2,92.1 319.9,92.4 321.0,92.6 322.7,93.3 324.6,93.9 325.3,94.4 325.8,94.9 326.0,95.5 327.6,96.1 327.9,96.6 327.0,96.7 327.2,97.4 328.1,98.0 328.7,99.1 329.3,99.1 329.3,99.5 330.0,99.7 329.7,99.9 330.8,100.3 330.7,100.6 330.0,100.7 329.8,100.4 328.9,100.3 327.9,100.1 327.1,99.5 326.6,98.9 326.0,98.1 324.7,97.6 323.9,97.9 323.3,98.2 323.4,99.0 322.6,99.3 322.1,99.2 321.0,99.1 320.1,98.3 319.1,98.1 318.9,98.4 317.6,98.4 318.0,97.6 318.7,97.3 318.4,96.2 317.9,95.4 316.0,94.5 315.2,94.5 313.7,93.5 313.4,94.0 313.0,94.1 312.8,93.7 312.8,93.3 312.0,92.8 313.1,92.5 313.8,92.5 313.7,92.2 312.2,92.2 311.8,91.6 310.9,91.4 310.5,90.9 311.9,90.7 312.4,90.4 314.0,90.8 314.1,91.2ZM305.2,88.6 304.4,89.6 303.7,89.8 302.7,89.6 301.1,89.6 300.2,89.8 300.0,90.5 300.9,91.4 301.5,91.0 303.3,90.6 303.3,91.1 302.8,90.9 302.4,91.5 301.5,91.9 302.5,93.2 302.3,93.5 303.2,94.7 303.2,95.3 302.6,95.6 302.2,95.3 302.7,94.5 301.7,94.9 301.5,94.6 301.6,94.2 300.9,93.6 301.0,92.6 300.3,92.9 300.4,94.1 300.4,95.5 299.8,95.7 299.4,95.4 299.7,94.5 299.5,93.5 299.1,93.5 298.8,92.8 299.2,92.1 299.3,91.4 299.8,89.8 300.0,89.4 300.9,88.7 301.7,89.0 302.9,89.1 304.1,89.1 305.1,88.4 305.2,88.6ZM308.7,88.9 308.6,89.7 308.1,89.6 308.0,90.3 308.4,90.8 308.1,90.9 307.7,90.3 307.4,89.0 307.6,88.2 307.9,87.8 308.0,88.4 308.6,88.5 308.7,88.9ZM285.8,95.9 284.7,95.9 283.9,95.0 282.6,94.2 282.2,93.6 281.4,92.8 280.9,92.1 280.1,90.7 279.3,89.8 279.0,89.0 278.6,88.2 277.7,87.5 277.2,86.7 276.4,86.1 275.4,85.0 275.3,84.5 275.9,84.6 277.5,84.8 278.4,85.7 279.1,86.4 279.7,86.8 280.6,87.9 281.7,87.9 282.5,88.6 283.1,89.4 283.8,89.9 283.4,90.7 284.0,91.1 284.4,91.1 284.5,91.8 284.9,92.3 285.6,92.4 286.1,93.1 285.9,94.3 285.8,95.9ZM297.9,88.2 299.0,89.1 297.8,89.2 297.5,89.9 297.5,90.8 296.6,91.5 296.5,92.5 296.1,94.0 296.0,93.7 294.9,94.1 294.5,93.5 293.8,93.4 293.3,93.1 292.1,93.5 291.7,93.0 291.0,93.0 290.2,92.9 290.1,91.6 289.6,91.3 289.1,90.5 289.0,89.6 289.1,88.7 289.7,88.0 290.4,88.3 291.2,88.1 291.4,87.3 291.8,87.1 293.0,86.9 293.7,86.1 294.2,85.5 294.6,85.1 295.5,84.6 296.2,83.9 296.7,83.1 297.1,83.1 297.6,83.6 297.7,84.0 298.3,84.3 299.2,84.6 299.1,85.0 298.4,85.0 298.6,85.5 297.9,85.9 297.3,86.8 298.0,87.7 297.9,88.2ZM306.4,81.6 306.5,82.2 306.5,82.8 306.2,83.7 305.8,82.7 305.4,83.2 305.7,84.0 305.4,84.4 304.2,83.8 303.9,83.1 304.2,82.6 303.6,82.2 303.3,82.6 302.8,82.5 302.1,83.1 301.9,82.8 302.3,82.0 302.9,81.7 303.5,81.3 303.8,81.8 304.6,81.5 304.8,81.0 305.5,81.0 305.4,80.2 306.2,80.7 306.3,81.2 306.4,81.6ZM261.2,83.8 260.3,84.0 259.9,83.2 259.7,81.8 260.1,80.2 260.8,80.7 261.3,81.4 261.8,82.5 261.6,83.5 261.2,83.8ZM119.1,79.9 118.2,80.0 118.0,79.9 118.3,79.6 118.3,79.2 118.9,79.1 119.1,79.1 119.1,79.9ZM304.0,79.7 303.6,80.0 303.3,80.7 303.0,81.0 302.4,80.3 302.6,80.0 302.8,79.7 302.9,79.1 303.5,79.1 303.3,79.7 304.1,78.8 304.0,79.7ZM298.5,80.7 297.2,81.6 297.7,80.9 298.4,80.3 299.0,79.6 299.5,78.6 299.7,79.4 299.0,80.0 298.5,80.7ZM301.9,78.1 302.5,78.4 303.1,78.4 303.1,78.8 302.6,79.3 302.0,79.6 302.0,79.1 302.0,78.6 301.9,78.1ZM305.5,77.8 305.8,79.0 305.0,78.7 305.0,79.0 305.3,79.6 304.8,79.9 304.8,79.2 304.5,79.1 304.3,78.5 304.9,78.6 304.9,78.2 304.3,77.4 305.2,77.5 305.5,77.8ZM301.5,76.9 301.3,77.8 300.8,77.3 300.3,76.5 301.2,76.6 301.5,76.9ZM301.3,71.5 301.9,71.8 302.2,71.5 302.3,71.8 302.2,72.2 302.5,72.9 302.3,73.7 301.7,74.1 301.5,74.9 301.7,75.7 302.3,75.8 302.7,75.7 304.0,76.2 303.9,76.8 304.2,77.0 304.1,77.5 303.3,77.0 302.9,76.4 302.7,76.8 302.0,76.2 301.1,76.4 300.6,76.1 300.7,75.7 301.0,75.5 300.7,75.2 300.6,75.6 300.1,75.0 299.9,74.6 299.9,73.6 300.3,74.0 300.4,72.4 300.7,71.5 301.3,71.5ZM114.4,71.8 114.2,72.0 113.4,72.0 112.8,72.1 112.8,71.6 112.9,71.5 113.7,71.5 114.2,71.6 114.4,71.8ZM103.1,72.1 102.8,72.3 102.2,72.1 101.7,71.8 101.8,71.5 102.2,71.5 102.4,71.5 103.1,71.6 103.6,71.8 103.8,72.1 103.1,72.1ZM107.4,70.1 108.3,70.3 108.4,70.1 109.2,70.1 109.8,70.4 110.0,70.4 110.2,70.7 110.8,70.7 110.7,71.0 111.2,71.0 111.7,71.4 111.3,71.8 110.8,71.6 110.4,71.6 110.0,71.6 109.9,71.8 109.5,71.8 109.3,71.6 109.0,71.7 108.6,72.4 108.3,72.2 108.3,72.0 107.6,71.8 107.2,71.9 106.5,71.8 106.1,72.0 105.5,71.7 105.6,71.3 106.6,71.5 107.3,71.6 107.7,71.3 107.2,70.9 107.2,70.5 106.6,70.4 106.8,70.1 107.4,70.1ZM290.3,71.3 289.5,71.8 288.7,71.5 288.6,70.6 289.1,70.2 290.2,69.9 290.8,69.9 291.0,70.3 290.6,70.7 290.3,71.3ZM24.5,70.9 24.3,71.1 24.1,70.9 24.1,70.7 23.9,70.3 24.0,70.2 24.1,70.0 24.1,69.8 24.1,69.7 24.2,69.8 24.6,69.9 24.8,70.0 24.9,70.1 25.2,70.5 25.2,70.5 24.8,70.8 24.5,70.9ZM23.9,69.4 23.6,69.4 23.4,69.2 23.3,69.1 23.3,69.1 23.4,69.0 23.7,69.1 24.0,69.2 23.9,69.4ZM23.2,68.8 23.2,68.9 22.7,68.9 22.7,68.8 23.2,68.8ZM22.3,68.7 22.3,68.7 22.2,68.7 21.9,68.7 21.7,68.5 21.7,68.4 22.0,68.3 22.1,68.3 22.3,68.7ZM20.7,68.0 20.5,68.1 20.2,67.9 20.3,67.9 20.4,67.8 20.6,67.8 20.7,68.0ZM100.3,67.2 100.7,67.6 101.7,67.5 102.0,67.7 102.9,68.3 103.5,68.8 103.8,68.8 104.4,69.0 104.3,69.3 105.1,69.3 105.8,69.7 105.7,69.9 105.0,70.1 104.4,70.1 103.7,70.0 102.2,70.1 102.9,69.6 102.5,69.3 101.9,69.3 101.5,69.0 101.3,68.4 100.7,68.4 99.8,68.2 99.5,68.0 98.2,67.8 97.8,67.6 98.2,67.4 97.2,67.3 96.5,67.8 96.1,67.8 95.9,68.1 95.5,68.2 95.0,68.1 95.6,67.8 95.8,67.4 96.2,67.2 96.7,67.0 97.5,66.9 97.7,66.8 98.6,66.9 99.4,66.9 100.3,67.2ZM102.5,66.2 102.2,66.3 102.0,65.7 101.6,65.4 101.8,64.8 102.1,64.8 102.5,65.7 102.5,66.2ZM301.2,67.2 300.7,68.0 300.2,67.2 300.1,66.4 300.7,65.5 301.5,64.7 302.0,65.0 301.8,65.6 301.2,67.2ZM102.2,63.4 101.1,63.6 101.0,63.2 101.5,63.1 102.2,63.2 102.2,63.4ZM103.0,63.4 102.8,64.1 102.6,64.0 102.7,63.5 102.2,63.1 102.2,63.0 103.0,63.4ZM314.6,55.9 314.8,56.2 314.2,56.8 313.8,56.5 313.3,56.7 313.0,57.3 312.4,57.0 312.4,56.5 312.9,55.9 313.5,56.1 313.9,55.6 314.6,55.9ZM214.6,54.3 213.9,54.8 214.0,54.9 214.0,55.0 213.0,55.4 212.5,55.3 212.3,54.9 212.7,54.9 212.8,54.9 212.9,54.6 213.7,54.6 214.6,54.3ZM203.7,54.3 204.2,54.6 205.0,54.6 205.8,54.6 205.7,54.8 206.3,54.7 206.2,55.0 204.7,55.1 204.7,54.9 203.5,54.7 203.7,54.3ZM195.5,51.8 195.2,52.6 195.3,52.9 195.1,53.4 194.3,53.0 193.8,52.9 192.4,52.4 192.6,51.9 193.7,52.0 194.8,51.9 195.5,51.8ZM189.2,48.8 189.8,49.5 189.7,50.8 189.2,50.8 188.8,51.1 188.4,50.8 188.4,49.6 188.2,49.0 188.7,49.1 189.2,48.8ZM321.0,52.9 320.6,53.7 320.8,54.2 320.3,54.9 319.0,55.3 317.2,55.4 315.8,56.5 315.1,56.2 315.1,55.4 313.3,55.6 312.2,56.1 311.0,56.1 312.0,56.9 311.3,58.5 310.7,59.0 310.2,58.6 310.4,57.7 309.8,57.4 309.4,56.7 310.4,56.4 310.9,55.8 311.9,55.3 312.6,54.6 314.6,54.3 315.7,54.5 316.7,52.7 317.4,53.2 318.9,52.2 319.4,51.8 320.1,50.6 319.9,49.4 320.3,48.8 321.4,48.6 321.9,50.0 321.9,50.8 321.0,51.8 321.0,52.9ZM189.6,47.8 189.2,48.6 188.8,48.4 188.5,47.7 188.7,47.4 189.4,47.0 189.6,47.8ZM323.9,45.8 324.6,46.0 325.3,45.6 325.5,46.7 324.1,47.0 323.2,48.0 321.6,47.3 321.1,48.4 320.0,48.4 319.8,47.4 320.3,46.7 321.4,46.6 321.7,45.2 322.0,44.4 323.1,45.5 323.9,45.8ZM116.3,43.4 117.1,43.6 118.0,43.6 117.5,44.0 117.1,44.0 115.9,43.6 115.6,43.3 116.0,43.0 116.3,43.4ZM118.2,40.9 117.7,40.9 116.4,40.6 115.5,40.1 115.8,40.0 117.1,40.3 118.2,40.7 118.2,40.9ZM56.5,41.5 56.0,41.6 54.3,41.2 54.0,40.8 53.1,40.5 53.0,40.2 51.9,40.0 51.6,39.5 51.6,39.2 52.7,39.4 53.3,39.6 54.2,39.7 54.6,40.0 55.1,40.5 56.1,40.9 56.5,41.5ZM123.9,39.3 123.2,40.2 123.9,39.8 124.5,40.1 124.2,40.4 125.1,40.7 125.5,40.4 126.5,40.8 126.2,41.5 126.9,41.3 127.0,41.8 127.4,42.5 126.9,43.3 126.5,43.4 125.8,43.2 126.0,42.4 125.8,42.2 124.6,43.1 124.0,43.1 124.7,42.6 123.7,42.4 122.7,42.4 120.7,42.4 120.6,42.1 121.2,41.7 120.8,41.5 121.6,40.9 122.6,39.3 123.3,38.7 124.1,38.4 124.6,38.4 124.4,38.7 123.9,39.3ZM47.3,36.0 47.3,36.0 47.3,36.0 47.3,36.0 48.3,35.9 48.0,37.0 48.8,37.8 48.4,37.8 47.8,37.4 47.5,36.9 46.9,36.6 46.8,36.1 46.8,35.8 47.3,36.0ZM323.6,39.3 324.7,41.0 323.2,40.7 322.6,42.1 323.5,43.2 323.5,43.9 322.7,43.3 322.1,44.0 321.9,43.2 322.0,42.2 321.9,41.1 322.1,40.4 322.2,39.0 321.6,38.1 321.7,36.7 322.6,36.2 322.2,35.8 322.7,35.6 322.9,36.3 323.3,37.3 323.2,38.2 323.6,39.3ZM173.2,37.7 171.4,38.3 170.0,38.2 170.8,37.1 170.3,36.1 171.7,35.3 172.4,34.9 173.3,34.8 174.3,35.4 173.8,36.1 174.0,36.8 173.2,37.7ZM192.7,34.4 192.1,35.2 191.0,34.6 190.9,34.2 192.4,33.9 192.7,34.4ZM27.0,32.9 26.0,33.3 25.5,33.0 25.3,32.5 26.2,32.2 26.8,32.0 27.4,32.1 27.9,32.4 27.0,32.9ZM177.0,31.4 175.9,32.4 176.9,32.3 178.0,32.3 177.8,33.1 176.9,34.0 177.9,34.1 178.9,35.4 179.6,35.5 180.2,36.7 180.5,37.1 181.7,37.3 181.6,37.9 181.1,38.2 181.4,38.7 180.6,39.2 179.2,39.2 177.5,39.5 177.0,39.3 176.4,39.8 175.5,39.7 174.8,40.0 174.2,39.8 175.7,38.8 176.6,38.6 175.0,38.4 174.7,38.0 175.8,37.7 175.2,37.2 175.4,36.5 176.9,36.6 177.1,36.0 176.4,35.4 175.2,35.2 174.9,34.9 175.3,34.5 175.0,34.2 174.4,34.7 174.4,33.7 173.9,33.2 174.2,32.2 175.0,31.4 175.8,31.4 177.0,31.4ZM14.4,30.1 13.8,30.2 13.2,30.1 12.5,29.8 13.5,29.6 14.3,29.7 14.4,30.1ZM100.7,27.8 100.3,28.4 99.9,28.3 99.6,28.0 99.7,27.9 100.1,27.6 100.5,27.6 100.7,27.8ZM98.1,27.3 96.9,27.8 96.2,27.8 96.0,27.5 96.7,27.1 98.1,27.1 98.1,27.3ZM8.3,26.2 8.9,26.4 9.5,26.3 10.3,26.6 11.3,26.7 11.2,26.8 10.5,27.0 9.7,26.8 9.3,26.6 8.4,26.7 8.2,26.6 8.3,26.2ZM94.8,24.3 95.0,24.8 95.5,24.6 96.1,24.9 97.2,25.2 98.4,25.5 98.4,26.0 99.2,25.9 99.9,26.3 99.0,26.6 97.5,26.3 96.9,25.9 95.9,26.4 94.5,26.9 94.1,26.4 92.8,26.5 93.6,26.0 93.8,25.2 94.1,24.3 94.8,24.3ZM165.5,23.5 165.3,24.2 166.4,24.9 165.1,25.6 162.2,26.3 161.3,26.5 160.0,26.4 157.2,26.0 158.2,25.6 156.0,25.1 157.8,24.9 157.8,24.6 155.7,24.4 156.3,23.7 157.9,23.6 159.4,24.3 160.9,23.7 162.2,24.0 163.8,23.5 165.5,23.5ZM104.1,22.9 103.0,22.9 102.8,22.4 103.2,21.9 104.1,21.7 104.9,22.0 104.9,22.4 104.8,22.6 104.1,22.9ZM5.0,23.4 5.7,23.7 5.4,22.9 8.1,23.1 10.1,24.0 9.1,24.5 7.5,24.6 7.4,25.5 7.0,25.7 6.1,25.7 5.3,25.4 4.0,25.1 3.8,24.6 2.8,24.5 1.6,24.6 1.1,24.3 1.3,23.9 0.1,24.1 0.6,24.6 0.0,25.0 0.0,21.0 2.4,21.8 5.1,22.8 5.0,23.4ZM84.4,20.9 83.7,21.2 82.4,20.9 81.6,21.0 80.2,20.6 81.1,20.3 81.8,19.9 82.8,20.1 83.4,20.3 83.7,20.5 84.4,20.9ZM360.0,19.2 358.9,19.2 358.7,18.9 360.0,18.5 360.0,19.2ZM1.3,19.1 0.0,19.2 0.0,18.5 0.1,18.4 1.0,18.4 2.4,18.7 2.3,18.9 1.3,19.1ZM89.5,20.5 89.4,21.5 90.8,20.7 92.0,21.4 91.7,22.1 92.6,22.8 93.7,22.1 94.4,21.2 94.5,20.1 95.9,20.2 97.4,20.3 98.7,20.8 98.8,21.3 98.0,21.9 98.7,22.4 98.6,22.9 96.7,23.6 95.3,23.7 94.2,23.4 93.9,23.9 93.0,24.8 92.7,25.2 91.5,25.9 90.1,26.0 89.3,26.4 89.2,27.0 88.1,27.2 86.8,28.0 85.8,29.1 85.4,29.9 85.3,31.1 86.8,31.2 87.2,32.2 87.7,32.9 89.1,32.7 91.0,33.1 92.0,33.5 92.7,34.0 93.9,34.3 95.0,34.7 96.6,34.8 97.7,34.9 97.6,35.7 97.9,36.7 98.6,37.8 100.1,38.8 100.9,38.5 101.4,37.4 100.9,35.9 100.2,35.3 101.8,34.9 102.9,34.2 103.5,33.5 103.4,32.8 102.7,31.9 101.5,31.2 102.7,30.1 102.2,29.2 101.9,27.7 102.6,27.4 104.3,27.7 105.3,27.8 106.2,27.6 107.1,27.9 108.3,28.5 108.6,28.9 110.4,28.9 110.4,29.8 110.7,31.0 111.6,31.2 112.4,31.8 113.8,31.2 114.8,30.1 115.4,29.7 116.2,30.6 117.5,31.8 118.6,33.0 118.2,33.7 119.5,34.2 120.4,34.8 122.0,35.1 122.7,35.4 123.1,36.2 123.8,36.4 124.2,36.7 124.3,37.9 123.6,38.2 122.9,38.6 121.2,38.9 120.0,39.8 118.3,39.9 116.1,39.7 114.6,39.7 113.6,39.8 112.8,40.5 111.5,40.9 110.0,42.3 108.9,43.2 109.7,43.0 111.3,41.7 113.4,40.9 114.9,40.8 115.8,41.3 114.9,41.9 115.2,43.0 115.5,43.8 116.8,44.3 118.5,44.1 119.5,43.0 119.6,43.7 120.2,44.1 119.0,44.7 116.7,45.3 115.8,45.7 114.6,46.5 113.9,46.4 113.8,45.5 115.6,44.7 114.0,44.7 112.9,44.9 113.0,45.2 112.0,45.7 110.9,46.0 109.9,46.3 109.3,47.0 109.2,47.1 109.2,47.7 109.5,48.2 109.9,48.2 109.8,47.9 110.1,48.1 110.0,48.4 109.4,48.5 108.9,48.5 108.1,48.7 107.7,48.7 107.1,48.8 106.3,49.1 107.8,48.9 108.1,49.1 106.7,49.4 106.0,49.4 106.0,49.2 105.7,49.5 106.0,49.6 105.8,50.3 105.1,51.1 105.0,50.8 104.8,50.8 104.5,50.5 104.7,51.0 104.9,51.2 104.9,51.6 104.6,52.0 104.1,52.8 104.0,52.7 104.3,52.1 103.8,51.7 103.7,50.8 103.5,51.3 103.7,51.9 103.0,51.8 103.7,52.1 103.7,53.0 104.0,53.1 104.1,53.4 104.3,54.4 103.6,55.2 102.6,55.5 101.9,56.1 101.4,56.1 100.9,56.5 100.8,56.8 99.7,57.5 99.1,58.0 98.7,58.6 98.5,59.3 98.7,60.0 99.0,60.8 99.5,61.5 99.5,62.0 99.9,63.1 99.9,63.8 99.9,64.2 99.6,64.8 99.3,64.9 98.8,64.8 98.7,64.4 98.3,64.1 97.8,63.3 97.3,62.5 97.1,62.1 97.3,61.4 97.1,60.9 96.3,60.1 95.9,59.9 94.9,60.4 94.7,60.3 94.2,59.8 93.6,59.6 92.5,59.7 91.6,59.6 90.8,59.7 90.4,59.8 90.6,60.1 90.6,60.5 90.8,60.7 90.6,60.8 90.2,60.7 89.8,60.9 89.1,60.9 88.4,60.3 87.5,60.4 86.8,60.2 86.2,60.3 85.3,60.5 84.4,61.3 83.4,61.7 82.9,62.2 82.6,62.6 82.6,63.3 82.7,63.8 82.9,64.1 82.9,64.1 82.9,64.1 82.5,65.0 82.3,65.7 82.2,67.1 82.1,67.6 82.3,68.1 82.6,68.6 82.8,69.4 83.5,70.1 83.7,70.7 84.1,71.2 85.2,71.4 85.6,71.9 86.5,71.6 87.2,71.5 88.0,71.3 88.6,71.1 89.2,70.7 89.5,70.1 89.5,69.3 89.7,69.0 90.4,68.7 91.5,68.5 92.3,68.5 92.9,68.5 93.2,68.7 93.2,69.2 92.6,69.7 92.4,70.4 92.6,70.5 92.4,71.0 92.2,71.7 91.9,71.5 91.7,71.5 91.7,71.6 91.9,71.7 91.9,71.9 91.7,72.4 91.8,72.5 91.7,72.9 91.8,73.0 91.6,73.5 91.4,73.7 91.3,73.8 91.1,74.1 91.4,74.3 91.5,74.1 91.8,74.3 91.9,74.3 92.1,74.1 92.4,74.1 92.5,74.2 92.6,74.2 93.1,74.2 93.6,74.2 93.9,74.1 94.0,74.0 94.3,74.0 94.6,74.1 94.8,74.1 95.0,74.0 95.5,74.1 95.6,74.2 95.9,74.4 96.2,74.6 96.6,74.7 96.9,75.0 96.8,75.1 96.7,75.3 96.8,75.7 96.6,76.0 96.5,76.4 96.4,76.9 96.5,77.1 96.5,77.6 96.4,77.7 96.3,78.1 96.3,78.4 96.1,78.6 96.2,78.9 96.3,79.1 96.6,79.6 97.0,80.0 97.5,80.4 97.8,80.8 97.8,81.0 98.2,81.0 98.3,81.0 98.6,81.2 99.1,81.1 99.5,80.9 100.1,80.7 100.4,80.4 101.0,80.4 100.9,80.5 101.5,80.6 101.9,80.8 102.3,81.1 102.6,81.3 103.2,81.4 103.9,80.7 104.3,80.6 104.3,80.2 104.5,79.4 105.1,78.9 105.7,78.9 105.8,78.7 106.6,78.8 107.4,78.3 107.8,78.0 108.2,77.6 108.6,77.6 108.9,77.9 108.7,78.2 108.6,78.5 108.1,78.6 108.4,79.0 108.4,79.6 107.9,80.1 108.3,80.9 108.7,80.9 109.0,80.1 108.6,79.8 108.6,79.0 109.8,78.6 109.7,78.2 110.1,77.8 110.4,78.5 111.1,78.6 111.8,79.1 111.8,79.4 112.7,79.5 113.8,79.4 114.3,79.8 115.1,79.9 115.7,79.6 115.7,79.4 116.9,79.3 118.1,79.3 117.3,79.6 117.6,80.1 118.4,80.1 119.2,80.6 119.3,81.4 119.8,81.4 120.2,81.6 120.9,82.0 121.5,82.7 121.5,83.2 121.9,83.2 122.5,83.7 122.9,84.0 124.1,84.2 124.2,84.0 125.0,84.0 126.0,84.2 126.4,84.4 127.1,84.6 128.2,85.4 128.3,85.8 128.7,85.8 128.9,86.3 129.5,88.1 130.0,88.3 130.1,89.0 129.3,89.8 129.6,90.1 131.4,90.2 131.4,91.2 132.2,90.6 133.4,90.9 135.1,91.6 135.6,92.1 135.4,92.7 136.6,92.4 138.5,92.9 140.0,92.9 141.5,93.7 142.8,94.8 143.5,95.1 144.4,95.1 144.8,95.5 145.1,96.7 145.3,97.3 144.9,99.0 144.4,99.6 143.0,101.0 142.3,102.2 141.6,103.0 141.3,103.1 141.0,103.8 141.1,105.7 140.8,107.2 140.7,107.9 140.4,108.3 140.2,109.6 139.2,110.9 139.1,111.9 138.2,112.4 138.0,113.0 136.9,113.0 135.4,113.4 134.6,113.8 133.5,114.1 132.4,114.9 131.5,115.9 131.4,116.6 131.5,117.2 131.3,118.2 131.1,118.7 130.4,119.2 129.3,121.0 128.4,121.8 127.7,122.2 127.3,123.2 126.6,123.8 126.2,124.4 125.1,125.0 124.3,124.8 123.8,124.9 122.9,124.4 122.2,124.5 121.6,123.9 121.5,124.4 122.8,125.3 122.6,126.0 123.3,126.4 123.2,126.9 122.3,128.2 120.8,128.7 118.8,128.9 117.7,128.8 117.9,129.4 117.7,130.2 117.9,130.7 117.3,131.0 116.2,131.2 115.3,130.8 114.9,131.1 115.0,132.1 115.7,132.4 116.2,132.0 116.5,132.6 115.6,132.9 114.8,133.5 114.7,134.5 114.4,135.0 113.5,135.0 112.7,135.6 112.4,136.3 113.4,137.0 114.4,137.2 114.0,138.1 112.8,138.7 112.2,139.9 111.3,140.3 110.9,140.7 111.2,141.8 111.8,142.3 111.4,142.3 110.5,142.3 110.1,142.5 109.2,142.9 109.0,143.8 108.6,143.9 107.4,143.5 106.3,142.8 105.1,142.3 104.7,141.6 105.0,141.0 104.5,140.4 104.4,138.7 104.8,137.7 105.9,136.9 104.4,136.6 105.3,135.8 105.6,134.1 106.8,134.5 107.3,132.4 106.6,132.1 106.3,133.4 105.7,133.2 106.0,131.8 106.3,129.9 106.8,129.3 106.5,128.3 106.4,127.2 106.8,127.1 107.4,125.5 108.1,123.9 108.6,122.4 108.3,120.9 108.6,120.1 108.5,118.9 109.1,117.6 109.3,115.7 109.6,113.6 109.9,111.4 109.8,109.8 109.6,108.3 108.6,107.8 108.5,107.4 106.6,106.4 104.8,105.3 104.0,104.6 103.6,103.8 103.7,103.5 102.9,102.2 101.9,100.4 101.0,98.4 100.6,97.9 100.2,97.2 99.5,96.5 98.8,96.1 99.1,95.7 98.6,94.7 98.9,94.0 99.7,93.4 100.2,92.7 100.0,92.2 99.6,92.7 99.0,92.2 99.2,92.0 99.1,91.1 99.4,90.9 99.6,90.3 100.0,89.6 99.9,89.2 100.5,89.0 101.1,88.6 101.0,88.3 101.4,88.2 101.3,87.7 101.6,87.4 102.1,87.3 102.5,86.7 102.9,86.2 102.5,85.9 102.7,85.3 102.5,84.4 102.7,84.2 102.5,83.3 102.1,82.8 101.8,82.5 101.6,81.9 101.8,81.7 101.6,81.6 101.4,81.3 100.9,81.0 100.4,81.1 100.2,81.4 99.8,81.7 99.6,81.7 99.5,81.9 100.0,82.5 99.7,82.6 99.6,82.7 99.1,82.8 98.9,82.2 98.8,82.4 98.5,82.3 98.3,81.9 97.9,81.8 97.6,81.7 97.2,81.7 97.1,81.9 97.0,81.8 96.5,81.6 96.3,81.3 96.4,81.2 96.4,80.9 96.1,80.7 95.7,80.5 95.4,80.4 95.3,80.1 95.0,79.9 95.1,80.2 94.9,80.4 94.7,80.2 94.3,80.1 94.2,79.9 94.2,79.6 94.3,79.2 94.1,79.1 94.3,78.9 93.9,78.6 93.5,78.2 93.3,77.9 92.8,77.5 92.3,77.1 92.4,76.9 92.6,77.1 92.7,77.0 92.5,76.7 92.2,76.6 92.1,76.9 91.5,76.8 91.2,76.7 90.7,76.5 90.2,76.5 89.9,76.3 89.4,76.1 88.8,76.1 88.3,75.9 87.8,75.5 86.6,74.4 86.1,74.1 85.3,73.8 84.7,73.9 83.9,74.2 83.4,74.3 82.7,74.1 82.0,73.9 81.1,73.4 80.3,73.3 79.2,72.8 78.3,72.4 78.1,72.1 77.5,72.0 76.5,71.7 76.1,71.3 75.0,70.7 74.5,70.1 74.3,69.6 74.6,69.5 74.5,69.2 74.7,68.9 74.7,68.6 74.4,68.1 74.3,67.7 74.0,67.2 73.1,66.2 72.1,65.5 71.6,64.8 70.7,64.4 70.6,64.2 70.7,63.6 70.2,63.3 69.6,62.8 69.4,62.1 68.8,62.1 68.2,61.5 67.8,61.0 67.7,60.7 67.2,60.0 66.8,59.2 66.9,58.8 66.1,58.4 65.8,58.5 65.2,58.2 65.1,58.6 65.2,59.1 65.3,59.8 65.7,60.2 66.4,60.9 66.6,61.2 66.7,61.2 66.9,61.6 67.0,61.6 67.2,62.2 67.5,62.5 67.8,62.8 68.4,63.3 68.7,64.3 69.0,64.7 69.3,65.2 69.3,65.7 69.8,65.7 70.2,66.2 70.6,66.6 70.6,66.8 70.1,67.2 70.0,67.2 69.7,66.6 69.1,66.0 68.3,65.5 67.8,65.3 67.9,64.5 67.7,64.0 67.2,63.7 66.5,63.2 66.4,63.4 66.2,63.1 65.5,62.9 64.9,62.3 65.0,62.2 65.4,62.3 65.8,61.9 65.8,61.4 65.1,60.7 64.5,60.4 64.1,59.8 63.7,59.2 63.3,58.4 62.9,57.5 62.7,57.0 62.1,56.4 61.6,56.3 61.5,56.0 60.9,55.9 60.6,55.7 59.6,55.6 59.4,55.4 59.3,54.8 58.3,53.8 57.5,52.4 57.5,52.2 57.0,51.9 56.3,51.0 56.1,50.2 55.6,49.7 55.8,48.9 55.8,48.0 55.5,47.2 55.9,46.3 56.1,44.5 55.9,43.1 55.6,42.3 55.3,41.8 55.4,41.6 56.9,42.0 57.4,42.9 57.7,42.6 57.5,41.8 57.2,41.0 57.0,41.0 55.1,40.0 54.4,39.6 52.6,39.2 52.0,38.3 52.1,37.7 50.9,37.2 50.7,36.4 49.5,35.7 49.5,35.2 48.9,34.8 48.0,34.5 47.8,33.6 46.5,32.8 45.9,31.9 45.0,31.8 43.4,31.8 42.2,31.5 40.1,30.5 39.2,30.3 37.4,29.9 36.0,30.0 34.1,29.5 32.9,29.1 31.8,29.3 32.0,30.0 31.4,30.1 30.3,30.3 29.4,30.6 28.3,30.8 28.1,30.3 28.6,29.3 29.7,29.0 29.4,28.7 28.1,29.3 27.4,29.9 26.0,30.6 26.7,31.1 25.8,31.9 24.7,32.3 23.7,32.6 23.4,33.0 21.9,33.5 21.6,34.0 20.4,34.4 19.7,34.4 18.8,34.6 17.8,35.0 16.9,35.3 15.2,35.6 15.1,35.4 16.2,35.0 17.1,34.7 18.2,34.1 19.4,34.0 19.9,33.6 21.3,33.0 21.5,32.8 22.3,32.4 22.4,31.7 23.0,31.1 21.8,31.4 21.5,31.2 20.9,31.6 20.3,31.1 20.0,31.4 19.6,30.9 18.6,31.3 18.0,31.3 17.9,30.7 18.1,30.4 17.5,30.0 16.2,30.2 15.3,29.7 14.7,29.5 14.6,28.9 13.9,28.5 14.3,27.9 15.1,27.4 15.4,26.9 16.2,26.8 16.9,26.9 17.7,26.5 18.5,26.5 19.2,26.2 19.0,25.8 18.5,25.6 19.2,25.2 18.6,25.2 17.5,25.4 17.2,25.7 16.5,25.4 15.0,25.6 13.6,25.3 13.2,24.9 11.9,24.3 13.3,23.9 15.5,23.4 16.3,23.4 16.2,23.9 18.3,23.9 17.5,23.3 16.3,22.9 15.6,22.4 14.6,22.0 13.2,21.6 13.8,21.1 15.6,21.1 16.8,20.6 17.1,20.1 18.1,19.7 19.1,19.6 21.0,19.1 21.9,19.2 23.4,18.6 24.9,18.9 25.7,19.3 26.1,19.1 27.8,19.2 27.7,19.4 29.3,19.6 30.3,19.5 32.4,19.8 34.3,19.9 35.1,20.0 36.4,19.8 37.9,20.1 39.0,20.3 40.9,20.5 42.5,21.0 43.5,21.1 44.4,20.7 45.6,20.4 47.1,20.5 48.6,20.1 50.2,19.8 50.9,20.2 51.6,20.0 51.9,19.5 52.6,19.6 54.2,20.5 55.6,19.8 55.7,20.6 56.9,20.4 57.3,20.1 58.5,20.2 60.1,20.6 62.4,21.0 63.8,21.2 64.8,21.1 66.1,21.6 64.7,22.1 66.5,22.3 69.2,22.2 70.1,22.0 71.1,22.6 72.2,22.1 71.2,21.7 71.8,21.3 73.0,21.3 73.8,21.2 74.7,21.4 75.7,22.0 76.8,21.9 78.5,22.4 80.1,22.2 81.6,22.2 81.4,21.6 82.3,21.4 83.9,21.8 83.9,22.7 84.5,21.9 85.3,21.9 85.8,20.9 84.7,20.3 83.5,19.9 83.6,18.8 84.8,18.1 86.1,18.2 87.1,18.7 88.5,19.8 87.6,20.3 89.5,20.5ZM65.8,16.9 65.3,17.3 67.6,17.0 68.9,17.5 70.1,17.0 71.0,17.4 71.8,18.3 72.3,17.9 71.6,16.9 72.5,16.8 73.5,16.9 74.6,17.3 75.2,18.3 75.5,19.0 77.2,19.5 79.0,20.0 78.9,20.4 77.3,20.5 77.9,20.9 77.6,21.2 75.8,21.1 74.0,20.8 72.9,20.9 71.0,21.2 68.0,21.4 66.7,21.5 66.1,21.0 64.8,20.7 63.9,20.8 62.7,20.0 63.3,19.9 64.9,19.8 66.3,19.8 67.6,19.6 65.7,19.4 63.5,19.5 62.1,19.5 61.6,19.1 63.9,18.7 62.3,18.7 60.6,18.4 61.4,17.7 62.1,17.3 64.8,16.7 65.8,16.9ZM75.5,16.6 74.6,17.2 73.1,16.5 73.4,16.4 74.7,16.4 75.5,16.6ZM103.7,16.9 103.7,17.2 102.7,17.1 101.6,17.1 100.5,17.3 100.2,17.2 99.1,16.7 99.2,16.3 99.6,16.2 101.9,16.3 103.7,16.9ZM93.4,16.8 94.2,17.5 95.1,16.7 97.7,16.2 99.4,17.3 99.3,17.9 101.2,17.6 102.2,17.3 104.4,17.8 105.8,18.2 105.9,18.7 107.8,18.4 108.8,19.1 111.2,19.5 112.1,19.9 113.0,20.8 111.2,21.3 113.6,21.9 115.1,22.2 116.6,23.1 118.1,23.1 117.8,23.8 116.1,25.0 114.9,24.6 113.3,23.6 112.0,23.7 111.9,24.3 112.9,24.9 114.3,25.4 114.7,25.6 115.3,26.6 115.0,27.3 113.7,27.1 111.2,26.3 112.6,27.1 113.7,27.7 113.8,28.1 111.1,27.7 109.0,27.1 107.8,26.6 108.1,26.3 106.6,25.8 105.2,25.3 105.2,25.6 102.3,25.8 101.4,25.4 102.1,24.7 104.0,24.7 106.0,24.5 105.7,24.2 106.1,23.7 107.3,22.7 107.1,22.3 106.7,21.9 105.2,21.4 103.1,21.1 103.8,20.9 102.7,20.2 101.8,20.2 101.0,19.8 100.5,20.1 98.7,20.3 95.1,20.0 92.9,19.7 91.3,19.6 90.5,19.2 91.5,18.8 90.1,18.8 89.8,17.8 90.6,16.9 91.6,16.5 94.2,16.2 93.4,16.8ZM79.6,16.2 80.8,16.4 82.6,16.2 82.9,16.5 81.9,17.0 83.5,17.4 83.3,18.3 81.6,18.7 80.7,18.6 80.0,18.3 77.5,17.5 77.5,17.2 79.6,17.3 78.5,16.6 79.6,16.2ZM323.6,16.8 322.1,16.8 320.0,16.7 319.9,16.6 320.8,16.2 322.1,16.1 323.5,16.5 323.6,16.8ZM86.8,17.2 85.7,18.0 84.6,17.9 84.0,17.1 84.0,16.6 84.5,16.1 85.5,15.9 87.6,15.9 89.5,16.1 88.0,17.0 86.8,17.2ZM59.5,18.6 56.9,19.1 56.4,18.7 54.1,18.1 54.4,17.8 55.2,17.0 56.1,16.3 55.1,15.7 58.5,15.6 59.9,15.8 62.4,15.8 63.4,16.1 64.5,16.5 63.2,16.8 60.8,17.5 59.5,18.2 59.5,18.6ZM330.7,14.9 329.6,15.3 328.0,15.2 326.1,14.8 326.4,14.5 328.2,14.7 330.7,14.9ZM86.4,15.0 85.8,15.4 84.4,15.3 83.2,15.1 83.7,14.6 85.1,14.4 86.0,14.7 86.4,15.0ZM325.1,14.4 324.3,15.2 320.6,15.2 319.0,15.4 317.0,14.7 317.5,14.1 318.8,13.9 321.5,13.9 325.1,14.4ZM81.5,13.3 82.3,13.7 82.3,14.3 81.8,15.0 80.2,15.1 79.1,14.9 79.1,14.4 77.5,14.4 77.4,13.7 78.5,13.7 80.0,13.4 81.4,13.4 81.5,13.3ZM71.8,13.8 72.2,14.2 73.1,14.0 74.1,14.0 74.3,14.5 73.7,15.0 70.3,15.2 67.8,15.6 66.3,15.6 66.1,15.3 68.2,14.8 63.7,15.0 62.3,14.8 63.7,13.8 64.6,13.5 67.4,13.9 69.2,14.5 70.9,14.5 69.5,13.6 70.4,13.2 71.5,13.3 71.8,13.8ZM237.5,19.3 236.9,19.4 233.7,19.2 233.4,18.8 231.6,18.5 231.5,18.0 232.5,17.8 232.4,17.2 234.4,16.4 233.5,16.3 235.9,15.4 235.6,14.9 237.9,14.4 241.2,13.7 244.5,13.6 246.2,13.2 248.2,13.1 248.9,13.5 248.2,13.8 244.6,14.3 241.6,14.7 238.5,15.7 237.0,16.7 235.4,17.6 235.6,18.5 237.5,19.3ZM85.3,12.9 86.4,13.2 88.4,13.2 89.3,13.6 89.0,13.9 90.2,14.2 90.8,14.4 92.2,14.4 93.6,14.5 95.2,14.3 97.2,14.2 98.9,14.3 99.9,14.7 100.2,15.1 99.5,15.3 98.1,15.6 96.8,15.4 93.9,15.6 91.8,15.6 90.2,15.5 87.6,15.2 87.2,14.6 87.1,14.1 86.1,13.7 84.0,13.6 82.9,13.2 83.3,12.8 85.3,12.9ZM63.8,12.4 63.7,13.1 62.9,13.5 62.0,13.5 60.1,13.9 58.5,14.1 57.1,13.9 57.1,13.9 58.8,13.1 60.9,12.5 62.4,12.5 63.8,12.4ZM287.0,13.0 287.2,13.5 288.2,13.3 291.1,13.3 293.3,13.8 294.1,14.2 293.9,14.7 292.8,15.0 290.2,15.5 289.4,15.8 290.6,16.0 292.1,16.2 293.0,16.0 293.5,16.7 294.0,16.4 295.6,16.2 298.8,16.4 299.0,16.9 303.2,17.0 303.3,16.3 305.4,16.4 307.0,16.4 308.6,17.0 309.1,17.6 308.5,18.0 309.7,18.8 311.3,19.2 312.3,18.2 313.9,18.6 315.6,18.3 317.5,18.7 318.2,18.4 319.9,18.5 319.1,17.6 320.5,17.2 329.5,17.8 330.4,18.4 333.0,19.2 337.0,19.0 339.0,19.1 339.8,19.5 339.7,20.3 340.9,20.6 342.3,20.4 344.1,20.3 345.9,20.5 347.8,20.4 349.6,21.3 350.8,21.0 350.0,20.3 350.5,19.9 353.6,20.2 355.7,20.1 358.6,20.6 360.0,21.0 360.0,25.0 360.0,25.0 358.7,25.5 357.4,25.4 358.3,25.9 358.9,26.7 359.4,27.0 359.5,27.4 359.2,27.7 357.4,27.5 354.6,28.2 353.7,28.3 352.2,29.0 350.7,29.7 350.3,30.1 348.9,29.4 346.3,30.2 345.8,29.8 344.9,30.3 343.5,30.1 343.2,30.8 342.0,31.8 342.1,32.2 343.2,32.4 343.1,33.8 342.1,33.9 341.7,34.7 342.1,35.1 340.4,35.7 340.0,36.8 338.5,37.0 338.2,38.1 336.8,39.0 336.4,38.3 336.0,36.8 335.4,34.6 335.9,33.2 336.8,32.6 336.8,32.2 338.4,31.9 340.2,30.7 341.9,29.7 343.7,28.9 344.5,27.4 343.3,27.5 342.7,28.4 340.1,29.5 339.3,28.2 336.7,28.6 334.2,30.2 335.0,30.9 332.8,31.1 331.3,31.2 331.3,30.5 329.8,30.3 328.5,30.8 325.5,30.7 322.2,31.0 319.0,32.9 315.1,35.3 316.7,35.4 317.2,36.0 318.2,36.2 318.8,35.7 319.9,35.8 321.3,36.9 321.4,37.8 320.6,38.8 320.5,40.0 320.1,41.6 318.6,43.0 318.2,43.7 316.9,44.9 315.5,46.0 314.9,46.6 313.5,47.2 312.9,47.2 312.3,46.7 310.9,47.4 310.8,47.8 310.4,47.7 310.0,48.1 309.7,48.4 309.7,49.1 309.2,49.3 309.0,49.5 308.6,49.8 308.0,50.0 307.5,50.2 307.5,50.7 307.4,50.8 307.8,50.9 308.3,51.4 309.2,52.6 309.5,53.2 309.5,54.4 309.1,54.9 308.2,55.1 307.4,55.5 306.5,55.6 306.4,55.1 306.6,54.3 306.1,53.3 306.9,53.1 306.2,52.3 305.7,52.1 305.6,52.2 305.3,52.3 305.2,52.1 305.0,52.1 304.7,51.9 305.0,51.5 305.2,51.3 305.1,51.2 305.4,50.6 305.3,50.4 304.7,50.3 304.3,50.1 302.9,50.4 302.1,50.8 301.1,51.1 301.6,50.6 301.4,50.2 302.2,49.6 301.6,49.1 300.8,49.4 299.6,50.1 299.0,50.7 298.0,50.8 297.5,51.3 298.1,51.9 298.9,52.1 298.9,52.6 299.7,52.8 300.8,52.1 301.7,52.5 302.4,52.5 302.5,53.1 301.1,53.3 300.6,53.9 299.7,54.4 299.2,55.1 300.2,55.6 300.6,56.6 301.2,57.5 301.9,58.3 301.9,59.1 301.3,59.3 301.5,59.9 302.1,60.2 301.9,61.0 301.7,61.8 301.1,61.9 300.4,62.9 299.6,64.3 298.7,65.5 297.3,66.4 295.9,67.2 294.8,67.3 294.2,67.8 293.8,67.5 293.2,67.9 291.8,68.4 290.8,68.6 290.4,69.7 289.9,69.7 289.6,69.0 289.9,68.6 288.5,68.3 288.1,68.4 286.7,69.3 285.9,70.2 285.7,70.9 286.4,72.0 287.4,73.3 288.3,73.9 288.9,74.7 289.3,76.6 289.2,78.3 288.4,79.0 287.2,79.6 286.4,80.5 285.2,81.4 284.8,80.8 285.1,80.1 284.3,79.5 283.5,79.4 283.1,78.8 282.6,77.8 281.7,77.4 280.8,77.4 281.0,76.6 280.1,76.6 280.0,77.7 279.5,79.2 279.2,80.0 279.2,80.8 279.9,80.8 280.3,81.7 280.5,82.6 281.0,83.1 281.6,83.3 282.1,83.8 282.4,83.9 283.0,84.5 283.4,85.1 283.4,85.8 283.3,86.3 283.4,86.6 283.5,87.2 283.9,87.5 284.2,88.4 284.2,88.7 283.5,88.8 282.6,88.0 281.4,87.2 281.3,86.7 280.7,86.1 280.6,85.2 280.2,84.7 280.3,84.0 280.1,83.5 279.7,83.2 279.5,82.7 279.0,82.1 278.5,81.6 278.3,82.2 278.2,81.6 278.3,81.0 278.6,80.1 278.5,79.3 278.8,78.6 278.4,78.0 278.5,76.9 278.1,76.4 277.8,75.2 277.6,73.9 277.2,73.1 276.5,73.6 275.4,74.3 274.8,74.2 274.2,74.0 274.5,72.7 274.3,71.8 273.5,70.6 273.7,70.3 273.1,70.1 272.4,69.3 272.1,68.8 272.0,68.3 271.8,67.8 271.4,67.2 270.5,67.2 270.6,67.6 270.3,68.2 269.8,68.0 269.7,68.1 269.4,68.0 269.0,67.9 268.9,68.3 268.2,68.3 267.0,68.5 267.0,69.3 266.5,69.8 265.1,70.5 263.9,71.7 263.2,72.3 262.2,73.0 262.2,73.4 261.7,73.7 260.8,74.0 260.3,74.1 260.0,74.9 260.2,76.2 260.3,77.0 259.9,77.9 259.9,79.6 259.3,79.7 258.9,80.5 259.2,80.8 258.3,81.1 257.9,81.7 257.5,82.0 256.6,81.1 256.1,79.7 255.7,78.7 255.4,78.2 254.9,77.3 254.6,76.0 254.4,75.4 253.5,74.0 253.1,72.1 252.8,70.8 252.8,69.6 252.6,68.6 251.2,69.2 250.5,69.1 249.2,67.9 249.6,67.5 249.3,67.2 248.2,66.3 247.4,66.1 247.1,65.3 246.4,64.6 244.5,64.8 242.9,64.8 241.5,64.9 239.6,64.6 238.5,64.4 237.4,64.3 237.0,63.0 236.5,62.9 235.7,63.0 234.7,63.5 233.5,63.2 232.5,62.4 231.5,62.1 230.9,61.2 230.1,59.9 229.6,60.0 228.9,59.7 228.6,60.1 228.0,60.0 228.2,60.5 228.1,60.7 228.4,61.4 228.8,62.3 229.3,62.5 229.5,62.9 230.2,63.3 230.2,63.7 230.1,64.1 230.2,64.4 230.5,64.7 230.7,65.0 230.8,65.2 230.7,64.5 231.0,64.0 231.3,63.9 231.6,64.2 231.6,64.8 231.4,65.4 231.6,65.8 231.8,65.7 231.8,66.0 232.6,65.8 233.4,65.8 234.0,65.9 234.7,65.2 235.4,64.6 236.1,63.9 236.4,63.6 236.5,63.7 236.4,64.1 236.3,64.3 236.4,65.1 236.8,65.8 237.4,66.1 238.1,66.3 238.7,66.4 239.2,67.0 239.5,67.3 239.8,67.5 239.8,67.7 239.4,68.3 239.3,68.6 238.9,68.9 238.5,69.6 238.0,69.5 237.8,69.8 237.7,70.3 237.8,70.9 237.7,71.1 237.2,71.1 236.6,71.4 236.5,71.9 236.3,72.1 235.7,72.1 235.3,72.4 235.3,72.8 234.8,73.0 234.2,73.0 233.6,73.3 233.1,73.3 232.4,73.6 232.2,74.1 232.2,74.4 231.2,74.8 229.6,75.3 228.7,76.0 228.2,76.1 227.9,76.0 227.4,76.4 226.7,76.6 225.9,76.7 225.6,76.7 225.4,77.0 225.1,77.0 225.0,77.3 224.5,77.3 224.2,77.4 223.5,77.4 223.2,76.8 223.3,76.2 223.1,75.9 222.9,75.2 222.6,74.8 222.8,74.7 222.7,74.3 222.8,74.1 222.8,73.7 222.6,73.2 222.3,72.9 222.3,72.5 221.8,72.2 221.2,71.3 220.9,70.5 220.2,69.8 219.8,69.7 219.1,68.7 219.0,68.0 219.1,67.4 218.5,66.3 218.0,65.9 217.5,65.7 217.2,65.1 217.2,64.9 216.9,64.4 216.6,64.2 216.2,63.4 215.6,62.6 215.1,61.9 214.6,61.9 214.8,61.4 214.8,61.0 215.0,60.6 214.9,60.5 214.6,60.9 214.4,61.7 214.2,62.2 213.9,62.4 213.6,62.0 213.1,61.6 212.4,60.1 212.3,60.2 212.7,61.3 213.3,62.3 214.1,63.9 214.5,64.4 214.8,65.0 215.7,66.1 215.5,66.2 215.5,66.9 216.7,67.8 216.9,68.0 217.2,69.0 217.0,69.2 217.1,70.2 217.5,71.4 217.9,71.6 218.4,72.0 219.0,73.2 219.3,74.1 219.8,74.6 221.2,75.5 221.7,76.1 222.3,76.7 222.6,77.0 223.1,77.3 223.3,77.6 223.3,78.0 222.7,78.3 223.1,78.5 223.5,78.7 223.7,79.1 224.1,79.6 224.6,79.6 225.6,79.3 226.6,79.2 227.5,78.9 228.0,78.8 228.4,78.6 228.9,78.6 229.3,78.6 229.7,78.4 230.3,78.3 230.7,78.0 231.1,78.0 231.1,78.3 231.0,78.8 231.0,79.4 230.8,79.7 230.6,80.8 230.1,81.9 229.5,83.2 228.6,84.7 227.7,85.8 226.6,87.1 225.6,88.0 224.1,88.9 223.1,89.7 222.0,90.9 221.8,91.4 221.6,91.7 220.9,92.1 220.6,92.5 220.3,92.6 220.1,93.3 219.8,93.7 219.6,94.3 219.2,94.7 218.7,95.9 218.8,96.5 219.4,96.8 219.5,97.1 219.2,97.7 219.3,98.0 219.2,98.5 219.5,99.1 219.9,100.1 220.3,100.3 220.5,100.8 220.4,101.8 220.6,102.6 220.6,104.2 220.8,104.7 220.5,105.4 220.1,106.1 219.5,106.7 218.5,107.1 217.4,107.6 216.3,108.7 215.9,108.8 215.2,109.6 214.8,109.8 214.7,110.5 215.2,111.3 215.4,111.8 215.4,112.1 215.6,112.1 215.5,113.1 215.4,113.5 215.6,113.7 215.5,114.1 215.0,114.5 214.2,114.8 213.0,115.4 212.6,115.7 212.7,116.1 212.9,116.2 212.8,116.7 212.6,117.5 212.5,118.3 212.2,118.8 211.5,119.3 211.3,119.4 210.9,119.9 210.6,120.4 210.1,121.1 208.9,122.2 208.2,122.8 207.5,123.2 206.4,123.6 205.9,123.7 205.8,123.9 205.2,123.8 204.7,124.0 203.6,123.8 203.0,123.9 202.6,123.9 201.5,124.3 200.7,124.4 200.1,124.8 199.6,124.8 199.2,124.5 198.9,124.4 198.4,124.0 198.4,124.1 198.2,123.9 198.3,123.3 197.9,122.6 198.2,122.4 198.2,121.7 197.6,120.7 197.1,119.9 197.1,119.9 196.3,118.6 195.6,117.8 195.2,117.1 195.0,116.1 194.7,115.4 194.4,113.9 194.4,112.7 194.3,112.1 193.9,111.7 193.4,110.9 192.8,109.7 192.6,109.0 191.8,108.1 191.7,107.3 191.6,106.7 191.8,105.8 192.1,104.9 192.2,104.4 192.5,103.5 192.7,103.1 193.3,102.5 193.6,102.0 193.7,101.3 193.7,100.7 193.4,100.4 193.1,99.8 192.9,99.2 192.9,99.0 193.2,98.6 192.9,97.6 192.7,96.9 192.2,96.3 192.3,96.1 192.2,95.8 191.9,95.0 191.1,94.0 190.1,93.0 189.4,92.1 188.8,91.1 188.8,90.8 189.0,90.5 189.3,89.7 189.5,89.0 189.3,88.8 189.6,87.7 189.8,86.9 189.4,86.3 188.9,86.1 188.7,85.6 188.5,85.5 188.5,85.2 187.5,85.6 187.1,85.5 186.7,85.8 185.9,85.7 185.4,85.1 185.0,84.4 184.3,83.7 183.6,83.7 182.7,83.7 181.9,83.9 181.1,84.1 179.5,84.7 178.9,85.0 178.0,85.3 177.1,85.0 176.7,85.0 176.0,84.8 175.4,84.8 174.2,85.0 173.5,85.3 172.5,85.7 172.3,85.6 172.0,85.6 171.0,85.2 170.1,84.4 169.2,83.9 168.6,83.2 168.3,83.1 167.6,82.7 167.1,82.2 166.9,81.8 166.8,81.1 166.3,80.5 165.9,80.1 165.7,80.0 165.4,79.8 165.3,79.3 165.2,79.1 164.9,79.0 164.3,78.5 163.9,78.5 163.7,78.2 163.7,78.0 163.4,77.8 163.3,77.6 163.2,76.8 163.3,76.4 162.9,75.6 162.4,75.3 162.8,75.1 163.3,74.4 163.5,73.9 163.5,73.3 163.7,72.8 163.9,71.9 163.7,70.9 163.6,70.4 163.7,69.9 163.5,69.4 162.9,69.0 163.0,68.6 163.0,68.1 163.4,67.8 163.7,67.3 163.7,67.0 164.0,66.3 164.6,65.6 164.9,65.5 165.2,64.9 165.2,64.4 165.6,63.7 166.2,63.4 166.9,62.4 167.4,62.0 168.3,61.9 169.1,61.2 169.6,60.9 170.4,60.1 170.2,58.8 170.6,58.0 170.7,57.4 171.3,56.8 172.3,56.3 173.1,55.9 173.8,54.9 174.1,54.2 174.8,54.2 175.4,54.7 176.4,54.6 177.4,54.8 177.8,54.8 178.8,54.3 179.9,54.1 180.5,53.7 181.5,53.4 183.2,53.2 184.8,53.1 185.3,53.3 186.3,52.9 187.3,52.9 187.7,53.1 188.4,53.1 189.5,52.6 190.2,52.8 190.2,53.3 191.0,52.9 191.1,53.1 190.6,53.6 190.6,54.1 190.9,54.3 190.8,55.2 190.1,55.7 190.3,56.2 190.9,56.2 191.1,56.7 191.5,56.9 192.7,57.2 193.1,57.1 193.9,57.3 195.2,57.7 195.7,58.6 196.6,58.8 198.0,59.2 199.1,59.7 199.6,59.5 200.1,59.0 199.8,58.2 200.1,57.8 200.9,57.3 201.5,57.2 202.9,57.4 203.2,57.8 203.6,57.8 203.9,58.0 204.9,58.1 205.2,58.4 206.5,58.4 207.5,58.7 208.5,59.0 208.9,59.1 209.7,58.8 210.1,58.5 211.0,58.4 211.7,58.6 212.0,59.1 212.2,58.7 213.0,59.0 213.8,59.0 214.3,58.8 214.6,58.5 214.5,58.4 214.8,57.9 215.0,57.2 215.1,56.9 215.1,56.9 215.5,56.1 216.0,55.4 216.0,55.4 215.9,54.6 216.1,54.2 215.8,53.7 216.2,53.3 215.6,53.4 214.7,53.2 214.0,53.8 212.5,53.9 211.7,53.4 210.6,53.3 210.4,53.7 209.7,53.9 208.7,53.3 207.6,53.3 207.0,52.3 206.3,51.8 206.8,51.0 206.2,50.5 207.3,49.6 208.8,49.5 209.2,48.8 211.1,48.9 212.3,48.3 213.5,48.0 215.2,48.0 216.9,48.7 218.3,49.1 219.5,48.9 220.4,49.0 221.6,48.5 221.7,48.0 221.5,47.4 220.9,47.0 220.3,46.9 220.0,46.6 218.7,45.7 217.5,45.3 216.7,44.8 217.4,44.6 218.2,43.8 217.7,43.4 219.1,43.0 219.1,42.7 218.2,42.9 217.4,43.0 216.8,43.3 215.8,43.4 215.0,43.7 215.0,44.3 215.5,44.6 216.5,44.5 216.3,44.9 215.2,45.1 213.9,45.6 213.3,45.4 213.5,45.0 212.5,44.7 212.6,44.5 213.6,44.1 213.3,43.9 211.7,43.7 211.7,43.3 210.7,43.4 210.4,44.0 209.6,44.7 209.6,45.0 209.1,45.2 208.8,45.1 208.6,46.3 208.0,46.7 207.7,47.4 208.0,48.0 208.1,48.4 209.0,48.7 208.8,48.9 207.6,49.0 207.2,49.3 206.4,49.8 206.0,49.4 206.1,49.2 205.4,49.1 204.9,49.1 203.7,49.3 204.4,49.9 203.9,50.0 203.3,50.0 202.8,49.5 202.6,49.7 202.8,50.3 203.4,50.8 203.0,51.0 203.5,51.5 204.0,51.8 204.0,52.3 203.1,52.1 203.4,52.6 202.8,52.7 203.2,53.6 202.5,53.6 201.7,53.2 201.3,52.4 201.1,51.7 200.7,51.2 200.2,50.7 200.2,50.4 200.0,50.3 200.0,50.1 199.4,49.7 199.3,49.3 199.4,48.6 199.5,48.3 199.4,48.1 199.2,48.0 198.9,47.7 198.5,47.5 197.5,47.1 196.9,46.8 196.0,46.5 195.2,45.8 195.4,45.7 194.9,45.3 194.9,44.9 194.3,44.8 194.0,45.2 193.7,44.9 193.7,44.5 193.7,44.5 193.9,44.4 193.1,44.3 192.3,44.6 192.4,45.1 192.3,45.4 192.6,45.9 193.5,46.4 194.0,47.2 195.1,48.0 195.9,48.0 196.2,48.3 195.9,48.5 196.8,48.8 197.5,49.1 198.4,49.6 198.5,49.8 198.3,50.2 197.7,49.7 196.9,49.6 196.4,50.2 197.2,50.6 197.1,51.1 196.6,51.2 196.1,52.0 195.7,52.1 195.7,51.8 195.9,51.2 196.1,51.0 195.7,50.5 195.4,50.0 195.0,49.8 194.7,49.4 194.1,49.2 193.6,48.8 192.9,48.7 192.1,48.3 191.2,47.6 190.5,47.1 190.2,46.1 189.7,46.0 188.9,45.6 188.4,45.8 187.9,46.2 187.4,46.3 186.5,46.9 184.6,46.6 183.1,46.9 183.0,47.5 183.0,48.1 182.1,48.8 180.8,49.0 180.7,49.3 180.1,49.9 179.7,50.7 180.1,51.3 179.5,51.7 179.3,52.4 178.6,52.6 177.9,53.3 176.6,53.3 175.6,53.3 175.0,53.7 174.6,54.1 174.1,54.0 173.8,53.6 173.5,53.1 172.5,52.9 172.1,53.2 171.6,53.0 171.1,53.1 171.3,52.3 171.2,51.7 170.7,51.6 170.5,51.3 170.6,50.6 171.0,50.2 171.0,49.8 171.2,49.2 171.2,48.8 171.0,48.5 171.0,48.1 171.0,47.4 170.6,47.0 172.0,46.3 173.2,46.4 174.6,46.4 175.7,46.6 176.5,46.5 178.1,46.6 178.6,46.0 178.8,44.0 177.8,42.9 177.0,42.4 175.5,42.0 175.4,41.3 176.7,41.1 178.4,41.4 178.1,40.2 179.0,40.7 181.3,39.9 181.6,39.1 182.5,38.9 183.3,38.7 183.8,38.4 184.7,36.9 186.1,36.5 186.9,36.5 187.1,36.3 187.9,36.3 188.1,36.5 188.8,36.0 188.6,35.6 188.5,35.0 188.1,34.5 188.1,33.5 188.3,33.2 188.5,32.9 189.4,32.8 189.8,32.6 190.6,32.3 190.5,32.8 190.3,33.1 190.4,33.4 190.9,33.5 190.7,33.9 190.4,33.8 189.7,34.5 189.9,35.0 189.9,35.4 191.0,35.6 190.9,36.0 192.0,35.8 192.5,35.5 193.6,35.9 194.1,36.2 194.8,35.9 196.4,35.5 197.6,35.1 198.6,35.3 198.7,35.6 199.7,35.6 199.9,35.1 201.3,34.8 201.1,34.0 201.1,33.2 201.6,32.6 202.5,32.2 203.3,33.0 204.1,33.0 204.3,32.2 204.4,31.6 204.1,31.7 203.4,31.4 203.3,30.8 204.6,30.5 205.9,30.4 206.9,30.6 208.0,30.5 209.1,30.0 208.1,29.5 206.3,29.6 204.5,29.9 202.9,30.2 202.3,29.6 201.3,29.3 201.5,28.3 201.1,27.4 201.5,26.8 202.4,26.2 204.7,25.1 205.4,24.9 205.3,24.5 203.9,24.0 202.2,24.3 201.2,25.0 201.4,25.6 199.8,26.4 197.8,27.3 197.1,28.7 197.8,29.4 198.8,29.9 197.9,31.0 196.8,31.3 196.4,33.0 195.9,33.9 194.7,33.8 194.1,34.6 192.9,34.6 192.6,33.7 191.8,32.6 191.0,31.1 190.4,30.5 188.4,31.7 187.0,31.9 185.7,31.4 185.3,30.3 185.0,28.0 185.9,27.4 188.6,26.5 190.5,25.5 192.4,24.1 194.8,22.2 196.4,21.4 199.2,20.2 201.4,19.7 203.0,19.8 204.5,19.0 206.4,19.0 208.2,18.8 211.3,19.5 210.0,19.8 211.1,20.4 212.1,20.1 213.8,20.7 216.5,20.9 220.3,22.1 221.1,22.5 221.1,23.2 220.0,23.7 218.4,24.0 213.9,23.2 213.2,23.4 214.8,24.1 214.9,25.6 216.2,25.9 217.0,26.2 217.1,25.7 216.5,25.2 217.2,24.9 219.6,25.5 220.4,25.2 219.8,24.5 222.1,23.5 223.0,23.6 223.9,23.9 224.5,23.2 223.7,22.6 224.2,22.0 223.5,21.4 226.3,21.7 226.8,22.3 225.6,22.4 225.6,23.0 226.3,23.3 227.9,23.1 228.1,22.5 230.2,22.0 233.7,21.1 234.5,21.2 233.5,21.8 234.7,21.9 235.4,21.6 237.3,21.5 238.8,21.1 239.9,21.7 241.1,21.1 240.0,20.5 240.6,20.1 243.5,20.5 244.9,20.8 248.5,21.9 249.2,21.4 248.2,20.9 248.1,20.6 246.9,20.5 247.3,20.1 246.7,19.3 246.7,19.0 248.5,18.1 249.2,17.2 249.9,17.0 252.6,17.2 252.8,17.8 251.8,18.6 252.5,18.9 252.8,19.6 252.6,21.0 253.7,21.6 253.2,22.3 251.3,23.7 252.4,23.8 252.8,23.5 253.9,23.2 254.2,22.7 255.1,22.2 254.5,21.7 254.9,21.0 253.8,20.9 253.6,20.4 254.4,19.4 253.1,18.6 254.9,17.9 254.7,17.2 255.2,17.1 255.7,17.7 255.3,18.7 256.4,18.8 255.9,18.1 257.6,17.7 259.7,17.7 261.5,18.2 260.6,17.4 260.5,16.4 262.3,16.1 264.7,16.2 266.8,16.1 266.0,15.5 267.2,14.9 268.3,14.9 270.3,14.4 272.9,14.2 273.2,14.0 275.9,13.9 276.7,14.1 278.9,13.6 280.8,13.6 281.0,13.1 282.0,12.7 284.4,12.3 286.1,12.6 284.7,12.9 287.0,13.0ZM229.1,48.7 229.6,49.4 230.1,49.5 230.4,49.7 229.6,49.8 229.4,50.6 229.2,51.0 228.9,51.2 228.9,51.7 229.2,52.4 230.1,52.6 230.8,53.1 232.3,53.3 233.8,53.0 233.9,52.8 233.7,52.1 233.9,51.0 233.1,50.7 233.4,50.0 232.7,50.0 232.9,49.1 233.9,49.4 234.7,49.0 234.0,48.4 233.7,47.9 232.9,48.1 232.8,48.9 232.5,48.2 232.4,48.0 232.7,47.6 232.5,47.2 231.3,46.9 230.9,46.0 230.3,45.7 230.3,45.4 231.3,45.5 231.3,44.8 232.2,44.6 233.0,44.7 233.2,43.8 233.0,43.1 232.0,43.2 231.2,43.0 230.0,43.4 229.1,43.6 228.6,44.2 227.7,44.4 226.7,45.4 227.6,46.3 227.5,47.0 228.6,48.2 229.1,48.7ZM86.2,12.5 85.7,12.5 83.8,12.4 83.6,12.2 85.6,12.2 86.3,12.4 86.2,12.5ZM69.8,12.3 67.9,12.6 66.5,12.3 67.3,11.9 68.7,11.8 70.1,12.0 69.8,12.3ZM204.7,12.1 202.5,12.6 200.7,12.3 201.4,12.1 200.8,11.7 202.9,11.5 203.3,11.9 204.7,12.1ZM70.3,11.4 69.1,11.6 67.5,11.6 67.5,11.4 68.5,11.2 69.0,11.2 70.3,11.4ZM84.2,11.9 82.7,12.1 81.9,11.9 81.4,11.5 81.4,11.1 82.7,11.2 83.2,11.2 84.4,11.6 84.2,11.9ZM79.9,11.7 80.3,12.1 78.7,12.0 77.1,11.7 74.8,11.6 75.8,11.3 74.6,11.1 74.5,10.7 76.5,10.8 79.2,11.2 79.9,11.7ZM285.1,11.7 279.4,12.1 281.3,10.8 282.1,10.7 282.8,10.7 285.4,11.3 285.1,11.7ZM198.3,10.3 201.5,11.0 199.0,11.4 198.5,12.2 197.6,12.4 197.1,13.2 195.9,13.2 193.8,12.6 194.7,12.3 193.2,12.0 191.2,11.1 190.4,10.3 193.2,10.0 193.7,10.3 195.1,10.3 195.5,10.0 197.0,9.9 198.3,10.3ZM205.4,9.6 207.4,9.9 205.9,10.5 203.0,10.6 200.1,10.4 199.9,10.2 198.5,10.1 197.4,9.7 200.5,9.4 201.9,9.6 202.9,9.3 205.4,9.6ZM231.1,9.5 229.8,9.6 228.9,9.7 228.8,9.8 227.6,10.0 226.5,9.8 227.1,9.4 224.8,9.4 226.8,9.2 228.3,9.2 228.5,9.5 229.1,9.2 230.0,9.1 231.5,9.3 231.1,9.5ZM279.9,11.1 277.8,11.2 275.0,11.0 273.3,10.6 272.5,9.9 271.2,9.7 273.8,9.0 275.9,8.7 277.9,9.3 280.2,10.2 279.9,11.1ZM93.0,10.3 94.2,10.7 92.8,11.0 91.0,11.7 89.2,11.8 87.1,11.7 86.0,11.2 86.1,10.9 86.9,10.6 85.0,10.6 83.9,10.3 83.3,9.8 84.0,9.4 84.7,9.1 85.7,9.0 85.3,8.8 87.6,8.7 88.9,9.3 90.5,9.5 92.2,9.7 93.0,10.3ZM111.5,6.9 114.2,7.0 116.3,7.1 118.2,7.4 118.1,7.6 115.7,8.1 113.2,8.3 112.3,8.5 114.5,8.5 112.2,9.1 110.5,9.4 108.8,10.2 106.8,10.4 106.1,10.6 103.1,10.7 104.5,10.8 103.8,11.0 104.6,11.5 103.7,11.8 102.1,12.1 101.6,12.5 100.2,12.8 100.4,13.0 102.1,13.0 102.1,13.2 99.4,13.8 96.8,13.5 93.9,13.7 92.4,13.6 90.5,13.5 90.4,13.0 92.2,12.8 91.7,12.1 92.3,12.0 95.0,12.5 93.7,11.8 92.0,11.6 92.8,11.2 94.6,11.0 94.9,10.7 93.5,10.3 93.1,9.7 95.8,9.8 96.6,9.9 98.2,9.5 95.9,9.4 92.4,9.5 90.6,9.1 89.8,8.7 88.6,8.4 88.4,8.1 89.9,7.9 91.1,7.9 93.0,7.7 94.5,7.3 95.7,7.4 96.8,7.7 97.6,7.1 98.9,7.0 100.7,6.9 103.8,6.8 104.3,6.9 107.2,6.8 109.3,6.8 111.5,6.9ZM152.9,6.5 159.2,7.3 157.3,7.7 153.5,7.7 148.1,7.8 148.6,8.0 152.1,7.9 155.2,8.2 157.1,7.9 157.9,8.3 156.8,8.8 159.4,8.5 164.2,8.1 167.2,8.3 167.8,8.7 163.7,9.4 163.2,9.7 160.0,9.8 162.3,9.9 161.1,10.6 160.3,11.2 160.3,12.4 161.5,13.0 160.0,13.1 158.3,13.4 160.2,13.9 160.4,14.8 159.3,14.8 160.6,15.7 158.4,15.8 159.6,16.2 159.2,16.5 157.8,16.7 156.4,16.7 157.7,17.4 157.7,17.8 155.7,17.4 155.2,17.7 156.6,17.9 157.9,18.5 158.2,19.3 156.5,19.5 155.7,19.1 154.5,18.6 154.8,19.2 153.6,19.8 156.3,19.8 157.7,19.9 155.0,20.7 152.3,21.5 149.3,21.9 148.2,21.9 147.2,22.3 145.8,23.3 143.6,24.0 143.0,24.1 141.6,24.3 140.2,24.5 139.3,25.2 139.3,25.9 138.8,26.5 137.2,27.3 137.6,28.1 137.1,28.9 136.6,29.9 135.2,30.0 133.7,29.1 131.7,29.1 130.8,28.6 130.1,27.6 128.4,26.4 127.9,25.7 127.7,24.8 126.3,23.9 126.7,23.2 126.0,22.8 127.0,21.6 128.5,21.3 128.9,20.9 129.1,20.1 128.0,20.4 127.4,20.6 126.5,20.7 125.3,20.4 125.2,19.7 125.6,19.2 126.6,19.2 128.6,19.4 126.9,18.8 126.0,18.5 125.0,18.6 124.2,18.3 125.3,17.4 124.7,17.0 123.9,16.4 122.7,15.3 121.4,14.9 121.4,14.5 118.7,13.9 116.6,13.8 113.9,13.9 111.5,13.9 110.3,13.6 108.6,13.0 111.2,12.7 113.2,12.6 109.0,12.4 106.7,12.0 106.8,11.6 110.6,11.1 114.3,10.6 114.7,10.2 112.0,9.9 112.8,9.5 116.3,8.8 117.8,8.7 117.3,8.2 119.7,8.0 122.8,7.8 125.9,7.8 127.0,8.1 129.6,7.6 132.0,7.9 133.4,8.0 135.5,8.3 133.1,7.8 133.2,7.4 136.6,6.8 140.1,6.8 141.4,6.5 144.9,6.4 152.9,6.5Z" fill="#80b49c" stroke="#fff" stroke-width=".35"/><path d="M307 53 Q${(307+u)/2} ${Math.min(53,v)-36} ${u} ${v}" fill="none" stroke="#165393" stroke-width="2" stroke-dasharray="4 2"/><circle cx="307" cy="53" r="4" fill="#165393" stroke="white"/><circle cx="${u}" cy="${v}" r="4" fill="#ba4129" stroke="white"/></svg>
 <p class="note key18"><span>한국</span> <span>${z.at} · ${z.n}</span></p><div class="stamps">${C.map(([n,c,k])=>`<button data-map="${k}" class="${k===id?'picked':''}">${n}</button>`).join('')}</div><button class="primary" id="issue">${z.n} 탑승권 보기</button></div>`);
 on('#issue',()=>ticket(id));V.querySelectorAll('[data-map]').forEach(e=>e.onclick=()=>atlas(e.dataset.map))
}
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
 const D=calm?9000:17000,t0=performance.now();const engine=setTimeout(()=>jet(D/1000),900);run.push(()=>clearTimeout(engine));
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
 show(`<div class="a-pic" id="air-pc">${s[3].map((p,k)=>`<img ${k?'data-':''}src="${DIR+p[0]}.jpg" alt="${p[1]}" style="object-position:${p[2]||'50% 50%'}" class="${k?'':'on'}">`).join('')}<div class="a-cap" id="air-cp" aria-live="polite">${s[3][0][1]}</div><button id="air-camera">기념사진</button><button id="air-big">⛶ 크게 보기</button><button class="a-nx" id="air-nx" aria-label="다음 사진"><svg width="26" height="26" viewBox="0 0 26 26"><path d="M9 4l9 9-9 9" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>
 <div class="a-th">${s[3].map((p,k)=>`<button data-k="${k}" class="${k?'':'on'}" aria-label="${p[1]}" style="background-image:url(${DIR+p[0]}.jpg);background-position:${p[2]||'center'}"></button>`).join('')}</div>
 <div class="a-tx"><h2>${s[1]}</h2><p>${s[2]}</p></div><button class="a-go" id="air-n">${s[4]}</button>`,'two');
 let c=0;const im=[...V.querySelectorAll('.a-pic img')],b=[...V.querySelectorAll('.a-th button')];
 im.forEach(e=>{if(e.dataset.src)e.src=e.dataset.src});
 const to=k=>{c=(k+im.length)%im.length;im.forEach((e,j)=>e.classList.toggle('on',j==c));b.forEach((e,j)=>e.classList.toggle('on',j==c));$('#air-cp').textContent=s[3][c][1]};
 b.forEach((e,j)=>e.onclick=()=>to(j));on('#air-nx',()=>to(c+1));
 let swiped=false,x0=null;const pc=$('#air-pc');pc.style.touchAction='pan-y';pc.onpointerdown=e=>{swiped=false;x0=e.clientX};pc.onpointerup=e=>{if(x0!=null&&Math.abs(e.clientX-x0)>40){swiped=true;to(c+(e.clientX<x0?1:-1))};x0=null};im.forEach(e=>e.draggable=false);
function viewer(){
 const d=document.createElement('dialog');
 d.className='airGallery';
 d.setAttribute('aria-label','사진 크게 보기');
 d.innerHTML='<header><b></b><span aria-live="polite"></span><button id="close">닫기 ✕</button></header><div class="stage"><img draggable="false" alt=""><button hidden id="retry">사진 다시 불러오기</button></div><footer><p aria-live="polite"></p><div class="controls"><button id="prev">‹ 이전</button><button id="minus" aria-label="축소">−</button><button id="reset" aria-label="원래 크기로">100%</button><button id="plus" aria-label="확대">＋</button><button id="next">다음 ›</button></div></footer>';
 root.append(d);
 const q=a=>d.querySelector(a),stage=q('.stage'),image=q('img'),touches=new Map();
 q('b').textContent=s[0];
 let scale=1,x=0,y=0,start,drag,pinch,last=0;
 const bound=(v,m)=>Math.max(-m,Math.min(m,v));
 function draw(){
 const w=stage.clientWidth,h=stage.clientHeight;
 const ratio=Math.min(w/(image.naturalWidth||1),h/(image.naturalHeight||1));
 x=bound(x,Math.max(0,((image.naturalWidth||1)*ratio*scale-w)/2));
 y=bound(y,Math.max(0,((image.naturalHeight||1)*ratio*scale-h)/2));
 image.style.transform='translate('+x+'px,'+y+'px) scale('+scale+')';
 q('#reset').textContent=Math.round(scale*100)+'%';
 q('#minus').disabled=scale<=1;q('#plus').disabled=scale>=4;
 }
 function zoom(v){let z=Math.min(4,Math.max(1,v));x*=z/scale;y*=z/scale;scale=z;draw()}
 function change(k){
 to(k);scale=1;x=y=0;last=0;
 q('span').textContent=(c+1)+' / '+im.length;
 image.alt=q('p').textContent=s[3][c][1];q('#retry').hidden=true;
 image.src=im[c].src;draw();
 }
 image.onload=draw;image.onerror=()=>q('#retry').hidden=false;
 q('#retry').onclick=()=>change(c);
 q('#close').onclick=()=>d.close();
 q('#plus').onclick=()=>zoom(scale+.5);q('#minus').onclick=()=>zoom(scale-.5);
 q('#reset').onclick=()=>zoom(1);q('#prev').onclick=()=>change(c-1);q('#next').onclick=()=>change(c+1);
 d.onkeydown=e=>{const a={ArrowRight:'next',ArrowLeft:'prev','+':'plus','=':'plus','-':'minus','0':'reset'}[e.key];if(a){e.preventDefault();q('#'+a).click()}};
 const dist=()=>{let [a,b]=touches.values();return Math.hypot(a.x-b.x,a.y-b.y)};
 stage.onpointerdown=e=>{
 if(e.target.closest('button'))return;
 stage.setPointerCapture(e.pointerId);touches.set(e.pointerId,e);
 start=e;drag=[x,y];
 if(touches.size===2)pinch=scale/Math.max(1,dist())
 };
 stage.onpointermove=e=>{
 if(!touches.has(e.pointerId))return;touches.set(e.pointerId,e);
 if(touches.size===2)zoom(dist()*pinch);
 else if(!pinch && scale>1){x=drag[0]+e.x-start.x;y=drag[1]+e.y-start.y;draw()}
 };
 stage.onpointerup=stage.onpointercancel=e=>{
 if(!touches.delete(e.pointerId))return;
 if(!pinch && e.type==='pointerup'){
 let dx=e.x-start.x,dy=e.y-start.y;
 if(scale===1&&Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy))change(c+(dx<0?1:-1));
 else if(Math.hypot(dx,dy)<10){if(last && e.timeStamp-last<350){zoom(scale>1?1:2);last=0}else last=e.timeStamp}
 }
 if(!touches.size)pinch=0
 };
 const leave=()=>d.close();
 const old=document.documentElement.style.overflow;
 document.documentElement.style.overflow='hidden';
 d.onclose=()=>{document.documentElement.style.overflow=old;window.removeEventListener('resize',draw);document.removeEventListener('mb:screen',leave);d.remove()};
 document.addEventListener('mb:screen',leave);window.addEventListener('resize',draw);
 d.showModal();change(c);
}
on('#air-big',viewer);
on('#air-camera',()=>souvenir(X.n,s[0],im,c));

pc.addEventListener('click',e=>{if(!e.target.closest('button')&&!swiped)viewer()});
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
function pass(old){const st=load().st||{},S=X.S,m=[...Object.keys(st).filter(c=>c!=X.id&&CT[c]),X.id];way(12);here("마을 공항","여권");show(`<div class="a-pass"><h2>${globe18} 내 여권</h2><svg viewBox="0 0 ${m.length>4?615:m.length>3?410:m.length>1?m.length*205:300} ${m.length>3?Math.ceil(m.length/(m.length>4?3:2))*205+5:210}" role="img" aria-label="${m.map(c=>CT[c].n).join(', ')} 도장">${m.map((c,i)=>`<g transform="translate(${m.length>4?i%3*205-47+(i>2?(6-m.length)*102:0):m.length>3?i%2*205-47:m.length>1?i*205-47:0} ${m.length>4?(i/3|0)*205:m.length>3?(i>>1)*205:0})"><g class="${old||c!=X.id?'':'a-stamp'}">${mark(c,st[c]||'')}</g></g>`).join('')}</svg><p>${old&&m.length>1?`지금까지 도시 ${['','한','두','세','네','다섯','여섯'][m.length]} 곳을 다녀왔어요.`:X.n+' 도장을 받았어요.'}</p></div><div class="a-alb">${S.map(s=>`<div style="background-image:url(${DIR+s[3][0][0]}.jpg);background-position:${X.id=='il'?'center':s[3][0][2]||'center'}"><span>${s[0]}</span></div>`).join('')}</div><div class="giftActions"><button class="a-go" id="cityGift">기념품 고르기</button><button class="a-go" id="air-n">공항 로비로</button></div>
<details><summary>사진과 음악 출처</summary><p>${m.map(c=>`${m.length>1?`<b>${CT[c].n}</b><br>`:''}${CT[c].cr}`).join('<br>')}</p></details>`,"two");
 setTimeout(()=>{if(A&&!old){const t=A.currentTime,o=A.createOscillator(),g=A.createGain();o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(55,t+.12);g.gain.setValueAtTime(.4,t);g.gain.exponentialRampToValueAtTime(.001,t+.22);o.connect(g);g.connect(G);o.start(t);o.stop(t+.25)}},560);on('#cityGift',()=>giftShop(X.id));on('#air-n',board)}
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
const {souvenir,openAlbum}=(()=>{
const el=(tag,attrs,parent)=>{let e=document.createElementNS('http://www.w3.org/2000/svg',tag);for(let k in attrs)e.setAttribute(k,attrs[k]);parent.append(e);return e};
  const LOOKS = [
    { lab: '흰 파마머리', top: '#E58BA6', hair: '#EDEAE4', style: 'curls' },
    { lab: '쪽 찐 머리', top: '#8C7BB0', hair: '#2F2A27', style: 'bun' },
    { lab: '단발머리', top: '#7FA36A', hair: '#9C968E', style: 'bob' },
    { lab: '모자 쓴 할아버지', top: '#3E5C8A', hair: '#4A4542', style: 'cap', cap: '#C24E3A' },
    { lab: '흰 짧은 머리', top: '#A3876A', hair: '#E4E1DC', style: 'short' },
    { lab: '중절모', top: '#6E7A86', hair: '#5B5450', style: 'fedora', cap: '#4E3B2C' },
  ];

  function person(g, look) {
    const L = LOOKS[look] || LOOKS[0];
    el('ellipse', { cx: 0, cy: 0, rx: 15, ry: 6, fill: 'rgba(40,60,30,.22)' }, g);
    const b = el('g', {}, g);
    const fl = el('ellipse', { cx: -5, cy: -2, rx: 5, ry: 3.2, fill: '#4A3F36' }, b);
    const fr = el('ellipse', { cx: 5, cy: -2, rx: 5, ry: 3.2, fill: '#4A3F36' }, b);
    const body = el('g', {}, b);
    el('path', { d: 'M-13 -3 Q-14 -24 -8 -30 Q0 -34 8 -30 Q14 -24 13 -3 Z', fill: L.top }, body);
    el('path', { d: 'M-13 -3 Q0 1 13 -3', stroke: 'rgba(0,0,0,.12)', 'stroke-width': 2, fill: 'none' }, body);
    el('circle', { cx: 0, cy: -40, r: 10, fill: '#F1D2B6' }, body);
    const h = L.hair;
    if (L.style === 'curls') [[-8, -44], [-4, -49], [2, -50], [7, -46], [9, -40], [-9, -38]].forEach(([x, y]) => el('circle', { cx: x, cy: y, r: 4.6, fill: h }, body));
    if (L.style === 'bun') { el('path', { d: 'M-10 -40 Q-10 -51 0 -51 Q10 -51 10 -40 Q5 -45 0 -45 Q-5 -45 -10 -40 Z', fill: h }, body); el('circle', { cx: 0, cy: -53, r: 4.5, fill: h }, body); }
    if (L.style === 'bob') el('path', { d: 'M-11 -34 Q-13 -51 0 -51 Q13 -51 11 -34 L8 -34 Q8 -44 0 -45 Q-8 -44 -8 -34 Z', fill: h }, body);
    if (L.style === 'short') el('path', { d: 'M-10 -41 Q-10 -51 0 -51 Q10 -51 10 -41 Q4 -46 0 -46 Q-4 -46 -10 -41 Z', fill: h }, body);
    if (L.style === 'cap') { el('path', { d: 'M-10 -42 Q-10 -52 0 -52 Q10 -52 10 -42 Z', fill: L.cap }, body); el('path', { d: 'M-2 -43 H14 Q14 -40 10 -40 H-2 Z', fill: L.cap }, body); }
    if (L.style === 'fedora') { el('ellipse', { cx: 0, cy: -44, rx: 15, ry: 3.5, fill: L.cap }, body); el('path', { d: 'M-8 -44 Q-8 -55 0 -55 Q8 -55 8 -44 Z', fill: L.cap }, body); el('path', { d: 'M-8 -46 H8', stroke: '#C99A5C', 'stroke-width': 2 }, body); }
    return { b, fl, fr, body };
  }

const figures=LOOKS.map((_,i)=>{
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('viewBox','-18 -58 36 66');svg.setAttribute('width',360);svg.setAttribute('height',660);
 person(svg,i);
 const img=new Image();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(svg));return img
});
function drawCard(ctx,pic,look,pos,city,place,today){
 const c=ctx;c.fillStyle='#fffaf0';c.fillRect(0,0,1440,1160);
 const z=Math.min(1380/pic.naturalWidth,935/pic.naturalHeight),w=pic.naturalWidth*z,h=pic.naturalHeight*z,left=(1440-w)/2;
 c.drawImage(pic,left,30,w,h);
 const height=Math.min(h*.51,w*.51),width=height*36/66;
 c.save();c.shadowColor='#0007';c.shadowBlur=14;c.shadowOffsetY=8;
 c.drawImage(figures[look],left+width*.61+pos*(w-width*1.22)/2-width/2,30+h-height,width,height);c.restore();
 c.fillStyle='#154b56';c.font='bold 61px sans-serif';c.fillText(city===place?city:city+' · '+place,48,1050,930);
 c.fillStyle='#92623a';c.font='bold 41px sans-serif';c.fillText('모두항공   ✈   여행 기념사진',48,1122);
 c.textAlign='right';c.fillStyle='#154b56';c.fillText(today,1384,1119);c.textAlign='left';
}
const demoCard=async(src,look,pos,city,date)=>{
 const cv=document.createElement('canvas');cv.width=1440;cv.height=1160;
 const pic=new Image();pic.src=src;await Promise.all([pic.decode(),...figures.map(f=>f.decode())]);
 drawCard(cv.getContext('2d'),pic,look,pos,city,city,date);
 return cv.toDataURL('image/jpeg',.9)
};
function souvenir(city,place,photos,index){
 let look=0;
 try{
   const current=window.__mbMe?.()?.look ?? JSON.parse(localStorage.getItem('mb.look'));
   if(Number.isInteger(current)&&figures[current])look=current;
 }catch{}

 const d=document.createElement('dialog');d.className='postcard';d.setAttribute('aria-label','여행 기념사진');
 d.innerHTML='<div class="wrap"><header><b>여행 기념사진</b><button id="leave">닫기 ✕</button></header><main><div><canvas aria-label="여행 기념사진 미리보기"></canvas><div class="nav"><button id="back">‹ 이전 사진</button><b id="count"></b><button id="forward">다음 사진 ›</button></div></div><aside><h3>사진 속 내 모습</h3><div id="looks"></div><h3>어디에 설까요?</h3><div id="pos"><button>왼쪽</button><button>가운데</button><button>오른쪽</button></div><p role="status"></p><button id="take">기념사진 찍기</button><a id="save" hidden>사진 저장하기 ↓</a><button id="again" hidden>다시 찍기</button><button id="toAlbum" hidden>내 앨범 보기</button></aside></main></div>';
 document.body.append(d);
 const q=x=>d.querySelector(x),cv=q('canvas'),ctx=cv.getContext('2d'),msg=q('p'),today=new Date().toLocaleDateString('ko-KR');
 let pos=0,pic,ready=false,shot=false;
 cv.width=1440;cv.height=1160;
 function controls(){
 [...q('#looks').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===look));
 [...q('#pos').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===pos));
 q('#take').disabled=!ready;
 q('#take').hidden=shot;q('#save').hidden=q('#again').hidden=q('#toAlbum').hidden=!shot;
 d.classList.toggle('taken',shot)
 }
 function paint(){
 controls();if(!ready)return;
 drawCard(ctx,pic,look,pos,city,place,today);
 }
 async function select(i){
 index=(i+photos.length)%photos.length;
 const im=pic=new Image();im.crossOrigin='anonymous';ready=false;controls();ctx.clearRect(0,0,1440,1160);
 q('#count').textContent=(index+1)+' / '+photos.length;msg.textContent='사진을 준비하고 있어요.';
 im.src=photos[index].src;
 try{await Promise.all([im.decode(),...figures.map(f=>f.decode())]);if(pic!==im)return;ready=true;msg.textContent=photos[index].alt;paint()}
 catch{if(pic===im)msg.textContent='사진을 열지 못했어요. 다른 사진을 골라 주세요.'}
 }
 figures.forEach((img,i)=>{const b=document.createElement('button');b.setAttribute('aria-label',LOOKS[i].lab);b.append(img.cloneNode());b.onclick=()=>{look=i;paint()};q('#looks').append(b)});
 [...q('#pos').children].forEach((b,i)=>b.onclick=()=>{pos=i;paint()});
 q('#back').onclick=()=>select(index-1);q('#forward').onclick=()=>select(index+1);
 q('#toAlbum').onclick=()=>{d.close();openAlbum(true,true)};
 q('#take').onclick=async()=>{if(!ready)return;const a=q('#save');a.href=cv.toDataURL('image/jpeg',.95);a.download=city+'_'+place+'_기념사진.jpg';shot=true;controls();msg.textContent='앨범에 담고 있어요.';a.focus();
 const go=q('#toAlbum'),again=q('#again');go.disabled=again.disabled=true;
 try{await keepPhoto({city,place,src:a.href,time:Date.now()});msg.textContent='내 여행 앨범에 담았어요.'}
 catch{msg.textContent='앨범에 담지 못했어요. 사진 저장하기를 눌러 주세요.'}
 finally{go.disabled=again.disabled=false}};
 q('#again').onclick=()=>{shot=false;msg.textContent=photos[index].alt;controls()};
 q('#leave').onclick=()=>d.close();const leave=()=>{if(d.open)d.close()};run.push(leave);d.onclose=()=>{run=run.filter(f=>f!==leave);d.remove()};d.showModal();select(index)
};

function db(photo){
 return new Promise((resolve,reject)=>{
 const r=indexedDB.open('modu-travel',1);
 r.onupgradeneeded=()=>r.result.createObjectStore('photos',{autoIncrement:true});
 r.onerror=r.onblocked=()=>reject();
 r.onsuccess=()=>{
 const con=r.result,tx=con.transaction('photos',photo?'readwrite':'readonly'),s=tx.objectStore('photos');
 const req=photo?s.add(photo):s.getAll();
 tx.oncomplete=()=>{con.close();resolve(req.result)};
 tx.onabort=()=>{con.close();reject()}
 }
 })
}
const keepPhoto=db;
let demo;
const date=t=>new Date(t).toLocaleDateString('ko-KR');
const openAlbum=async (personal,fromPhoto=false)=>{
 document.querySelector('.album')?.close();
 const stamps=()=>load().st||{};
 const d=document.createElement('dialog');d.className='album';d.setAttribute('aria-label','나만의 여행 앨범');
 document.body.append(d);const leaveAlbum=()=>{if(d.open)d.close()};
 document.addEventListener('mb:screen',leaveAlbum);
 d.onclose=()=>{document.removeEventListener('mb:screen',leaveAlbum);d.remove()};d.showModal();
 const q=x=>d.querySelector(x);
 d.innerHTML='<p>여행 사진을 펼치고 있어요…</p>';
 let own=[],err=false;
 try{own=(await db()).sort((a,b)=>b.time-a.time)}catch{err=true}
 let sample=!personal&&!own.length,city='',sort='new',list=[];
 const examples=[['pa',0,0,1],['ro',3,2,1],['il',2,0,1],['pa',0,2,2],['il',2,2,3],['ro',3,0,2]];
 function shoot(id){
 const t=CT[id];d.close();
 souvenir(t.n,t.n,[1,2,3].map((v,i)=>({src:'a/air/'+id+'-t'+v+'.jpg',alt:t.S[0][3][i]?.[1]||t.n})),0)
 }
 function choose(){
 d.innerHTML='<header><h2>어디에서 찍을까요?</h2><button>뒤로</button></header><div class="places"></div>';
 q('header button').onclick=render;
 C.forEach(([name,,id])=>{const b=document.createElement('button');b.innerHTML='<img alt="" src="'+CT[id].bg+'">'+name;b.onclick=()=>shoot(id);q('.places').append(b)})
 }
 function view(i){
 const y=d.scrollTop;
 const p=list[i];
 d.innerHTML='<header><h2></h2><button>앨범으로</button></header><img class="large" alt="여행 기념사진"><div class="row"><button>‹ 이전</button><span></span><button>다음 ›</button></div><a class="action">사진 저장하기 ↓</a>';
 q('h2').textContent=p.city+(sample?' · 추천 여행지':'');q('.large').src=p.src;
 q('a').href=p.src;q('a').download=p.city+'_기념사진.jpg';
 q('header button').onclick=()=>{render();d.scrollTop=y};
 q('.row span').textContent=(i+1)+' / '+list.length;
 d.querySelectorAll('.row button').forEach((b,j)=>{b.disabled=list.length===1;b.onclick=()=>view((i+(j?1:-1)+list.length)%list.length)});
 d.scrollTop=0;q('header button').focus()
 }
 async function render(){
 const st=stamps();
 d.innerHTML=`<header><h1>나만의 여행 앨범</h1><button>${fromPhoto?'닫기':root.classList.contains('on')?'공항 로비':'거실로'}</button></header>
 <div class="albumTabs"><button aria-pressed="${!sample}">내 사진 · ${own.length}장</button><button aria-pressed="${sample}">추천 여행지</button></div>
 <div class="passport"><b>${globe18} 내 여권 도장 · ${C.filter(c=>st[c[2]]).length} / 6</b><div class="seals"></div></div>
 <div class="row"><label>도시 <select><option value="">전체</option>${C.map(([n])=>'<option>'+n+'</option>').join('')}</select></label>
 <select aria-label="사진 순서"><option value="new">최신순</option><option value="old">오래된 순</option></select></div>
 <div class="photos">사진을 준비하고 있어요.</div>
 <p>${err?'앨범을 열지 못했어요. 브라우저 저장 설정을 확인해 주세요.':sample?'가고 싶은 곳을 골라 보세요. 직접 찍은 사진은 ‘내 사진’에 담겨요.':'이 브라우저에만 보관돼요. 인터넷 사용 기록에서 사이트 데이터를 지우면 사진도 사라져요.'}</p>
 <footer><button class="action">기념사진 찍어 보기</button></footer>`;
 q('header button').onclick=()=>d.close();
 q('footer button').onclick=choose;
 d.querySelectorAll('.albumTabs button').forEach((b,i)=>b.onclick=()=>{sample=!!i;city='';render()});
 q('.seals').innerHTML=C.map(([n,,id])=>'<div>'+(st[id]?'<svg aria-hidden="true" viewBox="45 0 210 210">'+mark(id,String(st[id]).replace(/[^0-9. 년월일-]/g,''))+'</svg>':'<i>'+plane18+'</i>')+n+'</div>').join('');
 const grid=q('.photos'),[a,b]=d.querySelectorAll('select');a.value=city;b.value=sort;
 a.onchange=()=>{city=a.value;fill()};b.onchange=()=>{sort=b.value;fill()};
 if(sample&&!demo)demo=Promise.all(examples.map(async([id,look,pos,num],i)=>{
 const time=new Date(2026,11,[29,24,20,14,8,3][i]).getTime(),city=CT[id].n;
 return {city,time,src:await demoCard('a/air/'+id+'-t'+num+'.jpg',look,pos,city,'추천 여행지')}
 }));
 async function fill(){
 const source=sample?await demo:own;if(!grid.isConnected)return;
 list=source.filter(p=>!city||p.city===city);if(sort==='old')list.reverse();
 grid.replaceChildren();
 if(!list.length)grid.innerHTML='<p>아직 사진이 없어요. 아래 버튼으로 첫 사진을 찍어 보세요.</p>';
 list.forEach((p,i)=>{const card=document.createElement('button');card.innerHTML='<img alt=""><b></b><time></time>';card.querySelector('img').src=p.src;card.querySelector('b').textContent=p.city;card.querySelector('time').textContent=sample?'추천 여행지':date(p.time);card.onclick=()=>view(i);grid.append(card)})
 }
 fill().catch(()=>{grid.textContent='여행 사진을 열지 못했어요.'})
 }
 render()
}
return {souvenir,openAlbum};
})();
const {giftShop,refreshShelf}=(()=>{
const cities=[
 ['pa','프랑스','파리','에펠탑 모형','마카롱 세트','센강을 따라 걷다 만난 에펠탑을 작은 모형으로 간직해요.','분홍 리본으로 묶은 알록달록한 마카롱이에요.'],
 ['ro','이탈리아','로마','콜로세움 모형','로마 투구','둥근 아치가 층층이 이어지는 로마의 원형 경기장이에요.','붉은 술이 달린 옛 로마 병사의 투구예요.'],
 ['ca','이집트','카이로','피라미드 모형','풍뎅이 장식','햇살에 금빛으로 빛나는 사막의 피라미드예요.','푸른빛과 금빛이 어우러진 이집트 풍뎅이 장식이에요.'],
 ['il','스위스','인터라켄','알프스 산장','스위스 소방울','눈을 소복이 이고 있는 알프스의 나무집이에요.','목장에서 들려오던 소방울 소리를 떠올려 보세요.'],
 ['zj','중국','장자제','돌기둥 산수 모형','붉은 등롱','우뚝 솟은 장자제 바위 봉우리와 푸른 소나무를 담았어요.','금빛 술이 흔들리는 붉은 등롱이에요.'],
 ['pr','체코','프라하','천문시계탑','유리 꽃병','프라하 구시가지 광장의 천문시계를 담은 모형이에요.','빛을 받으면 반짝이는 붉은 보헤미아 유리 꽃병이에요.']
];
const key='mb.travel.keepsakes.v1';
const art=i=>'<span aria-hidden="true" class="figure" style="--col:'+(i%4)+';--row:'+Math.floor(i/4)+'"></span>';
function readShelf(){
 const saved={};
 try{const v=JSON.parse(localStorage.getItem(key)||'{}');for(let i=0;i<12;i++)if(typeof v[i]==='string')saved[i]=v[i]}catch{}
 return saved
}
const refreshShelf=()=>{
 const btn=document.getElementById('shelfOpen');
 if(btn)btn.textContent='내 진열장 · '+Object.keys(readShelf()).length+'개'
};
window.addEventListener('storage',e=>{if(e.key===key||e.key===null)refreshShelf()});
const giftShop=(id,startShelf=false)=>{
 const d=document.createElement('dialog');d.className='giftStore';d.setAttribute('aria-label','세계 기념품 가게');
 let current=Math.max(0,cities.findIndex(c=>c[0]===id)),saved=readShelf(),focus=-1;
 const has=i=>Object.hasOwn(saved,i),total=()=>Object.keys(saved).length;
 d.innerHTML='<div class="inside"><header><h1>세계 기념품 가게</h1><button class="exit">'+(id?'여권으로':root.classList.contains('on')?'공항 로비':'거실로')+'</button></header><div class="switch"><button>기념품 고르기</button><button></button></div><section></section><p class="help">기념품은 무료예요. 이 브라우저에만 보관돼요.</p></div>';
 document.body.append(d);const q=s=>d.querySelector(s),section=q('section'),[shop,shelf]=d.querySelectorAll('.switch button');
 const leave=()=>d.close();d.onclose=()=>{document.removeEventListener('mb:screen',leave);d.remove()};document.addEventListener('mb:screen',leave);
 q('.exit').onclick=leave;shop.onclick=()=>browse(current);shelf.onclick=()=>display();
 function tab(show){
 shop.setAttribute('aria-pressed',!show);shelf.setAttribute('aria-pressed',show);shelf.textContent='내 진열장 · '+total()+'개';d.scrollTop=0
 }
 function browse(k){
 current=(k+6)%6;tab(false);
 const [code,country,name]=cities[current];
 section.innerHTML='<div class="town"><button aria-label="이전 도시">‹</button><div><small>'+country+' · '+(current+1)+' / 6</small><h2>'+name+'</h2></div><button aria-label="다음 도시">›</button></div><nav></nav><div class="pair"></div>';
 q('.town').style.backgroundImage='linear-gradient(90deg,#09253533,#062037af,#09253533),url(a/air/'+code+'-t1.jpg)';
 q('.town button').onclick=()=>browse(current-1);q('.town button:last-child').onclick=()=>browse(current+1);
 cities.forEach((c,j)=>{let b=document.createElement('button');b.textContent=c[2];b.setAttribute('aria-pressed',j===current);b.onclick=()=>browse(j);q('nav').append(b)});
 for(let i=current*2;i<current*2+2;i++){
 const b=document.createElement('button');b.innerHTML=art(i)+'<strong>'+cities[current][3+i%2]+'</strong><span class="pick">'+(has(i)?'✓ 진열 중':'자세히 보기')+'</span>';b.onclick=()=>detail(i,false);q('.pair').append(b)
 }
 }
 function detail(i,fromShelf){
 const c=cities[i>>1],popup=document.createElement('dialog');popup.className='giftDetail';popup.setAttribute('aria-label',c[3+i%2]);
 popup.innerHTML='<small>'+c[1]+' · '+c[2]+'</small>'+art(i)+'<h2>'+c[3+i%2]+'</h2><p>'+c[5+i%2]+'</p><p role="status"></p><button class="primary"></button><button class="cancel">돌아가기</button>';
 d.append(popup);popup.onclose=()=>popup.remove();popup.querySelector('.cancel').onclick=()=>popup.close();
 const b=popup.querySelector('.primary'),msg=popup.querySelector('[role=status]');
 if(has(i))msg.textContent=saved[i]+'에 담았어요.';
 b.textContent=has(i)?(fromShelf?'이 도시 둘러보기':'내 진열장 보기'):'내 진열장에 놓기';
 b.onclick=()=>{
 if(has(i)){popup.close();fromShelf?browse(i>>1):display(i);return}
 const next={...saved,[i]:new Date().toLocaleDateString('ko-KR',{month:'long',day:'numeric'})};
 try{localStorage.setItem(key,JSON.stringify(next));saved=next;refreshShelf()}catch{msg.textContent='저장할 수 없어요. 브라우저 저장 설정을 확인해 주세요.';return}
 popup.close();display(i,true)
 };popup.showModal()
 }
 function display(i=-1,added=false){
 tab(true);focus=i;
 section.innerHTML='<div class="caseTitle" role="status">'+(total()?'기념품을 누르면 크게 볼 수 있어요.':'어느 도시의 기념품부터 골라 볼까요?')+'</div><div class="cabinet"></div><button class="more">다른 도시 둘러보기</button>';
 if(added)q('.caseTitle').textContent='진열장에 놓았어요 · '+cities[i>>1][3+i%2];
 let order=Object.keys(saved).map(Number);if(i>=0)order=[i,...order.filter(j=>j!==i)];
 for(let j=0;j<Math.max(6,Math.ceil(total()/3)*3);j++){
 const b=document.createElement('button'),n=order[j];
 if(n===undefined){b.className='vacant';b.innerHTML='<span>＋</span>고르기';b.onclick=()=>browse(cities.findIndex((_,k)=>!has(2*k)||!has(2*k+1)))}
 else{const c=cities[n>>1];b.innerHTML=art(n)+'<small>'+c[2]+'</small><b>'+c[3+n%2]+'</b><time></time>';b.querySelector('time').textContent=saved[n];b.onclick=()=>detail(n,true);if(n===focus)b.className='chosen'}
 q('.cabinet').append(b)
 }
 q('.more').onclick=()=>browse(current+1)
 }
 if(startShelf)display();else browse(current);d.showModal()
}
return {giftShop,refreshShelf};
})();

X=CT.il;DIR='a/air/il-';
window.mbHomeTravel=kind=>kind===2?openAlbum():giftShop(null,true);
if(root.classList.contains('on'))board();
/* 방을 나가면 소리와 그림을 모두 멈추고, 다시 들어오면 안내판부터 */
document.addEventListener('mb:screen',e=>{if(e.detail=='airport')board();else if(V.innerHTML){cancelAnimationFrame(raf);stopRun();if(mus){const m=mus;mus=null;m.g.gain.setTargetAtTime(0,A.currentTime,.08);m.s.stop(A.currentTime+.5)}wantMus=false;V.innerHTML=''}});
document.addEventListener('visibilitychange',()=>{if(A){if(document.hidden)A.suspend();else if(root.classList.contains('on'))A.resume()}});

})();
