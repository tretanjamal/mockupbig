/* Kerangka dashboard bersama (mockup), dipakai semua ruang kerja.
   1 sapaan · 2 toast · 3 panel melayang · 4 dialog · 11 bahasa · 12 pintasan.
   Ruang kerja memakai window.Dash untuk alat bantu, toast, dan dialog. */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const store = {
    get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { sessionStorage.setItem(k, v); } catch (e) { /* mode privat */ } },
  };
  const rupiah = (n) => 'Rp ' + n.toLocaleString('id-ID');
  const pad = (n) => String(n).padStart(2, '0');
  const daftar = (xs) => (xs.length < 3 ? xs.join(' dan ') : `${xs.slice(0, -1).join(', ')}, dan ${xs[xs.length - 1]}`);
  const svgIcon = (id) => {
    const NS = 'http://www.w3.org/2000/svg';
    const s = document.createElementNS(NS, 'svg');
    s.setAttribute('class', 'icon');
    s.setAttribute('aria-hidden', 'true');
    const u = document.createElementNS(NS, 'use');
    u.setAttribute('href', '#' + id);
    s.append(u);
    return s;
  };
  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  };

  /* 1. Sapaan menurut jam di perangkat */
  const greet = $('[data-greeting]');
  if (greet) {
    const h = new Date().getHours();
    greet.textContent = h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
  }

  /* 2. Toast */
  const toastEl = $('[data-toast]');
  let toastTimer;
  const toast = (msg) => {
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-on'), 4200);
  };
  document.addEventListener('click', (e) => {
    const soon = e.target.closest('[data-soon]');
    if (!soon) return;
    e.preventDefault();
    toast('Bagian ini belum dibuat di mockup.');
  });

  /* 3. Panel melayang: pilih ruang & notifikasi */
  const popBtns = $$('[aria-controls^="pop-"]');
  const closePops = (except) => popBtns.forEach((b) => {
    if (b === except) return;
    b.setAttribute('aria-expanded', 'false');
    document.getElementById(b.getAttribute('aria-controls')).hidden = true;
  });
  popBtns.forEach((b) => b.addEventListener('click', () => {
    const panel = document.getElementById(b.getAttribute('aria-controls'));
    const open = b.getAttribute('aria-expanded') === 'true';
    closePops(b);
    b.setAttribute('aria-expanded', String(!open));
    panel.hidden = open;
  }));
  document.addEventListener('click', (e) => { if (!e.target.closest('.pop')) closePops(); });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const openBtn = popBtns.find((b) => b.getAttribute('aria-expanded') === 'true');
    if (openBtn) { closePops(); openBtn.focus(); }
  });
  $$('.pop__panel a').forEach((a) => a.addEventListener('click', () => closePops()));

  const readBtn = $('[data-notif-read]');
  if (readBtn) {
    readBtn.addEventListener('click', () => {
      $$('.notif-list .is-unread').forEach((li) => li.classList.remove('is-unread'));
      $$('[data-notif-count]').forEach((c) => { c.hidden = true; });
      $$('[data-bell]').forEach((b) => b.setAttribute('aria-label', 'Notifikasi, semua sudah dibaca'));
      readBtn.disabled = true;
      readBtn.textContent = 'Semua sudah dibaca';
    });
  }

  /* 4. Dialog (lembar Menu, laci, modal). Tiap dialog mengingat pembukanya sendiri,
        jadi dialog bertumpuk (mis. konfirmasi di atas formulir) tetap mengembalikan fokus dengan benar. */
  const openers = new WeakMap();
  const openDialog = (d, from) => {
    if (!d || typeof d.showModal !== 'function' || d.open) return;
    openers.set(d, from || document.activeElement);
    closePops();
    d.showModal();
  };
  $$('dialog').forEach((d) => {
    d.addEventListener('click', (e) => { if (e.target === d) d.close(); });
    $$('[data-close]', d).forEach((b) => b.addEventListener('click', () => d.close()));
    d.addEventListener('close', () => {
      const opener = openers.get(d);
      openers.delete(d);
      if (opener && document.contains(opener) && opener.offsetParent !== null) opener.focus();
    });
  });
  $$('[data-open]').forEach((el) => el.addEventListener('click', (e) => {
    e.preventDefault();
    openDialog(document.getElementById(el.dataset.open), el);
  }));
  const sheet = $('#menu-sheet');
  const menuBtn = $('[data-open-menu]');
  if (sheet && menuBtn) {
    menuBtn.addEventListener('click', () => { openDialog(sheet, menuBtn); menuBtn.setAttribute('aria-expanded', 'true'); });
    sheet.addEventListener('close', () => menuBtn.setAttribute('aria-expanded', 'false'));
    $$('a', sheet).forEach((a) => a.addEventListener('click', () => sheet.close()));
  }

  /* 11. Bahasa ID / EN: menu dan judul bagian; isi tetap */
  const langBtns = $$('[data-lang]');
  const texts = $$('[data-en]');
  texts.forEach((el) => { el.dataset.id = el.textContent; });
  const railTitles = () => {
    $$('.side-nav a, .side-nav button, .side-foot__link').forEach((el) => {
      const label = $('.side-nav__label', el);
      if (label) el.title = label.textContent.trim();
    });
  };
  const setLang = (lang) => {
    texts.forEach((el) => {
      el.textContent = lang === 'en' ? el.dataset.en : el.dataset.id;
      if (lang === 'en') el.setAttribute('lang', 'en'); else el.removeAttribute('lang');
    });
    langBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    store.set('mgmp-bahasa', lang);
    railTitles();
  };
  langBtns.forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));
  railTitles();
  if (store.get('mgmp-bahasa') === 'en') setLang('en');

  /* 12. Ctrl+K ke kotak cari; formulir cari belum tersambung */
  const cari = $('#cari');
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k' && cari && cari.offsetParent !== null) {
      e.preventDefault();
      cari.focus();
    }
  });
  const searchForm = $('[data-search]');
  if (searchForm) searchForm.addEventListener('submit', (e) => { e.preventDefault(); toast('Pencarian belum dibuat di mockup.'); });

  window.Dash = { $, $$, store, rupiah, pad, daftar, svgIcon, el, toast, openDialog, closePops };
})();
