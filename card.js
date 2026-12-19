'use strict';
(() => {
  const one = selector => document.querySelector(selector);
  const copy = one('#copy-tip');
  const field = one('#copy-value');
  const modal = one('#d-copy');
  const status = one('#status');
  let timeout;
  copy.hidden = false;
  copy.addEventListener('click',async()=>{
    try {
      await navigator.clipboard.writeText(field.value);
      clearTimeout(timeout);
      status.textContent = '予想とページのURLをコピーしました';
      timeout = setTimeout(()=>{status.textContent='';},3000);
    } catch {
      if (typeof modal.showModal === 'function') modal.showModal();
      else modal.setAttribute('open','');
      field.select();
    }
  });
  one('[data-close]').addEventListener('click',()=>{
    if (modal.close) modal.close();
    else modal.removeAttribute('open');
  });
  function expand() {
    if (!/^#h\d{1,2}$/.test(location.hash)) return;
    const target = document.getElementById(location.hash.slice(1));
    if (target && target.tagName === 'DETAILS') target.open = true;
  }
  document.querySelectorAll('.dchoice').forEach(a=>a.addEventListener('click',()=>{
    const target = document.getElementById(a.hash.slice(1));
    if (target) target.open = true;
  }));
  window.addEventListener('hashchange',expand);
  expand();
})();
