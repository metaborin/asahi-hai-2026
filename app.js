'use strict';
(() => {
  const one = selector => document.querySelector(selector);
  const all = selector => Array.from(document.querySelectorAll(selector));
  const pageURL = new URL('asahi.html', location.href).href;
  const title = '朝日杯FS 2026｜競馬ノート';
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
        await navigator.share({title, text:'阪神11R 朝日杯FSの予想と買い目', url: pageURL});
      } catch (error) {
        if (error.name !== 'AbortError') one('#link-status').textContent = 'リンクをコピーして共有できます。';
      }
    });
  }
  one('#copy-bets').addEventListener('click', async () => {
    const items = all('.bet').map(row => {
      const pairs = Array.from(row.querySelectorAll('.combo'), combo => Array.from(combo.querySelectorAll('.num'), el => el.textContent).join('－'));
      return row.querySelector('h3').firstChild.textContent+'　'+pairs.join('、');
    });
    const text = ['2026年12月20日 阪神11R 朝日杯FS','本線　3連複 ②－④－⑪',...items,'計9点',pageURL].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      notify('買い目9点をコピーしました');
    } catch {
      one('#bet-text').value = text;
      modal('#copy-result');
      one('#bet-text').select();
    }
  });
  const runners = all('.runner');
  const sorters = all('[data-sort]');
  sorters.forEach(b => b.addEventListener('click', () => {
    const key = b.dataset.sort;
    const sorted = [...runners].sort((a,b) => key === 'score' ? b.dataset.score - a.dataset.score || a.dataset.n - b.dataset.n : a.dataset.n - b.dataset.n);
    one('#all-rows').append(...sorted);
    sorters.forEach(btn => btn.setAttribute('aria-pressed', String(btn === b)));
  }));
  one('.sort').hidden = false;
  const nav = all('nav a');
  const sections = nav.map(link => one(link.hash));
  const updateNav = () => {
    const line = one('.mast').getBoundingClientRect().bottom + 50;
    let current = 0;
    sections.forEach((section,i) => {
      if (!section.hidden && section.getBoundingClientRect().top <= line) current = i;
    });
    if (window.innerWidth > 920 && current === 1 && location.hash !== '#tickets') current = 0;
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
  const tests = window.asahiScenarios;
  if (!tests?.length) return;
  const metricButtons = all('[data-metric]');
  const going = one('#going');
  const graph = one('#chart');
  const names = runners.map(row => row.querySelector('.name strong').textContent);
  let metric = 0;
  function draw() {
    const s = tests[Number(going.value)] || tests[0];
    const replay = one('#scenario-race');
    const scenario = [0,0,6,5,2,4,7,1,3][Number(going.value)] ?? 0;
    replay.href = 'race/?scenario=' + scenario;
    replay.querySelector('span').textContent = (going.value === '0' ? '稍重・標準の代表例' : s.title) + 'を3Dで見る';
    const order = s.v.map((v,i) => ({i,score:v[metric]})).sort((a,b)=>b.score-a.score || a.i-b.i);
    const scale = metric ? 70 : 35;
    const result = document.createDocumentFragment();
    for(const {i,score} of order.slice(0,6)){
      const row = document.createElement('div');
      row.className = 'chart-row';
      row.setAttribute('role','listitem');
      const label = document.createElement('span');
      label.className = 'name';
      label.append(runners[i].querySelector('.num').cloneNode(true),names[i]);
      const track = document.createElement('span');
      track.className = 'bar';
      track.setAttribute('aria-hidden','true');
      const fill = document.createElement('i');
      fill.style.width = (100*score/scale).toFixed(3)+'%';
      track.append(fill);
      const value = document.createElement('strong');
      value.textContent = score.toFixed(2)+'%';
      row.append(label,track,value);
      result.append(row);
    }
    graph.replaceChildren(result);
    const caption = metric ? '3着内率' : '勝率';
    graph.setAttribute('aria-label',s.title+'の'+caption+'上位6頭');
    const top = order[0];
    one('#scenario-note').textContent = metric ? '3着内率は'+(top.i+1)+'番 '+names[top.i]+'が'+top.score.toFixed(2)+'%で首位。2位は'+(order[1].i+1)+'番 '+names[order[1].i]+'で'+order[1].score.toFixed(2)+'%です。' : s.note;
  }
  metricButtons.forEach(btn => btn.addEventListener('click', () => {
    metric = Number(btn.dataset.metric);
    metricButtons.forEach(b => b.setAttribute('aria-pressed',String(btn===b)));
    draw();
  }));
  going.addEventListener('change',draw);
  function showHorse() {
    if (!/^#runner-\d{1,2}$/.test(location.hash)) return;
    const horse = document.getElementById(location.hash.slice(1));
    if (horse) horse.open = true;
  }
  showHorse();
  window.addEventListener('hashchange',showHorse);

  draw();
  one('#conditions').hidden = false;
  if (location.hash === '#conditions') one('#conditions').scrollIntoView({behavior:'instant'});
})();
