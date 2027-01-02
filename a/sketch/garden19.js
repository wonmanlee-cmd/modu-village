// 꽃밭 화면의 기록은 기존 재배 상태를 읽기만 한다.
(() => {
  const root = document.getElementById('garden');
  const book = root.querySelector('#gardenBook');
  const pages = book.querySelector('.gardenPages');
  const title = book.querySelector('h2');
  const box = root.querySelector('#gdV');
  let plant, types, notify;
  const seed = '<path d="M12 36Q29 30 27 15Q10 13 12 36" fill="#ce9145" stroke="#764522"/><path d="M15 32L23 21" stroke="#fbe8ae"/>';
  const sprout = '<path d="M24 40V20M24 32Q4 32 5 17Q19 16 24 32M24 24Q25 7 43 8Q42 24 24 24" fill="#a8cd66"/>';
  const leaf = '<path d="M24 41V10M24 36Q9 39 5 26Q17 24 24 36M24 31Q25 18 43 21Q37 33 24 31M24 23Q10 23 9 10Q22 11 24 23" fill="#79b45c"/>';
  const bud = leaf+'<path d="M24 17Q12 13 20 3L24 6L29 2Q35 13 24 17" stroke="#933d39" fill="#ff947e"/>';
  const icon = d => `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true" stroke="#36623d" stroke-width="2" stroke-linejoin="round">${d}<path d="M5 44Q22 33 43 44" fill="#b17b49" stroke="#865734"/></svg>`;
  const steps = () => {
    const {crop,stage} = plant;
    const kind = types[crop].kind;
    const names = [kind,kind==='묘목'?'새잎':'새싹','잎','봉오리','활짝'];
    const first = kind==='묘목'?'<path d="M24 39V13M24 28L14 18M24 22L33 12" stroke="#764626" stroke-width="4"/><path d="M24 16Q14 12 17 4Q27 6 24 16" fill="#78aa55"/> ':kind==='씨앗'?seed:'<path d="M24 8C25 19 40 20 36 32S8 42 12 26L24 8" fill="#ecbd81" stroke="#995d39"/>';
    const icons = [first,sprout,leaf,bud].map(icon);
    icons.push(types[crop].old || !window.GardenSketch ? icon(bud) : GardenSketch.thumb(crop));
    return `<ol class="grow19" aria-label="현재 ${stage}단계">${names.map((n,i)=>`<li ${i+1===stage?'aria-current="step"':''} class="${i<stage?'grown':''}">${icons[i]}<span>${n}</span></li>`).join('')}</ol>`;
  };
  window.Garden19 = {
    update(state, view, crops, toast) {
      notify = toast;
      plant = state;
      types = crops;
      root.dataset.bloom = state.stage>=5 && !view ? 'yes':'no';
      root.querySelector('#gardenZoom').hidden = !window.GardenSketch || view==='pour';
    }, steps
  };
  function open(label, content) {
    title.textContent = label;
    pages.innerHTML = content;
    book.showModal();
    book.scrollTop = 0;
  }
  book.querySelector('button').onclick = () => book.close();
  book.addEventListener('close', () => pages.replaceChildren());
  document.addEventListener('mb:screen',e=>{ if(e.detail!=='garden' && book.open) book.close(); });
  root.querySelector('#gardenLog').onclick = () => {
    const {total,crop,stage} = plant;
    open('내 꽃밭 기록',`<div class="harvest19"><span>지금까지 꽃을 거둔 횟수</span><strong></strong></div>
      ${crop ? `<h3>${stage>=5?'활짝 핀 꽃':'키우는 꽃'} · ${crop}</h3>${steps()}` : '<p>꽃을 골라 심으면 자라는 모습을 여기서 볼 수 있어요.</p>'}
      <p>꽃을 거둘 때마다 한 번씩 더해져요.</p>`);
    pages.querySelector('strong').textContent = (total||0)+'번';
  };
  root.querySelector('#gardenZoom').onclick = () => {
    const original = box.querySelector('canvas');
    if (!original || box.dataset.ready!=='yes') return notify('꽃밭 그림을 준비하고 있어요. 잠시 뒤 다시 눌러 주세요.');
    open('꽃밭 크게 보기',`<div class="pan19" tabindex="0"><canvas width="1536" height="1024" role="img"></canvas></div>
      <div class="scale19"><button type="button">− 작게</button><button type="button">＋ 크게</button></div>
      <p>그림을 끌어 옆으로 움직여 보세요.</p>`);
    const pan = pages.querySelector('.pan19'), scene = pan.querySelector('canvas');
    scene.setAttribute('aria-label',box.getAttribute('aria-label'));
    scene.getContext('2d').drawImage(original,0,0);
    const [minus,plus] = pages.querySelectorAll('button');
    function resize(level) {
      const x = (pan.scrollLeft+pan.clientWidth/2)/pan.scrollWidth;
      const y = (pan.scrollTop+pan.clientHeight/2)/pan.scrollHeight;
      scene.style.width = [100,150,210,300][level]+'%';
      pan.scrollLeft = x*pan.scrollWidth-pan.clientWidth/2;
      pan.scrollTop = y*pan.scrollHeight-pan.clientHeight/2;
      minus.disabled = level===0;
      plus.disabled = level===3;
      minus.onclick = () => resize(level-1);
      plus.onclick = () => resize(level+1);
    }
    resize(2);
    pan.scrollLeft = pan.scrollWidth*.56-pan.clientWidth/2;
    pan.scrollTop = (pan.scrollHeight-pan.clientHeight)/2;
    // 휴대폰은 기본 스크롤, 마우스는 누른 위치를 기준으로 움직인다.
    let drag;
    pan.onpointerdown = e => {
      if (e.pointerType==='touch'||e.button!==0) return;
      pan.setPointerCapture(e.pointerId);
      drag = [pan.scrollLeft+e.clientX,pan.scrollTop+e.clientY];
    };
    pan.onpointermove = e => {
      if (!drag || !pan.hasPointerCapture(e.pointerId)) return;
      pan.scrollLeft = drag[0]-e.clientX;
      pan.scrollTop = drag[1]-e.clientY;
    };
    pan.onlostpointercapture = () => { drag = null; };
  };
})();
