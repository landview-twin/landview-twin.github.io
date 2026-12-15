// 테마(시스템 → 밝게 → 어둡게, landview 사이트와 같은 열쇠), 말 고르기(landview:lang), 영상(화면에 들 때만 읽고 재생)
(() => {
  const svg = (p) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  const TI = { auto: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>', light: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>', dark: '<path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z"/>' };
  const b = document.getElementById('theme');
  if (b) {
    const n = (b.dataset.names || '시스템|밝게|어둡게').split('|'), NAME = { auto: n[0], light: n[1], dark: n[2] };
    const h = document.documentElement;
    const draw = () => { const t = h.dataset.theme ?? 'auto'; b.innerHTML = svg(TI[t]); b.title = `${b.dataset.label || '테마'}: ${NAME[t]} (${b.dataset.hint || '누르면 바꿈'})`; };
    b.onclick = () => { const t = h.dataset.theme, next = t === undefined ? 'light' : t === 'light' ? 'dark' : undefined; try { if (next) { h.dataset.theme = next; localStorage.setItem('landview:theme', next); } else { delete h.dataset.theme; localStorage.removeItem('landview:theme'); } } catch (e) {} draw(); };
    draw();
  }
  for (const l of document.querySelectorAll('.lp a[data-l]')) l.addEventListener('click', () => { try { localStorage.setItem('landview:lang', l.dataset.l); } catch (e) {} });
  const lp = document.querySelector('.lp');
  if (lp) document.addEventListener('click', (e) => { if (lp.open && !lp.contains(e.target)) lp.open = false; });
  const io = new IntersectionObserver((es) => {
    for (const e of es) {
      const v = e.target;
      if (e.isIntersecting) { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); } else v.pause();
    }
  }, { threshold: 0.35 });
  for (const v of document.querySelectorAll('video[data-src]')) io.observe(v);
})();
