/* Mockup Beranda: interaksi kecil tanpa pustaka.
   1 pita · 2 banner · 3 garis buku tulis · 4 angka · 5 kosakata · 6 grafik · 7 menu HP · 8 bahasa */
(() => {
  'use strict';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const store = {
    get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { sessionStorage.setItem(k, v); } catch (e) { /* mode privat */ } },
  };

  /* 1. Pita pengumuman: bisa ditutup, diingat selama tab terbuka */
  const pita = document.querySelector('[data-pita]');
  if (pita) {
    const key = 'mgmp-pita-' + pita.dataset.pita;
    if (store.get(key) === 'tutup') pita.hidden = true;
    pita.querySelector('[data-pita-tutup]').addEventListener('click', () => {
      pita.hidden = true;
      store.set(key, 'tutup');
      document.querySelector('.brand')?.focus();
    });
  }

  /* 2. Banner utama */
  const hero = document.querySelector('[data-carousel]');
  if (hero) {
    const slides = [...hero.querySelectorAll('[data-slide]')];
    const imgs = [...hero.querySelectorAll('[data-slide-img]')];
    const dots = [...hero.querySelectorAll('[data-dot]')];
    const btnPause = hero.querySelector('[data-pause]');
    const live = hero.querySelector('[data-live]');
    const INTERVAL = 7000;
    let index = 0, timer = null;
    let paused = reduceMotion.matches, hovering = false, focused = false;

    const show = (k, announce) => {
      index = (k + slides.length) % slides.length;
      slides.forEach((s, j) => s.classList.toggle('is-active', j === index));
      imgs.forEach((im, j) => im.classList.toggle('is-active', j === index));
      dots.forEach((d, j) => d.setAttribute('aria-current', String(j === index)));
      if (announce) live.textContent = `Banner ${index + 1} dari ${slides.length}: ${slides[index].querySelector('h2').textContent}`;
    };
    const stop = () => { clearInterval(timer); timer = null; };
    const play = () => {
      stop();
      if (!paused && !hovering && !focused && !document.hidden) timer = setInterval(() => show(index + 1, false), INTERVAL);
    };
    const setPaused = (p) => {
      paused = p;
      btnPause.setAttribute('aria-label', p ? 'Putar banner otomatis' : 'Jeda banner otomatis');
      btnPause.querySelector('use').setAttribute('href', p ? '#i-play' : '#i-pause');
      play();
    };
    const go = (k) => { show(k, true); play(); };

    hero.querySelector('[data-prev]').addEventListener('click', () => go(index - 1));
    hero.querySelector('[data-next]').addEventListener('click', () => go(index + 1));
    dots.forEach((d, j) => d.addEventListener('click', () => go(j)));
    btnPause.addEventListener('click', () => setPaused(!paused));
    hero.addEventListener('mouseenter', () => { hovering = true; stop(); });
    hero.addEventListener('mouseleave', () => { hovering = false; play(); });
    hero.addEventListener('focusin', () => { focused = true; stop(); });
    hero.addEventListener('focusout', (e) => { if (!hero.contains(e.relatedTarget)) { focused = false; play(); } });
    document.addEventListener('visibilitychange', play);

    // geser dengan jari di HP
    let x0 = null;
    const stage = hero.querySelector('.hero__stage');
    stage.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') x0 = e.clientX; });
    stage.addEventListener('pointerup', (e) => {
      if (x0 === null) return;
      const dx = e.clientX - x0;
      x0 = null;
      if (Math.abs(dx) > 48) go(index + (dx < 0 ? 1 : -1));
    });

    show(0, false);
    setPaused(paused);
  }

  /* 3. Garis buku tulis: geser garis agar pas di bawah huruf judul */
  const baselineOf = (el) => {
    const probe = document.createElement('span');
    probe.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline';
    el.prepend(probe);
    const y = probe.getBoundingClientRect().top;
    probe.remove();
    return y;
  };
  const mod = (a, m) => ((a % m) + m) % m;
  const alignRules = () => {
    document.querySelectorAll('[data-ruled]').forEach((paper) => {
      const title = paper.querySelector('.is-active .ruled__title') || paper.querySelector('.ruled__title');
      const text = paper.querySelector('.is-active .ruled__text') || paper.querySelector('.ruled__text');
      if (!title) return;
      paper.style.setProperty('--text-nudge', '0px');
      const r = parseFloat(getComputedStyle(paper).getPropertyValue('--r')) || 24;
      const top = paper.getBoundingClientRect().top;
      const bTitle = baselineOf(title) - top;
      paper.style.setProperty('--rule-shift', mod(bTitle - r + 1, r).toFixed(2) + 'px');
      if (text) {
        let d = mod(bTitle - (baselineOf(text) - top), r);
        if (d > r / 2) d -= r;
        paper.style.setProperty('--text-nudge', d.toFixed(2) + 'px');
      }
    });
  };
  const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
  fontsReady.then(alignRules);
  let rto;
  window.addEventListener('resize', () => { clearTimeout(rto); rto = setTimeout(alignRules, 120); });

  /* 4. Angka ringkasan: menghitung sekali saat terlihat (PLANNING §9.6) */
  const nums = [...document.querySelectorAll('[data-count]')];
  if (nums.length && !reduceMotion.matches && 'IntersectionObserver' in window) {
    const run = () => {
      const target = nums.map((el) => Number(el.dataset.count));
      nums.forEach((el) => { el.style.width = el.getBoundingClientRect().width + 'px'; el.textContent = '0'; });
      const t0 = performance.now();
      const D = 900;
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / D);
        const e = 1 - Math.pow(1 - p, 3);
        nums.forEach((el, k) => { el.textContent = String(Math.round(target[k] * e)); });
        if (p < 1) requestAnimationFrame(tick);
        else nums.forEach((el) => { el.style.width = ''; });
      };
      requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver((entries) => {
      if (entries.some((en) => en.isIntersecting)) { io.disconnect(); fontsReady.then(run); }
    }, { threshold: 0.6 });
    io.observe(nums[0].closest('p'));
  }

  /* 5. Kosakata hari ini: dengarkan pelafalan (Web Speech API) */
  const speakBtn = document.querySelector('[data-speak]');
  if (speakBtn) {
    if (!('speechSynthesis' in window)) {
      speakBtn.hidden = true;
    } else {
      speakBtn.addEventListener('click', () => {
        const u = new SpeechSynthesisUtterance(speakBtn.dataset.speak);
        const voices = speechSynthesis.getVoices();
        u.lang = 'en-GB';
        u.rate = 0.85;
        u.voice = voices.find((v) => /^en[-_]GB/i.test(v.lang)) || voices.find((v) => /^en/i.test(v.lang)) || null;
        speechSynthesis.cancel();
        speechSynthesis.speak(u);
      });
    }
  }

  /* 6. Grafik anggota per kecamatan: keterangan saat disorot / dipilih dengan panah */
  const chart = document.querySelector('[data-chart]');
  if (chart) {
    const rows = [...chart.querySelectorAll('tbody tr')];
    const tip = chart.querySelector('[data-tip]');
    const total = rows.reduce((s, r) => s + Number(r.dataset.n), 0);
    let active = -1;
    const showTip = (k) => {
      active = k;
      rows.forEach((r, j) => r.classList.toggle('is-active', j === k));
      if (k < 0) { tip.hidden = true; return; }
      const row = rows[k];
      const n = Number(row.dataset.n);
      const strong = document.createElement('strong');
      strong.textContent = `${n} guru`;
      const span = document.createElement('span');
      span.textContent = `${row.querySelector('th').textContent}, ${Math.round((n / total) * 100)}% dari anggota`;
      tip.replaceChildren(strong, span);
      tip.hidden = false;
      const box = chart.getBoundingClientRect();
      const bar = row.querySelector('.bar').getBoundingClientRect();
      const half = tip.offsetWidth / 2;
      const x = Math.min(Math.max(bar.right - box.left, half), box.width - half);
      tip.style.left = x + 'px';
      tip.style.top = (bar.top - box.top) + 'px';
    };
    rows.forEach((r, k) => r.addEventListener('pointerenter', () => showTip(k)));
    chart.addEventListener('pointerleave', () => { if (document.activeElement !== chart) showTip(-1); });
    chart.addEventListener('focus', () => showTip(active < 0 ? 0 : active));
    chart.addEventListener('blur', () => showTip(-1));
    chart.addEventListener('keydown', (e) => {
      const keys = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
      if (e.key in keys) { e.preventDefault(); showTip(Math.min(rows.length - 1, Math.max(0, active + keys[e.key]))); }
      else if (e.key === 'Home') { e.preventDefault(); showTip(0); }
      else if (e.key === 'End') { e.preventDefault(); showTip(rows.length - 1); }
      else if (e.key === 'Escape') showTip(-1);
    });
  }

  /* 7. Lembar Menu di HP */
  const sheet = document.getElementById('menu-sheet');
  const openBtn = document.querySelector('[data-open-menu]');
  if (sheet && openBtn && typeof sheet.showModal === 'function') {
    openBtn.addEventListener('click', () => { sheet.showModal(); openBtn.setAttribute('aria-expanded', 'true'); });
    sheet.addEventListener('close', () => { openBtn.setAttribute('aria-expanded', 'false'); openBtn.focus(); });
    sheet.addEventListener('click', (e) => { if (e.target === sheet) sheet.close(); });
    sheet.querySelectorAll('[data-close], a[href^="#"]').forEach((el) => el.addEventListener('click', () => sheet.close()));
  }

  /* 8. Bahasa ID / EN: menerjemahkan menu & judul bagian; isi berita tetap */
  const langBtns = [...document.querySelectorAll('[data-lang]')];
  const texts = [...document.querySelectorAll('[data-en]')];
  texts.forEach((el) => { el.dataset.id = el.textContent; });
  const setLang = (lang) => {
    texts.forEach((el) => {
      el.textContent = lang === 'en' ? el.dataset.en : el.dataset.id;
      if (lang === 'en') el.setAttribute('lang', 'en'); else el.removeAttribute('lang');
    });
    langBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    store.set('mgmp-bahasa', lang);
    alignRules();
  };
  langBtns.forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));
  if (store.get('mgmp-bahasa') === 'en') setLang('en');
})();
