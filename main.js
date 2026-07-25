/* ═══════════════════════════════════════════
   func1on (Pepa) — portfolio interactions
   ═══════════════════════════════════════════ */

(() => {
  'use strict';

  const reduced   = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePoint = window.matchMedia('(pointer: fine)').matches;
  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  /* ── Discord avatar ────────────────────────────────────────
     Drop your real picture in as assets/avatar.png and it is used
     automatically. Until then it falls back to the Discord logo. */
  const avatar = $('#avatarImg');
  if (avatar) {
    avatar.addEventListener('error', () => {
      const alt = avatar.dataset.fallback;
      if (alt && avatar.getAttribute('src') !== alt) avatar.src = alt;
    });
  }

  /* ── Thumbnails: show the empty state if an image fails ────── */
  $$('.media__poster').forEach(img => {
    const mark = () => img.closest('.media')?.classList.add('is-empty');
    img.addEventListener('error', mark, { once: true });
    if (img.complete && img.naturalWidth === 0) mark();
  });

  /* ── Inline YouTube player (facade → real embed on click) ──── */
  $$('.player').forEach(box => {
    const id   = box.dataset.yt;
    const list = box.dataset.list;
    if (!id) return;

    box.addEventListener('click', e => {
      // the "watch on YouTube" pill keeps its own behaviour
      if (e.target.closest('.media__out')) return;
      if (box.classList.contains('is-playing')) return;

      const params = new URLSearchParams({
        autoplay: '1',
        rel: '0',
        modestbranding: '1',
        playsinline: '1'
      });
      if (list) params.set('list', list);

      const frame = document.createElement('iframe');
      frame.className = 'media__embed';
      frame.src = `https://www.youtube-nocookie.com/embed/${id}?${params}`;
      frame.title = 'YouTube video player';
      frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      frame.allowFullscreen = true;
      frame.referrerPolicy = 'strict-origin-when-cross-origin';

      box.appendChild(frame);
      box.classList.add('is-playing');
    });
  });

  /* ── Sticky nav + scroll progress ─────────────────────────── */
  const nav      = $('#nav');
  const progress = $('#scrollProgress');
  let ticking = false;

  const onScroll = () => {
    const y   = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    nav.classList.toggle('is-stuck', y > 24);
    if (progress) progress.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';
    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();

  /* ── Mobile menu ──────────────────────────────────────────── */
  const burger = $('#burger');
  const links  = $('.nav__links');

  const closeMenu = () => {
    links.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
  };

  burger?.addEventListener('click', () => {
    const open = links.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', String(open));
  });
  $$('.nav__links a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => e.key === 'Escape' && closeMenu());

  /* ── Reveal on scroll ─────────────────────────────────────── */
  const targets = $$('.reveal');
  const show    = el => el.classList.add('is-in');

  if (reduced || !('IntersectionObserver' in window)) {
    targets.forEach(show);
  } else {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        show(entry.target);
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
    targets.forEach(el => io.observe(el));

    // anything already on screen fades in right away (hero)
    setTimeout(() => {
      targets.forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.92 && r.bottom > 0) show(el);
      });
    }, 60);

    // safety net: never leave content invisible
    setTimeout(() => {
      if (!document.querySelector('.reveal.is-in')) targets.forEach(show);
    }, 2500);
  }

  /* ── Counting numbers ─────────────────────────────────────── */
  const counters = $$('.count');

  const runCount = el => {
    const to     = parseFloat(el.dataset.to) || 0;
    const suffix = el.dataset.suffix || '';
    if (reduced) { el.textContent = to + suffix; return; }

    const start = performance.now();
    const dur   = 1400;

    const tick = now => {
      const p    = Math.min((now - start) / dur, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(to * ease) + (p === 1 ? suffix : '');
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  if ('IntersectionObserver' in window) {
    const co = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        runCount(entry.target);
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.6 });
    counters.forEach(el => co.observe(el));
  } else {
    counters.forEach(runCount);
  }

  /* ── Decorative audio waveform ────────────────────────────── */
  const wave = $('#wave');
  if (wave) {
    const bars = 96;
    for (let i = 0; i < bars; i++) {
      const bar = document.createElement('i');
      const h   = 20 + Math.abs(Math.sin(i * 0.7)) * 55 + Math.random() * 25;
      bar.style.height = h + '%';
      bar.style.animationDelay = (i * 0.018).toFixed(3) + 's';
      wave.appendChild(bar);
    }
  }

  /* ── Hero spotlight follows the cursor ────────────────────── */
  const hero = $('#hero');
  const spot = $('#heroSpot');

  if (hero && spot && !reduced && finePoint) {
    hero.addEventListener('pointermove', e => {
      const r = hero.getBoundingClientRect();
      spot.style.setProperty('--mx', ((e.clientX - r.left) / r.width) * 100 + '%');
      spot.style.setProperty('--my', ((e.clientY - r.top) / r.height) * 100 + '%');
    });
  }

  /* ── Card glow + subtle 3D tilt ───────────────────────────── */
  if (!reduced && finePoint) {
    $$('.tilt').forEach(card => {
      const glow = $('.card__glow', card);

      card.addEventListener('pointermove', e => {
        const r  = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;

        glow?.style.setProperty('--cx', px * 100 + '%');
        glow?.style.setProperty('--cy', py * 100 + '%');

        // no tilt while a video is running inside
        if (card.querySelector('.is-playing')) { card.style.transform = ''; return; }

        card.style.transform =
          `perspective(900px) rotateX(${(0.5 - py) * 4}deg) rotateY(${(px - 0.5) * 4}deg) translateY(-4px)`;
      });

      card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    });

    /* ── Magnetic buttons ───────────────────────────────────── */
    $$('.magnetic').forEach(btn => {
      btn.addEventListener('pointermove', e => {
        const r = btn.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.22;
        const y = (e.clientY - r.top - r.height / 2) * 0.32;
        btn.style.transform = `translate(${x}px, ${y - 2}px)`;
      });
      btn.addEventListener('pointerleave', () => { btn.style.transform = ''; });
    });
  }

  /* ── Copy the Discord name ────────────────────────────────── */
  const copyBtn = $('#copyBtn');
  const toast   = $('#toast');
  let toastTimer;

  const showToast = msg => {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-on'), 2200);
  };

  copyBtn?.addEventListener('click', async () => {
    const value = copyBtn.dataset.copy;
    try {
      await navigator.clipboard.writeText(value);
      showToast(`@${value} copied`);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = value;
      ta.style.cssText = 'position:fixed;opacity:0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      showToast(ok ? `@${value} copied` : `Discord: @${value}`);
    }
  });

  /* ── Footer year ──────────────────────────────────────────── */
  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();
})();
