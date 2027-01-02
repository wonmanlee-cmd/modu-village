// Node 20+   node --test tests/preflight.test.cjs
// Offline logic tests. DOM, playback, timers and device storage are simulated.
// Run against trusted local index.html only. No network, packages or user data.
const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const {webcrypto} = require('node:crypto')
const html = fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8')
function section(start,end) {
  const a = html.indexOf(start), b = html.indexOf(end,a+start.length)
  assert.ok(a >= 0 && b > a, '코드 구간 확인 필요 '+start+' / '+end)
  return html.slice(a,b)
}
function ui(active='village') {
  const nodes = new Map(), events = {}, session = new Map()
  function $(key) {
    if(key==='.screen.on') return $('#'+active)
    if(key==='#welfare.screen.on') return active==='welfare' ? $('#welfare') : null
    if(!nodes.has(key)) nodes.set(key,{
      id:key.slice(1), style:{}, handlers:{},
      addEventListener(name,fn){this.handlers[name]=fn},
      showModal(){this.open=true},close(){this.open=false},
      focus(){document.activeElement=this},setAttribute(){},
      querySelector:k=>k.startsWith('.back')?null:$(k),
      contains:()=>false,remove(){nodes.delete('#'+this.id)},
      classList:{contains:k=>k==='screen',toggle(k,on){if(k==='on'&&on)active=key.slice(1)},add(){},remove(){}}
    })
    return nodes.get(key)
  }
  const document = {
    addEventListener(k,fn){(events[k]??=[]).push(fn)},
    dispatchEvent(e){for(const fn of events[e.type]||[])fn(e)},
    getElementById:id=>['gameF','gameAccess'].includes(id)?nodes.get('#'+id):$('#'+id),
    querySelector:()=>null,
    createElement:t=>$(t==='iframe'?'#gameF':'#gameAccess'),
    body:{append(){}}
  }
  document.documentElement=$('#root')
  const ctx = {document,$,$$:k=>k==='.screen'?[...nodes.values()]:[],URL,Event,CustomEvent,
    location:new URL('https://example.invalid/'),requestAnimationFrame:f=>f(),
    scrollTo(x,y){ctx.scrollY=y},setTimeout(){},clearTimeout(){},toast(){},
    sessionStorage:{setItem:(k,v)=>session.set(k,v),getItem:k=>session.get(k)??null,removeItem:k=>session.delete(k)}}
  ctx.window=ctx
  for(const id of ["village","lobby","welfare","uvartchk","uvdailychk"]) $("#"+id)
  return ctx
}
test('첫 방문 안내 → 자유롭게 둘러보기 → 재방문',()=>{
  const store=new Map()
  for(const first of [true,false]){
    const c=ui()
    Object.assign(c,{store,here:'village',MBME:{returning:()=>false}})
    vm.runInNewContext(section("const firstVisit = $('#vFirstVisit')",'// ── 함께 있기'),c)
    const arrive=()=>c.document.dispatchEvent(new Event('mb:arrival'))
    arrive()
    assert.equal(!!c.$('#vFirstVisit').open,first)
    if(first)c.$('#vFirstExplore').handlers.click()
    arrive()
    assert.ok(!c.$('#vFirstVisit').open)
    assert.equal(c.$('.screen.on').id,'village')
  }
})
const nav=()=>section("const backSelector = '.back", 'window.MBNAV =')+'window.MBNAV={backTarget,openActivityRoom}'
test('창작·생활 교실 활동 페이지를 거쳐 1층 위치 복원',()=>{
  for(const [key,id] of [['creative','uvartchk'],['daily','uvdailychk']]){
    const c=ui('welfare')
    vm.runInNewContext(nav(),c)
    c.scrollY=613
    c.go(id)
    const link={href:'https://example.invalid/ai-sample.html',closest:()=>c.$('.screen.on')}
    c.document.dispatchEvent({type:'click',target:{closest:()=>link}})
    const next=ui()
    next.sessionStorage=c.sessionStorage
    next.document.referrer=link.href
    vm.runInNewContext(nav(),next)
    assert.ok(next.MBNAV.openActivityRoom(key))
    assert.equal(next.$('.screen.on').id,id)
    next.go(next.MBNAV.backTarget(next.$('.screen.on'),{dataset:{go:'lobby'}}))
    assert.equal(next.$('.screen.on').id,'welfare')
    assert.equal(next.scrollY,613)
  }
})
test('1층 게임방 오류 전환 중 나가기',()=>{
  for(const reason of ['graphics','load-error']){
    const c=ui('welfare')
    Object.assign(c,{hSync(){},hSoon(){},addEventListener(k,f){c[k]=f}})
    const button=c.$('#gameLink')
    button.dataset={go:'gameroom'}
    button.closest=()=>c.$('.screen.on')
    button.focus()
    vm.runInNewContext('let gameT,gameBack,hG;'+section('const gameShut =','const drawUV =')+
      section('// 이동\n  document.addEventListener(\'click\', e => {',"const t = e.target.closest('[data-toast]')")+'});',c)
    c.document.dispatchEvent({type:'click',target:{closest:()=>button}})
    const frame=c.document.getElementById('gameF')
    frame.contentWindow={}
    const panel=c.document.getElementById('gameAccess')
    const exit=panel.querySelector('[data-game-exit]')
    assert.equal(c.$('[data-game-options]').hidden,true)
    c.message({origin:c.location.origin,source:frame.contentWindow,data:{gameroom:reason}})
    assert.equal(c.$('[data-game-options]').hidden,false)
    assert.ok(!c.document.getElementById('gameF'))
    assert.equal(c.document.getElementById('gameAccess'),panel)
    exit.onclick()
    assert.ok(!c.document.getElementById('gameAccess'))
    assert.equal(c.__gameOn,false)
    assert.equal(c.document.activeElement,button)
    assert.equal(c.$('.screen.on').id,'welfare')
  }
})
test('라디오 마을 멈춤·다른 소리 시작·이어듣기',()=>{
  const c=ui()
  c.Audio=class {
    paused=true
    set src(v){this.currentTime=0}
    pause(){this.paused=true}
    async play(){this.paused=false}
    addEventListener(){}
  }
  c.$('#radio-news').textContent='sample.mp3'
  vm.runInNewContext(section('const audio = new Audio();\n  audio.volume = .8','// 방송 고르기:')+'window.player=audio',c)
  const play=c.$('#allPlay').handlers.click
  play()
  c.player.currentTime=42.5
  c.document.dispatchEvent(new Event('mb:screen'))
  assert.equal(c.$('#vRadioControl').hidden,false)
  for(const stop of [c.$('#vRadioPause').handlers.click, ...['mb:room-sound','mb:board'].map(k=>()=>c.document.dispatchEvent(new Event(k)))]){
    stop()
    assert.ok(c.player.paused)
    play()
    assert.ok(!c.player.paused)
    assert.equal(c.player.currentTime,42.5)
  }
})
function page(seed={}, voices=new Map(), choices=[]) {
  const storage=new Map(Object.entries(seed)), localStorage={
    getItem:k=>storage.get(k)??null, setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)};
  const confirmations=[], nodes={}, reads=[], session=new Map(), listeners={}, resumed=[];
  let file,reloads=0;
  const node=id=>nodes[id]??={
    textContent:'',addEventListener(k,f){this[k]=f;},focus(){},
    showModal(){reads.push([node('memoDraftQuestion').textContent,node('memoDraftLocal').textContent,node('memoDraftBackup').textContent]);const choice=choices.shift();if(choice==='escape')this.close();else node({local:'memoKeepLocal',backup:'memoUseBackup',cancel:'memoCancelRestore'}[choice]).onclick();},
    close(choice){if(choice!==undefined)this.returnValue=choice;this['closeEvent']?.();}
  };
  node('memoDraftDialog').addEventListener=function(k,v){this.closeEvent=v;};
  const doc={getElementById:node,addEventListener(){},body:{append(){}},createElement:()=>({click(){},remove(){}})};
  const context={document:doc,window:{addEventListener(k,v){listeners[k]=v;},go(){},MBSTORYQuestion:()=> '가상 질문',MBSTORYResumeDraft:k=>resumed.push(k)},localStorage,
    sessionStorage:{setItem:(k,v)=>session.set(k,v),getItem:k=>session.get(k),removeItem:k=>session.delete(k)},requestAnimationFrame(){},location:{reload(){reloads++;}},
    TextEncoder,TextDecoder,Blob,crypto:webcrypto,setTimeout(){},confirm:msg=>{confirmations.push(msg);return true;},
    URL:{createObjectURL(v){file=v;return 'blob:synthetic';},revokeObjectURL(){}},MBVOICE:{
      readVoice:async k=>voices.get(k),backupBatch:async(rows,remove)=>{for(const [k,v] of rows)remove?voices.delete(k):voices.set(k,v);}
    }};
  const s=section('// Portable autobiography v1:', '</script>');
  vm.runInNewContext(s.replace("  el('Save').onclick", "  globalThis.testBackup={save,restore,backupStamp,showBackupHistory};\n  el('Save').onclick"),context);
  return {...context.testBackup,confirmations,localStorage,file:()=>file,storage,voices,reads,node,listeners,resumed,reloads:()=>reloads};
}
const record=(k,v)=>({[k]:JSON.stringify(v)});
const draft=(x)=>record('mb.storydraft',x);
const raw=(p)=>JSON.parse(p.storage.get('mb.storydraft') ?? '{}');
const sample={done:['0-0'],pages:[{id:'voice',k:'0-0',vid:'stest1',a:'저장한 글',len:1,when:'12월 30일'}]};
const savedStory=record('mb.story',sample);
const voice=new Map([['stest1',{buf:Uint8Array.from([82,73,70,70,0,0,0,0,87,65,86,69]).buffer,type:'audio/wav'}]]);
test('자서전 글·녹음·임시저장 복구와 충돌 선택 및 취소',async()=>{
  const src=page({...savedStory,...draft({'0-1':'백업의 첫 글','1-1':'백업의 다음 글'})},voice);
  await src.save();
  const target=page(draft({'0-1':'이 기기에서 쓴 글','1-1':'이 기기에서 쓴 다음 글'}),new Map(),['local','backup']);
  await target.restore(src.file());
  assert.deepEqual(raw(target),{'0-1':'이 기기에서 쓴 글','1-1':'백업의 다음 글'});
  assert.equal(target.reads.length,2);
  assert.equal(target.voices.size,1);
  target.listeners.load();
  assert.equal(target.node('memoContinueDraft').hidden,false);
  target.node('memoContinueDraft').onclick();
  assert.deepEqual(target.resumed,['1-1']);
  assert.equal(JSON.parse(target.storage.get('mb.story')).pages[0].a,'저장한 글');
  const empty=page();await empty.restore(src.file());assert.deepEqual(raw(empty),{'0-1':'백업의 첫 글','1-1':'백업의 다음 글'});
  await empty.restore(src.file());assert.equal(empty.reads.length,0);assert.equal(empty.reloads(),1);
  for (const cancel of ['cancel','escape']) {
    const target=page(draft({'0-1':'초기 첫 글','1-1':'초기 다음 글'}),new Map(),['backup',cancel]);
    await target.restore(src.file());
    assert.deepEqual(raw(target),{'0-1':'초기 첫 글','1-1':'초기 다음 글'});
    assert.equal(target.voices.size,0);assert.equal(target.reloads(),0);assert.equal(target.storage.has('mb.story'),false);
  }
  const draftOnly=page(draft({'2-0':'임시저장만 있어요'}));await draftOnly.save();
  const dest=page();await dest.restore(draftOnly.file());assert.deepEqual(raw(dest),{'2-0':'임시저장만 있어요'});
  const legacy=page(draft({'3-0':'이 기기의 임시저장'}));
  const restored=JSON.parse(target.storage.get('mb.story')).pages[0]
  assert.deepEqual(new Uint8Array(target.voices.get(restored.vid).buf),new Uint8Array(voice.get('stest1').buf))
  // Earlier v1 backups have no drafts field.
  const file=src.file()
  const n=new DataView(await file.slice(0,4).arrayBuffer()).getUint32(0)
  const manifest=JSON.parse(await file.slice(68,68+n).text())
  delete manifest.drafts
  const head=Buffer.from(JSON.stringify(manifest))
  const length=Buffer.alloc(4)
  length.writeUInt32BE(head.length)
  const hash=require('node:crypto').createHash('sha256').update(head).digest('hex')
  await legacy.restore(new Blob([length,hash,head,file.slice(68+n)]))
  assert.deepEqual(raw(legacy),{'3-0':'이 기기의 임시저장'})
  assert.equal(legacy.voices.size,1)
})

test('백업 뒤 고친 글은 선택해서 복구하고 취소와 재복구는 기존 기록을 보존',async()=>{
  const one={id:'txt-1234-test',q:'산책',ch:1,when:'1월 1일',a:'예전 글',newsKey:'https://www.korea.kr/news/policyNewsView.do?newsId=123456789@2027-01-01T00:00:00+09:00'};
  const local=[{...one,a:'고친 글'},{...one,id:'txt-4567-test',a:'추가한 글'}];
  const src=page(record('mb.talks',[one]));await src.save();
  for(const choice of ['cancel','escape','local','backup']){
    const dst=page(record('mb.talks',local),new Map(),[choice]);
    await dst.restore(src.file());
    assert.equal(dst.reads.length,1);
    const entries=()=>JSON.parse(dst.storage.get('mb.talks')).map(v=>v.a);
    if(choice==='backup'){
      assert.deepEqual(entries(),['예전 글','고친 글','추가한 글']);
      await dst.restore(src.file());
      assert.equal(dst.reads.length,1);
      assert.equal(dst.reloads(),1);
    }else{
      assert.deepEqual(entries(),['고친 글','추가한 글']);
      assert.equal(dst.reloads(),0);
    }
  }
});
test('뉴스방 녹음 백업을 같은 기기에 복구해도 한 편 유지',async()=>{
  const vid='tk-1798797414908-abc123';
  const src=page(record('mb.talks',[{vid,ch:1,q:'산책',when:'1월 1일',len:2}]),new Map([[vid,{buf:new Uint8Array([1,2,3]).buffer,type:'audio/webm'}]]));
  await src.save();await src.restore(src.file());
  assert.equal(src.voices.size,1);
  assert.equal(JSON.parse(src.storage.get('mb.talks')).length,1);
});

test('비거나 잘린 백업은 복구 확인 전에 멈추고 글, 녹음, 임시저장을 보존',async()=>{
  const src=page({...savedStory,...draft({'0-2':'원본'})},voice);
  await src.save();
  const f=src.file();
  for(const broken of [new Blob(),new Blob(['다른 파일']),f.slice(0,f.size-1),new Blob([f,'extra'])]){
    const dst=page(draft({'0-2':'작성 중'}),new Map(voice));
    const before=[...dst.storage];
    await dst.restore(broken);
    assert.equal(dst.confirmations.length,0);
    assert.equal(dst.reads.length,0);
    assert.deepEqual([...dst.storage],before);
    assert.deepEqual(dst.voices,voice);
    assert.equal(dst.reloads(),0);
    assert.match(dst.node('memoInfo').textContent,/파일/);
  }
});
test('글 저장 공간 부족 시 원래 기록으로 되돌리고 새 녹음만 정리한 뒤 재시도',async()=>{
  const src=page({...savedStory,...draft({'0-2':'추가할 글'})},voice);
  await src.save();
  const prior={done:['1-0'],pages:[{id:'old',k:'1-0',a:'남길 글',len:0,when:'1월 1일'}]};
  const existing=new Map([['keep',voice.get('stest1')]]);
  const dst=page(record('mb.story',prior),new Map(existing));
  const before=[...dst.storage], set=dst.localStorage.setItem;
  dst.localStorage.setItem=(k,v)=>{
    if(k==='mb.storydraft') throw new DOMException('full','QuotaExceededError');
    set(k,v);
  };
  await dst.restore(src.file());
  assert.deepEqual([...dst.storage],before);
  assert.deepEqual(dst.voices,existing);
  assert.equal(dst.reloads(),0);
  assert.match(dst.node('memoInfo').textContent,/공간이 부족/);
  dst.localStorage.setItem=set;
  await dst.restore(src.file());
  assert.equal(dst.voices.size,2);
  assert.equal(JSON.parse(dst.storage.get('mb.story')).pages.length,2);
  assert.equal(dst.reloads(),1);
});
test('되돌리기까지 실패하면 일부 복구 가능성을 안내하고 연결된 녹음을 삭제하지 않음',async()=>{
  const src=page({...savedStory,...draft({'0-2':'추가할 글'})},voice);
  await src.save();
  const dst=page();
  const set=dst.localStorage.setItem;
  dst.localStorage.setItem=(k,v)=>{if(k==='mb.talks')throw Error('full');set(k,v)};
  dst.localStorage.removeItem=()=>{throw Error('storage unavailable')};
  await dst.restore(src.file());
  assert.match(dst.node('memoInfo').textContent,/일부 기록/);
  assert.equal(dst.voices.size,1);
  assert.equal(dst.reloads(),0);
});
test('자서전 파일 이름과 화면이 한국 자정에 함께 바뀜',()=>{
 const p=page();
 const midnight=Date.parse('2027-01-01T15:00:00Z');
 assert.equal(p.backupStamp(midnight-1).file,'모두의복지관-자서전-2027-01-01_23-59-59.mbstory');
 assert.equal(p.backupStamp(midnight).file,'모두의복지관-자서전-2027-01-02_00-00-00.mbstory');
 assert.match(p.backupStamp(midnight).label,/1월 2일 00:00:00/);
 assert.match(p.backupStamp(midnight,2).file,/_00-00-00_2\.mbstory$/);
});
test('백업 내역은 찾지 못한 녹음을 빼고 센 뒤 같은 편수의 본문 변경도 감지',async()=>{
 const p=page(savedStory);
 await p.save();await p.showBackupHistory();
 assert.match(p.node('memoLast').textContent,/글 1개, 녹음 0개/);
 assert.match(p.node('memoChanges').textContent,/녹음 1개는 빠졌어요/);
 const edited=JSON.parse(p.storage.get('mb.story'));
 edited.pages[0].a='내용 변경';p.storage.set('mb.story',JSON.stringify(edited));
 await p.showBackupHistory();
 assert.match(p.node('memoChanges').textContent,/바뀐 이야기/);
});

test('오늘의 프로그램은 실제 시작·종료 시각과 자정에 맞춰 다음 일정을 표시한다', () => {
  const {plan, render} = vm.runInNewContext(
    section('  const DAILY = [', '  const progNow =') +
    '\n({plan:programPlan, render:todayProgram})',
    {window:{}, B:[{id:'hall',name:'강당'}], esc:String})
  const at = (h,m,d=2) => new Date(2027,0,d,h,m)
  assert.equal(plan(at(9,29)).current.b, 'garden')
  assert.equal(plan(at(9,30)).current.program, 'hand')
  assert.equal(plan(at(9,50)).label, '10분 뒤 시작')
  assert.equal(plan(at(10,0)).current.program, 'gym')
  assert.equal(plan(at(10,30)).label, '지금 추천해요')
  assert.equal(plan(at(10,30)).remaining[0].program, 'calm')
  assert.equal(plan(at(20,49)).current.program, 'sleep')
  assert.equal(plan(at(20,50)).ended, true)
  assert.equal(plan(at(23,59)).tomorrow.b, 'garden')
  assert.equal(plan(at(0,0,3)).remaining[0].b, 'garden')
  assert.equal(plan(at(0,0,3)).past.length, 0)
  assert.equal(plan(at(14,0,3)).current.b, 'club')
  const box = {querySelector: q => q.includes('past') ? {open:true} : null}
  for(const view of ['week','desk','lobby']){
    const panel = render(view, box, at(10,10))
    assert.match(panel, /class="go13" data-go="hall" data-hall-program="gym"/)
    assert.match(panel, /data-schedule="past" open/)
    assert.equal(panel.includes('data-wgo="hall" data-program="gym"'), view==='week')
    assert.doesNotMatch(panel, /참여 완료|예시/)
    assert.match(render(view, box, at(21,10)), /내일 첫 일정/)
  }
})

function loadVisitor(storage, query='', nick26) {
  const c=ui('s1')
  c.document.querySelectorAll=()=>[]
  Object.assign(c,{nick26,URLSearchParams,localStorage:storage,location:new URL('https://example.invalid/'+query)})
  vm.runInNewContext(section('window.MBME = (() => {',"document.addEventListener('DOMContentLoaded'"),c)
  return c.MBME
}

test('첫 방문은 성별이 필수이고 생년월일은 생략할 수 있으며, 성별이 없는 기존 기록도 유지한다',()=>{
  const old={name:'김영희',org:'새봄복지관',in:true}
  const data=new Map([['mb.me',JSON.stringify(old)]])
  const storage={getItem:key=>data.get(key),setItem:(key,v)=>data.set(key,v)}
  const visitor=loadVisitor(storage)
  assert.equal(visitor.returning(),true)
  assert.equal(visitor.details().age,null)
  assert.equal(visitor.details().gender,'')
  assert.equal(visitor.set(old.name,{birthDate:'1952-05-12'}),false)
  assert.equal(visitor.set(old.name,{gender:'',birthDate:'1952-05-12'},false),false)
  assert.equal(visitor.set(old.name,{gender:'미선택'}),false)
  assert.deepEqual(JSON.parse(data.get('mb.me')),old)
  assert.equal(visitor.set(old.name,{gender:'여성',birthDate:'1952-05-12'}),true)
  const again=loadVisitor(storage)
  assert.equal(again.details().gender,'여성')
  assert.equal(again.details().birthDate,'1952-05-12')
  assert.equal(Object.hasOwn(JSON.parse(data.get('mb.me')),'age'),false)
  assert.equal(again.returning(),true)
  assert.equal(again.set(old.name,{gender:'남성',birthDate:''}),true)
  assert.deepEqual(JSON.parse(data.get('mb.me')),{...old,gender:'남성'})
  assert.equal(data.size,1)
})

test('이름을 적은 뒤 마을에 입장해야 재방문으로 인식하고, 임시 사용 시 기존 정보를 덮어쓰지 않는다',()=>{
  let data
  const storage={getItem:()=>data,setItem:(key,v)=>{data=v}}
  const visitor=loadVisitor(storage,'?n=김영희')
  assert.equal(visitor.fromLink(),true)
  assert.equal(visitor.set(visitor.name(),{gender:'여성',birthDate:'1924-02-29'}),true)
  assert.equal(loadVisitor(storage).returning(),false)
  visitor.entered()
  assert.equal(loadVisitor(storage).returning(),true)
  assert.equal(loadVisitor(storage).details().birthDate,'1924-02-29')
  const before=data
  storage.setItem=()=>{throw new Error('quota')}
  assert.equal(visitor.set('박순자',{gender:'여성',birthDate:'1950-10-02'}),false)
  assert.equal(visitor.name(),'김영희')
  assert.equal(visitor.details().birthDate,'1924-02-29')
  assert.equal(visitor.set('박순자',{gender:'여성'},false),true)
  assert.equal(data,before)
})

test('생일 전후 만 나이를 계산하고 미래 날짜와 달력에 없는 날은 저장하지 않는다',()=>{
  let data
  const me=loadVisitor({getItem:()=>data,setItem:(k,v)=>{data=v}})
  assert.equal(me.ageOn('1952-05-12','2026-05-11'),73)
  assert.equal(me.ageOn('1952-05-12','2026-05-12'),74)
  assert.equal(me.ageOn('1952-05-12','2027-01-01'),74)
  assert.equal(me.ageOn('1952-02-29','2025-02-28'),72)
  assert.equal(me.ageOn('1952-02-29','2025-03-01'),73)
  assert.equal(me.ageOn('2025-01-01','2025-01-01'),0)
  for(const birthDate of ['1951-02-29','1900-02-29','1999-04-31','1952-00-00','1952-12','9999-12-01']){
    assert.equal(me.set('김영희',{gender:'여성',birthDate}),false)
    assert.equal(data,undefined)
  }
  assert.equal(me.set('김영희',{gender:'여성'}),true)
  assert.equal(Object.hasOwn(JSON.parse(data),'birthDate'),false)
})

test('내 정보에서 성별과 생년월일만 저장하며 기존 입장과 활동 기록을 유지한다',()=>{
  const old={name:'이선영',org:'새봄복지관',in:true,extra:42}
  const data=new Map([['mb.me',JSON.stringify(old)],['mb.story','기존 기록'],['mb.look','4']])
  const visitor=loadVisitor({getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v)},'?o=다른기관')
  const edit=visitor.editDetails()
  assert.equal(edit.gender,'')
  assert.equal(edit.save('','1952-01-01'),'invalid')
  assert.equal(edit.save('여성','1951-02-29'),'invalid')
  assert.deepEqual(JSON.parse(data.get('mb.me')),old)
  assert.equal(edit.save('여성','1952-02-29'),'saved')
  assert.deepEqual(JSON.parse(data.get('mb.me')),{...old,gender:'여성',birthDate:'1952-02-29'})
  assert.equal(visitor.details().birthDate,'1952-02-29')
  assert.equal(visitor.editDetails().save('남성',''),'saved')
  assert.deepEqual(JSON.parse(data.get('mb.me')),{...old,gender:'남성'})
  assert.equal(visitor.returning(),true)
  assert.equal(data.get('mb.story'),'기존 기록')
  assert.equal(data.get('mb.look'),'4')
  assert.equal(data.size,3)
})

test('내 정보 저장 실패 시 다시 시도할 수 있고 다른 창에서 바뀐 값은 덮어쓰지 않는다',()=>{
  let data=JSON.stringify({name:'김영희',in:true,gender:'여성'}),fail=true
  const visitor=loadVisitor({getItem:()=>data,setItem:(k,v)=>{if(fail)throw Error('full');data=v}})
  const edit=visitor.editDetails()
  assert.equal(edit.save('남성',''),'failed')
  assert.equal(visitor.details().gender,'여성')
  assert.equal(JSON.parse(data).gender,'여성')
  fail=false
  assert.equal(edit.save('남성',''),'saved')
  const stale=visitor.editDetails()
  data=JSON.stringify({name:'김영희',in:true,gender:'남성',birthDate:'1951-01-01'})
  assert.equal(stale.save('여성',''),'changed')
  assert.equal(visitor.editDetails().birthDate,'1951-01-01')
  data='잘못된 값'
  assert.equal(visitor.editDetails(),null)
  assert.equal(data,'잘못된 값')
})

test('별명과 개인 정보를 함께 수정할 때 쓰기 실패와 다른 창의 변경을 보호한다',()=>{
  const old={name:'이선영',in:true}
  const data=new Map([['mb.me',JSON.stringify(old)],['mb.nick','1']])
  let fail=true
  const storage={
    getItem:k=>data.get(k)??null,removeItem:k=>data.delete(k),
    setItem:(k,v)=>{if(fail&&k==='mb.me')throw new Error('quota');data.set(k,v)}
  }
  const visitor=loadVisitor(storage,'',{read:()=>'은행나무',index:n=>n==='봄햇살'?-1:null})
  const edit=visitor.editDetails()
  assert.equal(edit.nickname,'은행나무')
  assert.equal(edit.save('여성','','!!!'),'nickname')
  assert.equal(edit.save('여성','','봄햇살'),'failed')
  assert.equal(data.get('mb.nick'),'1')
  assert.equal(data.has('mb.nickc'),false)
  assert.deepEqual(JSON.parse(data.get('mb.me')),old)
  fail=false
  data.set('mb.nick','2')
  assert.equal(edit.save('여성','','봄햇살'),'changed')
  assert.equal(data.get('mb.nick'),'2')
  assert.equal(visitor.editDetails().save('여성','','봄햇살'),'saved')
  assert.equal(data.get('mb.nick'),'-1')
  assert.equal(JSON.parse(data.get('mb.nickc')),'봄햇살')
  assert.deepEqual(JSON.parse(data.get('mb.me')),{...old,gender:'여성'})
})

test('활동 초기화는 알려진 활동만 대상으로 삼고 설정과 다른 키를 보존한다',()=>{
  const src=fs.readFileSync(require('node:path').join(__dirname,'../lib/activity-reset26.js'),'utf8')
  const isActivity=vm.runInNewContext(src.slice(src.indexOf('const activity'),src.indexOf('const drafts'))+'isActivity')
  for(const key of ['mb.me','mb.nick','mb.nickc','mb.wear11','mb.look','mb.pos3','mb.textScale','mb.myHouse','mb.firstVisitSeen','home.decor.v1.2','mb.unknown','hk.other','board.unknown.seen','other']){
    assert.equal(isActivity(key),false,key)
  }
  for(const key of ['mb.story','mb.storydraft','mb.storyBackupHistory','mb.fammail','mb.attendance.v1','mb.gameroom','hk.garden2','hk.lec-bio1-w1','hk.mk-stamp-1','mb.university.frame.v1','mb.air','board.piano.seen','xw-done']){
    assert.equal(isActivity(key),true,key)
  }
})

test('본인이 확인한 탈퇴만 개인 정보와 설정까지 지우고, 두 메뉴의 동의는 공유하지 않는다',async()=>{
  const src=fs.readFileSync(require('node:path').join(__dirname,'../lib/activity-reset26.js'),'utf8')
  for(const leaving of [false,true]){
    const c=ui('myinfo')
    const profile=['mb.me','mb.nick','mb.nickc','mb.look','mb.wear11','mb.pos3','mb.view','mb.textScale',
      'mb.myHouse','mb.move22','mb.firstVisitSeen','mb.ver','mb.tut1','home.decor.v1.3','home.view.0']
    const other=['other','hk.unrelated','mb.other','home.view.other','mb.news.v2']
    const activity=['mb.story','mb.attendance.v1','hk.garden2']
    const data=Object.fromEntries([...profile,...other,...activity].map(k=>[k,'original']))
    Object.defineProperty(data,'removeItem',{value:k=>{delete data[k]}})
    let click,reloaded=0,cleaned=0
    Object.assign(c,{
      navigator:{},addEventListener(){},localStorage:data,
      location:{pathname:'/modu-village/',reload(){reloaded++}},
      history:{replaceState(state,title,path){assert.equal(path,c.location.pathname);cleaned++}},
      indexedDB:{open(){const request={transaction:{abort(){request.onerror()}}}
        queueMicrotask(()=>request.onupgradeneeded())
        return request}}
    })
    c.document.addEventListener=(type,fn)=>{if(type==='click')click=fn}
    vm.runInNewContext(src,c)
    const open=leave=>click({target:{closest:()=>({id:leave?'leaveVillage26':'resetActivity26'})}})
    const agree=c.$('#agree26'),erase=c.$('#erase26')
    open(!leaving)
    agree.checked=true;agree.onchange()
    c.$('#keep26').onclick()
    open(leaving)
    assert.equal(agree.checked,false)
    assert.equal(erase.disabled,true)
    await erase.onclick()
    assert.equal(reloaded,0)
    assert.equal(data['mb.story'],'original')
    agree.checked=true;agree.onchange()
    await erase.onclick()
    assert.equal(reloaded,1)
    assert.equal(cleaned,Number(leaving))
    for(const key of profile)assert.equal(data[key],leaving?undefined:'original',key)
    for(const key of activity)assert.equal(data[key],undefined,key)
    for(const key of other)assert.equal(data[key],'original',key)
  }
})
