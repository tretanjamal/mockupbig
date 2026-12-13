/* Mockup Ruang Guru: interaksi khusus Ruang Guru. Kerangka bersama ada di dashboard.js.
   5 kalender kegiatan · 6 kosakata · 7 meter jam pelatihan · 8 bayar iuran · 9 scan QR presensi · 10 sertifikat */
(() => {
  'use strict';
  const { $, $$, rupiah, pad, daftar, svgIcon, el, toast } = window.Dash;

  /* 5. Kalender kegiatan: ketuk tanggal untuk melihat kegiatan dan rencana kegiatan.
        Data contoh. Di situs asli diambil dari tab `agenda`, yang hanya bisa diubah Sekretaris dan Admin. */
  const cal = $('#kalender');
  if (cal) {
    const HARI_INI = '2026-12-11'; // tanggal mockup, sama dengan tanggal di sapaan
    const BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    const BLN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    const HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const HR = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
    const KEGIATAN = [ // urut tanggal
      { tgl: '2026-11-21', judul: 'Workshop Asesmen Formatif', jenis: 'Workshop', jam: '08.00–12.00 WIB', tempat: 'SMPN 2 Sampang', jp: 4, hadir: '07.56' },
      { tgl: '2026-11-28', judul: 'Rapat rutin November', jenis: 'Rapat rutin', jam: '08.00–11.30 WIB', tempat: 'SMPN 1 Camplong', hadir: '07.49' },
      { tgl: '2026-12-14', judul: 'Workshop Deep Learning untuk Guru Bahasa Inggris', jenis: 'Workshop', jam: '08.00–12.00 WIB', tempat: 'SMPN 1 Sampang', jp: 4 },
      { tgl: '2026-12-20', judul: 'Batas pendaftaran Speech Contest antar-SMP 2027', jenis: 'Lomba siswa', tenggat: true, catatan: 'Daftarkan siswa lewat menu Lomba Siswa.' },
      { tgl: '2026-12-21', judul: 'Rapat rutin Desember', jenis: 'Rapat rutin', jam: '08.00 WIB', tempat: 'SMPN 1 Torjun' },
      { tgl: '2026-12-23', judul: 'Donasi buku cerita bahasa Inggris untuk perpustakaan sekolah', jenis: 'Kegiatan sosial', rencana: true, catatan: 'Tanggal dan tempat masih bisa berubah.' },
      { tgl: '2027-01-16', judul: 'Speech Contest antar-SMP 2027', jenis: 'Lomba siswa', jam: '07.30 WIB', tempat: 'GOR Sampang' },
      { tgl: '2027-01-25', judul: 'Rapat rutin Januari', jenis: 'Rapat rutin', jam: '08.00 WIB', rencana: true, catatan: 'Tanggal masih bisa berubah. Tempat menyusul.' },
    ];
    // Libur nasional (SKB 3 Menteri). Di situs asli daftarnya diisi Admin sekali setahun.
    const LIBUR = {
      '2026-12-25': 'Hari Raya Natal',
      '2027-01-01': 'Tahun Baru 2027 Masehi',
      '2027-01-05': 'Isra Mikraj Nabi Muhammad SAW',
    };
    const byDate = {};
    KEGIATAN.forEach((k) => { (byDate[k.tgl] = byDate[k.tgl] || []).push(k); });

    const parse = (t) => { const [y, m, d] = t.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d)); };
    const iso = (dt) => dt.toISOString().slice(0, 10);
    const addDays = (t, n) => { const dt = parse(t); dt.setUTCDate(dt.getUTCDate() + n); return iso(dt); };
    const geserBulan = (t, n) => {
      const dt = parse(t);
      const y = dt.getUTCFullYear();
      const m = dt.getUTCMonth() + n;
      const akhir = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
      return iso(new Date(Date.UTC(y, m, Math.min(dt.getUTCDate(), akhir))));
    };
    const selisih = (a, b) => Math.round((parse(b) - parse(a)) / 864e5);
    const panjang = (t) => { const dt = parse(t); return `${HARI[dt.getUTCDay()]}, ${dt.getUTCDate()} ${BULAN[dt.getUTCMonth()]} ${dt.getUTCFullYear()}`; };
    const pendek = (t) => { const dt = parse(t); return `${HR[dt.getUTCDay()]}, ${dt.getUTCDate()} ${BLN[dt.getUTCMonth()]}`; };

    const body = $('[data-cal-body]', cal);
    const monthEl = $('[data-cal-month]', cal);
    const dayEl = $('[data-cal-day]', cal);
    let sel = HARI_INI;
    let view = { y: 2026, m: 11 };

    const render = (fokus) => {
      monthEl.textContent = `${BULAN[view.m]} ${view.y}`;
      const lead = (new Date(Date.UTC(view.y, view.m, 1)).getUTCDay() + 6) % 7; // Senin = 0
      const jumlah = new Date(Date.UTC(view.y, view.m + 1, 0)).getUTCDate();
      const rows = [];
      let tr = el('tr');
      for (let i = 0; i < lead; i++) tr.append(el('td'));
      for (let d = 1; d <= jumlah; d++) {
        const t = iso(new Date(Date.UTC(view.y, view.m, d)));
        const kolom = (lead + d - 1) % 7; // 6 = Minggu
        const evs = byDate[t] || [];
        const libur = LIBUR[t];
        const b = el('button', 'cal-d');
        b.type = 'button';
        b.dataset.date = t;
        if (t < HARI_INI) b.classList.add('is-past');
        if (kolom === 6 || libur) b.classList.add('is-merah');
        if (t === HARI_INI) b.setAttribute('aria-current', 'date');
        b.setAttribute('aria-pressed', String(t === sel));
        b.tabIndex = t === sel ? 0 : -1;
        const nRencana = evs.filter((k) => k.rencana).length;
        const nKegiatan = evs.length - nRencana;
        const label = [panjang(t)];
        if (libur) label.push(`libur nasional ${libur}`);
        if (nKegiatan) label.push(`${nKegiatan} kegiatan`);
        if (nRencana) label.push(`${nRencana} rencana kegiatan`);
        b.setAttribute('aria-label', label.join(', '));
        const angka = el('span', 'cal-d__n', String(d));
        const dots = el('span', 'cal-d__dots');
        dots.setAttribute('aria-hidden', 'true');
        evs.slice(0, 3).forEach((k) => dots.append(el('i', k.rencana ? 'cal-dot cal-dot--rencana' : 'cal-dot')));
        b.append(angka, dots);
        const td = el('td');
        td.append(b);
        tr.append(td);
        if (kolom === 6) { rows.push(tr); tr = el('tr'); }
      }
      if (tr.children.length) {
        while (tr.children.length < 7) tr.append(el('td'));
        rows.push(tr);
      }
      body.replaceChildren(...rows);
      if (!body.querySelector('[tabindex="0"]')) body.querySelector('.cal-d').tabIndex = 0;
      if (fokus) {
        const fb = body.querySelector(`[data-date="${sel}"]`);
        if (fb) fb.focus();
      }
    };

    const kartu = (k) => {
      const li = el('li', 'cal-ev');
      const selesai = k.tgl < HARI_INI;
      if (k.rencana) li.classList.add('is-rencana');
      if (selesai) li.classList.add('is-selesai');
      if (k.jam) li.append(el('p', 'cal-ev__time', k.jam));
      li.append(el('h4', 'cal-ev__title', k.judul));
      li.append(el('p', 'cal-ev__meta', [k.jenis, k.tempat, k.jp ? `${k.jp} JP` : null].filter(Boolean).join(', ')));
      const st = el('p', 'cal-ev__status');
      if (k.rencana) {
        st.append(el('span', 'tag tag--rencana', 'Rencana'), k.catatan);
      } else if (selesai) {
        const tag = el('span', 'tag tag--hadir');
        tag.append(svgIcon('i-check'), 'Hadir');
        const a = el('a', 'text-link', 'Lihat sertifikat');
        a.href = '#sertifikat';
        st.append(tag, `Scan QR pukul ${k.hadir} WIB.`, a);
      } else {
        const n = selisih(HARI_INI, k.tgl);
        st.append(el('span', 'tag tag--soon', n === 0 ? 'Hari ini' : n === 1 ? 'Besok' : `${n} hari lagi`));
        if (k.tenggat) st.append(k.catatan);
        else if (k.jenis !== 'Lomba siswa') st.append('Presensi dengan scan QR di lokasi.');
      }
      li.append(st);
      return li;
    };

    const tampilkanHari = () => {
      const evs = byDate[sel] || [];
      const libur = LIBUR[sel];
      const isi = [];
      const h = el('h3', 'cal__date', panjang(sel));
      if (sel === HARI_INI) h.append(el('span', 'cal__today', 'Hari ini'));
      isi.push(h);
      if (libur) {
        const p = el('p', 'cal__libur');
        p.append(svgIcon('i-calendar'), `Libur nasional: ${libur}`);
        isi.push(p);
      }
      if (evs.length) {
        const ul = el('ul', 'cal-evs');
        evs.forEach((k) => ul.append(kartu(k)));
        isi.push(ul);
      } else {
        isi.push(el('p', 'cal__empty', libur ? 'Tidak ada kegiatan MGMP.' : 'Tidak ada kegiatan pada tanggal ini.'));
        const berikut = KEGIATAN.filter((k) => k.tgl > sel).slice(0, 3);
        if (berikut.length) {
          isi.push(el('p', 'cal-next__h', 'Berikutnya'));
          const ol = el('ol', 'cal-next');
          berikut.forEach((k) => {
            const b = el('button');
            b.type = 'button';
            b.dataset.calGo = k.tgl;
            const judul = el('span', 'cal-next__title', k.judul);
            if (k.rencana) judul.append(' ', el('span', 'cal-next__rencana', '(rencana)'));
            b.append(el('span', 'cal-next__date', pendek(k.tgl)), judul);
            const li = el('li');
            li.append(b);
            ol.append(li);
          });
          isi.push(ol);
        }
      }
      dayEl.replaceChildren(...isi);
    };

    const pilih = (t, fokus) => {
      sel = t;
      const dt = parse(t);
      if (dt.getUTCFullYear() !== view.y || dt.getUTCMonth() !== view.m) {
        view = { y: dt.getUTCFullYear(), m: dt.getUTCMonth() };
        render(fokus);
      } else {
        $$('.cal-d', body).forEach((b) => {
          const on = b.dataset.date === t;
          b.setAttribute('aria-pressed', String(on));
          b.tabIndex = on ? 0 : -1;
          if (on && fokus) b.focus();
        });
      }
      tampilkanHari();
    };

    body.addEventListener('click', (e) => {
      const b = e.target.closest('.cal-d');
      if (b) pilih(b.dataset.date, false);
    });
    // Panah: geser hari/minggu · Home/End: awal/akhir minggu · PageUp/PageDown: bulan
    body.addEventListener('keydown', (e) => {
      const b = e.target.closest('.cal-d');
      if (!b) return;
      const t0 = b.dataset.date;
      const langkah = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
      let t = null;
      if (langkah) t = addDays(t0, langkah);
      else if (e.key === 'Home' || e.key === 'End') {
        const posisi = (parse(t0).getUTCDay() + 6) % 7;
        t = addDays(t0, e.key === 'Home' ? -posisi : 6 - posisi);
      } else if (e.key === 'PageUp' || e.key === 'PageDown') t = geserBulan(t0, e.key === 'PageUp' ? -1 : 1);
      if (!t) return;
      e.preventDefault();
      pilih(t, true);
    });
    $$('[data-cal-step]', cal).forEach((btn) => btn.addEventListener('click', () => {
      const awal = new Date(Date.UTC(view.y, view.m + Number(btn.dataset.calStep), 1));
      view = { y: awal.getUTCFullYear(), m: awal.getUTCMonth() };
      const bulanIni = iso(awal).slice(0, 7);
      const pertama = KEGIATAN.find((k) => k.tgl.startsWith(bulanIni));
      sel = HARI_INI.startsWith(bulanIni) ? HARI_INI : pertama ? pertama.tgl : iso(awal);
      render(false);
      tampilkanHari();
    }));
    dayEl.addEventListener('click', (e) => {
      const b = e.target.closest('[data-cal-go]');
      if (b) pilih(b.dataset.calGo, true);
    });

    render(false);
    tampilkanHari();
  }

  /* 6. Kosakata hari ini: dengarkan pelafalan */
  const speakBtn = $('[data-speak]');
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

  /* 7. Meter jam pelatihan: nama kegiatan saat batang disorot / disentuh */
  const meter = $('[data-meter]');
  if (meter) {
    const wrap = meter.closest('[data-meter-wrap]');
    const tip = $('[data-tip]', wrap);
    const segs = $$('.meter__seg', meter);
    const show = (seg) => {
      segs.forEach((s) => s.classList.toggle('is-active', s === seg));
      if (!seg) { tip.hidden = true; return; }
      const strong = document.createElement('strong');
      strong.textContent = `${seg.dataset.n} JP`;
      const span = document.createElement('span');
      span.textContent = seg.dataset.label;
      tip.replaceChildren(strong, span);
      tip.hidden = false;
      const box = wrap.getBoundingClientRect();
      const r = seg.getBoundingClientRect();
      const half = tip.offsetWidth / 2;
      const x = Math.min(Math.max(r.left + r.width / 2 - box.left, half), box.width - half);
      tip.style.left = x + 'px';
      tip.style.top = (r.top - box.top) + 'px';
    };
    segs.forEach((s) => s.addEventListener('pointerenter', () => show(s)));
    segs.forEach((s) => s.addEventListener('pointerdown', () => show(s)));
    meter.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') show(null); });
    document.addEventListener('pointerdown', (e) => { if (!meter.contains(e.target)) show(null); });
  }

  /* 8. Bayar iuran: hitung total, cek bukti, lalu tandai bulan "diperiksa" */
  const bayar = $('#bayar');
  const form = $('[data-bayar-form]');
  if (bayar && form) {
    const boxes = $$('input[name="bulan"]', form);
    const totalEl = $('[data-total]', form);
    const countEl = $('[data-total-count]', form);
    const kirim = $('[data-kirim]', form);
    const kirimLabel = $('[data-kirim-label]', form);
    const file = $('[data-bukti]', form);
    const fileName = $('[data-bukti-nama]', form);
    const fileError = $('[data-bukti-error]', form);

    const hitung = () => {
      const sel = boxes.filter((b) => b.checked);
      const total = sel.reduce((s, b) => s + Number(b.dataset.nominal), 0);
      totalEl.textContent = rupiah(total);
      countEl.textContent = `(${sel.length} bulan)`;
      kirim.disabled = sel.length === 0;
      kirimLabel.textContent = sel.length ? `Kirim bukti transfer, ${rupiah(total)}` : 'Pilih minimal satu bulan';
      return sel;
    };
    boxes.forEach((b) => b.addEventListener('change', hitung));
    file.addEventListener('change', () => {
      const f = file.files[0];
      fileName.textContent = f ? `Foto dipilih: ${f.name}` : 'Belum ada foto.';
      if (f) fileError.hidden = true;
    });

    const tandaiDiperiksa = (sel) => {
      const nama = sel.map((b) => b.dataset.label);
      sel.forEach((b) => {
        const li = $(`.bulan[data-bulan="${b.value}"]`);
        if (!li) return; // bulan tahun depan tidak ada di kartu 2026
        li.classList.remove('is-belum');
        li.classList.add('is-tunggu', 'baru');
        $('.bulan__slot', li).replaceChildren(svgIcon('i-clock'));
        $('[data-status]', li).textContent = `${li.dataset.nama}: bukti sedang diperiksa Bendahara`;
      });
      const sisa = $$('.bulan.is-belum');
      const status = $('[data-iuran-status]');
      const text = document.createElement('span');
      const lead = document.createElement('strong');
      lead.textContent = 'Bukti terkirim. ';
      text.append(lead, `Bendahara sedang memeriksa pembayaran ${daftar(nama)}.`);
      status.classList.add('is-tunggu');
      status.replaceChildren(svgIcon('i-clock'), text);
      if (!sisa.length) {
        $('[data-bayar-btn]').hidden = true;
        $$('[data-due]').forEach((el) => { el.hidden = true; });
        const pill = $('[data-due-pill]');
        if (pill) { pill.textContent = 'diperiksa'; pill.classList.add('is-tunggu'); }
        const digest = $('[data-digest-iuran]');
        if (digest) {
          const a = document.createElement('a');
          a.href = '#iuran';
          a.textContent = 'sedang diperiksa';
          digest.replaceChildren(`Bukti iuran ${daftar(nama)} `, a, '.');
        }
      }
    };

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const sel = hitung();
      if (!sel.length) return;
      if (!file.files.length) {
        fileError.hidden = false;
        file.focus();
        return;
      }
      tandaiDiperiksa(sel);
      bayar.close();
      toast('Bukti transfer terkirim. Anda mendapat notifikasi setelah Bendahara memeriksanya.');
    });
    hitung();
  }

  /* 9. Scan QR presensi. Di situs asli tombolnya membuka kamera HP (pustaka html5-qrcode, PLANNING §11.3).
        Di mockup kamera disimulasikan: tombol "Simulasikan QR terbaca" atau kode 6 angka. */
  const absen = $('#absen');
  if (absen) {
    const scan = $('[data-absen-scan]', absen);
    const ok = $('[data-absen-ok]', absen);
    const okTitle = $('.ok-title', ok);
    const status = $('[data-absen-status]', absen);
    const demo = $('[data-absen-demo]', absen);
    const alt = $('[data-kode-alt]', absen);
    const kodeForm = $('[data-kode-form]', absen);
    const input = $('#kode', absen);
    const err = $('[data-kode-error]', absen);
    const scanner = $('.scanner', absen);
    let timer;
    const tercatat = (pesan) => {
      status.textContent = pesan;
      status.classList.add('is-ok');
      scanner.classList.add('is-ok');
      demo.disabled = true;
      clearTimeout(timer);
      timer = setTimeout(() => {
        const now = new Date();
        $('[data-absen-jam]', absen).textContent = `${pad(now.getHours())}.${pad(now.getMinutes())}`;
        scan.hidden = true;
        ok.hidden = false;
        okTitle.focus();
      }, 700);
    };
    demo.addEventListener('click', () => tercatat('QR terbaca. Mencatat presensi…'));
    input.addEventListener('input', () => {
      input.value = input.value.replace(/\D/g, '').slice(0, 6);
      if (input.value.length === 6) { err.hidden = true; input.removeAttribute('aria-invalid'); }
    });
    kodeForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!/^\d{6}$/.test(input.value)) {
        err.hidden = false;
        input.setAttribute('aria-invalid', 'true');
        input.focus();
        return;
      }
      tercatat('Kode diterima. Mencatat presensi…');
    });
    absen.addEventListener('close', () => {
      clearTimeout(timer);
      scan.hidden = false;
      ok.hidden = true;
      status.textContent = 'Mencari kode QR…';
      status.classList.remove('is-ok');
      scanner.classList.remove('is-ok');
      demo.disabled = false;
      alt.open = false;
      input.value = '';
      err.hidden = true;
      input.removeAttribute('aria-invalid');
    });
  }

  /* 10. Sertifikat & rekap: PDF (simulasi) dan salin tautan verifikasi */
  $$('[data-pdf]').forEach((btn) => btn.addEventListener('click', () => {
    if (btn.getAttribute('aria-busy') === 'true') return;
    const label = $('span', btn);
    const awal = label.textContent;
    btn.setAttribute('aria-busy', 'true');
    label.textContent = 'Membuat PDF…';
    setTimeout(() => {
      btn.removeAttribute('aria-busy');
      label.textContent = awal;
      toast(`PDF ${btn.dataset.pdf} siap. Di mockup ini tidak ada file yang diunduh.`);
    }, 1100);
  }));
  $$('[data-copy]').forEach((btn) => btn.addEventListener('click', async () => {
    const url = btn.dataset.copy;
    const pesan = btn.dataset.copyPesan || 'Tautan verifikasi disalin.';
    try {
      await navigator.clipboard.writeText(url);
      toast(pesan);
    } catch (e) {
      toast(`${pesan.replace(' disalin.', '')}: ${url}`);
    }
  }));
})();
