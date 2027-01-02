// 내 정보에서 활동만 지우거나, 탈퇴 확인 시 개인 정보와 설정도 지운다.
(() => {
  'use strict';
  const activity = new Set([
    'mb.attendance.v1','mb.visits','mb.story','mb.storydraft','mb.storyBackupHistory',
    'mb.talks','mb.dq','mb.book','mb.mindsleep','mb.mindwx','mb.swls','mb.famq','mb.fammail',
    'mb.university.frame.v1','mb.gameroom','mb.travel.keepsakes.v1','mb.air',
    'hk.uv-id','hk.garden2','xw-done','xw-cur','xw-drafts'
  ]);
  const isActivity = key => activity.has(key) ||
    /^(?:mb\.edit43\.|mb\.home\.water-|home\.(?:growth|radio)\.|hk\.(?:lec-|board-|lib-pos-|mk-stamp-|ag-rev-|(?:fm|mg|ml|cg|fb|tk|en)-))/.test(key) ||
    /^board\.(cent|crown|dna|hangul|heart|ly|meteor|ondol|piano|price|road|ship|sun|tide)\.seen$/.test(key);
  const profile = new Set([
    'mb.me','mb.nick','mb.nickc','mb.look','mb.wear11','mb.textScale','mb.pos3','mb.view',
    'mb.myHouse','mb.move22','mb.firstVisitSeen','mb.tut1','mb.ver'
  ]);
  const isProfile = key => profile.has(key) || /^home\.(?:decor\.v1|view)\.\d+$/.test(key);
  const drafts = ['mb.dqTab55','mb.copyResult','mb.copyDraftResume','mb.welfareActivityReturn'];
  const files = [
    ['mb-works',['w']], ['mb-voice',['v']], ['mb-voice-drafts',['index','parts']], ['modu-travel',['photos']]
  ];

  // 아직 만든 적 없는 보관함은 만들지 않는다. 모르는 형식이 있으면 삭제 전에 중단한다.
  function openExisting(name, stores) {
    return new Promise((resolve,reject) => {
      const request = indexedDB.open(name);
      let missing = false, blocked = false;
      request.onblocked = () => { blocked = true; reject(new Error('blocked')); };
      request.onupgradeneeded = () => { missing = true; request.transaction.abort(); };
      request.onerror = () => missing ? resolve(null) : reject(request.error);
      request.onsuccess = () => {
        const db = request.result;
        if (blocked || db.version !== 1 || stores.some(k => !db.objectStoreNames.contains(k))) {
          db.close();
          reject(new Error('schema'));
        } else resolve(db);
      };
    });
  }
  function empty(db, stores) {
    return new Promise((resolve,reject) => {
      const tx = db.transaction(stores,'readwrite');
      tx.oncomplete = resolve;
      tx.onabort = () => reject(tx.error);
      for (const key of stores) tx.objectStore(key).clear();
    });
  }
  const $ = id => document.getElementById(id);
  const dialog = $('resetDialog26'), agree = $('agree26'), cancel = $('keep26');
  const erase = $('erase26'), error = $('resetError26');
  let busy = false, changed = false, leaving = false;
  const actionLabel = () => leaving ? '탈퇴하기' : '모두 지우기';
  const sync = () => { erase.disabled = busy || !agree.checked || changed; };
  const warnChange = () => {
    changed = true;
    error.textContent = '다른 창에서 기록이 바뀌었어요. 취소를 누르고 다시 확인해 주세요.';
    sync();
  };
  window.addEventListener('storage', e => {
    if (dialog.open && (e.key === null || isActivity(e.key) || isProfile(e.key))) warnChange();
  });

  // 열려 있는 다른 마을 창이 예전 기록을 다시 저장하는 일을 방지한다.
  const lock = 'modu-village-activity';
  let release;
  function trackPage() {
    if (!navigator.locks || release) return;
    navigator.locks.request(lock,{mode:'shared'},() => new Promise(done => { release = done; }));
  }
  trackPage();
  window.addEventListener('pagehide', () => { release?.(); release = null; });
  window.addEventListener('pageshow', e => { if (e.persisted) trackPage(); });

  document.addEventListener('click', e => {
    const button = e.target.closest('#resetActivity26, #leaveVillage26');
    if (!button || busy || dialog.open) return;
    leaving = button.id === 'leaveVillage26';
    $('resetTitle26').textContent = leaving ? '탈퇴하고 모두 지울까요?' : '활동 기록을 모두 지울까요?';
    $('leaveInfo26').hidden = !leaving;
    $('keepInfo26').hidden = leaving;
    $('eraseTitle26').textContent = leaving ? '모든 활동 기록' : '지워지는 기록';
    $('resetWarn26').textContent = leaving ? '탈퇴하면 지운 정보를 되돌릴 수 없어요.' : '이 브라우저에서 지운 기록은 되돌릴 수 없어요.';
    $('agreeText26').textContent = leaving ? '개인 정보도 지워지는 걸 확인했어요' : '지워지는 내용을 확인했어요';
    erase.textContent = actionLabel();
    changed = false;
    agree.checked = false;
    error.textContent = '';
    sync();
    dialog.showModal();
    dialog.scrollTop = 0;
  });
  cancel.onclick = () => { if (!busy) dialog.close(); };
  dialog.oncancel = e => { if (busy) e.preventDefault(); };
  agree.onchange = sync;
  erase.onclick = async () => {
    if (!dialog.open || busy || changed || !agree.checked) return;
    busy = true;
    agree.disabled = cancel.disabled = true;
    sync();
    erase.textContent = '확인 중';
    error.textContent = '';
    let started = false;
    const opened = [];
    try {
      if (navigator.locks) {
        const {held} = await navigator.locks.query();
        if (held.filter(item => item.name === lock).length > 1) {
          error.textContent = '모두의복지관이 다른 창에도 열려 있어요. 다른 창을 닫고 다시 시도해 주세요.';
          return;
        }
      }
      const target = key => isActivity(key) || (leaving && isProfile(key));
      const keys = Object.keys(localStorage).filter(target);
      for (const [name,stores] of files) {
        const db = await openExisting(name,stores);
        if (db) opened.push({db,stores});
      }
      if (changed) return;
      started = true;
      erase.textContent = '지우는 중';
      const results = await Promise.allSettled(opened.map(({db,stores}) => empty(db,stores)));
      if (results.some(r => r.status === 'rejected') || changed) throw new Error('incomplete');
      for (const key of drafts) sessionStorage.removeItem(key);
      // 기존 프로필은 나머지 삭제가 끝난 뒤 마지막에 지운다.
      for (const key of keys) if (key !== 'mb.me') localStorage.removeItem(key);
      if (leaving) localStorage.removeItem('mb.me');
      if (Object.keys(localStorage).some(target)) throw new Error('incomplete');
      // 초대 링크의 성함이나 기관이 첫 방문 입력란에 다시 채워지지 않게 한다.
      if (leaving) history.replaceState(null,'',location.pathname);
      try { sessionStorage.setItem('mb.activityNotice26',leaving ? 'left' : 'done'); } catch (_) {}
      location.reload();
    } catch (_) {
      error.textContent = started
        ? '일부 기록만 지워졌을 수 있어요. 다른 창을 닫고 다시 확인해 주세요.'
        : '기록을 확인할 수 없어 지우지 않았어요. 다시 시도해 주세요.';
    } finally {
      for (const {db} of opened) db.close();
      busy = false;
      agree.disabled = cancel.disabled = false;
      agree.checked = false;
      erase.textContent = actionLabel();
      sync();
    }
  };
  document.addEventListener('DOMContentLoaded', () => {
    try {
      const notice = sessionStorage.getItem('mb.activityNotice26');
      if (notice === 'done' || notice === 'left') {
        sessionStorage.removeItem('mb.activityNotice26');
        $('s1Lead').textContent = notice === 'left'
          ? '탈퇴했어요. 내 정보와 활동 기록을 모두 지웠어요.'
          : '활동 기록을 지웠어요. 개인 정보는 그대로예요.';
      }
    } catch (_) {}
  });
})();
