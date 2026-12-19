'use strict';
(() => {
  const one = selector => document.querySelector(selector);
  const all = selector => Array.from(document.querySelectorAll(selector));
  let pageURL = new URL('./', location.href).href;
  const title = '12月20日 中央競馬予想｜競馬ノート';
  const status = one('#status');
  let notice;
  function notify(message) {
    clearTimeout(notice);
    status.textContent = message;
    notice = setTimeout(() => { status.textContent = ''; }, 2800);
  }
  const modal = id => {
    const target = one(id);
    all('dialog[open]').forEach(view => view.close());
    target.showModal();
    target.scrollTop = 0;
  };
  all('[data-close]').forEach(btn => btn.addEventListener('click', () => btn.closest('dialog').close()));
  all('dialog').forEach(dialog => dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientY < box.top || event.clientY > box.bottom || event.clientX < box.left || event.clientX > box.right) dialog.close();
  }));
  all('[data-image]').forEach(a => a.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || typeof one('#image-view').showModal !== 'function') return;
    event.preventDefault();
    if (!one('#poster').getAttribute('src')) one('#poster').src = a.href;
    modal('#image-view');
  }));
  one('#site-url').value = pageURL;
  one('#site-url').addEventListener('click', event => event.target.select());
  one('[data-share]').addEventListener('click', () => {
    one('#link-status').textContent = '';
    modal('#share-box');
  });
  one('#copy-link').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(pageURL);
      one('#link-status').textContent = 'リンクをコピーしました。';
    } catch {
      one('#site-url').select();
      one('#link-status').textContent = '選択中のURLをコピーしてください。';
    }
  });
  const shareFile = one('#share-file');
  if (navigator.share) {
    shareFile.hidden = false;
    shareFile.addEventListener('click', async () => {
      try {
        await navigator.share({title, text:'中山・阪神・中京 全36レースの予想と3場のメインの3D動画', url: pageURL});
      } catch (error) {
        if (error.name !== 'AbortError') one('#link-status').textContent = 'リンクをコピーして共有できます。';
      }
    });
  }
  const nav = all('nav a');
  const sections = nav.map(link => one(link.hash));
  const updateNav = () => {
    const line = one('.mast').getBoundingClientRect().bottom + 50;
    let current = 0;
    sections.forEach((section,i) => {
      if (!section.hidden && section.getBoundingClientRect().top <= line) current = i;
    });
    if(one('#race').getBoundingClientRect().top<=line&&one('#guide').getBoundingClientRect().top>line)current=1;
    nav.forEach((a,i) => {
      a.classList.toggle('active', i === current);
      if (current === i) a.setAttribute('aria-current','location');
      else a.removeAttribute('aria-current');
    });
  };
  let waiting = false;
  function scheduleNav() {
    if (!waiting) {
      waiting = true;
      requestAnimationFrame(() => { updateNav(); waiting = false; });
    }
  }
  for (const event of ['scroll','resize','hashchange']) window.addEventListener(event,scheduleNav,{passive:true});
  scheduleNav();
  const films = all('.film video');
  const stopOtherFilms = current => films.forEach(video => {
    if (video !== current && !video.paused) video.pause();
  });
  const switchEdition = () => {
    const first = location.hash === '#movie';
    stopOtherFilms(films[first ? 1 : 0]);
    all('.film-switch a').forEach(a => {
      if ((a.hash === '#movie') === first) a.setAttribute('aria-current','true');
      else a.removeAttribute('aria-current');
    });
    if (location.hash === '#movie' || location.hash === '#latest') scheduleNav();
  };
  films.forEach(video => {
    const figure = video.closest('figure');
    const cover = figure.querySelector('.film-play');
    const moments = figure.querySelector('.moments');
    cover.hidden = false;
    let seekId = 0;
    async function start(at) {
      stopOtherFilms(video);
      const current = ++seekId;
      const seek = () => {
        if (current === seekId) video.currentTime = at;
      };
      if (typeof at === 'number') {
        if (video.readyState > 0) seek();
        else video.addEventListener('loadedmetadata',seek,{once:true});
      }
      cover.hidden = true;
      try { await video.play(); }
      catch (e) {
        if (e.name === 'AbortError') return;
        cover.hidden = true;
        notify('再生できない場合は「動画を直接開く」をお試しください。');
      }
    }
    if (moments) {
      moments.hidden = false;
      moments.querySelectorAll('button').forEach(button => {
        button.addEventListener('click',() => start(Number(button.dataset.sec)));
      });
    }
    cover.addEventListener('click', () => start());
    video.addEventListener('play',()=>{cover.hidden=true;stopOtherFilms(video);});
    video.addEventListener('ended',()=>{cover.hidden=false;});
  });
  window.addEventListener('hashchange',switchEdition);
  window.addEventListener('pagehide', () => stopOtherFilms(null));
  switchEdition();
  const panel = one('.dfilters');
  const venueButtons = all('[data-venue]');
  const rows = all('.drow');
  const type = one('#type');
  const query = one('#needle');
  const normalize = s => String(s).normalize('NFKC').toLowerCase()
    .replace(/[ぁ-ゖ]/g, c => String.fromCharCode(c.charCodeAt(0) + 96))
    .replace(/[,、.・\s]+/g, '');
  const keys = rows.map(row => row.dataset.search.split(' ').map(normalize).filter(Boolean));
  const field = rows.map(row => row.dataset.horses.split(';').map(s => {
    const [n,name,rider] = s.split('|');
    return {n,name,rider,horseKey:normalize(name),riderKey:normalize(rider)};
  }));
  const matches = rows.map(row => {
    const box = document.createElement('div');
    box.className = 'd-matched';
    box.hidden = true;
    row.after(box);
    return box;
  });
  const compact = one('#compact');
  one('#compact-mode').hidden = false;
  const url = new URL(location.href);
  function restorePhrase() {
    const saved = history.state?.horseSearch;
    if (typeof saved === 'string') query.value = saved.slice(0,64);
  }
  restorePhrase();
  compact.checked = url.searchParams.get('view') === 'short';
  let track = url.searchParams.get('track') || '';
  if (!venueButtons.some(btn => btn.dataset.venue === track)) track = '';
  const value = url.searchParams.get('type') || '';
  if (Array.from(type.options).some(opt => opt.value === value)) type.value = value;
  function apply(writeURL = true) {
    const words = query.value.trim().split(/[\s　]+/).map(normalize).filter(Boolean);
    const group = type.value;
    one('#directory').classList.toggle('compact',compact.checked);
    const filtered = !!(track || group || words.length);
    venueButtons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.venue === track)));
    let n = 0;
    rows.forEach((row,i) => {
      const d = row.dataset;
      const need = words.filter(word => !keys[i].some(key => key.includes(word)));
      const found = need.length ? field[i].filter(h=>need.every(w=>h.horseKey.includes(w)||h.riderKey.includes(w))) : [];
      const pass = (!track || track === d.track) && (!group || group === d.no || d.type.split(' ').includes(group)) &&
        (!need.length || found.length>0);
      row.hidden = !pass;
      const box = matches[i];
      box.replaceChildren();
      box.hidden = !(pass && found.length);
      if (!box.hidden) {
        const lab = document.createElement('b');
        lab.textContent = '該当馬';
        box.append(lab);
        for (const h of found) {
          const a = document.createElement('a');
          a.href = row.getAttribute('href')+(row.id==='r0911'?'?v=7#runner-':'#h')+h.n;
          a.textContent = String.fromCodePoint(0x245f+Number(h.n))+' '+h.name+'（'+h.rider+'）';
          a.setAttribute('aria-label',a.textContent+'の詳細を開く');
          box.append(a);
        }
      }
      if (pass) n++;
    });
    one('#result-total').textContent = n + (filtered ? '件 / 36件' : '件');
    one('#zero').hidden = n !== 0;
    one('.dl-top').hidden = n === 0;
    one('.d-results').hidden = !filtered;
    one('.d-results span').textContent = [track ? venueButtons.find(b=>b.dataset.venue===track).textContent : '', group ? type.selectedOptions[0].textContent : '', words.length ? 'キーワード検索' : ''].filter(Boolean).join(' ／ ');
    const share = new URL('./',location.href);
    const state = new URL(location.href);
    for (const [param,v] of [['track',track],['type',group],['view',compact.checked ? 'short' : '']]) {
      if (v) {
        state.searchParams.set(param,v);
        share.searchParams.set(param,v);
      } else state.searchParams.delete(param);
    }
    if (share.search) share.hash = 'directory';
    pageURL = share.href;
    one('#site-url').value = pageURL;
    one('label[for="site-url"]').textContent = (share.search ? '表示条件付きのURL' : '全レースのURL')+(words.length ? '（検索語を除く）':'');
    if (writeURL) {
      state.hash = 'directory';
      if (state.href !== location.href || history.state?.horseSearch !== query.value) {
        history.replaceState({horseSearch:query.value},'',state.href);
      }
    }
    scheduleNav();
  }
  panel.hidden = false;
  venueButtons.forEach(button=>button.addEventListener('click',()=>{ track = button.dataset.venue; apply(); }));
  type.addEventListener('change',()=>apply());
  compact.addEventListener('change',()=>apply());
  query.addEventListener('input',()=>apply());
  query.addEventListener('keydown',event=>{if(event.key==='Enter')query.blur()});
  all('[data-clear]').forEach(b=>b.addEventListener('click',()=>{
    track = '';
    query.value = type.value = '';
    apply();
    venueButtons[0].focus({preventScroll:true});
    one('#directory').scrollIntoView({block:'start'});
  }));
  function handleReturn() {
    if (!/^#r\d{4}$/.test(location.hash)) return;
    const row = document.getElementById(location.hash.slice(1));
    if (!row) return;
    if (row.hidden) {
      track = query.value = type.value = '';
      apply(false);
    }
    row.scrollIntoView({block:'center',behavior:'instant'});
  }
  apply(false);
  window.addEventListener('hashchange',handleReturn);
  window.addEventListener('pageshow',e=>{restorePhrase(); apply(false); if(!e.persisted)handleReturn();});


})();
