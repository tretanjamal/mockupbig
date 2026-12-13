/* Mockup Ruang Kendali (Ketua). Kerangka bersama ada di dashboard.js.
   1 data contoh · 2 alat bantu · 3 tampilan · 4 Ringkasan · 5 lembar disposisi · 6 grafik kehadiran
   7 rincian pengajuan · 8 halaman Persetujuan · 9 program kerja · 10 klik bersama */
(() => {
  'use strict';
  const { $, $$, el, svgIcon, toast, openDialog } = window.Dash;

  /* 1. Data contoh. Di situs asli diambil dari tab `pengajuan`, `program_kerja`, `presensi`, dan `kas`.
        Angka sama dengan Ruang Keuangan dan Ruang Administrasi pada hari yang sama. */
  const HARI_INI = '2026-12-11';
  const BATAS_DEKAT = '2027-01-01';   // 3 minggu dari hari ini: program yang tenggatnya sebelum ini dipantau lebih ketat
  const SALDO = 23420000;             // saldo kas hari ini (Ruang Keuangan)
  const ALOKASI = 2100000;            // RAB disetujui yang belum terpakai: Workshop Deep Learning 1.650.000 + Rapat rutin Desember 450.000
  const BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  const BLN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

  const BIDANG = {
    kurikulum: { nama: 'Kurikulum dan Pembelajaran', koord: 'Mutmainnah, S.Pd.', ikon: 'i-book' },
    kompetensi: { nama: 'Pengembangan Kompetensi Guru', koord: 'Ariza Fitriyani, S.Pd.', ikon: 'i-cap' },
    asesmen: { nama: 'Evaluasi dan Asesmen', koord: 'Siti Aisyiyah, S.Pd.', ikon: 'i-check-square' },
    literasi: { nama: 'Literasi dan Karya Inovatif', koord: 'Mardiyah, S.Pd., M.Pd.', ikon: 'i-pen' },
    teknologi: { nama: 'Teknologi dan Media Pembelajaran', koord: 'Agustin Puspita Mayasari, S.Pd.', ikon: 'i-monitor' },
    publikasi: { nama: 'Publikasi dan Dokumentasi', koord: 'Siti Nurul Azizah, S.Pd.', ikon: 'i-camera' },
    keanggotaan: { nama: 'Keanggotaan dan Pengembangan Organisasi', koord: 'Anis Nurlaili, S.Pd.', ikon: 'i-users' },
  };

  const JENIS = {
    rab: { nama: 'RAB kegiatan', ikon: 'i-calc' },
    kegiatan: { nama: 'Kegiatan baru', ikon: 'i-calendar' },
    keluar: { nama: 'Pengeluaran di atas Rp 500.000', ikon: 'i-receipt' },
  };

  /* Pengajuan yang menunggu Ketua, urut dari yang paling mendesak */
  const ajuan = [
    {
      id: 'p1', jenis: 'rab', judul: 'Speech Contest antar-SMP 2027', dari: 'Bidang Literasi dan Karya Inovatif',
      oleh: 'Mardiyah, S.Pd., M.Pd.', diajukan: '8 Des', nilai: 3200000, batas: '20 Des',
      ringkas: [['Nilai', 'rp'], ['Bendahara', 'Dana cukup', 'i-check']],
      meta: [['Kegiatan', 'Sabtu, 16 Januari 2027'], ['Tempat', 'GOR Sampang'], ['Peserta', 'Siswa SMP se-Kabupaten Sampang'], ['Sumber dana', 'Kas MGMP. Pendaftaran peserta gratis.']],
      rab: [
        ['Sewa GOR Sampang dan sound system', '1 hari', 750000],
        ['Trofi juara 1, 2, 3, dan harapan 1', '4 buah', 600000],
        ['Uang pembinaan juara 1, 2, dan 3', '3 juara', 1000000],
        ['Honor juri', '3 orang', 450000],
        ['Konsumsi panitia dan juri', '20 orang', 400000],
      ],
      cek: [
        ['ok', 'i-check', 'Diperiksa Bendahara (Helmi, S.Pd.) pada 9 Desember: dana cukup.'],
        ['warn', 'i-clock', 'Pendaftaran peserta ditutup 20 Desember. Bidang perlu kepastian dana sebelum itu untuk memesan GOR.'],
      ],
      riwayat: [['Diajukan Bidang Literasi dan Karya Inovatif', '8 Desember, 13.40'], ['Diperiksa Bendahara: dana cukup', '9 Desember, 08.15']],
      kabari: 'Bendahara dan Bidang Literasi',
      setelah: 'RAB masuk Anggaran Kegiatan di Ruang Keuangan.',
    },
    {
      id: 'p3', jenis: 'keluar', judul: 'Printer untuk sekretariat', dari: 'Bendahara, atas permintaan Sekretaris',
      oleh: 'Helmi, S.Pd.', diajukan: '10 Des', nilai: 1650000,
      ringkas: [['Nilai', 'rp'], ['Kategori', 'Operasional dan ATK']],
      meta: [['Kategori', 'Operasional dan ATK'], ['Kegiatan terkait', 'Tidak ada'], ['Diminta oleh', 'Sekretaris, Jamaluddin, M.Pd.', 'penuh']],
      teks: 'Untuk mencetak surat, notulen, dan arsip sekretariat. Selama ini dicetak di tempat fotokopi.',
      lampiran: 'Penawaran harga dari toko, 1 halaman',
      cek: [
        ['info', 'i-info', 'Di atas Rp 500.000 dan tidak terkait anggaran kegiatan, jadi perlu persetujuan Ketua.'],
        ['ok', 'i-check', 'Saldo kas cukup. Belum dicatat di buku kas sampai disetujui.'],
      ],
      riwayat: [['Diminta Sekretaris', '9 Desember'], ['Diajukan Bendahara dengan penawaran harga', '10 Desember, 09.30']],
      kabari: 'Bendahara dan Sekretaris',
      setelah: 'Bendahara mencatatnya di buku kas.',
    },
    {
      id: 'p2', jenis: 'kegiatan', judul: 'Bimtek Asesmen Diagnostik', dari: 'Bidang Evaluasi dan Asesmen',
      oleh: 'Siti Aisyiyah, S.Pd.', diajukan: '10 Des',
      ringkas: [['Tanggal usulan', 'Sabtu, 30 Jan 2027'], ['Jam pelatihan', '4 JP']],
      meta: [['Tanggal usulan', 'Sabtu, 30 Januari 2027'], ['Waktu', '08.00 sampai 12.00'], ['Tempat', 'SMPN 2 Sampang, menunggu konfirmasi sekolah', 'penuh'], ['Peserta', '40 guru'], ['Sertifikat', 'Opsi 3, Ketua dan Sekretaris']],
      teks: 'Lanjutan Workshop Asesmen Formatif. Biaya diajukan terpisah sebagai RAB setelah kegiatan disetujui.',
      cek: [
        ['ok', 'i-check', 'Tanggal aman: bukan hari libur nasional dan tidak bentrok dengan kegiatan lain.'],
        ['info', 'i-info', 'Sertifikat memakai opsi 3 karena izin Dinas untuk opsi 1 belum ada.'],
      ],
      riwayat: [['Diusulkan Bidang Evaluasi dan Asesmen', '10 Desember, 14.05']],
      kabari: 'Sekretaris dan Bidang Evaluasi dan Asesmen',
      setelah: 'Sekretaris bisa menjadwalkannya di kalender kegiatan.',
    },
  ];
  ajuan.forEach((p) => { p.status = 'tunggu'; });

  /* Keputusan sebelumnya (hanya dibaca) */
  const lalu = [
    { id: 'h1', jenis: 'kegiatan', judul: 'Lomba Story Telling antar-SMP', dari: 'Bidang Literasi dan Karya Inovatif', oleh: 'Mardiyah, S.Pd., M.Pd.', diajukan: '8 Des', status: 'setuju', waktu: '9 Desember, 15.20', kabari: 'Sekretaris dan Bidang Literasi', ringkas: [['Tanggal usulan', 'Sabtu, 6 Feb 2027']] },
    { id: 'h2', jenis: 'rab', judul: 'Rapat rutin Desember', dari: 'Sekretaris', oleh: 'Jamaluddin, M.Pd.', diajukan: '3 Des', nilai: 450000, status: 'setuju', waktu: '5 Desember, 10.02', kabari: 'Bendahara dan Sekretaris', ringkas: [['Nilai', 'rp']] },
    { id: 'h3', jenis: 'rab', judul: 'Workshop Deep Learning untuk Guru Bahasa Inggris', dari: 'Bidang Pengembangan Kompetensi Guru', oleh: 'Ariza Fitriyani, S.Pd.', diajukan: '30 Nov', nilai: 1800000, status: 'setuju', waktu: '2 Desember, 19.45', kabari: 'Bendahara dan Bidang Kompetensi Guru', ringkas: [['Nilai', 'rp']] },
    { id: 'h4', jenis: 'rab', judul: 'Studi banding ke MGMP kabupaten lain', dari: 'Bidang Keanggotaan dan Pengembangan Organisasi', oleh: 'Anis Nurlaili, S.Pd.', diajukan: '27 Nov', nilai: 4500000, status: 'tolak', waktu: '1 Desember, 20.10', alasan: 'Dana belum cukup tahun ini. Ajukan lagi untuk semester genap, dengan kontribusi peserta sebagai sumber dana tambahan.', ringkas: [['Nilai', 'rp']] },
  ];

  /* Program kerja 2026: n nama, s keterangan, t tenggat, p progres %, b jumlah bukti */
  const PROKER = {
    kurikulum: [
      { n: 'Lokakarya modul ajar kelas 8', t: '2026-08-15', p: 100, b: 4 },
      { n: 'Modul ajar bersama kelas 7 semester ganjil', t: '2026-09-30', p: 100, b: 3 },
      { n: 'Kurasi bank materi semester ganjil', t: '2026-10-31', p: 100, b: 2 },
      { n: 'Pemetaan materi Fase D', s: 'Kelas 7 sampai 9, acuan bersama anggota', t: '2026-12-31', p: 80, b: 2 },
      { n: 'Praktik baik pembelajaran', s: 'Bersama Bidang Literasi dan Karya Inovatif', t: '2026-12-31', p: 75, b: 1 },
    ],
    kompetensi: [
      { n: 'Survei kebutuhan pelatihan 2026', t: '2026-03-31', p: 100, b: 1 },
      { n: 'IHT Kurikulum Merdeka untuk guru baru', t: '2026-07-18', p: 100, b: 4 },
      { n: 'Info pelatihan dan beasiswa dari pihak lain', t: '2026-12-31', p: 85, b: 12 },
      { n: 'Workshop Deep Learning untuk Guru Bahasa Inggris', s: '37 dari 60 kursi terisi, 4 JP', t: '2026-12-14', p: 70, b: 2 },
      { n: 'Rekap JP anggota 2026', t: '2026-12-31', p: 75, b: 1 },
    ],
    asesmen: [
      { n: 'Kisi-kisi dan contoh soal sumatif semester ganjil', t: '2026-11-15', p: 100, b: 3 },
      { n: 'Workshop Asesmen Formatif', s: '38 guru hadir, 4 JP', t: '2026-11-21', p: 100, b: 5 },
      { n: 'Bank soal sumatif semester ganjil', t: '2026-11-30', p: 100, b: 2 },
      { n: 'Survei evaluasi kegiatan', s: 'Formulir belum dibuat, jadi hasil Workshop Asesmen Formatif belum ada.', penting: true, t: '2026-11-30', p: 40, b: 0 },
      { n: 'Rekap capaian program semua bidang', s: 'Bahan rapat evaluasi akhir tahun', t: '2026-12-31', p: 30, b: 0 },
    ],
    literasi: [
      { n: 'Lomba menulis guru, Hari Guru Nasional', t: '2026-11-25', p: 100, b: 3 },
      { n: 'English Corner: Word of the Day', s: 'Satu kata tiap hari sekolah', t: '2026-12-31', p: 90, b: 6 },
      { n: 'Kurasi karya dan praktik baik', t: '2026-12-31', p: 80, b: 4 },
      { n: 'Persiapan Speech Contest antar-SMP 2027', s: 'rab-p1', t: '2026-12-20', p: 45, b: 1 },
      { n: 'Donasi buku cerita untuk perpustakaan sekolah', s: 'Masih rencana kegiatan, tanggal belum pasti', t: '2026-12-23', p: 20, b: 0 },
    ],
    teknologi: [
      { n: 'Pelatihan Canva untuk media ajar', t: '2026-08-22', p: 100, b: 3 },
      { n: 'Kurasi media pembelajaran', t: '2026-12-31', p: 85, b: 3 },
      { n: 'Tutorial teknologi untuk kelas', s: '5 dari 6 video selesai', t: '2026-12-31', p: 83, b: 5 },
      { n: 'Pusat bantuan website', s: 'Siap sebelum website diluncurkan', t: '2027-02-28', p: 40, b: 1 },
    ],
    publikasi: [
      { n: 'Akun media sosial MGMP', t: '2026-02-28', p: 100, b: 2 },
      { n: 'Checklist dokumentasi tiap kegiatan', t: '2026-06-30', p: 100, b: 1 },
      { n: 'Berita untuk tiap kegiatan', s: '17 dari 18 kegiatan sudah diberitakan', t: '2026-12-31', p: 94, b: 17 },
      { n: 'Galeri kegiatan 2026', t: '2026-12-31', p: 85, b: 16 },
    ],
    keanggotaan: [
      { n: 'Pendataan ulang anggota 2026', t: '2026-03-31', p: 100, b: 2 },
      { n: 'Sapa anggota yang absen 3 kegiatan berturut-turut', t: '2026-12-31', p: 75, b: 3 },
      { n: 'Survei kepuasan anggota', t: '2027-01-15', p: 30, b: 0 },
      { n: 'Pedoman organisasi', s: 'Bersama Sekretaris', t: '2027-02-28', p: 50, b: 1 },
    ],
  };

  /* Kehadiran 3 kegiatan terakhir per kecamatan: [kecamatan, jumlah anggota, jumlah kehadiran].
     Anggota per kecamatan sama dengan grafik di Beranda. */
  const KEGIATAN_HADIR = 3;
  const KEC_HADIR = [
    ['Sampang', 22, 37], ['Camplong', 11, 17], ['Torjun', 9, 12], ['Omben', 10, 11], ['Jrengik', 7, 7],
    ['Pangarengan', 6, 6], ['Kedungdung', 9, 8], ['Tambelangan', 7, 6], ['Sreseh', 7, 4], ['Karang Penang', 9, 5],
    ['Ketapang', 9, 4], ['Robatal', 8, 3], ['Banyuates', 6, 2], ['Sokobanah', 6, 2],
  ];
  const SKALA = 60;

  const AGENDA = [
    { tgl: '2026-12-11', judul: 'Rapat pengurus Desember', jam: '09.00 sampai 11.30', tempat: 'SMPN 1 Sampang', live: 'Sedang berlangsung. 6 dari 10 pengurus sudah presensi.' },
    { tgl: '2026-12-14', judul: 'Workshop Deep Learning untuk Guru Bahasa Inggris', jam: '08.00 sampai 12.00', tempat: 'SMPN 1 Sampang', ket: '37 dari 60 kursi terisi' },
    { tgl: '2026-12-20', judul: 'Batas pendaftaran Speech Contest antar-SMP 2027', tempat: 'Daring' },
    { tgl: '2026-12-21', judul: 'Rapat rutin Desember', jam: '08.00 sampai 11.00', tempat: 'SMPN 1 Torjun' },
    { tgl: '2026-12-23', judul: 'Donasi buku cerita bahasa Inggris untuk perpustakaan sekolah', rencana: true },
  ];
  const BERITA = [
    { tgl: '9 Desember', judul: 'Pendaftaran Speech Contest antar-SMP 2027 dibuka sampai 20 Desember', oleh: 'Bidang Literasi dan Karya Inovatif' },
    { tgl: '4 Desember', judul: 'Kisi-kisi dan contoh soal sumatif semester ganjil sudah bisa diunduh anggota', oleh: 'Bidang Evaluasi dan Asesmen' },
  ];

  /* 2. Alat bantu */
  const rp = (n) => 'Rp ' + n.toLocaleString('id-ID');
  const angka = (n) => n.toLocaleString('id-ID');
  const jt = (n) => (n / 1e6).toLocaleString('id-ID', { maximumFractionDigits: 2 });
  const tglObj = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const tglPendek = (s) => { const d = tglObj(s); return `${d.getDate()} ${BLN[d.getMonth()]}${d.getFullYear() !== 2026 ? ' ' + d.getFullYear() : ''}`; };
  const selisihHari = (a, b) => Math.round((tglObj(b) - tglObj(a)) / 864e5);
  const tombol = (cls, teks, ikon, srTambah) => {
    const b = el('button', cls);
    b.type = 'button';
    if (ikon) b.append(svgIcon(ikon));
    b.append(el('span', null, teks));
    if (srTambah) b.append(el('span', 'sr-only', srTambah));
    return b;
  };
  let menit = 24;   // jam tiruan: keputusan pertama tercatat pukul 10.24
  const waktuKini = () => `11 Desember, 10.${String(Math.min(menit++, 59)).padStart(2, '0')}`;
  const cari = (id) => ajuan.find((p) => p.id === id) || lalu.find((p) => p.id === id);
  const tunggu = () => ajuan.filter((p) => p.status === 'tunggu');
  const baruIds = new Set();      // diputuskan barusan: segel diberi gerak cap
  const tetapTampil = new Set();  // diputuskan di tab Menunggu: tetap terlihat sampai tab berganti

  const saldoKini = (kecuali) => SALDO - ajuan.filter((p) => p !== kecuali && p.jenis === 'keluar' && p.status === 'setuju').reduce((t, p) => t + p.nilai, 0);
  const alokasiKini = (kecuali) => ALOKASI + ajuan.filter((p) => p !== kecuali && p.jenis === 'rab' && p.status === 'setuju').reduce((t, p) => t + p.nilai, 0);

  const statusProg = (g) => {
    if (g.p >= 100) return 'selesai';
    if (g.t < HARI_INI) return 'terlambat';
    if (g.t <= BATAS_DEKAT && g.p < 70) return 'perhatian';
    return 'jalan';
  };
  const ST = {
    selesai: { nama: 'Selesai', ikon: 'i-check' },
    jalan: { nama: 'Berjalan', ikon: 'i-clock' },
    sesuai: { nama: 'Sesuai jadwal', ikon: 'i-check' },
    perhatian: { nama: 'Perlu perhatian', ikon: 'i-alert' },
    terlambat: { nama: 'Terlambat', ikon: 'i-warn' },
  };
  const stTag = (kode) => {
    const s = el('span', `st st--${kode}`);
    s.append(svgIcon(ST[kode].ikon), el('span', null, ST[kode].nama));
    return s;
  };
  const ringkasBidang = (id) => {
    const ps = PROKER[id];
    const st = ps.map(statusProg);
    const status = st.includes('terlambat') ? 'terlambat' : st.includes('perhatian') ? 'perhatian' : 'sesuai';
    return {
      id, status,
      rata: Math.round(ps.reduce((t, g) => t + g.p, 0) / ps.length),
      jumlah: ps.length,
      selesai: st.filter((x) => x === 'selesai').length,
    };
  };
  const semuaBidang = () => Object.keys(BIDANG).map(ringkasBidang);

  /* 3. Tampilan: #ringkasan (bawaan), #persetujuan, #proker */
  const NAMA_VIEW = { ringkasan: 'Ringkasan', persetujuan: 'Persetujuan', proker: 'Program kerja' };
  const JUDUL_VIEW = { ringkasan: '#sapa', persetujuan: '#ps-h', proker: '#pr-h' };
  let viewNow = 'ringkasan';
  const tampilkan = (nama, fokus) => {
    if (viewNow !== nama) tetapTampil.clear();
    viewNow = nama;
    $$('[data-view]').forEach((v) => { v.hidden = v.dataset.view !== nama; });
    $$('[data-view-link]').forEach((a) => {
      if (a.dataset.viewLink === nama) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    document.title = `${NAMA_VIEW[nama]}: Ruang Kendali, MGMP Bahasa Inggris SMP Kabupaten Sampang`;
    renderSemua();
    if (fokus) {
      window.scrollTo(0, 0);
      $(JUDUL_VIEW[nama]).focus({ preventScroll: true });
    }
  };
  const pindah = (nama) => {
    if (viewNow === nama) { renderSemua(); return; }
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
    const t = viewNow === 'ringkasan' ? $('#meja-h') : $(JUDUL_VIEW[viewNow]);
    if (!t) return;
    if (!t.hasAttribute('tabindex')) t.setAttribute('tabindex', '-1');
    t.focus();
  };

  /* 4. Ringkasan */
  const renderAngka = () => {
    const n = tunggu().length;
    $$('[data-count-setuju]').forEach((c) => {
      c.hidden = n === 0;
      c.firstElementChild.textContent = n;
      c.lastElementChild.textContent = `, ${n} menunggu keputusan`;
    });
    $$('[data-nav-n]').forEach((c) => { c.hidden = n === 0; c.textContent = n; });
    $$('[data-nav-n-sr]').forEach((c) => { c.textContent = n ? `, ${n} menunggu keputusan` : ''; });
    const pill = $('[data-meja-pill]');
    pill.textContent = n ? `${n} menunggu` : 'Selesai';
    pill.classList.toggle('is-tunggu', n === 0);
    $('[data-org-saldo]').textContent = jt(saldoKini());
    $('[data-org-alokasi]').textContent = `Rp ${jt(alokasiKini())} jt sudah dialokasikan ke RAB`;
  };

  const renderDigest = () => {
    const d = $('[data-digest]');
    d.replaceChildren();
    const n = tunggu().length;
    const p1 = cari('p1');
    if (n) {
      const a = el('a', null, `${n} pengajuan`);
      a.href = '#persetujuan';
      d.append(a, ' menunggu keputusan');
      d.append(p1.status === 'tunggu' && n > 1 ? ', satu di antaranya sebaiknya diputuskan sebelum 20 Desember.' : p1.status === 'tunggu' ? ', sebaiknya sebelum 20 Desember.' : '.');
    } else {
      d.append('Semua pengajuan sudah diputuskan.');
    }
    const telat = semuaBidang().filter((b) => b.status === 'terlambat');
    if (telat.length) {
      d.append(' Program kerja ');
      telat.forEach((b, i) => {
        if (i) d.append(i === telat.length - 1 ? ' dan ' : ', ');
        const a = el('a', null, `Bidang ${BIDANG[b.id].nama}`);
        a.href = '#proker';
        a.dataset.bidang = b.id;
        d.append(a);
      });
      d.append(' ada yang lewat tenggat.');
    }
  };

  const renderBidangRingkas = () => {
    const ul = $('[data-bidang-ringkas]');
    ul.replaceChildren(...semuaBidang().map((b) => {
      const li = el('li');
      const a = el('a');
      a.href = '#proker';
      a.dataset.bidang = b.id;
      const ic = el('span', 'bd-ic');
      ic.append(svgIcon(BIDANG[b.id].ikon));
      const bar = el('span', 'bd-bar');
      bar.style.setProperty('--p', b.rata);
      bar.setAttribute('aria-hidden', 'true');
      bar.append(el('span'));
      a.append(ic, el('span', 'bd-nama', BIDANG[b.id].nama), bar, el('span', 'bd-pct', `${b.rata}%`), stTag(b.status));
      a.setAttribute('aria-label', `${BIDANG[b.id].nama}: progres ${b.rata}%, ${ST[b.status].nama}. Buka rincian program.`);
      li.append(a);
      return li;
    }));
  };

  const renderAgenda = () => {
    $('[data-agenda]').replaceChildren(...AGENDA.map((g) => {
      const d = tglObj(g.tgl);
      const li = el('li', g.tgl === HARI_INI ? 'is-kini' : '');
      const box = el('span', 'ag-tgl');
      box.setAttribute('aria-hidden', 'true');
      box.append(el('b', null, d.getDate()), el('span', null, HARI[d.getDay()].slice(0, 3)));
      const isi = el('div');
      isi.append(el('span', 'sr-only', `${g.tgl === HARI_INI ? 'Hari ini, ' : ''}${HARI[d.getDay()]}, ${d.getDate()} ${BULAN[d.getMonth()]}: `));
      isi.append(el('p', 'ag-judul', g.judul));
      const sub = el('p', 'ag-sub');
      if (g.jam) { const s = el('span'); s.append(svgIcon('i-clock'), g.jam); sub.append(s); }
      if (g.tempat) { const s = el('span'); s.append(svgIcon('i-map-pin'), g.tempat); sub.append(s); }
      if (g.ket) sub.append(el('span', null, g.ket));
      if (sub.childNodes.length) isi.append(sub);
      if (g.live) isi.append(el('p', 'ag-live', g.live));
      if (g.rencana) { const t = el('p', 'ag-tag'); t.append(el('span', 'tag tag--rencana', 'Rencana kegiatan')); isi.append(t); }
      li.append(box, isi);
      return li;
    }));
  };

  const renderBerita = () => {
    $('[data-berita]').replaceChildren(...BERITA.map((b) => {
      const li = el('li');
      const h = el('p', 'br-judul');
      const a = el('a', null, b.judul);
      a.href = 'beranda.html';
      h.append(a);
      li.append(h, el('p', 'br-sub', `${b.tgl}, ${b.oleh}`));
      return li;
    }));
  };

  /* 5. Lembar disposisi */
  const slipEl = (p, opsi = {}) => {
    const li = el('li', `slip${p.status === 'setuju' ? ' is-setuju' : p.status === 'tolak' ? ' is-tolak' : ''}${baruIds.has(p.id) ? ' is-baru' : ''}`);
    li.dataset.slip = p.id;
    const badan = el('div', 'slip__badan');
    const atas = el('div', 'slip__atas');
    const jenis = el('span', 'slip__jenis');
    jenis.append(svgIcon(JENIS[p.jenis].ikon), el('span', null, JENIS[p.jenis].nama));
    atas.append(jenis);
    if (p.batas && p.status === 'tunggu') {
      const t = el('span', 'tag tag--warn');
      t.append(svgIcon('i-clock'), el('span', null, `Putuskan sebelum ${p.batas}`));
      atas.append(t);
    }
    badan.append(atas, el('h3', 'slip__judul', p.judul), el('p', 'slip__dari', `${p.dari}. Diajukan ${p.oleh}, ${p.diajukan}.`));
    const dl = el('dl', 'slip__isi');
    p.ringkas.forEach(([k, v, ikon]) => {
      const div = el('div');
      const dd = el('dd');
      if (ikon) dd.append(svgIcon(ikon));
      dd.append(v === 'rp' ? rp(p.nilai) : v);
      div.append(el('dt', null, k), dd);
      dl.append(div);
    });
    badan.append(dl);

    const putus = el('div', 'slip__putus');
    if (p.status === 'tunggu') {
      putus.append(el('span', 'slip__label', 'Keputusan Ketua'));
      const tolak = tombol('btn btn--ghost btn--s', 'Tolak', null, `: ${p.judul}`);
      tolak.dataset.tolak = p.id;
      const rinci = tombol('btn btn--secondary btn--s', 'Rincian', null, `: ${p.judul}`);
      rinci.dataset.rinci = p.id;
      const setuju = tombol('btn btn--primary btn--s', 'Setujui', 'i-check', `: ${p.judul}`);
      setuju.dataset.setuju = p.id;
      putus.append(tolak, rinci, setuju);
    } else {
      const segel = el('span', `segel${p.status === 'tolak' ? ' segel--tolak' : ''}`);
      segel.setAttribute('aria-hidden', 'true');
      segel.append(svgIcon(p.status === 'tolak' ? 'i-x' : 'i-check'));
      const hasil = el('p', 'slip__hasil');
      hasil.tabIndex = -1;
      hasil.dataset.hasil = p.id;
      if (p.status === 'setuju') {
        hasil.append(el('strong', null, 'Disetujui Ketua'), `${p.waktu}. ${p.kabari} sudah diberi tahu.`);
      } else {
        hasil.append(el('strong', null, 'Ditolak'), `${p.waktu}. Alasan: ${p.alasan}`);
      }
      putus.append(segel, hasil);
      if (p.sesi && !opsi.tanpaUrung) {
        const u = tombol('link-btn', 'Urungkan', 'i-undo', ` keputusan: ${p.judul}`);
        u.dataset.urung = p.id;
        putus.append(u);
      }
    }
    li.append(badan, putus);
    return li;
  };
  const renderMeja = () => {
    $('[data-slips-ringkas]').replaceChildren(...ajuan.map((p) => slipEl(p)));
  };

  const putuskan = (p, status, alasan) => {
    p.status = status;
    p.alasan = alasan || '';
    p.waktu = waktuKini();
    p.sesi = true;
    baruIds.add(p.id);
    tetapTampil.add(p.id);
    renderSemua();
    baruIds.delete(p.id);
    if (status === 'setuju') toast(`Disetujui: ${p.judul}${p.nilai ? ', ' + rp(p.nilai) : ''}. ${p.setelah}`);
    else toast(`Ditolak: ${p.judul}. Alasan Anda dikirim ke ${p.oleh}${p.oleh.endsWith('.') ? '' : '.'}`);
  };
  const fokusHasil = (id) => {
    const h = $(`[data-view="${viewNow}"] [data-hasil="${id}"]`);
    if (h) h.focus(); else fokusCadangan();
  };
  const urungkan = (p) => {
    p.status = 'tunggu';
    p.alasan = '';
    p.waktu = '';
    p.sesi = false;
    renderSemua();
    const b = $(`[data-view="${viewNow}"] [data-slip="${p.id}"] [data-setuju]`);
    if (b) b.focus(); else fokusCadangan();
    toast(`Keputusan dibatalkan. ${p.judul} kembali menunggu keputusan.`);
  };

  /* 6. Grafik kehadiran per kecamatan */
  const dataHadir = KEC_HADIR.map(([k, n, h]) => ({ k, n, h, v: (h / (n * KEGIATAN_HADIR)) * 100 })).sort((a, b) => b.v - a.v);
  const RATA = (dataHadir.reduce((t, d) => t + d.h, 0) / (dataHadir.reduce((t, d) => t + d.n, 0) * KEGIATAN_HADIR)) * 100;
  const plot = $('[data-hadir-plot]');
  const tip = $('[data-hadir-tip]');
  let aktifHadir = 0;
  const tampilTip = (i) => {
    const rows = $$('.hb', plot);
    rows.forEach((r, j) => r.classList.toggle('is-aktif', j === i));
    const r = rows[i];
    const d = dataHadir[i];
    tip.replaceChildren(el('strong', null, `${d.k}, ${Math.round(d.v)}%`), el('span', null, `${d.h} kehadiran dari ${d.n} anggota dalam ${KEGIATAN_HADIR} kegiatan. Rata-rata ${Math.round(d.h / KEGIATAN_HADIR)} orang hadir tiap kegiatan.`));
    tip.hidden = false;
    const isi = $('.hb__isi', r).getBoundingClientRect();
    const baris = r.getBoundingClientRect();
    const box = plot.getBoundingClientRect();
    const lebar = tip.offsetWidth;
    const kiri = Math.max(0, Math.min(isi.right - box.left - 24, box.width - lebar));
    tip.style.left = `${kiri}px`;
    const bawah = baris.bottom - box.top + 4;
    tip.style.top = `${bawah + tip.offsetHeight > box.height ? baris.top - box.top - tip.offsetHeight - 4 : bawah}px`;
  };
  const sembunyiTip = () => {
    tip.hidden = true;
    $$('.hb', plot).forEach((r) => r.classList.remove('is-aktif'));
  };
  const renderHadir = () => {
    $$('.hadir__skala, .hadir__baris', plot).forEach((x) => x.remove());
    const skala = el('div', 'hadir__skala');
    skala.setAttribute('aria-hidden', 'true');
    [0, 20, 40, 60].forEach((v) => {
      const g = el('span', 'gl');
      g.style.setProperty('--x', (v / SKALA) * 100);
      g.append(el('i', null, `${v}%`));
      skala.append(g);
    });
    const rata = el('span', 'rata');
    rata.style.setProperty('--x', (RATA / SKALA) * 100);
    rata.append(el('i', null, `Rata-rata ${Math.round(RATA)}%`));
    skala.append(rata);
    const ol = el('ol', 'hadir__baris');
    ol.setAttribute('aria-label', `Kehadiran per kecamatan. Rata-rata semua kecamatan ${Math.round(RATA)}%.`);
    dataHadir.forEach((d, i) => {
      const li = el('li', 'hb');
      li.tabIndex = i === aktifHadir ? 0 : -1;
      li.setAttribute('aria-label', `${d.k}: ${Math.round(d.v)}% kehadiran, ${d.h} kehadiran dari ${d.n} anggota dalam ${KEGIATAN_HADIR} kegiatan`);
      const trek = el('span', 'hb__trek');
      const isi = el('span', 'hb__isi');
      isi.style.setProperty('--v', d.v);
      trek.append(isi);
      const nama = el('span', 'hb__nama', d.k);
      const nilai = el('span', 'hb__nilai', `${Math.round(d.v)}%`);
      [nama, trek, nilai].forEach((x) => x.setAttribute('aria-hidden', 'true'));
      li.append(nama, trek, nilai);
      li.addEventListener('mouseenter', () => tampilTip(i));
      li.addEventListener('focus', () => { aktifHadir = i; tampilTip(i); });
      li.addEventListener('blur', sembunyiTip);
      ol.append(li);
    });
    ol.addEventListener('mouseleave', () => { if (!ol.contains(document.activeElement)) sembunyiTip(); });
    ol.addEventListener('keydown', (e) => {
      const maks = dataHadir.length - 1;
      let j = aktifHadir;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') j = Math.min(maks, j + 1);
      else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') j = Math.max(0, j - 1);
      else if (e.key === 'Home') j = 0;
      else if (e.key === 'End') j = maks;
      else if (e.key === 'Escape') { sembunyiTip(); return; }
      else return;
      e.preventDefault();
      const rows = $$('.hb', ol);
      rows[aktifHadir].tabIndex = -1;
      aktifHadir = j;
      rows[j].tabIndex = 0;
      rows[j].focus();
    });
    plot.prepend(skala, ol);
    $('[data-hadir-tbody]').replaceChildren(...dataHadir.map((d) => {
      const tr = el('tr');
      const th = el('th', null, d.k);
      th.scope = 'row';
      tr.append(th, el('td', null, d.n), el('td', null, `${d.h} dari ${d.n * KEGIATAN_HADIR}`), el('td', null, `${Math.round(d.v)}%`));
      return tr;
    }));
  };
  const btnTabel = $('[data-hadir-tabel-btn]');
  btnTabel.addEventListener('click', () => {
    const buka = btnTabel.getAttribute('aria-expanded') !== 'true';
    btnTabel.setAttribute('aria-expanded', String(buka));
    $('#hadir-tabel').hidden = !buka;
    $('span', btnTabel).textContent = buka ? 'Sembunyikan tabel' : 'Lihat sebagai tabel';
  });

  /* 7. Rincian pengajuan */
  const dlg = $('#rinci');
  let rinciNow = null;
  const modeTolak = (on) => {
    $('[data-r-tolak]').hidden = !on;
    $('[data-r-biasa]').hidden = on;
    $('[data-r-mode-tolak]').hidden = !on;
    $('#r-err').hidden = true;
    $('#r-alasan').removeAttribute('aria-invalid');
    if (on) $('#r-alasan').focus();
  };
  const isiRinci = (p) => {
    $('[data-r-jenis]').replaceChildren(svgIcon(JENIS[p.jenis].ikon), el('span', null, JENIS[p.jenis].nama));
    $('[data-r-judul]').textContent = p.judul;
    $('[data-r-dari]').textContent = `${p.dari}. Diajukan ${p.oleh}, ${p.diajukan}.`;

    const meta = $('[data-r-meta]');
    meta.replaceChildren();
    const rows = p.nilai ? [['Nilai', rp(p.nilai)], ...p.meta] : p.meta;
    rows.forEach(([k, v, lebar]) => {
      const div = el('div', lebar ? 'rc-penuh' : '');
      div.append(el('dt', null, k), el('dd', null, v));
      meta.append(div);
    });

    const isi = $('[data-r-isi]');
    isi.replaceChildren();
    if (p.rab) {
      const blok = el('section', 'rc-blok');
      blok.append(el('h4', null, 'Rincian anggaran'));
      const t = el('table', 'kd-table rab');
      t.append(el('caption', 'sr-only', `Rincian anggaran ${p.judul}`));
      const th = el('thead');
      const trh = el('tr');
      ['Uraian', 'Volume', 'Jumlah'].forEach((h) => { const c = el('th', null, h); c.scope = 'col'; trh.append(c); });
      th.append(trh);
      const tb = el('tbody');
      p.rab.forEach(([u, vol, n]) => {
        const tr = el('tr');
        tr.append(el('td', null, u), el('td', null, vol), el('td', null, angka(n)));
        tb.append(tr);
      });
      const tf = el('tfoot');
      const trf = el('tr');
      const thf = el('th', null, 'Jumlah');
      thf.scope = 'row';
      thf.colSpan = 2;
      const tdf = el('td');
      tdf.append(el('span', 'ganda', angka(p.rab.reduce((x, r) => x + r[2], 0))));
      trf.append(thf, tdf);
      tf.append(trf);
      t.append(th, tb, tf);
      blok.append(t);
      isi.append(blok);
    }
    if (p.teks || p.lampiran) {
      const blok = el('section', 'rc-blok');
      blok.append(el('h4', null, 'Keterangan'));
      if (p.teks) blok.append(el('p', 'rc-teks', p.teks));
      if (p.lampiran) { const l = el('p', 'rc-lampir'); l.append(svgIcon('i-clip'), p.lampiran); blok.append(l); }
      isi.append(blok);
    }

    /* Dampak ke kas: saldo bebas = saldo − RAB lain yang sudah disetujui */
    const kasBlok = $('[data-r-kas-blok]');
    kasBlok.hidden = !p.nilai;
    if (p.nilai) {
      const saldo = saldoKini(p);
      const alok = alokasiKini(p);
      const bebas = saldo - alok;
      const sisa = bebas - p.nilai;
      const baris = (dt, nilai, op, cls) => {
        const d = el('div', cls || '');
        const dd = el('dd');
        if (op) dd.append(el('span', 'op', op));
        dd.append(angka(nilai));
        d.append(el('dt', null, dt), dd);
        return d;
      };
      const akhir = el('div', 'is-akhir');
      const ddA = el('dd');
      ddA.append(el('span', 'ganda', angka(sisa)));
      akhir.append(el('dt', null, 'Sisa saldo bebas'), ddA);
      $('[data-r-kas]').replaceChildren(
        baris('Saldo kas hari ini', saldo),
        baris('Sudah dialokasikan ke RAB lain', alok, '−', 'is-sub'),
        baris('Saldo bebas', bebas),
        baris(p.jenis === 'rab' ? 'RAB ini' : 'Pengeluaran ini', p.nilai, '−', 'is-sub'),
        akhir,
      );
      const lain = ajuan.filter((x) => x !== p && x.status === 'tunggu' && x.nilai);
      const cat = $('[data-r-kas-catatan]');
      if (lain.length) {
        const total = lain.reduce((t, x) => t + x.nilai, 0);
        cat.textContent = `Masih menunggu juga: ${lain.map((x) => `${x.judul}, ${rp(x.nilai)}`).join('; ')}. Bila semuanya disetujui, saldo bebas tinggal ${rp(sisa - total)}.`;
        cat.hidden = false;
      } else cat.hidden = true;
    }

    $('[data-r-cek]').replaceChildren(...p.cek.map(([jenis, ikon, teks]) => {
      const d = el('p', `cek__item cek__item--${jenis}`);
      d.append(svgIcon(ikon), el('span', null, teks));
      return d;
    }));

    const rw = [...p.riwayat];
    if (p.status === 'tunggu') rw.push(['Menunggu keputusan Ketua', 'Sekarang', true]);
    else rw.push([p.status === 'setuju' ? 'Disetujui Ketua' : 'Ditolak Ketua', p.waktu, true]);
    $('[data-r-riwayat]').replaceChildren(...rw.map(([a, b, kini]) => {
      const li = el('li', kini ? 'is-kini' : '');
      li.append(el('strong', null, a), el('span', null, b));
      return li;
    }));

    const hasil = $('[data-r-hasil]');
    hasil.hidden = p.status === 'tunggu';
    hasil.classList.toggle('is-tolak', p.status === 'tolak');
    if (p.status !== 'tunggu') {
      const segel = el('span', `segel${p.status === 'tolak' ? ' segel--tolak' : ''}`);
      segel.setAttribute('aria-hidden', 'true');
      segel.append(svgIcon(p.status === 'tolak' ? 'i-x' : 'i-check'));
      hasil.replaceChildren(segel, el('span', null, p.status === 'setuju' ? `Disetujui Ketua, ${p.waktu}.` : `Ditolak, ${p.waktu}. Alasan: ${p.alasan}`));
    }
    $('[data-r-sudah]').hidden = p.status === 'tunggu';
    $('[data-r-biasa]').hidden = p.status !== 'tunggu';
    $('[data-r-mode-tolak]').hidden = true;
    $('[data-r-tolak]').hidden = true;
    $('#r-alasan').value = '';
  };
  const bukaRinci = (id, from, tolak) => {
    const p = cari(id);
    if (!p || !p.cek) return;
    rinciNow = p;
    isiRinci(p);
    openDialog(dlg, from);
    $('.drawer__body', dlg).scrollTop = 0;
    if (tolak && p.status === 'tunggu') modeTolak(true);
    else $('#r-judul').focus();
  };
  $('[data-r-tolak-btn]').addEventListener('click', () => modeTolak(true));
  $('[data-r-batal]').addEventListener('click', () => { modeTolak(false); $('[data-r-tolak-btn]').focus(); });
  $('#r-alasan').addEventListener('input', () => { $('#r-err').hidden = true; $('#r-alasan').removeAttribute('aria-invalid'); });
  const tutupLalu = (p) => {
    dlg.close();
    setTimeout(() => fokusHasil(p.id), 0);
  };
  $('[data-r-setuju]').addEventListener('click', () => {
    const p = rinciNow;
    putuskan(p, 'setuju');
    tutupLalu(p);
  });
  $('[data-r-kirim]').addEventListener('click', () => {
    const p = rinciNow;
    const alasan = $('#r-alasan').value.trim();
    if (!alasan) {
      $('#r-err').hidden = false;
      $('#r-alasan').setAttribute('aria-invalid', 'true');
      $('#r-alasan').focus();
      return;
    }
    putuskan(p, 'tolak', alasan);
    tutupLalu(p);
  });
  dlg.addEventListener('close', () => { setTimeout(fokusCadangan, 0); });

  /* 8. Halaman Persetujuan */
  let psSaring = 'tunggu';
  const renderPersetujuan = () => {
    const nT = tunggu().length;
    const putusSesi = ajuan.filter((p) => p.status !== 'tunggu');
    $('[data-ps-n="tunggu"]').textContent = nT;
    $('[data-ps-n="putus"]').textContent = putusSesi.length + lalu.length;
    $$('[data-ps]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.ps === psSaring)));
    let isi;
    if (psSaring === 'tunggu') isi = ajuan.filter((p) => p.status === 'tunggu' || tetapTampil.has(p.id)).map((p) => slipEl(p));
    else isi = [...putusSesi.map((p) => slipEl(p)), ...lalu.map((p) => slipEl(p))];
    $('[data-slips-penuh]').replaceChildren(...isi);
    $('[data-ps-kosong]').hidden = isi.length > 0;
  };
  $('[data-ps-saring]').addEventListener('click', (e) => {
    const b = e.target.closest('[data-ps]');
    if (!b) return;
    psSaring = b.dataset.ps;
    tetapTampil.clear();
    renderPersetujuan();
  });

  /* 9. Program kerja */
  let prSaring = 'semua';
  const bukaBidang = new Set(semuaBidang().filter((b) => b.status !== 'sesuai').map((b) => b.id));
  const ditanya = new Set();
  const subProgram = (g) => {
    if (g.s !== 'rab-p1') return g.s ? [g.s, g.penting] : null;
    const p1 = cari('p1');
    if (p1.status === 'setuju') return [`RAB disetujui Ketua, ${p1.waktu}.`, false];
    if (p1.status === 'tolak') return ['RAB ditolak Ketua; bidang menyusun ulang.', true];
    return ['RAB menunggu persetujuan Ketua.', true];
  };
  const renderProker = () => {
    const semua = semuaBidang();
    const n = { semua: semua.length, sesuai: 0, perhatian: 0, terlambat: 0 };
    semua.forEach((b) => { n[b.status] += 1; });
    const totalProg = semua.reduce((t, b) => t + b.jumlah, 0);
    const totalSelesai = semua.reduce((t, b) => t + b.selesai, 0);
    $('[data-pr-lead]').textContent = `${semua.length} bidang, ${totalProg} program, ${totalSelesai} sudah selesai. Progres dan bukti diisi koordinator dari Ruang Bidang; statusnya dihitung otomatis.`;

    const box = $('[data-pr-saring]');
    box.replaceChildren(...[['semua', 'Semua bidang'], ['sesuai', 'Sesuai jadwal'], ['perhatian', 'Perlu perhatian'], ['terlambat', 'Terlambat']].map(([k, label]) => {
      const b = el('button');
      b.type = 'button';
      b.dataset.pr = k;
      b.setAttribute('aria-pressed', String(prSaring === k));
      if (k !== 'semua') b.append(svgIcon(ST[k].ikon));
      b.append(el('span', null, label), el('span', 'saring__n', n[k]));
      return b;
    }));

    const list = $('[data-pr-list]');
    const tampil = semua.filter((b) => prSaring === 'semua' || b.status === prSaring);
    list.replaceChildren(...tampil.map((b) => {
      const info = BIDANG[b.id];
      const det = el('details', 'bd');
      det.id = `bd-${b.id}`;
      det.open = bukaBidang.has(b.id);
      det.addEventListener('toggle', () => { if (det.open) bukaBidang.add(b.id); else bukaBidang.delete(b.id); });
      const sum = el('summary');
      const ic = el('span', 'bd-ic');
      ic.append(svgIcon(info.ikon));
      const nama = el('span', 'bd__nama');
      nama.append(el('b', null, info.nama), el('span', null, `Koordinator: ${info.koord}`));
      const bar = el('span', 'bd-bar');
      bar.style.setProperty('--p', b.rata);
      bar.setAttribute('aria-hidden', 'true');
      bar.append(el('span'));
      const pct = el('span', 'bd-pct', `${b.rata}%`);
      const chev = svgIcon('i-chevron-right');
      chev.setAttribute('class', 'icon bd__chev');
      sum.append(ic, nama, bar, pct, stTag(b.status), chev);

      const t = el('table', 'pg');
      t.append(el('caption', 'sr-only', `Program kerja ${info.nama} 2026`));
      const th = el('thead');
      const trh = el('tr');
      ['Program', 'Tenggat', 'Progres', 'Bukti', 'Status', ''].forEach((h, i) => {
        const c = el('th');
        c.scope = 'col';
        if (i === 5) c.append(el('span', 'sr-only', 'Tindakan')); else c.textContent = h;
        trh.append(c);
      });
      th.append(trh);
      const tb = el('tbody');
      PROKER[b.id].forEach((g, gi) => {
        const st = statusProg(g);
        const tr = el('tr');
        const thn = el('th');
        thn.scope = 'row';
        thn.append(el('span', 'pg-judul', g.n));
        const sub = subProgram(g);
        if (sub) thn.append(el('span', `pg-sub${sub[1] ? ' is-penting' : ''}`, sub[0]));
        const tdT = el('td', `pg-tgl${st === 'terlambat' ? ' is-lewat' : ''}`, st === 'terlambat' ? `${tglPendek(g.t)}, lewat ${selisihHari(g.t, HARI_INI)} hari` : tglPendek(g.t));
        tdT.dataset.lbl = 'Tenggat';
        const tdP = el('td', 'pg-progres');
        tdP.dataset.lbl = 'Progres';
        const pr = el('div', 'pg-prog');
        const pb = el('span', 'bd-bar');
        pb.style.setProperty('--p', g.p);
        pb.setAttribute('aria-hidden', 'true');
        pb.append(el('span'));
        pr.append(pb, el('b', null, `${g.p}%`));
        tdP.append(pr);
        const tdB = el('td', 'pg-bukti', g.b ? `${g.b} file` : 'Belum ada');
        tdB.dataset.lbl = 'Bukti';
        const tdS = el('td', 'pg-status');
        tdS.append(stTag(st));
        const tdA = el('td', 'pg-aksi');
        if (st === 'terlambat' || st === 'perhatian') {
          const kunci = `${b.id}-${gi}`;
          if (ditanya.has(kunci)) {
            const s = el('span', 'pg-terkirim');
            s.tabIndex = -1;
            s.dataset.terkirim = kunci;
            s.append(svgIcon('i-check'), el('span', null, 'Sudah ditanyakan'));
            tdA.append(s);
          } else {
            const tb2 = tombol('btn btn--secondary btn--s', 'Tanyakan kabar', 'i-send', `: ${g.n}`);
            tb2.dataset.tanya = kunci;
            tb2.dataset.koord = info.koord;
            tb2.dataset.prog = g.n;
            tdA.append(tb2);
          }
        }
        tr.append(thn, tdT, tdP, tdB, tdS, tdA);
        tb.append(tr);
      });
      t.append(th, tb);
      const kaki = el('p', 'bd__kaki', `${b.jumlah} program, ${b.selesai} selesai. Bukti berupa foto, daftar hadir, atau dokumen yang diunggah koordinator.`);
      det.append(sum, t, kaki);
      return det;
    }));
    if (!tampil.length) list.append(el('p', 'pr-kosong', 'Tidak ada bidang dengan status ini.'));
  };
  $('[data-pr-saring]').addEventListener('click', (e) => {
    const b = e.target.closest('[data-pr]');
    if (!b) return;
    prSaring = b.dataset.pr;
    renderProker();
    const baru = $(`[data-pr="${prSaring}"]`);
    if (baru) baru.focus();
  });
  const keBidang = (id) => {
    prSaring = 'semua';
    bukaBidang.add(id);
    pindah('proker');
    const det = $(`#bd-${id}`);
    if (!det) return;
    det.open = true;
    det.scrollIntoView({ block: 'start' });
    $('summary', det).focus({ preventScroll: true });
  };

  /* 10. Klik bersama */
  const renderSemua = () => {
    renderAngka();
    renderDigest();
    renderMeja();
    renderBidangRingkas();
    renderPersetujuan();
    renderProker();
  };
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-setuju], [data-tolak], [data-rinci], [data-urung], [data-bidang], [data-tanya]');
    if (!t) return;
    if (t.dataset.setuju) {
      const p = cari(t.dataset.setuju);
      putuskan(p, 'setuju');
      fokusHasil(p.id);
    } else if (t.dataset.tolak) bukaRinci(t.dataset.tolak, t, true);
    else if (t.dataset.rinci) bukaRinci(t.dataset.rinci, t);
    else if (t.dataset.urung) urungkan(cari(t.dataset.urung));
    else if (t.dataset.bidang) { e.preventDefault(); keBidang(t.dataset.bidang); }
    else if (t.dataset.tanya) {
      const kunci = t.dataset.tanya;
      ditanya.add(kunci);
      toast(`Pesan terkirim ke ${t.dataset.koord} lewat notifikasi: menanyakan kabar "${t.dataset.prog}".`);
      renderProker();
      const s = $(`[data-terkirim="${kunci}"]`);
      if (s) s.focus();
    }
  });

  /* Mulai */
  renderAgenda();
  renderBerita();
  renderHadir();
  const awal = location.hash.slice(1);
  tampilkan(NAMA_VIEW[awal] ? awal : 'ringkasan', false);
})();
