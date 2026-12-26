/* KO / EN 언어 전환 (?lang=en · localStorage ckg_lang) */
(() => {
  const LANG_KEY = 'ckg_lang';
  const EN = {
    'meta.title': 'Chung Ki Wa Garden | Hwaseong Nourishing Cuisine',
    'meta.desc': 'Chung Ki Wa Garden — a nourishing-cuisine restaurant near Yungneung and Yongjusa Temple in Hwaseong, serving herbal duck baeksuk, samgyetang, nakji bossam, oyster stone-pot bibimbap and handmade kaljebi since 2004.',
    'meta.keywords': 'Chung Ki Wa Garden, Hwaseong restaurant, Yongjusa Temple restaurant, Yungneung restaurant, nourishing cuisine, herbal duck baeksuk, samgyetang, nakji bossam, oyster dolsot bibimbap, kaljebi, dakbokkeumtang',
    'meta.locale': 'en_US',
    'meta.ogTitle': 'Chung Ki Wa Garden | Deep Flavor Since 2004',
    'meta.ogDesc': 'A nourishing-cuisine restaurant near Yongjusa Temple and Yungneung in Hwaseong, served with care.',
    'skip': 'Skip to content',
    'brand.name': 'Chung Ki Wa Garden',
    'brand.homeAria': 'Chung Ki Wa Garden home',
    'brand.logoAlt': 'Chung Ki Wa Garden logo',
    'nav.aria': 'Main menu',
    'nav.story': 'About',
    'nav.menu': 'Signature Menu',
    'nav.reservation': 'Reservations',
    'nav.location': 'Location',
    'nav.call': 'Call to Reserve',
    'nav.toggleAria': 'Open menu',
    'ad.aria': 'Ads · Haeba stock AI · AZC Sheet Music · ₩10M/Month Income Planner · azc.kr websites, ads & partnerships · Sindoh OA copier rental',
    'ad.close': 'Close ad',
    'ad.1': 'Your wealth compass · <b>Haeba, the no-login stock AI</b>',
    'ad.2': 'Free piano sheet · Metronome · <b>AZC Sheet Music</b>',
    'ad.3': 'Work back from your goal · <b>₩10M/Month Income Planner</b>',
    'ad.4': 'Websites · Ads · Partnerships · <b>azc.kr</b>',
    'ad.5': 'Copier rental · <b>MFC Mall Sindoh OA Solution</b>',
    'hero.mediaAria': 'Spicy seafood kaljebi noodles',
    'hero.eyebrow': 'SINCE 2004 · Nourishing Cuisine in Hwaseong',
    'hero.title': 'A Deep, Enduring Flavor<br><span>Made with Heart</span>',
    'hero.copy': 'We select the finest ingredients to serve food that is both wholesome and honest.<br class="desktop-only"> Right beside Yungneung and Yongjusa Temple — come for a hearty meal.',
    'hero.menuBtn': 'View Signature Menu',
    'hero.pointsAria': 'Highlights',
    'hero.p1t': '20+ Years',
    'hero.p1s': 'Same care, every day',
    'hero.p2t': 'Handmade Noodles',
    'hero.p2s': 'Kneaded fresh daily',
    'hero.p3t': 'Group Dining',
    'hero.p3s': 'For family & gatherings',
    'hero.scrollAria': 'Go to About',
    'story.logoAlt': 'Round logo with a traditional roof-tile motif and the words Chung Ki Wa Garden',
    'story.since': 'Same heart as day one',
    'story.title': 'Prepared Honestly<br>for a Wholesome Meal',
    'story.lead': 'A nourishing-cuisine restaurant near Yongjusa Temple in Hwaseong, loved by our guests since 2004.',
    'story.body': 'At Chung Ki Wa Garden, we choose only the finest ingredients to serve healthy, authentic food. From warming herbal dishes to kaljebi noodles kneaded by the owner’s own hands, we bring the same devotion to your table every day.',
    'story.note': '<strong>From family meals to group gatherings</strong><br>Stop by for a meal after sightseeing at Yungneung, or before and after a round of golf.',
    'menu.title': 'Our Signature Dishes',
    'menu.lead': 'With fresh ingredients and decades of honed skill,<br>we set a hearty, warming table.',
    'menu.c1Alt': 'Spicy kaljebi noodles with clams and shrimp',
    'menu.c1Label': 'Handmade Noodles · Mild or Spicy',
    'menu.c1Name': 'Kaljebi (Handmade Noodle Soup)',
    'menu.c1Desc': 'Soft, chewy hand-cut noodles and hand-torn sujebi dumplings, kneaded fresh by the owner. The broth is rich with clams, shrimp, lumpfish (omandungi), dried pollack and fried tofu.',
    'menu.c2Alt': 'Spicy octopus and tender boiled pork — nakji bossam',
    'menu.c2Label': 'A Harmony of Spice and Tenderness',
    'menu.c2Name': 'Nakji Bossam (Spicy Octopus & Pork)',
    'menu.c2Desc': 'Tender, spicy octopus paired generously with moist, melt-in-your-mouth boiled pork — a dish to share.',
    'menu.c3Alt': 'Fresh oysters, vegetables and egg over stone-pot rice — gul dolsot bibimbap',
    'menu.c3Label': 'A Hearty Meal Full of Sea Aroma',
    'menu.c3Name': 'Gul Dolsot Bibimbap (Oyster Rice)',
    'menu.c3Desc': 'Fresh oysters and nutty stone-pot rice come together in this warm, satisfying specialty.',
    'menu.m1Name': 'Ori Baeksuk (Herbal Duck Soup) · Samgyetang (Ginseng Chicken Soup)',
    'menu.m1Desc': 'Deep, rich broth simmered for hours with generous amounts of wholesome herbal ingredients.',
    'menu.m2Name': 'Perilla Seed Kaljebi (Perilla Noodle Soup)',
    'menu.m2Desc': 'Abalone, shrimp and lumpfish in a savory seafood broth, finished with nutty perilla seeds.',
    'menu.m3Name': 'Dakbokkeumtang (Spicy Braised Chicken)',
    'menu.m3Desc': 'Slow-braised with care for deep flavor — a favorite for families and groups.',
    'menu.caution': '※ Menu items and ingredients may vary with the season and store availability.',
    'resv.title': 'So It’s Ready<br>at Its Very Best',
    'resv.copy': '<strong>Baeksuk and dakbokkeumtang</strong> take time to cook, so please reserve<br><strong>at least 1 hour in advance</strong>.',
    'resv.btn': 'Call to Reserve 031-225-2922',
    'resv.small': 'Tell us your menu choices and arrival time when you call.',
    'loc.title': 'Finding Chung Ki Wa Garden',
    'loc.lead': 'Conveniently located near Yungneung, Yongjusa Temple<br>and Namsuwon Country Club.',
    'loc.mapName': 'Chung Ki Wa Garden',
    'loc.mapAddr': '117 Yongju-ro, Hwaseong-si, Gyeonggi-do',
    'loc.address': '117 Yongju-ro, Hwaseong-si, Gyeonggi-do<br><span>(Songsan-dong)</span>',
    'loc.li1': 'After Yungneung · Near Yongjusa Temple',
    'loc.li2': 'Namsuwon Golf Club entrance · Near Wonkwang General Hospital',
    'loc.naver': 'View on Naver Map',
    'loc.google': 'Google Maps ↗',
    'footer.tagline': 'We repay you with deep flavor and heartfelt care.',
    'footer.biz': 'Chung Ki Wa Garden <span>·</span> Owner Kim Seong-ju <span>·</span> Business Reg. No. 883-36-01854<br>117 Yongju-ro, Hwaseong-si, Gyeonggi-do (Songsan-dong)',
    'cta.aria': 'Quick Contact',
    'cta.call': 'Call to Reserve',
    'cta.location': 'Location',
    'popup.brand': 'Chung Ki Wa Garden',
    'popup.title': '🎍 Happy New Year!',
    'popup.body1': 'Thank you sincerely for visiting Chung Ki Wa Garden throughout 2026.',
    'popup.body2': 'As a token of our gratitude, we’ve prepared a gift: a <strong>1-Year Free Expansion Pack for AZC Sheet Music</strong>.',
    'popup.body3': 'We wish you health and happiness in 2027 — and we look forward to welcoming you again!',
    'popup.note': '(Free to register until January 31, 2027)',
    'popup.iconAlt': 'AZC Sheet Music app icon',
    'popup.gift': 'AZC Sheet Music · 1-Year Free <span class="ny-pop-nowrap">Gift →</span>',
    'popup.today': 'Don’t show again today',
    'popup.close': 'Close',
    'popup.closeAria': 'Close',
  };
  const nodes = Array.from(document.querySelectorAll('[data-i18n]'));
  const koHtml = new Map(nodes.map(el => [el, el.innerHTML]));
  const attrNodes = [];
  ['aria-label', 'alt', 'content'].forEach(attr => {
    document.querySelectorAll('[data-i18n-' + attr + ']').forEach(el => {
      const key = el.getAttribute('data-i18n-' + attr);
      attrNodes.push({ el, attr, key, ko: el.getAttribute(attr) || '' });
    });
  });
  const buttons = Array.from(document.querySelectorAll('.lang-btn'));
  const missing = [];
  const applyLang = (lang) => {
    const en = lang === 'en';
    nodes.forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (en && EN[key] == null) missing.push(key);
      el.innerHTML = en && EN[key] != null ? EN[key] : koHtml.get(el);
    });
    attrNodes.forEach(({ el, attr, key, ko }) => {
      if (en && EN[key] == null) missing.push(key);
      el.setAttribute(attr, en && EN[key] != null ? EN[key] : ko);
    });
    document.documentElement.lang = en ? 'en' : 'ko';
    document.documentElement.classList.toggle('lang-en', en);
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang)));
  };
  const setLang = (lang, persist) => {
    const l = lang === 'en' ? 'en' : 'ko';
    applyLang(l);
    if (persist) { try { localStorage.setItem(LANG_KEY, l); } catch (e) {} }
  };
  let initial = 'ko';
  try {
    const q = new URLSearchParams(location.search).get('lang');
    if (q && /^(ko|en)$/i.test(q)) initial = q.toLowerCase();
    else { const s = localStorage.getItem(LANG_KEY); if (s === 'ko' || s === 'en') initial = s; }
  } catch (e) {}
  buttons.forEach(b => b.addEventListener('click', () => setLang(b.getAttribute('data-lang'), true)));
  setLang(initial, false);
  window.ckgMissingI18n = missing;
})();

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
