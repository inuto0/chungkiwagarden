(() => {
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.primary-nav');

  const closeMenu = () => {
    toggle?.setAttribute('aria-expanded', 'false');
    nav?.classList.remove('open');
    header?.classList.remove('menu-open');
    document.body.classList.remove('nav-open');
  };

  toggle?.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    nav.classList.toggle('open', !open);
    header.classList.toggle('menu-open', !open);
    document.body.classList.toggle('nav-open', !open);
  });

  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  window.addEventListener('resize', () => { if (window.innerWidth > 980) closeMenu(); });

  const updateHeader = () => header?.classList.toggle('scrolled', window.scrollY > 36);
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealItems = document.querySelectorAll('.reveal');
  if (reducedMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach(item => item.classList.add('visible'));
  } else {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px' });
    revealItems.forEach(item => observer.observe(item));
  }

  const year = document.querySelector('#year');
  if (year) year.textContent = String(new Date().getFullYear());
})();


(() => {
  const AD_CLOSED_KEY = 'azc_house_ad_closed';
  const AD_ROTATE_MS = 5000;
  const AD_WINDOW_MS = 60000;
  const AD_OPEN_START = 10 * 60;   // 10:00 KST
  const AD_OPEN_END = 17 * 60;     // 17:00 KST (이상이면 숨김)
  const bar = document.getElementById('azcHouseAdBar');
  if (!bar) return;
  const wrap = bar.closest('.azc-house-ad-wrap') || bar;
  const slides = Array.from(bar.querySelectorAll('.azc-house-ad-slide'));
  const closeBtn = document.getElementById('azcHouseAdClose');
  let idx = 0;
  let rotTimer = null;
  let shown = false;

  const isClosed = () => { try { return sessionStorage.getItem(AD_CLOSED_KEY) === '1'; } catch (e) { return false; } };
  // 기기 타임존과 무관하게 한국 시간(Asia/Seoul) 기준 분 단위 시각
  const kstMinutes = () => {
    try {
      const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Seoul', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
      let h = 0, m = 0;
      parts.forEach((p) => {
        if (p.type === 'hour') h = parseInt(p.value, 10) % 24;
        else if (p.type === 'minute') m = parseInt(p.value, 10);
      });
      return h * 60 + m;
    } catch (e) {
      const d = new Date(Date.now() + 9 * 3600 * 1000); // KST(UTC+9, DST 없음) 폴백
      return d.getUTCHours() * 60 + d.getUTCMinutes();
    }
  };
  const inAdWindow = () => { if (Date.now() < new Date('2026-12-29T00:00:00+09:00').getTime()) return true; const t = kstMinutes(); return t >= AD_OPEN_START && t < AD_OPEN_END; };
  const show = (i) => {
    if (!slides.length) return;
    idx = ((i % slides.length) + slides.length) % slides.length;
    slides.forEach((s, n) => {
      const on = n === idx;
      s.classList.toggle('is-on', on);
      s.setAttribute('aria-hidden', on ? 'false' : 'true');
      s.tabIndex = on ? 0 : -1;
    });
  };
  const stopRotation = () => { if (rotTimer) { clearInterval(rotTimer); rotTimer = null; } };
  const hideAll = () => {
    wrap.style.display = 'none';
    bar.hidden = true;
    stopRotation();
    shown = false;
  };
  const evaluateWindow = () => {
    if (isClosed() || !inAdWindow()) { hideAll(); return; }
    if (shown) return;
    wrap.style.display = '';
    bar.hidden = false;
    shown = true;
    show(0);
    stopRotation();
    if (slides.length > 1) {
      rotTimer = setInterval(() => { if (!document.hidden) show(idx + 1); }, AD_ROTATE_MS);
    }
  };

  closeBtn?.addEventListener('click', () => {
    try { sessionStorage.setItem(AD_CLOSED_KEY, '1'); } catch (e) {}
    hideAll();
  });
  slides.forEach((a) => {
    a.addEventListener('click', () => {
      try {
        if (typeof gtag === 'function') {
          gtag('event', 'house_promo_click', { target: a.getAttribute('data-ga-target') || '', link_url: a.href });
        }
      } catch (e) {}
    });
  });

  evaluateWindow();
  setInterval(evaluateWindow, AD_WINDOW_MS);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) evaluateWindow(); });
})();


/* 새해 인사 · AZC 악보집 감사 선물 팝업: KST 하루 숨김 · 2027-01-31 23:59:59 KST 자동 만료 · ×/배경/Escape 닫기 · 선물 클릭 GA4 */
(() => {
  const KEY = 'ckg_newyear_pop_hide_date';
  const EXPIRES = new Date('2027-01-31T23:59:59+09:00').getTime();
  const back = document.getElementById('nyPopBackdrop');
  if (!back) return;
  if (Date.now() > EXPIRES) return; // 2027-02-01 00:00 KST 이후 자동 만료
  const kstToday = () => {
    try {
      const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date());
      let y = '', m = '', d = '';
      parts.forEach((p) => {
        if (p.type === 'year') y = p.value;
        else if (p.type === 'month') m = p.value;
        else if (p.type === 'day') d = p.value;
      });
      return y + '-' + m + '-' + d;
    } catch (e) {
      const d = new Date(Date.now() + 9 * 3600 * 1000); // KST(UTC+9, DST 없음) 폴백
      return d.getUTCFullYear() + '-' + String(d.getUTCMonth() + 1).padStart(2, '0') + '-' + String(d.getUTCDate()).padStart(2, '0');
    }
  };
  const today = kstToday();
  try { if (localStorage.getItem(KEY) === today) return; } catch (e) {}
  const card = back.querySelector('.ny-pop-card');
  const openPop = () => {
    back.hidden = false;
    window.requestAnimationFrame(() => back.classList.add('is-open'));
    if (card) { try { card.focus({ preventScroll: true }); } catch (e) {} }
  };
  const closePop = () => {
    const chk = document.getElementById('nyPopHideToday');
    if (chk && chk.checked) { try { localStorage.setItem(KEY, today); } catch (e) {} }
    back.classList.remove('is-open');
    back.hidden = true;
  };
  openPop();
  document.getElementById('nyPopCloseX').addEventListener('click', closePop);
  document.getElementById('nyPopCloseBtn').addEventListener('click', closePop);
  back.addEventListener('click', (e) => { if (e.target === back) closePop(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !back.hidden) closePop(); });
  const gift = document.getElementById('nyPopGiftLink');
  if (gift) gift.addEventListener('click', () => {
    if (typeof gtag === 'function') {
      try { gtag('event', 'house_promo_click', { source: 'chungkiwagarden', target: 'sheet_popup_from_garden' }); } catch (e) {}
    }
  });
})();
