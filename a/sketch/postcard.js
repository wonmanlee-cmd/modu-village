(() => {
  const el = id => document.getElementById(id);
  const dialog=el('pc65'), view=el('pcView'), msg=el('pcMsg'), sender=el('pcFrom'), notice=el('pcNotice'), save=el('pcSave');
  const presets=['꽃이 참 예쁘게 피었어요.\n함께 보고 싶어요.', '늘 곁에 있어 줘서 고마워요.\n이 꽃을 선물할게요.', '끼니 잘 챙겨 드시고\n늘 건강하세요.'];
  const choices=dialog.querySelectorAll('[data-pick]');
  const context=view.getContext('2d');
  const font='700 76px Memoir25, serif';
  const segments=window.Intl?.Segmenter && new Intl.Segmenter('ko',{granularity:'grapheme'});
  let picture, pending=false;
  // 긴 글과 줄바꿈을 모두 담되, 작은 화면에서도 저장 가능한 크기로 그린다.
  function wrap(text){
    const rows=[];
    context.font=font;
    for(const part of text.split(/\n+/)){
      let line='';
      const letters=segments?Array.from(segments.segment(part),s=>s.segment):Array.from(part);
      for(const letter of letters){
        if(context.measureText(line+letter).width>1240){
          const pivot=line.lastIndexOf(' ');
          if(pivot>line.length/2){rows.push(line.slice(0,pivot));line=line.slice(pivot+1)}
          else {rows.push(line);line=''}
        }
        line=(line+letter).trimStart();
      }
      if(line)rows.push(line);
    }
    return rows;
  }
  function draw(){
    if(!picture)return;
    const c=context, text=msg.value.trim(), sign=sender.value.trim(), lines=wrap(text);
    const by=sign?wrap(sign+' 드림'):[];
    const count=Math.max(1,lines.length);
    const pitch=Math.min(101,Math.floor((4096-1170-by.length*88)/count));
    const height=1170+count*pitch+by.length*88;
    if(view.height!==height)view.height=height;
    const h=view.height;
    c.fillStyle='#fff9e9';c.fillRect(0,0,1440,h);
    c.strokeStyle='#c9a568';
    for(const offset of [22,32]){
      c.lineWidth=offset===22?3:1.5;c.strokeRect(offset,offset,1440-offset*2,h-offset*2);
    }
    c.drawImage(picture,56,56,1328,885);
    c.save();c.translate(720,1016);
    for(const dir of [-1,1]){
      c.save();c.scale(dir,1);c.beginPath();c.moveTo(37,0);c.quadraticCurveTo(97,-3,150,7);c.lineWidth=3;c.strokeStyle='#76835a';c.stroke();
      for(let j=0;j<3;j++){
        c.fillStyle=['#7b945a','#98ab76','#a0b884'][j];c.beginPath();c.ellipse(64+34*j,j===1?11:-7,20,7,j===1 ? 0.55 : -0.44,0,Math.PI*2);c.fill();
      }
      c.restore();
    }
    c.fillStyle='#ce654a';
    c.beginPath();c.moveTo(0,24);c.bezierCurveTo(-62,-15,-13,-37,0,-14);c.bezierCurveTo(13,-37,62,-15,0,24);c.fill();c.restore();
    c.textAlign='center';c.textBaseline='middle';c.fillStyle='#243f36';c.font=font;
    lines.forEach((line,i)=>c.fillText(line,720,1133+i*pitch));
    c.font='700 63px Memoir25, serif';c.fillStyle='#75502b';
    by.forEach((line,i)=>c.fillText(line,720,1133+lines.length*pitch+i*88));
    view.setAttribute('aria-label',[text,...by].join(' '));
    el('pcCount').textContent=msg.value.length+' / 60자';
    choices.forEach((btn,i)=>btn.setAttribute('aria-pressed',String(msg.value===presets[i])));
    save.disabled=!text||pending;
    notice.textContent=text?'':'전할 말을 고르거나 적어 주세요.';
  }
  msg.value=presets[0];
  for(const field of [msg,sender])field.addEventListener('input',draw);
  const undo=document.createElement('button');
  undo.type='button';undo.textContent='내가 쓴 글로 돌아가기';undo.hidden=true;
  msg.after(undo);
  let custom='';
  undo.onclick=()=>{msg.value=custom;undo.hidden=true;draw();msg.focus()};
  choices.forEach((btn,i)=>btn.onclick=()=>{
    if(msg.value.trim()&&!presets.includes(msg.value)){
      custom=msg.value;undo.hidden=false;
    }
    msg.value=presets[i];draw();
  });
  function open(source) {
    if (dialog.open) return;
    picture = source;
    draw();
    dialog.showModal();
    dialog.scrollTop = 0;
    document.fonts.load(font, '안부').then(draw).catch(() => {});
  }

  // 같은 꽃을 보며 창을 다시 열면 작성 중인 문구를 그대로 보여 준다.
  // 꽃을 거두거나 꽃밭을 떠날 때는 입력 내용과 미리보기를 함께 비운다.
  function clear() {
    if (dialog.open) dialog.close();
    picture = null;
    custom = sender.value = notice.textContent = '';
    msg.value = presets[0];
    undo.hidden = true;
    view.height = 1;
    view.removeAttribute('aria-label');
  }

  dialog.querySelector('[data-close-card]').onclick = () => dialog.close();
  document.addEventListener('mb:screen', e => {
    if (picture && e.detail !== 'garden') clear();
  });

  save.onclick = async () => {
    if (pending || !msg.value.trim()) return;
    pending = true;
    save.disabled = true;
    const source = picture;
    try {
      const blob = await new Promise(resolve => view.toBlob(resolve, 'image/png'));
      if (source !== picture || !dialog.open) return;
      if (!blob) throw Error();
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = '안부-엽서.png';
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(link.href), 60000);
      notice.textContent = '기기의 다운로드 목록에서 엽서 그림을 확인해 주세요.';
    } catch {
      notice.textContent = '그림을 만들지 못했어요. 다시 눌러 주세요.';
    } finally {
      pending = false;
      save.disabled = !msg.value.trim();
    }
  };
  window.GardenPostcard = { open, clear };
})();
