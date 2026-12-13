/* Mockup Ruang Administrasi (Sekretaris). Kerangka bersama ada di dashboard.js.
   1 data contoh · 2 alat bantu · 3 tampilan Ringkasan/Kalender · 4 usulan bidang · 5 kalender bulan & daftar
   6 panel tanggal · 7 formulir kegiatan · 8 konfirmasi · 9 layar QR presensi untuk proyektor */
(() => {
  'use strict';
  const { $, $$, pad, daftar, el, svgIcon, toast, openDialog } = window.Dash;

  /* 1. Data contoh. Di situs asli diambil dari tab `agenda`, `usulan`, dan `libur` di Google Sheets.
        Hanya Sekretaris dan Admin yang bisa mengubah agenda (PLANNING §5.4). */
  const HARI_INI = '2026-12-11';
  const BATAS_AWAL = '2026-01-01';
  const BATAS_AKHIR = '2027-12-31';
  const BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  const BLN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  const HR = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
  const JENIS = {
    rapat: { nama: 'Rapat rutin', ikon: 'i-users' },
    workshop: { nama: 'Workshop atau diklat', ikon: 'i-cap' },
    lomba: { nama: 'Lomba siswa', ikon: 'i-trophy' },
    sosial: { nama: 'Kegiatan sosial', ikon: 'i-heart' },
    pengurus: { nama: 'Rapat pengurus', ikon: 'i-lock' },
  };
  const OLEH = {
    pengurus: 'Pengurus MGMP',
    kurikulum: 'Bidang Kurikulum dan Pembelajaran',
    kompetensi: 'Bidang Pengembangan Kompetensi Guru',
    asesmen: 'Bidang Evaluasi dan Asesmen',
    literasi: 'Bidang Literasi dan Karya Inovatif',
    teknologi: 'Bidang Teknologi dan Media Pembelajaran',
    publikasi: 'Bidang Publikasi dan Dokumentasi',
    keanggotaan: 'Bidang Keanggotaan dan Pengembangan Organisasi',
  };
  const TAMPIL = { publik: 'semua orang', anggota: 'anggota', pengurus: 'pengurus' };
  /* Libur nasional menurut SKB 3 Menteri. Diisi Admin; Sekretaris hanya membaca. */
  const LIBUR = {
    '2026-12-25': 'Hari Raya Natal',
    '2027-01-01': 'Tahun Baru 2027 Masehi',
    '2027-01-05': 'Isra Mikraj Nabi Muhammad SAW',
    '2027-02-06': 'Tahun Baru Imlek 2578 Kongzili',
    '2027-03-10': 'Hari Raya Idul Fitri 1448 H',
    '2027-03-11': 'Hari Raya Idul Fitri 1448 H',
  };
  const kegiatan = [
    { id: 'k1', tgl: '2026-11-21', mulai: '08:00', selesai: '12:00', judul: 'Workshop Asesmen Formatif', jenis: 'workshop', status: 'terjadwal', tempat: 'SMPN 2 Sampang', oleh: 'asesmen', tampil: 'publik', jp: 4, presensi: 'ditutup', hadir: 38 },
    { id: 'k2', tgl: '2026-11-28', mulai: '08:00', selesai: '11:00', judul: 'Rapat rutin November', jenis: 'rapat', status: 'terjadwal', tempat: 'SMPN 1 Camplong', oleh: 'pengurus', tampil: 'anggota', presensi: 'ditutup', hadir: 41 },
    { id: 'k3', tgl: HARI_INI, mulai: '09:00', selesai: '11:30', judul: 'Rapat pengurus Desember', jenis: 'pengurus', status: 'terjadwal', tempat: 'SMPN 1 Sampang', oleh: 'pengurus', tampil: 'pengurus', presensi: 'dibuka', hadir: 6, total: 10 },
    { id: 'k4', tgl: '2026-12-14', mulai: '08:00', selesai: '12:00', judul: 'Workshop Deep Learning untuk Guru Bahasa Inggris', jenis: 'workshop', status: 'terjadwal', tempat: 'SMPN 1 Sampang', oleh: 'kompetensi', tampil: 'publik', jp: 4, daftar: true, kuota: 60, pendaftar: 37, catatan: 'Bawa laptop. Materi dibagikan sehari sebelumnya.' },
    { id: 'k5', tgl: '2026-12-20', mulai: '', selesai: '', tenggat: true, judul: 'Batas pendaftaran Speech Contest antar-SMP 2027', jenis: 'lomba', status: 'terjadwal', tempat: 'Daring, lewat formulir pendaftaran', oleh: 'literasi', tampil: 'publik' },
    { id: 'k6', tgl: '2026-12-21', mulai: '08:00', selesai: '11:00', judul: 'Rapat rutin Desember', jenis: 'rapat', status: 'terjadwal', tempat: 'SMPN 1 Torjun', oleh: 'pengurus', tampil: 'anggota' },
    { id: 'k7', tgl: '2026-12-23', mulai: '', selesai: '', judul: 'Donasi buku cerita bahasa Inggris untuk perpustakaan sekolah', jenis: 'sosial', status: 'rencana', tempat: '', oleh: 'literasi', tampil: 'anggota' },
    { id: 'k8', tgl: '2027-01-16', mulai: '07:30', selesai: '15:00', judul: 'Speech Contest antar-SMP 2027', jenis: 'lomba', status: 'terjadwal', tempat: 'GOR Sampang', oleh: 'literasi', tampil: 'publik' },
    { id: 'k9', tgl: '2027-01-25', mulai: '08:00', selesai: '', judul: 'Rapat rutin Januari', jenis: 'rapat', status: 'rencana', tempat: '', oleh: 'pengurus', tampil: 'anggota' },
  ];
  const usulan = [
    { id: 'u1', judul: 'Lomba Story Telling antar-SMP', jenis: 'lomba', oleh: 'literasi', saran: '2027-02-06', diajukan: '8 Desember', catatan: 'Untuk siswa kelas 7 dan 8. Babak penyisihan lewat video.' },
    { id: 'u2', judul: 'Bimtek Asesmen Diagnostik', jenis: 'workshop', oleh: 'asesmen', saran: '2027-01-30', diajukan: '10 Desember', jp: 4, catatan: 'Lanjutan Workshop Asesmen Formatif.' },
  ];
  let nomorBaru = 10;

  /* 2. Alat bantu */
  const parse = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const iso = (t) => `${t.getFullYear()}-${pad(t.getMonth() + 1)}-${pad(t.getDate())}`;
  const tambahHari = (s, n) => { const t = parse(s); t.setDate(t.getDate() + n); return iso(t); };
  const geserBulan = (s, n) => {
    const t = parse(s);
    const hasil = new Date(t.getFullYear(), t.getMonth() + n, 1);
    const akhir = new Date(hasil.getFullYear(), hasil.getMonth() + 1, 0).getDate();
    hasil.setDate(Math.min(t.getDate(), akhir));
    return iso(hasil);
  };
  const tglPanjang = (s) => { const t = parse(s); return `${HARI[t.getDay()]}, ${t.getDate()} ${BULAN[t.getMonth()]} ${t.getFullYear()}`; };
  const tglTanpaTahun = (s) => { const t = parse(s); return `${HARI[t.getDay()]}, ${t.getDate()} ${BULAN[t.getMonth()]}`; };
  const tglPendek = (s) => { const t = parse(s); return `${HR[t.getDay()]}, ${t.getDate()} ${BLN[t.getMonth()]}`; };
  const jam = (t) => t.replace(':', '.');
  const rentangJam = (k) => {
    if (k.tenggat) return 'Batas akhir, sepanjang hari';
    if (!k.mulai) return 'Jam belum ditentukan';
    return k.selesai ? `${jam(k.mulai)}–${jam(k.selesai)} WIB` : `Mulai ${jam(k.mulai)} WIB`;
  };
  const isMinggu = (s) => parse(s).getDay() === 0;
  const kunciBulan = (y, m) => `${y}-${pad(m + 1)}`;
  const urut = (a, b) => (a.tgl + (a.mulai || '99')).localeCompare(b.tgl + (b.mulai || '99'));
  const diTanggal = (s) => kegiatan.filter((k) => k.tgl === s).sort(urut);
  const diBulan = (y, m) => kegiatan.filter((k) => k.tgl.startsWith(kunciBulan(y, m))).sort(urut);
  const cari = (id) => kegiatan.find((k) => k.id === id);
  const kelasKegiatan = (k) => `j-${k.jenis}${k.status === 'rencana' ? ' is-rencana' : ''}${k.status === 'batal' ? ' is-batal' : ''}`;
  const penerima = (k, tampil) => {
    if (k && k.daftar && k.pendaftar) return `${k.pendaftar} pendaftar`;
    return tampil === 'pengurus' ? 'Semua pengurus' : 'Semua anggota';
  };
  const unitHadir = (k) => (k.tampil === 'pengurus' ? 'pengurus' : 'anggota');
  const jenisLabel = (j) => {
    const s = el('span', `jenis j-${j}`);
    s.append(svgIcon(JENIS[j].ikon), JENIS[j].nama);
    return s;
  };
  const tombol = (cls, teks, ikon) => {
    const b = el('button', cls);
    b.type = 'button';
    if (ikon) b.append(svgIcon(ikon));
    b.append(el('span', null, teks));
    return b;
  };
  /* Teks hadir yang ikut berubah saat presensi berjalan: <span data-hadir="k3">6</span> */
  const angkaHadir = (k) => { const s = el('span', null, String(k.hadir)); s.dataset.hadir = k.id; return s; };
  const tagStatus = (k, pendek) => {
    if (k.status === 'batal') { const t = el('span', 'tag tag--batal'); t.append(svgIcon('i-ban'), 'Dibatalkan'); return t; }
    if (k.status === 'rencana') return el('span', 'tag tag--rencana', 'Rencana');
    if (k.presensi === 'dibuka') {
      const t = el('span', 'tag tag--live');
      const dot = el('span', 'live__dot');
      dot.setAttribute('aria-hidden', 'true');
      if (pendek) t.append(dot, 'Presensi dibuka');
      else t.append(dot, 'Presensi dibuka, ', angkaHadir(k), ` dari ${k.total} hadir`);
      return t;
    }
    if (k.presensi === 'ditutup') { const t = el('span', 'tag tag--ok'); t.append(svgIcon('i-check'), pendek ? 'Selesai' : `Selesai, ${k.hadir} hadir`); return t; }
    if (k.tgl < HARI_INI) return el('span', 'tag tag--ok', 'Selesai');
    return el('span', 'tag tag--hadir', 'Terjadwal');
  };
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* 3. Tampilan: #ringkasan (bawaan) dan #kalender. Hash lain (#isi, #pendaftar) dibiarkan. */
  const NAMA_VIEW = ['ringkasan', 'kalender'];
  let viewNow = 'ringkasan';
  const tampilkan = (nama, fokus) => {
    viewNow = nama;
    $$('[data-view]').forEach((v) => { v.hidden = v.dataset.view !== nama; });
    $$('[data-view-link]').forEach((a) => {
      if (a.dataset.viewLink === nama) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    document.title = `${nama === 'kalender' ? 'Kalender kegiatan' : 'Ringkasan'}: Ruang Administrasi, MGMP Bahasa Inggris SMP Kabupaten Sampang`;
    if (nama === 'kalender') renderKalender();
    if (fokus) {
      window.scrollTo(0, 0);
      $(nama === 'kalender' ? '#kal-h' : '#sapa').focus({ preventScroll: true });
    }
  };
  window.addEventListener('hashchange', () => {
    const n = location.hash.slice(1);
    if (NAMA_VIEW.includes(n)) tampilkan(n, true);
  });
  const keKalender = (tgl) => {
    if (tgl) { pilih = tgl; lihatY = parse(tgl).getFullYear(); lihatM = parse(tgl).getMonth(); }
    if (viewNow !== 'kalender') {
      history.pushState(null, '', '#kalender');
      tampilkan('kalender', false);
      window.scrollTo(0, 0);
    } else renderKalender();
  };
  /* Bila tombol pembuka dialog hilang (dirender ulang atau tampilannya berganti), fokus kembali ke judul yang masuk akal */
  const fokusCadangan = () => {
    const a = document.activeElement;
    const hilang = !a || a === document.body || a.offsetParent === null || a.closest('dialog:not([open])');
    if (!hilang) return;
    const t = viewNow === 'kalender' ? $('#kd-hari-h') : $('#live-h');
    if (t) t.focus();
  };

  /* 4. Usulan kegiatan dari bidang (tampil di Ringkasan dan di samping kalender) */
  const masalahTanggal = (s) => {
    if (LIBUR[s]) return `Bertepatan dengan libur nasional, ${LIBUR[s]}.`;
    if (isMinggu(s)) return 'Jatuh pada hari Minggu.';
    return null;
  };
  const renderUsulan = () => {
    $$('[data-usulan-list]').forEach((ul) => {
      ul.replaceChildren();
      if (!usulan.length) {
        const li = el('li', 'usulan__kosong');
        li.append(svgIcon('i-check'), 'Semua usulan sudah dijadwalkan.');
        ul.append(li);
        return;
      }
      usulan.forEach((u) => {
        const li = el('li', `j-${u.jenis}`);
        li.append(el('p', 'usulan__judul', u.judul), el('p', 'usulan__oleh', `${OLEH[u.oleh]}, diajukan ${u.diajukan}`));
        const saran = el('p', 'usulan__saran');
        saran.append(svgIcon('i-calendar'), `Saran: ${tglPanjang(u.saran)}`);
        li.append(saran);
        const masalah = masalahTanggal(u.saran);
        if (masalah) { const w = el('p', 'usulan__warn'); w.append(svgIcon('i-warn'), masalah); li.append(w); }
        const aksi = el('div', 'usulan__aksi');
        const b = tombol('btn btn--secondary btn--s', 'Jadwalkan', 'i-calendar');
        b.dataset.jadwalkan = u.id;
        b.setAttribute('aria-label', `Jadwalkan ${u.judul}`);
        aksi.append(b, jenisLabel(u.jenis));
        li.append(aksi);
        ul.append(li);
      });
    });
    $$('[data-usulan-count]').forEach((p) => {
      p.textContent = usulan.length ? `${usulan.length} baru` : 'Selesai';
      p.classList.toggle('is-tunggu', !usulan.length);
    });
  };

  /* 5. Kalender: kisi bulan (Senin di kiri) dan daftar bulan ini */
  let lihatY = 2026;
  let lihatM = 11;
  let pilih = HARI_INI;
  let mode = 'bulan';
  const kdBody = $('[data-kd-body]');
  const listBody = $('[data-list-body]');
  const panelHari = $('[data-hari]');

  const chip = (k) => {
    const c = el('span', `kd-chip ${kelasKegiatan(k)}`);
    c.title = k.judul;
    const t = el('span', 'kd-chip__t');
    if (k.mulai) t.append(el('span', 'kd-chip__jam', `${jam(k.mulai)} `));
    t.append(k.judul);
    c.append(svgIcon(JENIS[k.jenis].ikon), t);
    return c;
  };
  const tombolTanggal = (s, tabbable) => {
    const evs = diTanggal(s);
    const libur = LIBUR[s];
    const b = el('button', 'kd-date');
    b.type = 'button';
    b.dataset.tgl = s;
    b.tabIndex = tabbable ? 0 : -1;
    b.setAttribute('aria-pressed', String(s === pilih));
    if (s === HARI_INI) b.setAttribute('aria-current', 'date');
    if (s < HARI_INI) b.classList.add('is-lewat');
    if (libur || isMinggu(s)) b.classList.add('is-merah');
    const top = el('span', 'kd-top');
    top.append(el('span', 'kd-n', String(parse(s).getDate())));
    if (s === HARI_INI) top.append(el('span', 'kd-hariini', 'Hari ini'));
    b.append(top);
    if (libur) b.append(el('span', 'kd-libur', libur));
    if (evs.length) {
      const chips = el('span', 'kd-chips');
      const muat = evs.length > 3 ? 2 : 3;
      evs.slice(0, muat).forEach((k) => chips.append(chip(k)));
      if (evs.length > muat) chips.append(el('span', 'kd-more', `+${evs.length - muat} lagi`));
      const dots = el('span', 'kd-dots');
      evs.slice(0, 3).forEach((k) => dots.append(el('span', `kd-dot ${kelasKegiatan(k)}`)));
      b.append(chips, dots);
    }
    const label = [tglPanjang(s)];
    if (s === HARI_INI) label.push('hari ini');
    if (libur) label.push(`libur nasional, ${libur}`);
    label.push(evs.length ? `${evs.length} kegiatan` : 'tidak ada kegiatan');
    b.setAttribute('aria-label', label.join(', '));
    return b;
  };
  const renderBulan = () => {
    kdBody.replaceChildren();
    const offset = (new Date(lihatY, lihatM, 1).getDay() + 6) % 7;
    const jml = new Date(lihatY, lihatM + 1, 0).getDate();
    const pilihDiSini = pilih.startsWith(kunciBulan(lihatY, lihatM));
    let tr = el('tr');
    for (let i = 0; i < offset; i++) tr.append(el('td', 'kd-luar'));
    for (let d = 1; d <= jml; d++) {
      if (tr.children.length === 7) { kdBody.append(tr); tr = el('tr'); }
      const s = `${kunciBulan(lihatY, lihatM)}-${pad(d)}`;
      const td = el('td');
      td.append(tombolTanggal(s, pilihDiSini ? s === pilih : d === 1));
      tr.append(td);
    }
    while (tr.children.length < 7) tr.append(el('td', 'kd-luar'));
    kdBody.append(tr);
  };
  const pesertaTeks = (k) => {
    if (k.presensi === 'ditutup') return document.createTextNode(`${k.hadir} hadir`);
    if (k.presensi === 'dibuka') { const f = document.createDocumentFragment(); f.append(angkaHadir(k), ` dari ${k.total} hadir`); return f; }
    if (k.daftar) return document.createTextNode(`${k.pendaftar || 0} dari ${k.kuota || 'tanpa batas'} mendaftar`);
    return document.createTextNode(k.status === 'batal' || k.tgl < HARI_INI ? 'Tidak dicatat' : 'Tanpa pendaftaran');
  };
  const renderDaftar = () => {
    const evs = diBulan(lihatY, lihatM);
    listBody.replaceChildren();
    $('[data-list-wrap]').hidden = !evs.length;
    $('[data-list-empty]').hidden = !!evs.length;
    evs.forEach((k) => {
      const tr = el('tr', kelasKegiatan(k));
      const tTgl = el('td');
      tTgl.dataset.label = 'Tanggal';
      tTgl.append(tglPendek(k.tgl), el('span', 't-sub', k.tenggat ? 'Batas akhir' : k.mulai ? `${jam(k.mulai)} WIB` : 'Jam belum ada'));
      const th = el('th');
      th.scope = 'row';
      const judul = el('span', 't-judul');
      judul.append(svgIcon(JENIS[k.jenis].ikon), el('span', null, k.judul));
      th.append(judul, el('span', 't-sub', `${JENIS[k.jenis].nama}, tampil untuk ${TAMPIL[k.tampil]}`));
      const tSt = el('td');
      tSt.dataset.label = 'Status';
      tSt.append(tagStatus(k, true));
      const tPeserta = el('td');
      tPeserta.dataset.label = 'Peserta';
      tPeserta.append(pesertaTeks(k));
      const tAksi = el('td', 't-act');
      if (k.presensi === 'dibuka' && k.status !== 'batal') {
        const q = el('button', 'btn btn--primary btn--s btn--ikon');
        q.type = 'button';
        q.dataset.proyektor = k.id;
        q.title = 'Tampilkan QR presensi';
        q.append(svgIcon('i-screen'), el('span', 'sr-only', `Tampilkan QR presensi ${k.judul}`));
        tAksi.append(q);
      }
      const u = tombol('btn btn--secondary btn--s', 'Ubah', 'i-pencil');
      u.dataset.ubah = k.id;
      u.setAttribute('aria-label', `Ubah ${k.judul}`);
      tAksi.append(u);
      tr.append(tTgl, th, tSt, tPeserta, tAksi);
      listBody.append(tr);
    });
  };

  /* 6. Panel tanggal terpilih */
  const notice = (jenis, ikon, teks) => {
    const p = el('p', `kd-notice kd-notice--${jenis}`);
    p.append(svgIcon(ikon), el('span', null, teks));
    return p;
  };
  const metaItem = (ikon, teks) => { const li = el('li'); li.append(svgIcon(ikon), el('span', null, teks)); return li; };
  const kartuKegiatan = (k) => {
    const li = el('li', `kd-ev ${kelasKegiatan(k)}`);
    li.append(el('p', 'kd-ev__jam', rentangJam(k)), el('h3', 'kd-ev__judul', k.judul));
    const meta = el('ul', 'kd-ev__meta');
    const mJenis = el('li');
    mJenis.append(jenisLabel(k.jenis));
    meta.append(mJenis, metaItem('i-pin', k.tempat || 'Tempat belum ditentukan'));
    meta.append(metaItem(k.tampil === 'publik' ? 'i-globe' : k.tampil === 'pengurus' ? 'i-lock' : 'i-users', `Tampil untuk ${TAMPIL[k.tampil]}`));
    if (k.oleh !== 'pengurus') meta.append(metaItem('i-user', OLEH[k.oleh]));
    li.append(meta);
    const tags = el('div', 'kd-ev__tags');
    tags.append(tagStatus(k));
    if (k.daftar && k.status !== 'batal' && !k.presensi) tags.append(el('span', 'tag tag--daftar', `${k.pendaftar || 0} dari ${k.kuota || 'tanpa batas'} mendaftar`));
    if (k.jp) tags.append(el('span', 'tag tag--ok', `${k.jp} JP`));
    li.append(tags);
    if (k.status === 'batal' && k.alasan) li.append(el('p', 'kd-ev__alasan', `Alasan: ${k.alasan}`));
    const aksi = el('div', 'kd-ev__aksi');
    if (k.presensi === 'dibuka' && k.status !== 'batal') {
      const q = tombol('btn btn--primary btn--s', 'Tampilkan QR presensi', 'i-screen');
      q.dataset.proyektor = k.id;
      aksi.append(q);
    }
    const u = tombol('btn btn--secondary btn--s', 'Ubah', 'i-pencil');
    u.dataset.ubah = k.id;
    u.setAttribute('aria-label', `Ubah ${k.judul}`);
    aksi.append(u);
    li.append(aksi);
    return li;
  };
  const renderHari = () => {
    panelHari.replaceChildren();
    const h = el('h2');
    h.id = 'kd-hari-h';
    h.tabIndex = -1;
    h.append(tglPanjang(pilih));
    if (pilih === HARI_INI) h.append(el('span', 'kd-badge', 'Hari ini'));
    panelHari.append(h);
    if (LIBUR[pilih]) panelHari.append(notice('libur', 'i-calendar', `Libur nasional: ${LIBUR[pilih]}`));
    else if (isMinggu(pilih)) panelHari.append(notice('minggu', 'i-info', 'Hari Minggu. Sebaiknya tidak dipakai untuk kegiatan.'));
    const evs = diTanggal(pilih);
    if (evs.length) {
      const ul = el('ul', 'kd-evs');
      evs.forEach((k) => ul.append(kartuKegiatan(k)));
      panelHari.append(ul);
    } else {
      panelHari.append(el('p', 'kd-kosong', pilih < HARI_INI ? 'Tidak ada kegiatan pada tanggal ini.' : 'Belum ada kegiatan pada tanggal ini.'));
    }
    if (pilih >= HARI_INI) {
      const b = tombol('btn btn--secondary btn--s kd-hari__tambah', 'Tambah di tanggal ini', 'i-plus');
      b.dataset.tambahTgl = pilih;
      panelHari.append(b);
    }
  };
  const renderKalender = () => {
    $('[data-kal-bulan]').textContent = `${BULAN[lihatM]} ${lihatY}`;
    const kunci = kunciBulan(lihatY, lihatM);
    $('[data-step="-1"]').disabled = kunci <= BATAS_AWAL.slice(0, 7);
    $('[data-step="1"]').disabled = kunci >= BATAS_AKHIR.slice(0, 7);
    if (mode === 'bulan') renderBulan(); else renderDaftar();
    renderHari();
  };
  const pilihTanggal = (s, fokus) => {
    pilih = s;
    const t = parse(s);
    if (t.getFullYear() !== lihatY || t.getMonth() !== lihatM) {
      lihatY = t.getFullYear();
      lihatM = t.getMonth();
      renderKalender();
    } else {
      $$('.kd-date', kdBody).forEach((b) => {
        const on = b.dataset.tgl === s;
        b.setAttribute('aria-pressed', String(on));
        b.tabIndex = on ? 0 : -1;
      });
      renderHari();
    }
    if (fokus) { const b = $(`.kd-date[data-tgl="${s}"]`, kdBody); if (b) b.focus(); }
  };
  const pilihOtomatis = () => {
    const kunci = kunciBulan(lihatY, lihatM);
    if (HARI_INI.startsWith(kunci)) return HARI_INI;
    const ada = diBulan(lihatY, lihatM)[0];
    return ada ? ada.tgl : `${kunci}-01`;
  };

  kdBody.addEventListener('click', (e) => {
    const b = e.target.closest('.kd-date');
    if (!b) return;
    pilihTanggal(b.dataset.tgl, false);
    if (window.matchMedia('(max-width: 1279px)').matches) {
      panelHari.scrollIntoView({ block: 'nearest', behavior: reduceMotion.matches ? 'auto' : 'smooth' });
    }
  });
  kdBody.addEventListener('keydown', (e) => {
    const b = e.target.closest('.kd-date');
    if (!b) return;
    const s = b.dataset.tgl;
    const posisi = (parse(s).getDay() + 6) % 7;
    const arah = {
      ArrowLeft: () => tambahHari(s, -1), ArrowRight: () => tambahHari(s, 1),
      ArrowUp: () => tambahHari(s, -7), ArrowDown: () => tambahHari(s, 7),
      Home: () => tambahHari(s, -posisi), End: () => tambahHari(s, 6 - posisi),
      PageUp: () => geserBulan(s, -1), PageDown: () => geserBulan(s, 1),
    }[e.key];
    if (!arah) return;
    e.preventDefault();
    const t = arah();
    if (t < BATAS_AWAL || t > BATAS_AKHIR) return;
    pilihTanggal(t, true);
  });
  $$('[data-step]').forEach((b) => b.addEventListener('click', () => {
    const t = new Date(lihatY, lihatM + Number(b.dataset.step), 1);
    lihatY = t.getFullYear();
    lihatM = t.getMonth();
    pilih = pilihOtomatis();
    renderKalender();
  }));
  $('[data-kal-today]').addEventListener('click', () => pilihTanggal(HARI_INI, mode === 'bulan'));
  $$('[data-mode]').forEach((b) => b.addEventListener('click', () => {
    mode = b.dataset.mode;
    $$('[data-mode]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    $$('[data-mode-view]').forEach((v) => { v.hidden = v.dataset.modeView !== mode; });
    renderKalender();
  }));

  /* Ringkasan ikut berubah saat kalender diubah */
  const syncRingkasan = () => {
    const k3 = cari('k3');
    $('[data-live-judul]').textContent = k3.judul;
    const berikut = kegiatan.filter((k) => k.tgl > HARI_INI && k.status === 'terjadwal' && !k.tenggat).sort(urut)[0];
    const kartu = $('.berikut');
    kartu.hidden = !berikut;
    if (!berikut) return;
    $('[data-berikut-when]').textContent = `${tglTanpaTahun(berikut.tgl)}${berikut.mulai ? `, ${jam(berikut.mulai)} WIB` : ''}`;
    $('[data-berikut-judul]').textContent = berikut.judul;
    $('[data-berikut-kuota]').hidden = !(berikut.daftar && berikut.kuota);
    if (berikut.daftar && berikut.kuota) {
      $('[data-berikut-n]').textContent = berikut.pendaftar || 0;
      $('[data-berikut-max]').textContent = berikut.kuota;
      $('[data-berikut-bar]').style.setProperty('--isi', Math.min(1, (berikut.pendaftar || 0) / berikut.kuota));
    }
    $('[data-go]', kartu).dataset.go = berikut.tgl;
  };

  /* 7. Formulir kegiatan: tambah, ubah, pindah tanggal, batalkan, pulihkan */
  const dlgForm = $('#form-kegiatan');
  const form = $('[data-fk]');
  const F = form.elements;
  const cek = $('[data-cek]');
  let fk = { id: null, usulan: null, asalTgl: null, tampilDisentuh: false };

  const setRadio = (name, v) => $$(`input[name="${name}"]`, form).forEach((r) => { r.checked = r.value === v; });
  const getRadio = (name) => { const r = $(`input[name="${name}"]:checked`, form); return r ? r.value : null; };
  const errors = [['judul', 'fk-judul-err'], ['tgl', 'fk-tgl-err'], ['selesai', 'fk-jam-err']];
  const bersihkanError = () => errors.forEach(([f, id]) => { F[f].removeAttribute('aria-invalid'); document.getElementById(id).hidden = true; });
  const tandai = (f, id) => { F[f].setAttribute('aria-invalid', 'true'); document.getElementById(id).hidden = false; };

  const syncStatus = () => {
    const rencana = getRadio('status') === 'rencana';
    const pub = $('input[name="tampil"][value="publik"]', form);
    pub.disabled = rencana;
    if (rencana && pub.checked) setRadio('tampil', 'anggota');
    $('[data-status-hint]').textContent = rencana
      ? 'Rencana tampil dengan garis putus-putus dan hanya terlihat oleh anggota. Tanggalnya masih boleh berubah.'
      : 'Terjadwal tampil sebagai kegiatan pasti di Ruang Guru, dan di agenda publik bila untuk semua orang.';
  };
  const syncDaftar = () => { $('[data-fk-kuota]').hidden = !F.daftar.checked; };
  const cekTanggal = () => {
    cek.replaceChildren();
    const s = F.tgl.value;
    if (!s) return;
    const item = (jenis, ikon, teks) => { const p = el('p', `cek__item cek__item--${jenis}`); p.append(svgIcon(ikon), el('span', null, teks)); cek.append(p); };
    let aman = true;
    if (LIBUR[s]) { aman = false; item('warn', 'i-warn', `${tglPanjang(s)} adalah libur nasional, ${LIBUR[s]}. Sebaiknya pilih tanggal lain.`); }
    else if (isMinggu(s)) { aman = false; item('warn', 'i-warn', `${tglPanjang(s)} adalah hari Minggu. Pastikan peserta memang bisa hadir.`); }
    if (s < HARI_INI && s !== fk.asalTgl) { aman = false; item('warn', 'i-warn', 'Tanggal ini sudah lewat. Presensi dengan scan QR tidak bisa dipakai untuk tanggal lampau.'); }
    if (aman) item('ok', 'i-check', `${tglPanjang(s)}: bukan hari Minggu dan bukan libur nasional.`);
    const lain = diTanggal(s).filter((k) => k.id !== fk.id && k.status !== 'batal');
    if (lain.length) item('info', 'i-info', `Di tanggal ini sudah ada ${daftar(lain.map((k) => (k.mulai ? `${k.judul} (${jam(k.mulai)})` : k.judul)))}.`);
    if (fk.id && fk.asalTgl && s !== fk.asalTgl) {
      item('info', 'i-bell', `Pindah dari ${tglPanjang(fk.asalTgl)}. ${penerima(cari(fk.id), getRadio('tampil'))} mendapat notifikasi perubahan jadwal di Ruang Guru.`);
    }
  };

  const bukaForm = ({ id = null, tgl = '', u = null } = {}, from) => {
    form.reset();
    bersihkanError();
    const k = id ? cari(id) : null;
    fk = { id, usulan: u, asalTgl: k ? k.tgl : null, tampilDisentuh: !!k };
    const isi = k || (u
      ? { judul: u.judul, jenis: u.jenis, oleh: u.oleh, status: 'rencana', tgl: u.saran, tampil: 'anggota', jp: u.jp, catatan: u.catatan }
      : { jenis: 'rapat', oleh: 'pengurus', status: 'terjadwal', tgl, tampil: 'anggota' });
    F.judul.value = isi.judul || '';
    F.jenis.value = isi.jenis;
    F.oleh.value = isi.oleh || 'pengurus';
    setRadio('status', isi.status === 'batal' ? (isi.statusSebelum || 'terjadwal') : isi.status);
    F.tgl.value = isi.tgl || '';
    F.mulai.value = isi.mulai || '';
    F.selesai.value = isi.selesai || '';
    F.tempat.value = isi.tempat || '';
    setRadio('tampil', isi.tampil);
    F.jp.value = isi.jp || '';
    F.daftar.checked = !!isi.daftar;
    F.kuota.value = isi.kuota || '';
    F.catatan.value = isi.catatan || '';

    $('[data-fk-judul]').textContent = k ? 'Ubah kegiatan' : u ? 'Jadwalkan usulan' : 'Tambah kegiatan';
    $('[data-fk-simpan]').textContent = k ? 'Simpan perubahan' : u ? 'Jadwalkan' : 'Tambahkan ke kalender';
    const asal = $('[data-fk-asal]');
    asal.hidden = !u;
    if (u) asal.textContent = `Usulan ${OLEH[u.oleh]}, diajukan ${u.diajukan}. Tanggal yang disarankan ${tglPanjang(u.saran)}. Ubah bila perlu, lalu jadwalkan.`;
    const batal = !!(k && k.status === 'batal');
    $('[data-fk-batal-info]').hidden = !batal;
    const zona = $('[data-fk-zona]');
    zona.hidden = !k;
    if (k) {
      const kunci = !!k.presensi;
      $('[data-fk-batalkan]').hidden = batal || kunci;
      $('[data-fk-pulihkan]').hidden = !batal;
      $('[data-fk-zona-hint]').textContent = kunci
        ? 'Presensi kegiatan ini sudah dibuka, jadi kegiatan tidak bisa dibatalkan lagi.'
        : batal
          ? 'Kegiatan kembali ke kalender dengan status sebelumnya, dan peserta diberi tahu.'
          : 'Kegiatan tetap tampil dengan tanda Dibatalkan, dan peserta diberi tahu.';
    }
    syncStatus();
    syncDaftar();
    cekTanggal();
    openDialog(dlgForm, from);
    form.querySelector('.drawer__body').scrollTop = 0;
    F.judul.focus();
  };

  F.status.forEach((r) => r.addEventListener('change', () => { syncStatus(); cekTanggal(); }));
  F.tampil.forEach((r) => r.addEventListener('change', () => { fk.tampilDisentuh = true; cekTanggal(); }));
  F.jenis.addEventListener('change', () => {
    if (fk.tampilDisentuh) return;
    const j = F.jenis.value;
    const terbuka = ['workshop', 'lomba', 'sosial'].includes(j) && getRadio('status') === 'terjadwal';
    setRadio('tampil', j === 'pengurus' ? 'pengurus' : terbuka ? 'publik' : 'anggota');
    syncStatus();
  });
  F.daftar.addEventListener('change', syncDaftar);
  F.tgl.addEventListener('input', () => { F.tgl.removeAttribute('aria-invalid'); $('#fk-tgl-err').hidden = true; cekTanggal(); });
  F.judul.addEventListener('input', () => { if (F.judul.value.trim()) { F.judul.removeAttribute('aria-invalid'); $('#fk-judul-err').hidden = true; } });
  [F.mulai, F.selesai].forEach((f) => f.addEventListener('input', () => { F.selesai.removeAttribute('aria-invalid'); $('#fk-jam-err').hidden = true; }));

  const sesudahSimpan = (tgl) => {
    pilih = tgl;
    lihatY = parse(tgl).getFullYear();
    lihatM = parse(tgl).getMonth();
    renderUsulan();
    if (viewNow === 'kalender') renderKalender();
    syncRingkasan();
  };
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    bersihkanError();
    const judul = F.judul.value.trim();
    const salah = [];
    if (!judul) { tandai('judul', 'fk-judul-err'); salah.push(F.judul); }
    if (!F.tgl.value) { tandai('tgl', 'fk-tgl-err'); salah.push(F.tgl); }
    if (F.mulai.value && F.selesai.value && F.selesai.value <= F.mulai.value) { tandai('selesai', 'fk-jam-err'); salah.push(F.selesai); }
    if (salah.length) { salah[0].focus(); return; }
    const data = {
      judul, jenis: F.jenis.value, oleh: F.oleh.value, tgl: F.tgl.value, mulai: F.mulai.value, selesai: F.selesai.value,
      tempat: F.tempat.value.trim(), tampil: getRadio('tampil'), jp: Number(F.jp.value) || 0,
      daftar: F.daftar.checked, kuota: Number(F.kuota.value) || 0, catatan: F.catatan.value.trim(),
    };
    const status = getRadio('status');
    let pesan;
    if (fk.id) {
      const k = cari(fk.id);
      const pindah = k.tgl !== data.tgl;
      const jadiPasti = k.status === 'rencana' && status === 'terjadwal';
      Object.assign(k, data);
      if (k.status === 'batal') k.statusSebelum = status; else k.status = status;
      if (pindah) pesan = `Dipindah ke ${tglPanjang(k.tgl)}. ${penerima(k, k.tampil)} mendapat notifikasi di Ruang Guru.`;
      else if (jadiPasti) pesan = `${k.judul} sekarang terjadwal${k.tampil === 'publik' ? ' dan tampil di agenda publik' : ''}. Anggota mendapat notifikasi.`;
      else pesan = `Perubahan disimpan: ${k.judul}.`;
    } else {
      nomorBaru += 1;
      const k = { id: `k${nomorBaru}`, status, presensi: null, hadir: 0, pendaftar: 0, ...data };
      kegiatan.push(k);
      if (fk.usulan) {
        usulan.splice(usulan.indexOf(fk.usulan), 1);
        pesan = `Dijadwalkan${status === 'rencana' ? ' sebagai rencana' : ''} pada ${tglPanjang(k.tgl)}. ${OLEH[fk.usulan.oleh]} mendapat notifikasi.`;
      } else {
        pesan = `Ditambahkan ke kalender: ${k.judul}, ${tglPanjang(k.tgl)}.`;
        if (status === 'terjadwal') pesan += ` ${k.tampil === 'pengurus' ? 'Pengurus' : 'Anggota'} mendapat notifikasi.`;
      }
    }
    sesudahSimpan(data.tgl);
    dlgForm.close();
    toast(pesan);
  });
  $('[data-fk-batalkan]').addEventListener('click', async (e) => {
    const k = cari(fk.id);
    const r = await konfirmasi({
      judul: 'Batalkan kegiatan ini?',
      teks: `${k.judul}, ${tglPanjang(k.tgl)}. Kegiatan tetap tampil di kalender dengan tanda Dibatalkan, dan ${penerima(k, k.tampil).toLowerCase()} mendapat notifikasi.`,
      ok: 'Batalkan kegiatan', alasan: true, bahaya: true,
    }, e.currentTarget);
    if (!r) return;
    k.statusSebelum = k.status;
    k.status = 'batal';
    k.alasan = r.alasan;
    sesudahSimpan(k.tgl);
    dlgForm.close();
    toast(`Dibatalkan: ${k.judul}. ${penerima(k, k.tampil)} mendapat notifikasi.`);
  });
  $('[data-fk-pulihkan]').addEventListener('click', () => {
    const k = cari(fk.id);
    k.status = k.statusSebelum || 'terjadwal';
    delete k.alasan;
    sesudahSimpan(k.tgl);
    dlgForm.close();
    toast(`Dipulihkan: ${k.judul}, ${tglPanjang(k.tgl)}.`);
  });
  dlgForm.addEventListener('close', fokusCadangan);

  /* 8. Konfirmasi (membatalkan kegiatan, menutup presensi) */
  const kf = $('#konfirmasi');
  const kfForm = $('[data-kf]');
  const konfirmasi = ({ judul, teks, ok, alasan = false, bahaya = false }, from) => new Promise((resolve) => {
    $('[data-kf-judul]').textContent = judul;
    $('[data-kf-teks]').textContent = teks;
    const okBtn = $('[data-kf-ok]');
    okBtn.textContent = ok;
    okBtn.className = `btn ${bahaya ? 'btn--bahaya-isi' : 'btn--primary'}`;
    $('[data-kf-alasan]').hidden = !alasan;
    $('#kf-alasan').value = '';
    let ya = false;
    const onSubmit = (e) => { e.preventDefault(); ya = true; kf.close(); };
    kfForm.addEventListener('submit', onSubmit);
    kf.addEventListener('close', () => {
      kfForm.removeEventListener('submit', onSubmit);
      resolve(ya ? { alasan: $('#kf-alasan').value.trim() } : null);
    }, { once: true });
    openDialog(kf, from);
    (alasan ? $('#kf-alasan') : $('[data-close]', kfForm)).focus();
  });

  /* 9. Layar QR presensi untuk proyektor: QR dan kode 6 angka berganti tiap 30 detik (PLANNING §7.1).
        Layar hanya menampilkan jumlah yang hadir, bukan nama, karena dilihat seluruh ruangan. */
  const pj = $('#proyektor');
  const pjPath = $('[data-pj-qr] path');
  const pjBar = $('[data-pj-bar]');
  let pjId = null;
  let tickT = null;
  let hadirT = null;
  let sisa = 30;
  let benih = 20261211;
  const acak = (s) => () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
  const polaQR = (rnd) => {
    const N = 25;
    let d = '';
    const isi = (x, y) => { d += `M${x} ${y}h1v1h-1z`; };
    const cadangan = (x, y) => (x < 8 && y < 8) || (x > N - 9 && y < 8) || (x < 8 && y > N - 9)
      || x === 6 || y === 6 || (x >= N - 9 && x <= N - 5 && y >= N - 9 && y <= N - 5);
    [[0, 0], [N - 7, 0], [0, N - 7]].forEach(([ox, oy]) => {
      for (let y = 0; y < 7; y++) for (let x = 0; x < 7; x++) {
        if (x === 0 || x === 6 || y === 0 || y === 6 || (x > 1 && x < 5 && y > 1 && y < 5)) isi(ox + x, oy + y);
      }
    });
    for (let y = 0; y < 5; y++) for (let x = 0; x < 5; x++) {
      if (x === 0 || x === 4 || y === 0 || y === 4 || (x === 2 && y === 2)) isi(N - 9 + x, N - 9 + y);
    }
    for (let i = 8; i < N - 8; i += 2) { isi(i, 6); isi(6, i); }
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (!cadangan(x, y) && rnd() < 0.47) isi(x, y);
    return d;
  };
  const gantiQR = () => {
    benih = (benih * 48271) % 2147483647;
    const rnd = acak(benih);
    pjPath.setAttribute('d', polaQR(rnd));
    const kode = String(100000 + Math.floor(rnd() * 900000));
    $('[data-pj-kode]').textContent = `${kode.slice(0, 3)} ${kode.slice(3)}`;
  };
  const tampilSisa = (lompat) => {
    if (lompat) { pjBar.style.transition = 'none'; pjBar.style.transform = `scaleX(${sisa / 30})`; void pjBar.offsetWidth; pjBar.style.transition = ''; }
    else pjBar.style.transform = `scaleX(${(sisa - 1) / 30})`;
    $('[data-pj-sisa]').textContent = `QR berganti dalam ${sisa} detik`;
  };
  const syncHadir = (k) => {
    $$(`[data-hadir="${k.id}"]`).forEach((n) => { n.textContent = k.hadir; });
    $$(`[data-hadir-bar="${k.id}"]`).forEach((b) => b.style.setProperty('--isi', k.hadir / k.total));
    if (pjId === k.id) $('[data-pj-hadir]').textContent = k.hadir;
  };
  const jadwalHadir = () => {
    clearTimeout(hadirT);
    const k = cari(pjId);
    if (!k || k.hadir >= k.total) return;
    hadirT = setTimeout(() => { k.hadir += 1; syncHadir(k); jadwalHadir(); }, 3500 + Math.random() * 3500);
  };
  const bukaProyektor = (id, from) => {
    const k = cari(id);
    if (!k || k.presensi !== 'dibuka') return;
    pjId = id;
    $('[data-pj-judul]').textContent = k.judul;
    $('[data-pj-meta]').textContent = `${tglPanjang(k.tgl)}, ${k.tempat}`;
    $('[data-pj-total]').textContent = k.total;
    $('[data-pj-unit]').textContent = `${unitHadir(k)} sudah tercatat hadir`;
    $('[data-pj-hadir]').textContent = k.hadir;
    gantiQR();
    sisa = 30;
    tampilSisa(true);
    openDialog(pj, from);
    requestAnimationFrame(() => tampilSisa(false));
    tickT = setInterval(() => {
      sisa -= 1;
      if (sisa <= 0) { gantiQR(); sisa = 30; tampilSisa(true); requestAnimationFrame(() => tampilSisa(false)); return; }
      tampilSisa(false);
    }, 1000);
    jadwalHadir();
  };
  const tutupPresensiUI = (k) => {
    $$(`[data-if-open="${k.id}"]`).forEach((x) => { x.hidden = true; });
    $$(`[data-if-closed="${k.id}"]`).forEach((x) => { x.hidden = false; });
    $$(`[data-presensi-st="${k.id}"]`).forEach((s) => {
      s.className = 'st st--ok';
      s.replaceChildren(svgIcon('i-check'), `Ditutup, ${k.hadir} hadir`);
    });
    const digest = $('[data-digest-rapat]');
    if (digest && k.id === 'k3') digest.textContent = `Rapat pengurus hari ini sudah selesai, ${k.hadir} dari ${k.total} pengurus hadir.`;
    if (viewNow === 'kalender') renderKalender();
  };
  $('[data-pj-tutup]').addEventListener('click', async (e) => {
    const k = cari(pjId);
    const r = await konfirmasi({
      judul: 'Tutup presensi sekarang?',
      teks: `${k.hadir} dari ${k.total} ${unitHadir(k)} sudah tercatat hadir. Setelah ditutup, QR dan kode di layar ini tidak berlaku lagi. Yang terlewat masih bisa dicatat lewat presensi manual.`,
      ok: 'Tutup presensi',
    }, e.currentTarget);
    if (!r || !pj.open) return;
    k.presensi = 'ditutup';
    tutupPresensiUI(k);
    pj.close();
    toast(`Presensi ditutup: ${k.hadir} dari ${k.total} ${unitHadir(k)} hadir.${k.jenis === 'workshop' ? ' Sertifikat terbit otomatis.' : ' Daftar hadir siap dicetak.'}`);
  });
  pj.addEventListener('close', () => {
    clearInterval(tickT);
    clearTimeout(hadirT);
    tickT = null;
    hadirT = null;
    pjId = null;
    fokusCadangan();
  });

  /* Tombol-tombol yang dibuat ulang saat kalender dirender: satu pendengar untuk semuanya */
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-proyektor], [data-ubah], [data-tambah-tgl], [data-tambah], [data-jadwalkan], [data-go]');
    if (!t) return;
    if (t.dataset.proyektor) bukaProyektor(t.dataset.proyektor, t);
    else if (t.dataset.ubah) bukaForm({ id: t.dataset.ubah }, t);
    else if (t.dataset.tambahTgl) bukaForm({ tgl: t.dataset.tambahTgl }, t);
    else if (t.hasAttribute('data-tambah')) bukaForm({ tgl: pilih >= HARI_INI ? pilih : '' }, t);
    else if (t.dataset.jadwalkan) {
      const u = usulan.find((x) => x.id === t.dataset.jadwalkan);
      if (!u) return;
      keKalender(u.saran);
      bukaForm({ u }, t);
    } else if (t.dataset.go) {
      pilih = t.dataset.go;
      lihatY = parse(pilih).getFullYear();
      lihatM = parse(pilih).getMonth();
    }
  });

  /* Mulai */
  renderUsulan();
  syncRingkasan();
  tampilkan(location.hash === '#kalender' ? 'kalender' : 'ringkasan', false);
})();
