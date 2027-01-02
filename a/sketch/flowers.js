// Draw once when the garden changes. No WebGL, animation loop or external requests.
(() => {
  'use strict';
  const names = ['해바라기','튤립','코스모스','장미','수국','국화','작약','동백','철쭉','참나리','해당화','찔레꽃'];
  const colors = ['#ffba20','#f14a41','#efa3c6','#cf2342','#9597ef','#f3ae24','#ffb6c9','#e92e3b','#ed5096','#f7923d','#dd2979','#fffef2'];
  const assets = new Map();
  function load(url) {
    if (!assets.has(url)) {
      const img = new Image();
      img.src = url;
      assets.set(url, img.decode().then(()=>img).catch(e=>{assets.delete(url);throw e}));
    }
    return assets.get(url);
  }
  function portrait() {
    const svg = window.vPortrait11(window.__mbMe(), '', 'garden');
    const doc = new DOMParser().parseFromString(svg,'text/html');
    const el = doc.querySelector('svg');
    el.setAttribute('width',520);el.setAttribute('height',650);
    const img = new Image();
    img.src = 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(el));
    return img.decode().then(()=>img);
  }
  function ink(c, path, color, fill, width=2) {
    c.strokeStyle=color; c.lineWidth=width;
    const p = new Path2D(path);
    if (fill) { c.fillStyle=fill; c.fill(p); }
    c.stroke(p);
  }
  function oval(c,x,y,w,h,fill,angle=0) {
    c.fillStyle=fill;
    c.beginPath();c.ellipse(x,y,w,h,angle,0,Math.PI*2);c.fill();
  }
  function leaf(c,x,y,angle,size) {
    c.save();c.translate(x,y);c.rotate(angle);c.scale(size,size);
    const green=c.createLinearGradient(-17,-65,18,-20);
    green.addColorStop(0,'#f7ed80');green.addColorStop(.38,'#95bc35');green.addColorStop(1,'#397131');
    ink(c,'M0 0 Q-37 -23 -4 -77 Q33 -38 0 0Z','#426523',green,2.8);
    ink(c,'M0 -3 Q-4 -29 -4 -68 M-2 -20 l-9 -15 M-3 -32 l10 -18','#d3e885',null,1.6);
    c.restore();
  }
  function growth(c,stage,idx,flip) {
    if(stage === 1) {
      ink(c,'M-48 1 Q-33 -28 -10 -23 Q18 -34 47 0 Q0 18 -48 1','#6d391a','#a76032',3);
      ink(c,'M-38 -8 Q-17 -29 13 -18','#e3a66b',null,4);
      for(let j=0;j<8;j++)oval(c,-28+8*j,-8+Math.sin(j*22)*5,3,2,'#6d3b22');
      return;
    }
    c.save(); c.scale(flip,1);
    const h=[0,0,59,138,209][stage];
    for(const [col,thick] of [['#36551b',12],['#86ab33',7],['#d0da62',2]]) {
      ink(c,'M0 1 Q-14 '+(-h*.46)+' 2 '+(-h),col,null,thick);
    }
    if(stage>2) {
      leaf(c,-5,-40,-1.18,1.26);leaf(c,-3,-57,1,1.15);
      leaf(c,-5,-85,-.92,1.13);leaf(c,-4,-107,1.22,.94);
    }
    if(stage===4) {
      leaf(c,-1,-139,-.74,.92);leaf(c,-2,-160,1.02,.76);
      c.translate(2,-h);
      ink(c,'M0 2 C-46 -18 -24 -66 -3 -79 Q52 -26 0 2Z','#7c4821',colors[idx]||'#e699b0',3);
      ink(c,'M-3 -66 Q-22 -41 -15 -27','#ffebc6',null,4);
      ink(c,'M0 5 Q-23 -4 -34 -45 Q-14 -34 0 -17 Q12 -34 35 -39 Q19 0 0 5Z','#3b6420','#89a739',3);
    } else {
      leaf(c,1,-h+8,-.94,.91);leaf(c,0,-h+13,.91,.99);
    }
    c.restore();
  }
  // Roots are fixed to the two rows of soil in the hand-drawn background.
  const rows = [[575,606,1.07,-5],[879,590,1.15,2],[1187,607,1.03,8],
                [490,714,.78,-10],[751,706,.91,6],[1014,719,.87,-6],[1272,709,.81,9]];
  function draw(c,bg,sheet,avatar,crop,stage,legacy) {
    c.drawImage(bg,0,0,1536,1024);
    c.lineJoin='round';c.lineCap='round';
    oval(c,266,739,117,29,'#75512561');
    c.drawImage(avatar,102,350,326,407);
    const mix=[2,0,4,1,3,5,6];
    for(const [i,[x,y,s,deg]] of rows.entries()) {
      const idx = crop ? names.indexOf(crop) : mix[i];
      c.save(); c.translate(x,y);c.scale(s,s);
      oval(c,0,5,71,17,'#361c1370');
      oval(c,0,1,45,10,'#24141085');
      c.rotate(deg*Math.PI/180);
      if(stage<5)growth(c,stage,idx,i%2?1:-1);
      else if(idx>=0) {
        const height=[324,279,271,261,267,265,260,260,244,276,253,233][idx];
        const unit=sheet.naturalWidth/4;
        c.drawImage(sheet,(idx%4)*unit,Math.floor(idx/4)*unit+1,unit,unit-3,-height/2,-height,height,height);
      } else if(legacy) c.drawImage(legacy,-145,-288,290,290);
      c.restore();
      for(let k=0;k<10;k++)oval(c,x-33+7*k,y+4+Math.sin(k*2)*4,6,3,k%3?'#814320':'#ae6233');
    }
  }
  let revision=0;
  async function render(box,{crop,stage,preview,oldPlant},fallback) {
    const token=++revision;
    const display=preview||crop;
    const step=preview||!crop?5:stage;
    const label=preview?preview+' · 꽃이 활짝 핀 모습':crop?crop+' 성장 '+stage+'단계':'여러 가지 꽃이 핀 마을 꽃밭';
    box.setAttribute('aria-label',label);
    box.dataset.ready='no';
    try {
      const legacy=display && !names.includes(display)
        ? load('data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 80 80">'+oldPlant(40,78,display,5,1.3)+'</svg>')):null;
      const images=await Promise.all([load('a/sketch/garden.webp'),load('a/sketch/flowers.webp'),portrait(),legacy]);
      if(token!==revision)return;
      const canvas=document.createElement('canvas');
      canvas.width=1536;canvas.height=1024;
      const ctx=canvas.getContext('2d');
      ctx.imageSmoothingQuality='high';
      draw(ctx,images[0],images[1],images[2],display,step,images[3]);
      box.querySelector('canvas')?.remove();
      box.append(canvas);
      box.querySelector('.r2hero').hidden=true;
      box.querySelector('#gdL')?.setAttribute('hidden','');
      box.dataset.ready='yes';
    } catch(e) {
      if(token!==revision)return;
      box.querySelector('canvas')?.remove();
      box.dataset.ready='fallback';
      fallback();
    }
  }
  function save(box,crop,notify) {
    const canvas=box.querySelector('canvas');
    if (!canvas || box.dataset.ready!=='yes') return notify('그림이 준비된 뒤 다시 눌러 주세요.');
    canvas.toBlob(blob=>{
      if(!blob)return notify('그림을 만들지 못했어요. 다시 눌러 주세요.');
      const a=document.createElement('a');
      a.href=URL.createObjectURL(blob);
      a.download='내 꽃밭 - '+crop+'.png';
      a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),60000);
    }, 'image/png');
  }
  function thumb(name) {
    const i=names.indexOf(name);
    return '<span aria-hidden="true" class="petal65" style="background-position:'+(i%4*100/3)+'% '+Math.floor(i/4)*50+'%"></span>';
  }
  window.GardenSketch={render,thumb,save};
})();
window.GardenSketch.sprinkle = function(box) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for(let i=0;i<32;i++){
    const drop=document.createElement('span');
    drop.className='dew65';
    drop.style.left=(31+(i*23)%55)+'%';
    drop.style.top=(23+(i*7)%13)+'%';
    drop.style.animationDelay=(i*17)+'ms';
    box.append(drop);
    setTimeout(()=>drop.remove(),1500);
  }
};
