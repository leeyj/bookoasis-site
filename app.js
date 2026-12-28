'use strict';
(() => {
  const en = document.documentElement.lang === 'en';

  // "How it works": 200 cells, one per page; only the selected page is read.
  const PAGE_MB = 5;
  const range = document.getElementById('page');
  const zip = document.getElementById('zip');
  zip.innerHTML = '<i></i>'.repeat(Number(range.max));
  const seek = () => {
    const n = Number(range.value);
    document.getElementById('pn').textContent = n;
    [...zip.children].forEach((cell, i) => cell.classList.toggle('on', i === n - 1));
    document.getElementById('off').textContent =
      en ? `Goes to ${((n - 1) * PAGE_MB).toLocaleString('en-US')} MB into the file and reads only ${PAGE_MB} MB`
        : `파일 앞에서 ${((n - 1) * PAGE_MB).toLocaleString('ko-KR')}MB 지점으로 가서 ${PAGE_MB}MB만 읽습니다`;
  };
  range.addEventListener('input', seek);
  seek();

  // Tabs: click or left/right arrow keys.
  document.querySelectorAll('[role=tablist]').forEach((list) => {
    const buttons = [...list.querySelectorAll('[role=tab]')];
    const pick = (chosen) => buttons.forEach((b) => {
      const on = b === chosen;
      b.setAttribute('aria-selected', on);
      b.tabIndex = on ? 0 : -1;
      document.getElementById(b.getAttribute('aria-controls')).hidden = !on;
    });
    list.addEventListener('click', (e) => {
      const b = e.target.closest('[role=tab]');
      if (b) pick(b);
    });
    list.addEventListener('keydown', (e) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      const at = buttons.indexOf(e.target);
      if (!step || at < 0) return;
      const next = buttons[(at + step + buttons.length) % buttons.length];
      pick(next);
      next.focus();
    });
  });

  // Copy buttons. Without clipboard access (plain http), select the text instead.
  document.querySelectorAll('.code button').forEach((b) => {
    b.addEventListener('click', async () => {
      const pre = b.nextElementSibling;
      try {
        await navigator.clipboard.writeText(pre.textContent);
        b.textContent = en ? 'Copied' : '복사됨';
      } catch {
        getSelection().selectAllChildren(pre);
        b.textContent = en ? 'Selected, press Ctrl+C' : '선택됨, Ctrl+C로 복사';
      }
      setTimeout(() => { b.textContent = en ? 'Copy' : '복사'; }, 2000);
    });
  });
})();
