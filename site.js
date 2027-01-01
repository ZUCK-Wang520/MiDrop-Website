(() => {
  'use strict';

  // 1. Theme toggle
  const themeBtn = document.getElementById('themeBtn');
  const saved = localStorage.getItem('midrop-site-theme');
  if (saved === 'light' || saved === 'dark') {
    document.documentElement.dataset.theme = saved;
  }
  themeBtn?.addEventListener('click', () => {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const current = document.documentElement.dataset.theme || (prefersDark ? 'dark' : 'light');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    localStorage.setItem('midrop-site-theme', next);
  });

  // 2. Scroll reveal animations
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('in-view'));
  }

  // 3. Animated metric counters
  const counters = document.querySelectorAll('[data-count]');
  const animateCounter = (el) => {
    const target = Number(el.dataset.count) || 0;
    const decimals = Number(el.dataset.decimals) || 0;
    const suffix = el.dataset.suffix || '';
    const dur = 900;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = (target * eased).toFixed(decimals);
      el.textContent = `${val}${suffix}`;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  if ('IntersectionObserver' in window) {
    const co = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          co.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach((el) => co.observe(el));
  }

  // 4. Subtle 3D parallax tilt on Hero dual-device showcase
  const showcase = document.getElementById('showcase');
  if (showcase && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.addEventListener('mousemove', (e) => {
      if (window.innerWidth < 900) return;
      const rx = ((e.clientY / window.innerHeight) - 0.5) * -4.5;
      const ry = ((e.clientX / window.innerWidth) - 0.5) * 5.5;
      showcase.style.transform = `perspective(1400px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    }, { passive: true });
  }

  // 5. Interactive Spotlight tabs
  document.querySelectorAll('.sp-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.sp;
      document.querySelectorAll('.sp-tab').forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      document.querySelectorAll('[data-sp-panel]').forEach((p) => {
        p.classList.toggle('is-active', p.dataset.spPanel === key);
      });
    });
  });

  // 6. Download toast feedback
  const toast = document.getElementById('siteToast');
  let toastTimer = null;
  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
  };

  ['heroApkBtn', 'dlApkBtn'].forEach((id) => {
    document.getElementById(id)?.addEventListener('click', () => {
      showToast('正在下载 PulseLink-Release.apk (v2.0)…');
    });
  });
})();
