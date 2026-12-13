/* Mockup Ruang Keuangan (Bendahara). Kerangka bersama ada di dashboard.js.
   1 data contoh · 2 alat bantu · 3 tampilan · 4 Ringkasan · 5 grafik arus kas · 6 matriks iuran
   7 periksa bukti · 8 iuran tunai · 9 buku kas · 10 catat transaksi */
(() => {
  'use strict';
  const { $, $$, daftar, el, svgIcon, toast, openDialog } = window.Dash;

  /* 1. Data contoh. Di situs asli diambil dari tab `iuran`, `bukti_bayar`, `kas`, dan `anggaran`
        di spreadsheet Keuangan. Semua nama anggota di sini rekaan. */
  const HARI_INI = '2026-12-11';
  /* Golongan iuran (ART Pasal 13): A PNS dan PPPK; B PPPK Paruh Waktu dan honorer bersertifikat pendidik;
     C honorer belum bersertifikat pendidik, tidak ditagih */
  const GOL = { A: 25000, B: 15000, C: 0 };
  const tarif = (a) => GOL[a.gol];
  const BATAS_KETUA = 500000;   // contoh; pengeluaran di atas ini tanpa RAB perlu persetujuan Ketua
  const BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  const BLN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  const KEC = ['Banyuates', 'Camplong', 'Jrengik', 'Karang Penang', 'Kedungdung', 'Ketapang', 'Omben', 'Pangarengan', 'Robatal', 'Sampang', 'Sokobanah', 'Sreseh', 'Tambelangan', 'Torjun'];

  const acak = (s) => () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
  const rnd = acak(20261211);
  const pilihAcak = (xs) => xs[Math.floor(rnd() * xs.length)];
  const kocok = (xs) => { for (let i = xs.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [xs[i], xs[j]] = [xs[j], xs[i]]; } return xs; };

  /* Status per bulan: L lunas, T bukti menunggu diperiksa, B belum dibayar, D dibebaskan sementara,
     G golongan C (tidak ditagih), N belum menjadi anggota */
  const TETAP = [
    ['Rahma, S.Pd.', 'SMPN 1 Robatal', 'LLLLLLLLLLTT'],
    ['Moh. Hasan Basri, S.Pd.', 'SMPN 2 Ketapang', 'LLLLLLLLLLLT'],
    ['Siti Nurhayati, S.Pd.', 'SMPN 1 Jrengik', 'LLLLLLLLLTTT'],
    ['Nur Aini, S.Pd.', 'SMPN 1 Sreseh', 'LLLLLLLLLLLT'],
    ['Fathorrahman, S.Pd.', 'SMPN 2 Banyuates', 'LLLLLLLLLLLT'],
    ['Abd. Wahid, S.Pd.', 'SMPN 3 Sampang', 'LLLLLLLLLLTT'],
    ['Moh. Kholili, S.Pd.', 'SMPN 1 Sokobanah', 'LLLLLLLBBBBB'],
    ['Ummu Kulsum, S.Pd.', 'SMPN 2 Tambelangan', 'LLLLLLLLBBBB'],
    ['Ach. Syaiful Bahri, S.Pd.', 'SMPN 1 Pangarengan', 'LLLLLLLLLBBB'],
    ['Dewi Masruroh, S.Pd.', 'SMPN 2 Camplong', 'LLLLLLLLDDDD', 'Cuti panjang sampai Januari 2027'],
    ['Mukhlis, M.Pd.', 'SMPN 1 Kedungdung', 'LLLLLLDDDDDD', 'Tugas belajar S2'],
    ['Halimah, S.Pd.', 'SMPN 1 Omben', 'LLLLLLLLLLDD', 'Cuti panjang sampai Februari 2027'],
  ];
  const DEPAN_L = ['Moh.', 'Ach.', 'Abd.', 'Ahmad', 'Muhammad', '', '', ''];
  const NAMA_L = ['Fauzi', 'Hasyim', 'Holili', 'Sholihin', 'Mahfud', 'Zainuddin', 'Ridwan', 'Faisol', 'Syamsul Arifin', 'Hairul Anam', 'Badrus Sholeh', 'Kurniawan', 'Hendra Wijaya', 'Agus Salim', 'Nurul Huda', 'Lutfi Hakim', 'Mukhlisin', 'Ilham Maulana', 'Fajar Sidik', 'Arif Rahman', 'Wahyudi', 'Bayu Aji', 'Yusuf Efendi', 'Hamdan', 'Fadil', 'Romli', 'Subairi', 'Musleh', 'Atnawi', 'Sahrul', 'Rasyid', 'Junaidi', 'Hosnan', 'Sulaiman', 'Ainur Rofiq', 'Khoirul Umam', 'Mudhofar', 'Rizal Fahmi'];
  const DEPAN_P = ['Siti', 'Nur', 'Ummu', 'Nurul', 'Sri', 'Khoirun', 'Ainun', '', '', ''];
  const NAMA_P = ['Aisyah', 'Hasanah', 'Qomariyah', 'Jannah', 'Hidayah', 'Maimunah', 'Zubaidah', 'Rofiah', 'Mufidah', 'Wardah', 'Fauziyah', 'Holifah', 'Rahmawati', 'Yuliana', 'Anggraini', 'Lestari', 'Wulandari', 'Kurniasih', 'Ulfa', 'Inayah', 'Nadhifah', 'Munawaroh', 'Zahro', 'Kholifah', 'Rusydiana', 'Fitriani', 'Mariyam', 'Badriyah', 'Musyarrofah', 'Faridah', 'Hikmah', 'Latifah', 'Ningsih', 'Safitri'];
  const DILEWATI = ['Moh. Rofiqi', 'Ahmad Fauzan', 'Lailatul Fitriyah', 'Rahma', 'Helmi', 'Jamaluddin'];

  const anggota = [];
  const pakai = new Set(TETAP.map((t) => t[0].split(',')[0]).concat(DILEWATI));
  TETAP.forEach(([nama, sekolah, pola, catatan]) => anggota.push({ nama, sekolah, m: pola.split(''), catatan }));
  /* 114 anggota lain: 74 lunas sampai Desember, sisanya menunggak 1 sampai 4 bulan terakhir */
  const POLA = [].concat(
    Array(74).fill('LLLLLLLLLLLL'), Array(25).fill('LLLLLLLLLLLB'), Array(11).fill('LLLLLLLLLLBB'),
    Array(3).fill('LLLLLLLLLBBB'), Array(1).fill('LLLLLLLLBBBB'),
  );
  kocok(POLA);
  while (anggota.length < TETAP.length + POLA.length) {
    const p = rnd() < 0.56;
    const depan = p ? pilihAcak(DEPAN_P) : pilihAcak(DEPAN_L);
    const inti = p ? pilihAcak(NAMA_P) : pilihAcak(NAMA_L);
    const nama = `${depan} ${inti}`.trim();
    if (pakai.has(nama)) continue;
    pakai.add(nama);
    const r = rnd();
    const gelar = r < 0.1 ? 'M.Pd.' : r < 0.15 ? 'S.S.' : 'S.Pd.';
    const sekolah = `SMPN ${1 + Math.floor(rnd() * 3)} ${pilihAcak(KEC)}`;
    anggota.push({ nama: `${nama}, ${gelar}`, sekolah, m: POLA[anggota.length - TETAP.length].split('') });
  }
  /* Enam anggota baru masuk di tengah tahun: ditagih mulai bulan mereka diterima (PLANNING §8.3) */
  [2, 5, 7, 7, 9, 10].forEach((mulai, i) => {
    const a = anggota[TETAP.length + 3 + i * 9];
    for (let b = 0; b < mulai; b++) a.m[b] = 'N';
  });
  /* Golongan: 12 anggota tetap sesuai urutan TETAP; anggota lain kira-kira 70% A, 12% B, 18% C */
  const rndGol = acak(2027);
  anggota.forEach((a, i) => {
    a.id = `a${i + 1}`;
    if (i < TETAP.length) a.gol = 'AABAAABAAAAA'[i];
    else { const r = rndGol(); a.gol = r < 0.7 ? 'A' : r < 0.82 ? 'B' : 'C'; }
    if (a.gol === 'C') a.m = a.m.map((x) => (x === 'N' ? 'N' : 'G'));
  });
  const cariNama = (n) => anggota.find((a) => a.nama === n);

  const bukti = [
    { id: 'b1', nama: 'Rahma, S.Pd.', bulan: [10, 11], via: 'transfer', tgl: '2026-12-11', jam: '07.42', jamTrf: '07.39', berita: 'Iuran Nov Des Rahma' },
    { id: 'b2', nama: 'Moh. Hasan Basri, S.Pd.', bulan: [11], via: 'transfer', tgl: '2026-12-10', jam: '19.15', jamTrf: '19.13', berita: 'iuran des' },
    { id: 'b3', nama: 'Siti Nurhayati, S.Pd.', bulan: [9, 10, 11], via: 'transfer', tgl: '2026-12-10', jam: '16.03', jamTrf: '15.58', berita: 'iuran okt-des siti n' },
    { id: 'b4', nama: 'Nur Aini, S.Pd.', bulan: [11], muka: 2, via: 'transfer', tgl: '2026-12-09', jam: '20.47', jamTrf: '20.45', berita: 'Iuran Des Jan Feb' },
    { id: 'b5', nama: 'Fathorrahman, S.Pd.', bulan: [11], via: 'transfer', tgl: '2026-12-09', jam: '08.10', jamTrf: '08.06', berita: 'Iuran Des', buram: true },
    { id: 'b6', nama: 'Abd. Wahid, S.Pd.', bulan: [10, 11], via: 'transfer', tgl: '2026-12-08', jam: '13.22', jamTrf: '13.20', berita: 'Iuran MGMP Nov Des' },
  ];
  bukti.forEach((b) => { b.a = cariNama(b.nama); b.total = (b.bulan.length + (b.muka || 0)) * tarif(b.a); });

  /* Rekap bulanan Januari sampai Oktober (dari buku kas); November dan Desember dihitung dari baris di bawah */
  const ARUS_AWAL = [[2400000, 420000], [2230000, 450000], [2270000, 1350000], [2140000, 300000], [2890000, 1980000], [2120000, 380000], [2310000, 450000], [3700000, 2100000], [2190000, 460000], [2260000, 520000]];
  const SALDO_1_JAN = 4465000;
  const KAT = {
    iuran: 'Iuran', kontribusi: 'Kontribusi peserta', sponsor: 'Sponsor', hibah: 'Hibah',
    kegiatan: 'Kegiatan', rapat: 'Rapat', operasional: 'Operasional dan ATK', lain: 'Lainnya',
  };
  const KAT_MASUK = ['kontribusi', 'sponsor', 'hibah', 'lain'];
  const KAT_KELUAR = ['kegiatan', 'rapat', 'operasional', 'lain'];
  let nomor = 0;
  const baris = (tgl, kat, masuk, keluar, uraian, extra = {}) => ({ id: `t${++nomor}`, tgl, kat, masuk, keluar, uraian, ...extra });
  const iuranHari = (tgl, n, rpN, uraian) => baris(tgl, 'iuran', rpN, 0, uraian || `Iuran anggota, ${n} pembayaran`, { n });
  const kas = {
    '2026-11': [
      iuranHari('2026-11-02', 18, 520000), iuranHari('2026-11-03', 14, 380000), iuranHari('2026-11-05', 9, 250000),
      iuranHari('2026-11-09', 11, 315000),
      baris('2026-11-10', 'kegiatan', 0, 140000, 'Cetak modul Workshop Asesmen Formatif', { nota: true, keg: 'k1' }),
      iuranHari('2026-11-12', 8, 225000), iuranHari('2026-11-16', 10, 270000),
      baris('2026-11-20', 'kegiatan', 0, 400000, 'Transport narasumber Workshop Asesmen Formatif', { nota: true, keg: 'k1' }),
      baris('2026-11-21', 'kontribusi', 700000, 0, 'Kontribusi peserta Workshop Asesmen Formatif, 28 orang', { keg: 'k1' }),
      baris('2026-11-21', 'kegiatan', 0, 950000, 'Konsumsi Workshop Asesmen Formatif, 40 orang', { nota: true, keg: 'k1' }),
      iuranHari('2026-11-23', 7, 200000),
      iuranHari('2026-11-28', 9, 250000, 'Iuran tunai saat Rapat rutin November, 9 anggota'),
      baris('2026-11-28', 'rapat', 0, 410000, 'Konsumsi Rapat rutin November, 41 orang', { nota: true }),
      iuranHari('2026-11-30', 6, 160000),
    ],
    '2026-12': [
      iuranHari('2026-12-01', 12, 340000), iuranHari('2026-12-02', 9, 250000),
      baris('2026-12-03', 'kegiatan', 0, 150000, 'Cetak spanduk Workshop Deep Learning', { nota: true, keg: 'k4' }),
      iuranHari('2026-12-03', 6, 160000), iuranHari('2026-12-04', 5, 135000), iuranHari('2026-12-05', 2, 45000),
      iuranHari('2026-12-07', 8, 225000), iuranHari('2026-12-08', 7, 200000),
      baris('2026-12-09', 'operasional', 0, 85000, 'ATK dan map arsip sekretariat', { nota: true }),
      iuranHari('2026-12-09', 6, 180000), iuranHari('2026-12-10', 7, 200000), iuranHari('2026-12-11', 5, 135000),
      baris('2026-12-11', 'rapat', 0, 150000, 'Konsumsi Rapat pengurus Desember, 10 orang', { nota: true }),
    ],
  };
  /* Sudah diajukan ke Ketua (sama dengan kotak persetujuan di Ruang Kendali) */
  const tunda = [
    baris('2026-12-10', 'operasional', 0, 1650000, 'Printer untuk sekretariat, untuk surat dan arsip', { nota: true }),
  ];
  const anggaran = [
    { id: 'k4', judul: 'Workshop Deep Learning untuk Guru Bahasa Inggris', kapan: 'Senin, 14 Desember', rab: 1800000, status: 'disetujui' },
    { id: 'k6', judul: 'Rapat rutin Desember', kapan: 'Senin, 21 Desember', rab: 450000, status: 'disetujui' },
    { id: 'k8', judul: 'Speech Contest antar-SMP 2027', kapan: 'Sabtu, 16 Januari 2027', rab: 3200000, status: 'tunggu', oleh: 'Bidang Literasi dan Karya Inovatif' },
  ];

  /* 2. Alat bantu */
  const rp = (n) => `Rp ${n.toLocaleString('id-ID')}`;
  const angka = (n) => n.toLocaleString('id-ID');
  const ringkas = (n) => (n >= 1e6 ? `${(n / 1e6).toLocaleString('id-ID', { maximumFractionDigits: 2 })} jt` : `${Math.round(n / 1e3)} rb`);
  const parse = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const tglPanjang = (s) => { const t = parse(s); return `${HARI[t.getDay()]}, ${t.getDate()} ${BULAN[t.getMonth()]}`; };
  const tglPendek = (s) => { const t = parse(s); return `${t.getDate()} ${BLN[t.getMonth()]}`; };
  const tglSedang = (s) => { const t = parse(s); return `${t.getDate()} ${BULAN[t.getMonth()]}`; };
  const hitung = (a, s) => a.m.filter((x) => x === s).length;
  const bulanDengan = (a, s) => a.m.map((x, i) => (x === s ? i : -1)).filter((i) => i >= 0);
  const namaBulan = (idx, muka = 0) => {
    const label = idx.map((i) => BULAN[i]);
    for (let k = 1; k <= muka; k++) label.push(`${BULAN[(11 + k) % 12]} 2027`);
    if (muka && label.length) label[0] += ' 2026';
    const runtut = idx.every((v, i) => i === 0 || v === idx[i - 1] + 1);
    return label.length >= 3 && runtut ? `${label[0]} sampai ${label[label.length - 1]}` : daftar(label);
  };
  const namaPanggil = (nama) => nama.split(',')[0];
  const inisial = (nama) => namaPanggil(nama).replace(/^(Moh|Ach|Abd|M)\.\s*/, '').charAt(0).toUpperCase();
  const totalBulan = (key) => kas[key].reduce((t, r) => ({ masuk: t.masuk + r.masuk, keluar: t.keluar + r.keluar }), { masuk: 0, keluar: 0 });
  const saldoAwal = (key) => {
    let s = SALDO_1_JAN;
    ARUS_AWAL.forEach(([m, k]) => { s += m - k; });
    if (key === '2026-12') { const t = totalBulan('2026-11'); s += t.masuk - t.keluar; }
    return s;
  };
  const saldoKini = () => { const t = totalBulan('2026-12'); return saldoAwal('2026-12') + t.masuk - t.keluar; };
  const urutTgl = (xs) => xs.map((r, i) => [r, i]).sort((a, b) => a[0].tgl.localeCompare(b[0].tgl) || a[1] - b[1]).map((x) => x[0]);
  const terpakai = (kegId) => Object.values(kas).flat().filter((r) => r.keg === kegId).reduce((t, r) => t + r.keluar, 0);
  const statDes = () => {
    const c = { L: 0, T: 0, B: 0, D: 0, N: 0, G: 0 };
    anggota.forEach((a) => { c[a.m[11]] += 1; });
    c.ditagih = c.L + c.T + c.B;
    return c;
  };
  const tombol = (cls, teks, ikon) => {
    const b = el('button', cls);
    b.type = 'button';
    if (ikon) b.append(svgIcon(ikon));
    b.append(el('span', null, teks));
    return b;
  };
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const baruIds = new Set();

  /* 3. Tampilan: #ringkasan (bawaan), #iuran, #kas. Hash lain (#bukti, #isi) dibiarkan. */
  const NAMA_VIEW = { ringkasan: 'Ringkasan', iuran: 'Iuran anggota', kas: 'Buku kas' };
  const JUDUL_VIEW = { ringkasan: '#sapa', iuran: '#iu-h', kas: '#kas-h' };
  let viewNow = 'ringkasan';
  const tampilkan = (nama, fokus) => {
    viewNow = nama;
    $$('[data-view]').forEach((v) => { v.hidden = v.dataset.view !== nama; });
    $$('[data-view-link]').forEach((a) => {
      if (a.dataset.viewLink === nama) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    document.title = `${NAMA_VIEW[nama]}: Ruang Keuangan, MGMP Bahasa Inggris SMP Kabupaten Sampang`;
    renderView();
    if (fokus) {
      window.scrollTo(0, 0);
      $(JUDUL_VIEW[nama]).focus({ preventScroll: true });
    }
  };
  const pindah = (nama) => {
    if (viewNow === nama) { renderView(); return; }
    history.pushState(null, '', `#${nama}`);
    tampilkan(nama, true);
  };
  window.addEventListener('hashchange', () => {
    const n = location.hash.slice(1);
    if (NAMA_VIEW[n]) tampilkan(n, true);
  });
  const fokusCadangan = () => {
    const a = document.activeElement;
    const hilang = !a || a === document.body || a.offsetParent === null || a.closest('dialog:not([open])');
    if (!hilang) return;
    const t = viewNow === 'ringkasan' ? $('#bukti-h') : $(JUDUL_VIEW[viewNow]);
    if (!t) return;
    if (!t.hasAttribute('tabindex')) t.setAttribute('tabindex', '-1');
    t.focus();
  };

  /* 4. Ringkasan */
  const renderAngkaBukti = () => {
    const n = bukti.length;
    $$('[data-count-bukti]').forEach((c) => {
      c.hidden = n === 0;
      c.firstElementChild.textContent = n;
      c.lastElementChild.textContent = `, ${n} bukti menunggu diperiksa`;
    });
    $$('[data-nav-n]').forEach((c) => { c.hidden = n === 0; c.textContent = n; });
    $$('[data-nav-n-sr]').forEach((c) => { c.textContent = n ? `, ${n} bukti menunggu diperiksa` : ''; });
    $$('[data-bukti-n]').forEach((c) => { c.hidden = n === 0; c.textContent = n; });
    $$('[data-bukti-pill]').forEach((c) => { c.textContent = n ? `${n} bukti` : 'Selesai'; c.classList.toggle('is-tunggu', n === 0); });
    $$('[data-periksa-semua]').forEach((b) => { b.hidden = n === 0; });
  };

  const renderDigest = () => {
    const d = $('[data-digest]');
    const s = statDes();
    d.replaceChildren();
    if (bukti.length) {
      const a = el('a', null, `${bukti.length} bukti pembayaran`);
      a.href = '#bukti';
      d.append(a, ' menunggu diperiksa. ');
    } else d.append('Semua bukti pembayaran sudah diperiksa. ');
    const b = el('a', null, `${s.L} dari ${s.ditagih} anggota`);
    b.href = '#lunas';
    d.append('Iuran Desember sudah dibayar ', b, '.');
  };

  const renderNeraca = () => {
    const t = totalBulan('2026-12');
    $('[data-n-awal]').textContent = rp(saldoAwal('2026-12'));
    $('[data-n-masuk]').textContent = rp(t.masuk);
    $('[data-n-keluar]').textContent = rp(t.keluar);
    const s = $('[data-n-saldo]');
    s.replaceChildren(el('small', null, 'Rp'), angka(saldoKini()));
    const p = $('[data-n-tunda]');
    p.hidden = tunda.length === 0;
    if (tunda.length) {
      const jml = tunda.reduce((x, r) => x + r.keluar, 0);
      p.replaceChildren(svgIcon('i-clock'), el('span', null, `${tunda.length} pengeluaran senilai ${rp(jml)} menunggu persetujuan Ketua dan belum mengurangi saldo.`));
    }
  };

  const ikonBaris = (r) => (r.kat === 'iuran' ? 'i-wallet' : r.masuk ? 'i-coins' : 'i-receipt');
  const itemTransaksi = (r, opsi = {}) => {
    const li = el('li', r.keluar ? 'is-keluar' : 'is-masuk');
    const ic = el('span', 'akhir__ic');
    ic.append(svgIcon(ikonBaris(r)));
    const isi = el('div', 'akhir__isi');
    isi.append(el('p', 'akhir__judul', r.uraian));
    const sub = el('p', 'akhir__sub');
    sub.append(el('span', null, tglPendek(r.tgl)), el('span', null, KAT[r.kat]));
    if (r.nota) { const n = el('span'); n.append(svgIcon('i-clip'), 'Nota'); sub.append(n); }
    if (opsi.tunda) sub.append(el('span', 'tag tag--tunggu', 'Menunggu Ketua'));
    isi.append(sub);
    const nilai = el('p', 'akhir__rp', `${r.masuk ? '+' : '−'}${angka(r.masuk || r.keluar)}`);
    nilai.append(el('small', null, r.masuk ? 'masuk' : 'keluar'));
    ic.setAttribute('aria-hidden', 'true');
    li.append(ic, isi, nilai);
    return li;
  };
  const renderAkhir = () => {
    const ul = $('[data-akhir]');
    ul.replaceChildren(...urutTgl(kas['2026-12']).reverse().slice(0, 5).map((r) => itemTransaksi(r)));
  };

  const renderBuktiList = () => {
    const ul = $('[data-bukti-list]');
    ul.replaceChildren();
    if (!bukti.length) {
      const li = el('li', 'bukti-kosong');
      li.append(svgIcon('i-check'), 'Semua bukti sudah diperiksa.');
      ul.append(li);
      return;
    }
    bukti.forEach((b) => {
      const li = el('li');
      li.append(el('p', 'bukti-list__nama', b.nama));
      const sub = el('p', 'bukti-list__sub');
      const via = el('span');
      via.append(svgIcon(b.via === 'qris' ? 'i-qris' : 'i-bank'), b.via === 'qris' ? 'QRIS' : 'Transfer');
      sub.append(el('span', 'bukti-list__rp', rp(b.total)), el('span', null, namaBulan(b.bulan, b.muka)), via, el('span', null, tglPendek(b.tgl)));
      li.append(sub);
      const btn = tombol('btn btn--secondary btn--s', 'Periksa');
      btn.dataset.periksa = b.id;
      btn.setAttribute('aria-label', `Periksa bukti ${b.nama}`);
      li.append(btn);
      ul.append(li);
    });
  };

  const sel = (s, kecil) => {
    const c = el('span', `mxc is-${s}`);
    c.setAttribute('aria-hidden', 'true');
    if (s === 'L') c.append(svgIcon('i-check'));
    if (s === 'T') c.append(svgIcon('i-clock'));
    if (s === 'D' || s === 'G') c.append(svgIcon('i-minus'));
    if (kecil) c.classList.add('is-kecil');
    return c;
  };
  const renderLunas = () => {
    const s = statDes();
    const p = $('[data-lunas-angka]');
    p.replaceChildren(el('strong', null, `${Math.round((s.L / s.ditagih) * 100)}%`), ` lunas, ${s.L} dari ${s.ditagih} anggota yang ditagih`);
    const bar = $('[data-tumpuk]');
    bar.replaceChildren(...['L', 'T', 'B'].map((k) => { const sp = el('span', `is-${k}`); sp.style.flexGrow = s[k]; return sp; }));
    const ket = $('[data-tumpuk-ket]');
    const isi = [['L', 'Lunas'], ['T', 'Bukti menunggu diperiksa'], ['B', 'Belum dibayar']];
    ket.replaceChildren(...isi.map(([k, t]) => {
      const li = el('li');
      li.append(sel(k), el('span', null, t), el('span', 'ket-n', String(s[k])));
      return li;
    }));
    const li = el('li', 'is-dibebaskan');
    li.append(sel('D'), el('span', null, 'Dibebaskan sementara'), el('span', 'ket-n', String(s.D)));
    const liG = el('li', 'is-dibebaskan');
    liG.append(sel('G'), el('span', null, 'Golongan C, tidak ditagih'), el('span', 'ket-n', String(s.G)));
    ket.append(li, liG);

    const nunggak = anggota.filter((a) => hitung(a, 'B') >= 3).sort((x, y) => hitung(y, 'B') - hitung(x, 'B') || x.nama.localeCompare(y.nama, 'id'));
    const ul = $('[data-tunggak]');
    ul.replaceChildren(...nunggak.slice(0, 4).map((a) => {
      const n = hitung(a, 'B');
      const item = el('li');
      item.append(el('p', 'tunggak__nama', a.nama));
      const sub = el('p', 'tunggak__sub');
      sub.append(el('strong', null, `${n} bulan, ${rp(n * tarif(a))}`), `, ${a.sekolah}`);
      item.append(sub);
      const b = tombol('btn btn--secondary btn--s', 'Salin pengingat', 'i-copy');
      b.dataset.salin = a.id;
      b.setAttribute('aria-label', `Salin teks pengingat WhatsApp untuk ${a.nama}`);
      item.append(b);
      return item;
    }));
    const semua = anggota.filter((a) => hitung(a, 'B') > 0).length;
    $('[data-lihat-tunggak]').textContent = `Lihat semua ${semua} anggota yang belum lunas`;
  };

  const renderAnggaran = () => {
    const ul = $('[data-anggaran]');
    ul.replaceChildren(...anggaran.map((g) => {
      const li = el('li', g.status === 'tunggu' ? 'is-tunggu' : '');
      const top = el('div', 'anggaran__top');
      top.append(el('p', 'anggaran__judul', g.judul));
      const tag = g.status === 'tunggu' ? el('span', 'tag tag--tunggu') : el('span', 'tag tag--ok');
      tag.append(svgIcon(g.status === 'tunggu' ? 'i-clock' : 'i-check'), g.status === 'tunggu' ? 'Menunggu Ketua' : 'Disetujui');
      top.append(tag);
      li.append(top);
      const pakaiRp = terpakai(g.id);
      li.append(el('p', 'anggaran__teks', g.status === 'tunggu'
        ? `RAB ${rp(g.rab)}, diajukan ${g.oleh}. ${g.kapan}.`
        : `${rp(pakaiRp)} terpakai dari RAB ${rp(g.rab)}. ${g.kapan}.`));
      const bar = el('div', 'anggaran__bar');
      bar.setAttribute('aria-hidden', 'true');
      const sp = el('span');
      sp.style.setProperty('--isi', g.status === 'tunggu' ? 0 : Math.min(1, pakaiRp / g.rab));
      if (g.status === 'tunggu') sp.style.minWidth = '0';
      bar.append(sp);
      li.append(bar);
      return li;
    }));
  };

  const renderRingkasan = () => {
    renderDigest();
    renderNeraca();
    renderArus();
    renderAkhir();
    renderBuktiList();
    renderLunas();
    renderAnggaran();
  };

  /* 5. Grafik arus kas: pemasukan di atas garis nol, pengeluaran di bawahnya (satu sumbu, satu skala) */
  const plot = $('[data-arus-plot]');
  const tip = $('[data-arus-tip]');
  let arusAktif = 11;
  const dataArus = () => {
    const rows = ARUS_AWAL.map(([masuk, keluar], i) => ({ i, masuk, keluar }));
    ['2026-11', '2026-12'].forEach((k, j) => { const t = totalBulan(k); rows.push({ i: 10 + j, masuk: t.masuk, keluar: t.keluar }); });
    return rows;
  };
  const labelKolom = (r) => {
    const sel2 = r.masuk - r.keluar;
    return `${BULAN[r.i]} 2026${r.i === 11 ? ' sampai tanggal 11' : ''}: pemasukan ${rp(r.masuk)}, pengeluaran ${rp(r.keluar)}, selisih ${sel2 >= 0 ? 'tambah' : 'kurang'} ${rp(Math.abs(sel2))}`;
  };
  let geo = null;
  const renderArus = () => {
    const W = Math.round(plot.clientWidth);
    if (!W) return;
    const data = dataArus();
    const H = W < 480 ? 220 : 250;
    const sempit = W < 480;
    const padL = sempit ? 34 : 40; const padR = 4; const padT = 26; const padB = 30;
    const maks = Math.max(...data.map((r) => Math.max(r.masuk, r.keluar)));
    const atas = Math.ceil(maks / 500000) * 500000;
    const setengah = (H - padT - padB) / 2;
    const y0 = padT + setengah;
    const sk = (v) => (v / atas) * setengah;
    const cw = (W - padL - padR) / 12;
    const bw = Math.max(8, Math.min(26, cw * 0.56));
    const r4 = Math.min(4, bw / 2);
    let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="group" aria-label="Grafik arus kas 2026, satu kolom per bulan">`;
    for (let v = 1000000; v <= atas; v += 1000000) {
      [y0 - sk(v), y0 + sk(v)].forEach((y) => { s += `<line class="ax-grid" x1="${padL}" x2="${W - padR}" y1="${y}" y2="${y}"/>`; });
      s += `<text x="${padL - 8}" y="${y0 - sk(v) + 4}" text-anchor="end">${v / 1e6} jt</text>`;
      s += `<text x="${padL - 8}" y="${y0 + sk(v) + 4}" text-anchor="end">${v / 1e6} jt</text>`;
    }
    s += `<text x="${padL - 8}" y="${y0 + 4}" text-anchor="end">0</text>`;
    const pos = [];
    data.forEach((r) => {
      const cx = padL + cw * r.i + cw / 2;
      const x = cx - bw / 2;
      const hm = sk(r.masuk); const hk = sk(r.keluar);
      pos.push({ cx, yAtas: y0 - hm, yBawah: y0 + hk });
      s += `<g class="kol${r.i === 11 ? ' is-ini' : ''}${r.i === arusAktif ? ' is-aktif-awal' : ''}" data-kol="${r.i}" tabindex="${r.i === arusAktif ? 0 : -1}" role="img" aria-label="${labelKolom(r)}">`;
      s += `<rect class="kol-bg" x="${padL + cw * r.i + 1}" y="${padT - 18}" width="${cw - 2}" height="${H - padT - padB + 36}" rx="6"/>`;
      s += `<path class="b-masuk" d="M${x} ${y0}V${y0 - hm + r4}Q${x} ${y0 - hm} ${x + r4} ${y0 - hm}H${x + bw - r4}Q${x + bw} ${y0 - hm} ${x + bw} ${y0 - hm + r4}V${y0}Z"/>`;
      s += `<path class="b-keluar" d="M${x} ${y0}V${y0 + hk - r4}Q${x} ${y0 + hk} ${x + r4} ${y0 + hk}H${x + bw - r4}Q${x + bw} ${y0 + hk} ${x + bw} ${y0 + hk - r4}V${y0}Z"/>`;
      /* Layar sempit: label bulan selang-seling agar tidak bertumpuk; angka tiap bulan ada di tooltip dan tabel */
      const tampilLabel = cw >= 30 || r.i === 11 || (r.i % 2 === 0 && r.i !== 10);
      if (tampilLabel) s += `<text class="bln" x="${cx}" y="${H - 8}" text-anchor="middle">${BLN[r.i]}</text>`;
      if (r.i === 11 && !sempit) {
        s += `<text class="lbl" x="${cx}" y="${y0 - hm - 7}" text-anchor="middle">+${ringkas(r.masuk)}</text>`;
        s += `<text class="lbl" x="${cx}" y="${y0 + hk + 15}" text-anchor="middle">−${ringkas(r.keluar)}</text>`;
      }
      s += '</g>';
    });
    s += `<line class="ax-nol" x1="${padL}" x2="${W - padR}" y1="${y0}" y2="${y0}"/>`;
    s += '</svg>';
    $$('svg', plot).forEach((n) => n.remove());
    plot.insertAdjacentHTML('afterbegin', s);
    geo = { pos, W, y0, cw, data };
    tip.hidden = true;
    renderArusTabel(data);
  };
  const renderArusTabel = (data) => {
    $('[data-arus-tbody]').replaceChildren(...data.map((r) => {
      const tr = el('tr');
      const th = el('th', null, `${BULAN[r.i]}${r.i === 11 ? ' (sampai 11)' : ''}`);
      th.scope = 'row';
      const sel2 = r.masuk - r.keluar;
      tr.append(th, el('td', null, angka(r.masuk)), el('td', null, angka(r.keluar)), el('td', null, `${sel2 >= 0 ? '+' : '−'}${angka(Math.abs(sel2))}`));
      return tr;
    }));
  };
  const tunjuk = (i) => {
    if (!geo) return;
    const r = geo.data[i];
    const p = geo.pos[i];
    $$('.kol', plot).forEach((g) => g.classList.toggle('is-aktif', Number(g.dataset.kol) === i));
    const sel2 = r.masuk - r.keluar;
    tip.innerHTML = `<strong>${BULAN[r.i]} 2026${r.i === 11 ? ', sampai tgl 11' : ''}</strong>`
      + `<p><span><i class="sw" style="background:var(--masuk)"></i>Masuk</span><span>${angka(r.masuk)}</span></p>`
      + `<p><span><i class="sw" style="background:var(--keluar)"></i>Keluar</span><span>${angka(r.keluar)}</span></p>`
      + `<p><span>Selisih</span><span>${sel2 >= 0 ? '+' : '−'}${angka(Math.abs(sel2))}</span></p>`;
    tip.hidden = false;
    const tw = tip.offsetWidth; const th = tip.offsetHeight;
    let left = p.cx + geo.cw / 2 + 4;
    if (left + tw > geo.W) left = p.cx - geo.cw / 2 - tw - 4;
    tip.style.left = `${Math.max(0, left)}px`;
    tip.style.top = `${Math.max(0, geo.y0 - th / 2)}px`;
  };
  const lepas = () => {
    tip.hidden = true;
    $$('.kol', plot).forEach((g) => g.classList.remove('is-aktif'));
  };
  plot.addEventListener('mouseover', (e) => { const g = e.target.closest('.kol'); if (g) tunjuk(Number(g.dataset.kol)); });
  plot.addEventListener('mouseleave', () => { if (!plot.contains(document.activeElement)) lepas(); });
  plot.addEventListener('focusin', (e) => { const g = e.target.closest('.kol'); if (g) tunjuk(Number(g.dataset.kol)); });
  plot.addEventListener('focusout', (e) => { if (!plot.contains(e.relatedTarget)) lepas(); });
  plot.addEventListener('keydown', (e) => {
    const g = e.target.closest('.kol');
    if (!g) return;
    let i = Number(g.dataset.kol);
    if (e.key === 'ArrowRight') i = Math.min(11, i + 1);
    else if (e.key === 'ArrowLeft') i = Math.max(0, i - 1);
    else if (e.key === 'Home') i = 0;
    else if (e.key === 'End') i = 11;
    else return;
    e.preventDefault();
    arusAktif = i;
    $$('.kol', plot).forEach((k) => k.setAttribute('tabindex', Number(k.dataset.kol) === i ? '0' : '-1'));
    $(`.kol[data-kol="${i}"]`, plot).focus();
  });
  let lebarArus = 0;
  new ResizeObserver(() => {
    const w = Math.round(plot.clientWidth);
    if (w && w !== lebarArus) { lebarArus = w; renderArus(); }
  }).observe(plot);
  const tabelBtn = $('[data-arus-tabel-btn]');
  tabelBtn.addEventListener('click', () => {
    const buka = tabelBtn.getAttribute('aria-expanded') !== 'true';
    tabelBtn.setAttribute('aria-expanded', String(buka));
    $('#arus-tabel').hidden = !buka;
    $('span', tabelBtn).textContent = buka ? 'Sembunyikan tabel' : 'Lihat sebagai tabel';
  });

  /* 6. Matriks iuran: anggota × 12 bulan, dengan cari, saring, dan halaman */
  const PER = 20;
  const SARING = [
    ['semua', 'Semua', () => true],
    ['tunggu', 'Menunggu diperiksa', (a) => a.m.includes('T')],
    ['belum', 'Belum lunas', (a) => a.m.includes('B')],
    ['bebas', 'Dibebaskan', (a) => a.m.includes('D')],
    ['gratis', 'Golongan C', (a) => a.gol === 'C'],
  ];
  let saring = 'semua';
  let q = '';
  let hal = 0;
  const saringBox = $('[data-saring]');
  const renderSaring = () => {
    saringBox.replaceChildren(...SARING.map(([k, t, f]) => {
      const b = el('button');
      b.type = 'button';
      b.dataset.saring = k;
      b.setAttribute('aria-pressed', String(k === saring));
      b.append(t, el('span', 'saring__n', String(anggota.filter(f).length)));
      return b;
    }));
  };
  saringBox.addEventListener('click', (e) => {
    const b = e.target.closest('[data-saring]');
    if (!b) return;
    saring = b.dataset.saring;
    hal = 0;
    renderMatriks();
  });
  $('[data-mx-q]').addEventListener('input', (e) => { q = e.target.value.trim().toLowerCase(); hal = 0; renderMatriks(); });
  $$('[data-mx-hal]').forEach((b) => b.addEventListener('click', () => {
    hal += Number(b.dataset.mxHal);
    renderMatriks();
    $('[data-mx-wrap]').scrollIntoView({ block: 'start', behavior: reduceMotion.matches ? 'auto' : 'smooth' });
  }));
  const LABEL_SEL = { L: 'Lunas', T: 'Bukti menunggu diperiksa', B: 'Belum dibayar', D: 'Dibebaskan', G: 'Tidak ditagih, golongan C', N: 'Belum menjadi anggota' };
  const terpilih = () => {
    const f = SARING.find((x) => x[0] === saring)[2];
    let xs = anggota.filter((a) => f(a) && (!q || `${a.nama} ${a.sekolah}`.toLowerCase().includes(q)));
    xs = xs.sort((x, y) => (saring === 'belum' ? hitung(y, 'B') - hitung(x, 'B') : 0) || x.nama.localeCompare(y.nama, 'id'));
    return xs;
  };
  const renderMatriks = () => {
    renderSaring();
    const xs = terpilih();
    const maxHal = Math.max(0, Math.ceil(xs.length / PER) - 1);
    hal = Math.min(Math.max(0, hal), maxHal);
    const potong = xs.slice(hal * PER, hal * PER + PER);
    const body = $('[data-mx-body]');
    body.replaceChildren(...potong.map((a) => {
      const tr = el('tr');
      const th = el('th');
      th.scope = 'row';
      th.append(el('span', 't-judul', a.nama), el('span', 't-sub', `Golongan ${a.gol}, ${a.sekolah}${a.catatan ? `. Dibebaskan: ${a.catatan.toLowerCase()}` : ''}`));
      tr.append(th);
      a.m.forEach((s, i) => {
        const td = el('td');
        td.dataset.bln = BLN[i];
        if (s === 'T') {
          const b = bukti.find((x) => x.a === a && x.bulan.includes(i));
          const btn = el('button', 'mxc is-T');
          btn.type = 'button';
          btn.append(svgIcon('i-clock'));
          btn.setAttribute('aria-label', `${BULAN[i]}: bukti menunggu diperiksa. Buka bukti`);
          if (b) btn.dataset.periksa = b.id;
          td.append(btn);
        } else {
          td.append(sel(s), el('span', 'sr-only', LABEL_SEL[s]));
        }
        tr.append(td);
      });
      const act = el('td', 'mx-act');
      const nB = hitung(a, 'B');
      if (nB) {
        act.append(el('span', 'mx-utang', `${nB} bulan, ${rp(nB * tarif(a))}`));
        const b = tombol('link-btn mx-tunai', 'Catat tunai');
        b.dataset.tunai = a.id;
        b.setAttribute('aria-label', `Catat iuran tunai ${a.nama}`);
        act.append(b);
      } else if (a.m.includes('T')) act.append(el('span', 'mx-beres', 'Menunggu diperiksa'));
      else act.append(el('span', 'mx-beres', a.gol === 'C' ? 'Tidak ditagih' : a.m[11] === 'D' ? 'Dibebaskan' : 'Tidak ada'));
      tr.append(act);
      return tr;
    }));
    $('[data-mx-kosong]').hidden = xs.length > 0;
    $('[data-mx-wrap]').hidden = xs.length === 0;
    const dari = xs.length ? hal * PER + 1 : 0;
    const sampai = Math.min(xs.length, hal * PER + PER);
    $('[data-mx-info]').textContent = `Menampilkan ${dari}–${sampai} dari ${xs.length} anggota`;
    $('[data-mx-hal-teks]').textContent = `Halaman ${xs.length ? hal + 1 : 0} dari ${maxHal + (xs.length ? 1 : 0)}`;
    $('[data-mx-hal="-1"]').disabled = hal === 0;
    $('[data-mx-hal="1"]').disabled = hal >= maxHal;
    $('[data-mx-caption]').textContent = `Status iuran 2026 per anggota dan per bulan. ${SARING.find((x) => x[0] === saring)[1]}, halaman ${hal + 1}.`;
  };

  /* 7. Periksa bukti: terima (bulan jadi lunas, masuk buku kas) atau tolak dengan alasan */
  const dlgPk = $('#periksa');
  let pkIdx = 0;
  let pkTolak = false;
  const strukHTML = (b) => {
    const qris = b.via === 'qris';
    const baris2 = [
      ['Waktu', `${tglPendek(b.tgl)} 2026, ${b.jamTrf}`],
      [qris ? 'Merchant' : 'Ke', qris ? 'MGMP Bahasa Inggris SMP Sampang' : 'Helmi'],
      [qris ? 'Metode' : 'Rekening', qris ? 'QRIS statis MGMP' : 'Bank Jatim 0243579091'],
    ];
    if (b.berita) baris2.push(['Berita', b.berita]);
    const dl = baris2.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
    return `<div class="struk__ok"><svg class="icon" aria-hidden="true"><use href="#i-check"/></svg></div>`
      + `<p class="struk__judul">${qris ? 'Pembayaran QRIS berhasil' : 'Transfer berhasil'}</p>`
      + `<p class="struk__rp">${rp(b.total)}</p><dl>${dl}</dl>`;
  };
  const setTolak = (on) => {
    pkTolak = on;
    $('[data-pk-tolak]').hidden = !on;
    $('[data-pk-biasa]').hidden = on;
    $('[data-pk-mode-tolak]').hidden = !on;
    $('#pk-err').hidden = true;
    if (!on) {
      $$('[name="alasan"]', dlgPk).forEach((r) => { r.checked = false; });
      $('#pk-lain').value = '';
      $('[data-pk-lain]').hidden = true;
    }
  };
  const renderPeriksa = (fokus) => {
    const kosong = bukti.length === 0;
    $('[data-pk-body]').hidden = kosong;
    $('[data-pk-foot]').hidden = kosong;
    $('[data-pk-selesai]').hidden = !kosong;
    $$('[data-pk-step]').forEach((b) => { b.hidden = kosong; });
    if (kosong) {
      $('[data-pk-pos]').textContent = '';
      if (fokus) $('#pk-selesai-h').focus();
      return;
    }
    pkIdx = Math.min(Math.max(0, pkIdx), bukti.length - 1);
    const b = bukti[pkIdx];
    setTolak(false);
    $('[data-pk-pos]').textContent = `${pkIdx + 1} dari ${bukti.length}`;
    $('[data-pk-step="-1"]').disabled = pkIdx === 0;
    $('[data-pk-step="1"]').disabled = pkIdx === bukti.length - 1;
    $('[data-pk-inisial]').textContent = inisial(b.nama);
    $('[data-pk-nama]').textContent = b.nama;
    $('[data-pk-sub]').textContent = `${b.a.sekolah}. Dikirim ${tglPanjang(b.tgl)}, pukul ${b.jam} WIB.`;
    const struk = $('[data-struk]');
    struk.className = `struk${b.buram ? ' is-buram' : ''}`;
    struk.innerHTML = strukHTML(b);
    const ul = $('[data-pk-bulan]');
    ul.replaceChildren(...b.bulan.map((i) => el('li', null, `${BULAN[i]} 2026`)));
    for (let k = 1; k <= (b.muka || 0); k++) ul.append(el('li', 'is-muka', `${BULAN[(11 + k) % 12]} 2027, di muka`));
    const tg = $('[data-pk-tagihan]');
    const nb = b.bulan.length + (b.muka || 0);
    tg.replaceChildren(rp(b.total), el('small', null, `${nb} bulan × ${rp(tarif(b.a))}, golongan ${b.a.gol}`));
    const via = $('[data-pk-via]');
    const span = el('span', 'pk-via');
    span.append(svgIcon(b.via === 'qris' ? 'i-qris' : 'i-bank'), b.via === 'qris' ? 'QRIS' : 'Transfer bank');
    via.replaceChildren(span);
    const c = $('[data-pk-cocok]');
    c.replaceChildren(svgIcon('i-info'), el('span', null, `Cari dana masuk ${rp(b.total)} pada ${tglSedang(b.tgl)} di mutasi rekening MGMP. Bila cocok, tekan Terima.`));
    if (fokus) $('#pk-nama').focus();
  };
  /* Hasil terima/tolak tampil di dalam laci, karena toast tertutup laci yang masih terbuka */
  const hasilPk = (teks, tolak) => {
    const p = $('[data-pk-hasil]');
    p.hidden = !teks;
    p.classList.toggle('is-tolak', !!tolak);
    p.replaceChildren();
    if (teks) p.append(svgIcon(tolak ? 'i-x' : 'i-check'), el('span', null, teks));
  };
  const bukaPeriksa = (id, from) => {
    hasilPk('');
    const i = bukti.findIndex((b) => b.id === id);
    pkIdx = i >= 0 ? i : 0;
    renderPeriksa(false);
    openDialog(dlgPk, from);
    if (bukti.length) $('#pk-nama').focus(); else $('#pk-selesai-h').focus();
  };
  $$('[data-pk-step]').forEach((b) => b.addEventListener('click', () => {
    pkIdx += Number(b.dataset.pkStep);
    hasilPk('');
    renderPeriksa(true);
  }));
  /* Iuran yang diterima masuk ke baris iuran hari ini di buku kas (satu baris per hari) */
  const catatIuran = (tgl, nominal, n, tunai) => {
    const bulanKey = tgl.slice(0, 7);
    const rows = kas[bulanKey];
    let r = rows.find((x) => x.kat === 'iuran' && x.tgl === tgl && !!x.tunai === !!tunai);
    if (r) {
      r.n += n;
      r.masuk += nominal;
    } else {
      r = iuranHari(tgl, n, nominal);
      r.tunai = tunai;
      const idx = rows.findIndex((x) => x.tgl > tgl);
      if (idx < 0) rows.push(r); else rows.splice(idx, 0, r);
    }
    r.uraian = tunai ? `Iuran tunai, ${r.n} anggota` : `Iuran anggota, ${r.n} pembayaran`;
    baruIds.add(r.id);
  };
  $('[data-pk-terima]').addEventListener('click', () => {
    const b = bukti[pkIdx];
    b.bulan.forEach((i) => { b.a.m[i] = 'L'; });
    catatIuran(HARI_INI, b.total, 1, false);
    bukti.splice(pkIdx, 1);
    renderSemua();
    hasilPk(`Diterima: ${namaPanggil(b.nama)}, ${namaBulan(b.bulan, b.muka)}. ${rp(b.total)} masuk buku kas, dan anggota mendapat notifikasi.`);
    renderPeriksa(true);
  });
  $('[data-pk-tolak-btn]').addEventListener('click', () => {
    setTolak(true);
    $('[name="alasan"]', dlgPk).focus();
    $('[data-pk-tolak]').scrollIntoView({ block: 'nearest', behavior: reduceMotion.matches ? 'auto' : 'smooth' });
  });
  $('[data-pk-batal-tolak]').addEventListener('click', () => { setTolak(false); $('[data-pk-tolak-btn]').focus(); });
  dlgPk.addEventListener('change', (e) => {
    if (e.target.name === 'alasan') {
      $('[data-pk-lain]').hidden = e.target.value !== 'lain';
      $('#pk-err').hidden = true;
      if (e.target.value === 'lain') $('#pk-lain').focus();
    }
  });
  $('[data-pk-kirim-tolak]').addEventListener('click', () => {
    const r = $('[name="alasan"]:checked', dlgPk);
    const err = $('#pk-err');
    let alasan = r ? r.value : '';
    if (alasan === 'lain') alasan = $('#pk-lain').value.trim();
    if (!alasan) {
      $('[data-pk-err-teks]').textContent = r ? 'Tulis alasan penolakan.' : 'Pilih alasan penolakan.';
      err.hidden = false;
      (r ? $('#pk-lain') : $('[name="alasan"]', dlgPk)).focus();
      return;
    }
    const b = bukti[pkIdx];
    b.bulan.forEach((i) => { b.a.m[i] = 'B'; });
    bukti.splice(pkIdx, 1);
    renderSemua();
    hasilPk(`Ditolak: ${namaPanggil(b.nama)}. Alasannya dikirim lewat notifikasi, dan ${namaBulan(b.bulan)} kembali berstatus belum dibayar.`, true);
    renderPeriksa(true);
  });
  dlgPk.addEventListener('close', () => { setTimeout(fokusCadangan, 0); });

  /* 8. Iuran tunai: dibayar langsung ke Bendahara (mis. saat rapat), tanpa foto bukti */
  const dlgTn = $('#tunai');
  const tnForm = $('[data-tn]');
  let tnAnggota = null;
  const tnTotal = () => {
    const n = $$('[name="tn-bulan"]:checked', dlgTn).length;
    const p = $('[data-tn-total]');
    p.replaceChildren('Total ', el('strong', null, rp(n * (tnAnggota ? tarif(tnAnggota) : 0))), n ? `, ${n} bulan` : '');
    return n;
  };
  const bukaTunai = (id, from) => {
    tnAnggota = anggota.find((a) => a.id === id);
    if (!tnAnggota) return;
    $('[data-tn-siapa]').textContent = `${tnAnggota.nama}, ${tnAnggota.sekolah}`;
    const box = $('[data-tn-bulan]');
    box.replaceChildren(...bulanDengan(tnAnggota, 'B').map((i) => {
      const lab = el('label');
      const inp = el('input');
      inp.type = 'checkbox';
      inp.name = 'tn-bulan';
      inp.value = i;
      inp.checked = true;
      lab.append(inp, `${BULAN[i]}`);
      return lab;
    }));
    $('#tn-tgl').value = HARI_INI;
    $('#tn-err').hidden = true;
    tnTotal();
    openDialog(dlgTn, from);
    $('[name="tn-bulan"]', dlgTn).focus();
  };
  /* Pembayaran selalu menutup bulan tertua dulu: mencentang satu bulan ikut mencentang bulan sebelumnya */
  dlgTn.addEventListener('change', (e) => {
    if (e.target.name !== 'tn-bulan') return;
    const kotak = $$('[name="tn-bulan"]', dlgTn);
    const i = kotak.indexOf(e.target);
    kotak.forEach((k, j) => {
      if (e.target.checked && j < i) k.checked = true;
      if (!e.target.checked && j > i) k.checked = false;
    });
    $('#tn-err').hidden = true;
    tnTotal();
  });
  tnForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const pilih = $$('[name="tn-bulan"]:checked', dlgTn).map((x) => Number(x.value));
    if (!pilih.length) { $('#tn-err').hidden = false; $('[name="tn-bulan"]', dlgTn).focus(); return; }
    const tgl = $('#tn-tgl').value || HARI_INI;
    pilih.forEach((i) => { tnAnggota.m[i] = 'L'; });
    catatIuran(tgl < '2026-12-01' || tgl > HARI_INI ? HARI_INI : tgl, pilih.length * tarif(tnAnggota), 1, true);
    dlgTn.close();
    renderSemua();
    toast(`Tercatat: ${namaPanggil(tnAnggota.nama)} membayar tunai ${namaBulan(pilih)}, ${rp(pilih.length * tarif(tnAnggota))}.`);
    setTimeout(fokusCadangan, 0);
  });

  /* 9. Buku kas: November dan Desember 2026 */
  const KAS_BULAN = ['2026-11', '2026-12'];
  let kasKey = '2026-12';
  const renderBuku = () => {
    const [y, m] = kasKey.split('-').map(Number);
    $('[data-kas-bulan]').textContent = `${BULAN[m - 1]} ${y}`;
    $('[data-kas-step="-1"]').disabled = kasKey === KAS_BULAN[0];
    $('[data-kas-step="1"]').disabled = kasKey === KAS_BULAN[KAS_BULAN.length - 1];
    const awal = saldoAwal(kasKey);
    const rows = urutTgl(kas[kasKey]);
    const t = totalBulan(kasKey);
    let saldo = awal;
    const body = $('[data-buku-body]');
    const trAwal = el('tr', 'is-awal');
    const tdTgl = el('td', 'buku__tgl', `1 ${BLN[m - 1]}`);
    const tdUr = el('td', 'buku__uraian', `Saldo awal ${BULAN[m - 1]}`);
    const tdSaldo = el('td', 'buku__rp buku__saldo', angka(awal));
    tdSaldo.dataset.lbl = 'Saldo';
    trAwal.append(tdTgl, tdUr, el('td', 'buku__rp'), el('td', 'buku__rp'), tdSaldo);
    body.replaceChildren(trAwal, ...rows.map((r) => {
      saldo += r.masuk - r.keluar;
      const tr = el('tr', baruIds.has(r.id) ? 'is-baru' : '');
      const ur = el('td', 'buku__uraian');
      ur.append(el('span', 'buku__judul', r.uraian));
      const meta = el('span', 'buku__meta');
      meta.append(el('span', 'tag tag--abu', KAT[r.kat]));
      if (r.nota) { const n = el('span', 'buku__nota'); n.append(svgIcon('i-clip'), 'Nota terlampir'); meta.append(n); }
      if (r.keg) { const g = anggaran.find((x) => x.id === r.keg); meta.append(el('span', null, g ? `Anggaran ${g.judul}` : 'Anggaran Workshop Asesmen Formatif')); }
      ur.append(meta);
      const tdM = el('td', 'buku__rp', r.masuk ? angka(r.masuk) : '');
      if (r.masuk) tdM.dataset.lbl = 'Masuk';
      const tdK = el('td', 'buku__rp', r.keluar ? angka(r.keluar) : '');
      if (r.keluar) tdK.dataset.lbl = 'Keluar';
      const tdS = el('td', 'buku__rp buku__saldo', angka(saldo));
      tdS.dataset.lbl = 'Saldo';
      tr.append(el('td', 'buku__tgl', tglPendek(r.tgl)), ur, tdM, tdK, tdS);
      return tr;
    }));
    const foot = $('[data-buku-foot]');
    const f1 = el('tr');
    const th1 = el('th', 'buku__uraian', `Jumlah ${BULAN[m - 1]}`);
    th1.colSpan = 2; th1.scope = 'row';
    const fM = el('td', 'buku__rp', angka(t.masuk)); fM.dataset.lbl = 'Masuk';
    const fK = el('td', 'buku__rp', angka(t.keluar)); fK.dataset.lbl = 'Keluar';
    f1.append(th1, fM, fK, el('td', 'buku__rp'));
    const f2 = el('tr');
    const th2 = el('th', 'buku__uraian', kasKey === '2026-12' ? 'Saldo per 11 Desember' : `Saldo akhir ${BULAN[m - 1]}`);
    th2.colSpan = 2; th2.scope = 'row';
    const fS = el('td', 'buku__rp buku__saldo');
    fS.dataset.lbl = 'Saldo';
    fS.append(el('span', 'buku__ganda', angka(saldo)));
    f2.append(th2, el('td', 'buku__rp'), el('td', 'buku__rp'), fS);
    foot.replaceChildren(f1, f2);
    const ring = $('[data-kas-ringkas]');
    ring.replaceChildren('Masuk ', el('strong', null, rp(t.masuk)), ', keluar ', el('strong', null, rp(t.keluar)));
    const boxT = $('[data-tunda]');
    boxT.hidden = tunda.length === 0 || kasKey !== '2026-12';
    $('[data-tunda-list]').replaceChildren(...tunda.map((r) => itemTransaksi(r, { tunda: true })));
    baruIds.clear();
  };
  $$('[data-kas-step]').forEach((b) => b.addEventListener('click', () => {
    const i = KAS_BULAN.indexOf(kasKey) + Number(b.dataset.kasStep);
    if (i < 0 || i >= KAS_BULAN.length) return;
    kasKey = KAS_BULAN[i];
    renderBuku();
    if (b.disabled) $(`[data-kas-step="${-Number(b.dataset.kasStep)}"]`).focus();
  }));

  /* 10. Catat transaksi */
  const dlgCt = $('#catat');
  const ctForm = $('[data-ct]');
  const ctKat = $('[data-ct-kat]');
  const ctNom = $('#ct-nominal');
  const ctNota = $('#ct-nota');
  const arah = () => $('[name="arah"]:checked', ctForm).value;
  const nominal = () => Number(ctNom.value.replace(/\D/g, '')) || 0;
  const isiKategori = () => {
    const xs = arah() === 'masuk' ? KAT_MASUK : KAT_KELUAR;
    ctKat.replaceChildren(...xs.map((k) => { const o = el('option', null, KAT[k]); o.value = k; return o; }));
  };
  const perluKetua = () => {
    if (arah() !== 'keluar') return null;
    const n = nominal();
    const g = anggaran.find((x) => x.id === $('[data-ct-keg]').value);
    if (g && g.status === 'tunggu') return `RAB ${g.judul} belum disetujui Ketua, jadi pengeluaran ini menunggu persetujuan Ketua dulu.`;
    if (g) {
      const sisa = g.rab - terpakai(g.id);
      return n > sisa ? `Melebihi sisa anggaran ${g.judul} (${rp(sisa)}), jadi perlu persetujuan Ketua.` : null;
    }
    return n > BATAS_KETUA ? `Di atas ${rp(BATAS_KETUA)} dan tidak terkait anggaran kegiatan, jadi perlu persetujuan Ketua. Saldo berubah setelah disetujui.` : null;
  };
  const cekItem = (jenis, ikon, teks) => { const p = el('p', `cek__item cek__item--${jenis}`); p.append(svgIcon(ikon), el('span', null, teks)); return p; };
  const renderCek = () => {
    const box = $('[data-ct-cek]');
    box.replaceChildren();
    const n = nominal();
    if (arah() === 'masuk') {
      box.append(cekItem('info', 'i-info', 'Iuran anggota dicatat dari menu Iuran, agar kartu iuran anggota ikut berubah.'));
      if (n) box.append(cekItem('ok', 'i-check', `Saldo kas menjadi ${rp(saldoKini() + n)}.`));
      return;
    }
    if (!n) return;
    if (n > saldoKini()) { box.append(cekItem('bahaya', 'i-alert', `Melebihi saldo kas saat ini, ${rp(saldoKini())}.`)); return; }
    const ketua = perluKetua();
    const g = anggaran.find((x) => x.id === $('[data-ct-keg]').value);
    if (ketua) box.append(cekItem('info', 'i-lock', ketua));
    else {
      if (g) box.append(cekItem('ok', 'i-check', `Masuk realisasi anggaran ${g.judul}: ${rp(terpakai(g.id) + n)} dari ${rp(g.rab)}.`));
      box.append(cekItem('ok', 'i-check', `Saldo kas menjadi ${rp(saldoKini() - n)}.`));
    }
    if (!ctNota.files.length) box.append(cekItem('warn', 'i-warn', 'Lampirkan foto nota agar bisa dipakai di laporan dan LPJ kegiatan.'));
  };
  const resetCt = () => {
    ctForm.reset();
    $('#ct-tgl').value = HARI_INI;
    isiKategori();
    $('[data-ct-nota-teks]').innerHTML = '<strong>Pilih foto</strong> atau seret ke sini. JPG, PNG, atau PDF.';
    $('.unggah', ctForm).classList.remove('is-ada');
    $$('[aria-invalid]', ctForm).forEach((x) => x.removeAttribute('aria-invalid'));
    $$('.field-error', ctForm).forEach((x) => { x.hidden = true; });
    renderCek();
  };
  const bukaCatat = (from) => {
    resetCt();
    openDialog(dlgCt, from);
    $('#ct-uraian').focus();
  };
  ctForm.addEventListener('change', (e) => {
    if (e.target.name === 'arah') isiKategori();
    if (e.target === ctNota) {
      const f = ctNota.files[0];
      const teks = $('[data-ct-nota-teks]');
      if (f) { teks.replaceChildren(el('strong', null, f.name), ' siap dilampirkan. Tekan lagi untuk mengganti.'); $('.unggah', ctForm).classList.add('is-ada'); }
    }
    renderCek();
  });
  ctNom.addEventListener('input', () => {
    const n = nominal();
    ctNom.value = n ? angka(n) : '';
    ctNom.removeAttribute('aria-invalid');
    $('#ct-nominal-err').hidden = true;
    renderCek();
  });
  $('#ct-uraian').addEventListener('input', (e) => { e.target.removeAttribute('aria-invalid'); $('#ct-uraian-err').hidden = true; });
  ctForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const ur = $('#ct-uraian');
    const n = nominal();
    let salah = null;
    if (!ur.value.trim()) { ur.setAttribute('aria-invalid', 'true'); $('#ct-uraian-err').hidden = false; salah = salah || ur; }
    const errN = $('#ct-nominal-err');
    if (!n) { $('[data-ct-nominal-err]').textContent = 'Isi nominal.'; errN.hidden = false; ctNom.setAttribute('aria-invalid', 'true'); salah = salah || ctNom; }
    else if (arah() === 'keluar' && n > saldoKini()) { $('[data-ct-nominal-err]').textContent = 'Melebihi saldo kas.'; errN.hidden = false; ctNom.setAttribute('aria-invalid', 'true'); salah = salah || ctNom; }
    if (salah) { salah.focus(); return; }
    const tgl = $('#ct-tgl').value && $('#ct-tgl').value >= '2026-12-01' && $('#ct-tgl').value <= HARI_INI ? $('#ct-tgl').value : HARI_INI;
    const keluar = arah() === 'keluar';
    const r = baris(tgl, ctKat.value, keluar ? 0 : n, keluar ? n : 0, ur.value.trim(), { nota: ctNota.files.length > 0, keg: $('[data-ct-keg]').value || undefined });
    const ketua = perluKetua();
    dlgCt.close();
    if (ketua) {
      tunda.push(r);
      renderSemua();
      toast(`Diajukan ke Ketua: ${r.uraian}, ${rp(n)}. Saldo belum berubah sampai disetujui.`);
    } else {
      const rows = kas['2026-12'];
      const idx = rows.findIndex((x) => x.tgl > tgl);
      if (idx < 0) rows.push(r); else rows.splice(idx, 0, r);
      baruIds.add(r.id);
      kasKey = '2026-12';
      renderSemua();
      toast(`Dicatat: ${r.uraian}, ${rp(n)} ${keluar ? 'keluar' : 'masuk'}. Saldo kas sekarang ${rp(saldoKini())}.`);
    }
  });

  /* Gambar ulang semua bagian yang bergantung pada data */
  const renderView = () => {
    if (viewNow === 'ringkasan') renderRingkasan();
    if (viewNow === 'iuran') renderMatriks();
    if (viewNow === 'kas') renderBuku();
  };
  const renderSemua = () => {
    renderAngkaBukti();
    renderView();
  };

  /* Klik yang didelegasikan */
  const teksPengingat = (a) => {
    const idx = bulanDengan(a, 'B');
    return `Yth. ${a.nama}, iuran MGMP Bahasa Inggris SMP Sampang untuk ${namaBulan(idx)} 2026 (${idx.length} bulan, ${rp(idx.length * tarif(a))}) belum tercatat. `
      + 'Pembayaran bisa lewat menu Iuran di mgmpbigsampang.or.id/dashboard, atau tunai kepada Bendahara saat rapat rutin. Terima kasih.';
  };
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-periksa], [data-periksa-semua], [data-tunai], [data-catat], [data-salin], [data-lihat-tunggak]');
    if (!t) return;
    if (t.dataset.periksa) bukaPeriksa(t.dataset.periksa, t);
    else if (t.hasAttribute('data-periksa-semua')) bukaPeriksa(bukti[0] && bukti[0].id, t);
    else if (t.dataset.tunai) bukaTunai(t.dataset.tunai, t);
    else if (t.hasAttribute('data-catat')) bukaCatat(t);
    else if (t.hasAttribute('data-lihat-tunggak')) { saring = 'belum'; hal = 0; pindah('iuran'); }
    else if (t.dataset.salin) {
      const a = anggota.find((x) => x.id === t.dataset.salin);
      const teks = teksPengingat(a);
      const ok = () => toast(`Teks pengingat untuk ${namaPanggil(a.nama)} disalin. Tempel di WhatsApp.`);
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(teks).then(ok, () => toast('Penyalinan diblokir di bingkai ini. Buka halaman ukuran penuh untuk mencoba.'));
      else toast('Penyalinan tidak didukung di peramban ini.');
    }
  });

  /* Mulai */
  renderAngkaBukti();
  const awal = location.hash.slice(1);
  tampilkan(NAMA_VIEW[awal] ? awal : 'ringkasan', false);
})();
