/* Mockup Ruang Sistem (Admin teknis). Kerangka bersama ada di dashboard.js.
   1 data contoh · 2 alat bantu · 3 tampilan · 4 pengguna dan peran · 5 laci Ubah peran · 6 banner · 7 editor dan pratinjau
   8 pengaturan · 9 kesehatan · 10 log · 11 klik bersama */
(() => {
  'use strict';
  const { $, $$, el, svgIcon, toast, openDialog } = window.Dash;

  /* 1. Data contoh. Nama pengurus sesuai SK di PLANNING §2.3; anggota lain rekaan dan sama dengan ruang lain.
        Admin teknis: Jamaluddin (juga Sekretaris), dengan Koord. Teknologi sebagai admin kedua. */
  const HARI_INI = '2026-12-11';
  const BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  const BLN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  const JABATAN = [
    { kode: 'ketua', nama: 'Ketua', ruang: 'Ruang Kendali' },
    { kode: 'sekretaris', nama: 'Sekretaris', ruang: 'Ruang Administrasi' },
    { kode: 'bendahara', nama: 'Bendahara', ruang: 'Ruang Keuangan' },
    { kode: 'koord_kurikulum', nama: 'Koordinator Bidang Kurikulum dan Pembelajaran', pendek: 'Koord. Kurikulum', ruang: 'Ruang Bidang' },
    { kode: 'koord_kompetensi', nama: 'Koordinator Bidang Pengembangan Kompetensi Guru', pendek: 'Koord. Kompetensi Guru', ruang: 'Ruang Bidang' },
    { kode: 'koord_asesmen', nama: 'Koordinator Bidang Evaluasi dan Asesmen', pendek: 'Koord. Asesmen', ruang: 'Ruang Bidang' },
    { kode: 'koord_literasi', nama: 'Koordinator Bidang Literasi dan Karya Inovatif', pendek: 'Koord. Literasi', ruang: 'Ruang Bidang' },
    { kode: 'koord_teknologi', nama: 'Koordinator Bidang Teknologi dan Media Pembelajaran', pendek: 'Koord. Teknologi', ruang: 'Ruang Bidang' },
    { kode: 'koord_publikasi', nama: 'Koordinator Bidang Publikasi dan Dokumentasi', pendek: 'Koord. Publikasi', ruang: 'Ruang Redaksi' },
    { kode: 'koord_keanggotaan', nama: 'Koordinator Bidang Keanggotaan dan Pengembangan Organisasi', pendek: 'Koord. Keanggotaan', ruang: 'Ruang Bidang' },
  ];
  const jab = (k) => JABATAN.find((j) => j.kode === k);
  const ORANG = [
    { id: 'u1', nama: 'Swasti Shinta Meirina, S.Pd.', jabatan: 'ketua', status: 'aktif', masuk: '11 Des, 06.48', perangkat: 2 },
    { id: 'u2', nama: 'Jamaluddin, M.Pd.', jabatan: 'sekretaris', saya: true, admin: true, status: 'aktif', masuk: 'Sekarang', perangkat: 2 },
    { id: 'u3', nama: 'Helmi, S.Pd.', jabatan: 'bendahara', status: 'aktif', masuk: '11 Des, 08.12', perangkat: 1 },
    { id: 'u4', nama: 'Mutmainnah, S.Pd.', jabatan: 'koord_kurikulum', status: 'aktif', masuk: '10 Des, 19.30', perangkat: 1 },
    { id: 'u5', nama: 'Ariza Fitriyani, S.Pd.', jabatan: 'koord_kompetensi', status: 'aktif', masuk: '10 Des, 20.05', perangkat: 2 },
    { id: 'u6', nama: 'Siti Aisyiyah, S.Pd.', jabatan: 'koord_asesmen', status: 'aktif', masuk: '9 Des, 14.10', perangkat: 1 },
    { id: 'u7', nama: 'Mardiyah, S.Pd., M.Pd.', jabatan: 'koord_literasi', status: 'aktif', masuk: '11 Des, 06.30', perangkat: 1 },
    { id: 'u8', nama: 'Agustin Puspita Mayasari, S.Pd.', jabatan: 'koord_teknologi', admin: true, cadangan: true, status: 'aktif', masuk: '10 Des, 21.15', perangkat: 2 },
    { id: 'u9', nama: 'Siti Nurul Azizah, S.Pd.', jabatan: 'koord_publikasi', status: 'aktif', masuk: '11 Des, 07.05', perangkat: 2 },
    { id: 'u10', nama: 'Anis Nurlaili, S.Pd.', jabatan: 'koord_keanggotaan', status: 'aktif', masuk: '8 Des, 09.15', perangkat: 1 },
    { id: 'u11', nama: 'Rahma, S.Pd.', sekolah: 'SMPN 1 Robatal', status: 'aktif', masuk: '10 Des, 19.02', perangkat: 1 },
    { id: 'u12', nama: 'Hasan Basri, S.Pd.', sekolah: 'SMPN 2 Ketapang', status: 'aktif', masuk: '10 Des, 16.40', perangkat: 1 },
    { id: 'u13', nama: 'Nur Faizah, S.Pd.', sekolah: 'SMPN 1 Torjun', status: 'aktif', masuk: '9 Des, 20.11', perangkat: 1 },
    { id: 'u14', nama: 'Nur Aini, S.Pd.', sekolah: 'SMPN 1 Sreseh', status: 'aktif', masuk: '3 Des, 18.40', perangkat: 1 },
    { id: 'u15', nama: 'Abd. Wahid, S.Pd.', sekolah: 'SMPN 3 Sampang', status: 'aktif', masuk: '', perangkat: 0 },
    { id: 'u16', nama: 'Lailatul Fitriyah, S.Pd.', sekolah: 'SMPN 2 Omben', status: 'menunggu', ket: 'Mendaftar 10 Des' },
    { id: 'u17', nama: 'Moh. Rofiqi, S.Pd.', sekolah: 'SMPN 3 Kedungdung', status: 'menunggu', ket: 'Mendaftar 9 Des' },
    { id: 'u18', nama: 'Ahmad Fauzan, S.Pd.', sekolah: 'SMPN 1 Karang Penang', status: 'menunggu', ket: 'Mendaftar 7 Des' },
    { id: 'u19', nama: 'Moh. Zainuri, S.Pd.', sekolah: 'SMPN 1 Kedungdung', status: 'nonaktif', ket: 'Pindah tugas ke luar kabupaten' },
    { id: 'u20', nama: 'Siti Komariyah, S.Pd.', sekolah: 'SMPN 2 Sampang', status: 'nonaktif', ket: 'Pensiun' },
  ];
  ORANG.forEach((o) => { if (o.anggota === undefined) o.anggota = true; if (!o.admin) o.admin = false; });
  const AKTIF = 123;   // anggota aktif (sama dengan Ruang Keuangan dan Ruang Kendali)

  const GAMBAR = {
    workshop: { src: 'aset/ilustrasi/workshop.svg', nama: 'Workshop' },
    kelas: { src: 'aset/ilustrasi/kelas.svg', nama: 'Kelas' },
    rapat: { src: 'aset/ilustrasi/rapat.svg', nama: 'Rapat' },
    speech: { src: 'aset/ilustrasi/speech.svg', nama: 'Lomba' },
    anggota: { src: 'aset/ilustrasi/anggota.svg', nama: 'Anggota' },
    materi: { src: 'aset/ilustrasi/materi.svg', nama: 'Materi' },
  };
  const SASARAN = { semua: 'Semua pengunjung', umum: 'Pengunjung yang belum masuk', anggota: 'Anggota yang sudah masuk' };
  /* Banner sama dengan beranda.html dan Ruang Redaksi */
  const BANNER = [
    {
      id: 'bn1', posisi: 'utama', gambar: 'workshop', fokus: 67, menyatu: false, urutan: 1,
      judul: 'Workshop Deep Learning untuk Guru Bahasa Inggris',
      sub: 'Senin, 14 Desember 2026, pukul 08.00 di SMPN 1 Sampang. Bersertifikat 4 JP.', alt: '',
      tombol: [{ label: 'Daftar sekarang', url: '/agenda/workshop-deep-learning', gaya: 'utama', klik: 64 }, { label: 'Lihat agenda', url: '/agenda', gaya: 'kedua', klik: 23 }],
      tab: false, mulai: '2026-12-01', selesai: '2026-12-14', sasaran: 'semua', jeda: false, oleh: 'Siti Nurul Azizah',
    },
    {
      id: 'bn2', posisi: 'utama', gambar: 'speech', fokus: 67, menyatu: false, urutan: 2,
      judul: 'Speech Contest antar-SMP 2027',
      sub: 'Sabtu, 16 Januari 2027 di GOR Sampang. Daftarkan siswa Anda sampai 20 Desember.', alt: '',
      tombol: [{ label: 'Daftarkan siswa', url: '/lomba/speech-contest-2027', gaya: 'utama', klik: 33 }, { label: 'Baca ketentuan', url: '/lomba/speech-contest-2027#ketentuan', gaya: 'kedua', klik: 8 }],
      tab: false, mulai: '2026-12-09', selesai: '2026-12-20', sasaran: 'semua', jeda: false, oleh: 'Siti Nurul Azizah',
    },
    {
      id: 'bn3', posisi: 'utama', gambar: 'anggota', fokus: 67, menyatu: false, urutan: 3,
      judul: 'Kartu anggota kini ada di HP Anda',
      sub: 'Masuk dengan akun Google untuk membuka kartu anggota, iuran, dan sertifikat.', alt: '',
      tombol: [{ label: 'Masuk', url: '/masuk', gaya: 'utama', klik: 12 }, { label: 'Daftar jadi anggota', url: '/daftar', gaya: 'kedua', klik: 7 }],
      tab: false, mulai: '2026-11-01', selesai: '2026-12-31', sasaran: 'umum', jeda: false, oleh: 'Anda',
    },
    {
      id: 'pt1', posisi: 'pita', judul: 'Pendaftaran Speech Contest antar-SMP 2027 dibuka sampai 20 Desember.',
      tombol: [{ label: 'Daftar', url: '/lomba/speech-contest-2027', gaya: 'utama', klik: 41 }],
      tab: false, mulai: '2026-12-09', selesai: '2026-12-20', sasaran: 'semua', jeda: false, oleh: 'Siti Nurul Azizah',
    },
  ];
  const BANNER_LALU = [{ judul: 'Hari Guru Nasional 2026: kirim naskah lomba menulis', gambar: 'anggota', mulai: '2026-11-01', selesai: '2026-11-25', klik: 156 }];
  const MAKS_UTAMA = 5;

  /* Golongan iuran (ART Pasal 13). Jumlah anggota aktif per golongan sama dengan Ruang Keuangan (90 + 12 + 21 = 123). */
  const GOL = {
    A: { nama: 'PNS dan PPPK', n: 90 },
    B: { nama: 'PPPK Paruh Waktu dan honorer bersertifikat pendidik', n: 12 },
    C: { nama: 'Honorer belum bersertifikat pendidik', n: 21 },
  };
  const TARIF = [
    { gol: 'A', nominal: 25000, mulai: '2026-01' },
    { gol: 'B', nominal: 15000, mulai: '2026-01' },
    { gol: 'C', nominal: 0, mulai: '2026-01' },
  ];
  let domainTgl = '2027-03-27';
  let rawat = false;
  const cadangan = { waktu: 'Minggu, 6 Desember, 02.04', jalan: false };

  const LOG = [
    { w: '11 Des, 08.12', s: 'Helmi, S.Pd.', p: 'Bendahara', isi: 'memverifikasi 3 bukti pembayaran iuran', k: 'iuran.verifikasi', j: 'keuangan' },
    { w: '11 Des, 07.40', s: 'Jamaluddin, M.Pd.', p: 'Sekretaris', isi: 'membuka presensi Rapat pengurus Desember', k: 'presensi.buka', j: 'konten' },
    { w: '10 Des, 20.05', s: 'Ariza Fitriyani, S.Pd.', p: 'Koord. Kompetensi Guru', isi: 'mengajukan berita "Kursi Workshop Deep Learning tinggal 23"', k: 'berita.ajukan', j: 'konten' },
    { w: '10 Des, 16.38', s: 'Hasan Basri, S.Pd.', p: 'Anggota', isi: 'gagal mengunggah foto 6,8 MB (batas 5 MB)', k: 'media.unggah', j: 'sistem' },
    { w: '9 Des, 14.10', s: 'Siti Aisyiyah, S.Pd.', p: 'Koord. Asesmen', isi: 'mengajukan berita tentang Workshop Asesmen Formatif', k: 'berita.ajukan', j: 'konten' },
    { w: '9 Des, 10.20', s: 'Siti Nurul Azizah, S.Pd.', p: 'Koord. Publikasi', isi: 'menerbitkan berita "Pendaftaran Speech Contest antar-SMP 2027 dibuka sampai 20 Desember"', k: 'berita.terbitkan', j: 'konten' },
    { w: '9 Des, 10.05', s: 'Siti Nurul Azizah, S.Pd.', p: 'Koord. Publikasi', isi: 'memasang banner Speech Contest antar-SMP 2027 dan pita pengumumannya', k: 'banner.buat', j: 'konten' },
    { w: '8 Des, 09.15', s: 'Anis Nurlaili, S.Pd.', p: 'Koord. Keanggotaan', isi: 'mengekspor data anggota ke Excel, 123 baris', k: 'anggota.ekspor', j: 'akses' },
    { w: '6 Des, 02.04', s: 'Sistem', p: '', isi: 'mencadangkan 4 spreadsheet ke folder Backup', k: 'cadangan.mingguan', j: 'sistem' },
    { w: '1 Des, 00.10', s: 'Sistem', p: '', isi: 'membuat tagihan iuran Desember untuk 123 anggota aktif', k: 'iuran.tagihan', j: 'keuangan' },
    { w: '30 Nov, 15.20', s: 'Jamaluddin, M.Pd.', p: 'Sekretaris', isi: 'menyimpan notulen Rapat rutin November', k: 'notulen.simpan', j: 'konten' },
    { w: '2 Nov, 09.30', s: 'Anda', p: 'Admin', isi: 'menetapkan Agustin Puspita Mayasari, S.Pd. sebagai admin cadangan', k: 'penugasan.ubah', j: 'akses' },
  ];

  /* 2. Alat bantu */
  const tglObj = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const isoTambah = (s, n) => { const d = tglObj(s); d.setDate(d.getDate() + n); return iso(d); };
  const tahun = (d) => (d.getFullYear() !== 2026 ? ` ${d.getFullYear()}` : '');
  const tglPendek = (s) => { const d = tglObj(s); return `${d.getDate()} ${BLN[d.getMonth()]}${tahun(d)}`; };
  const tglPanjang = (s) => { const d = tglObj(s); return `${d.getDate()} ${BULAN[d.getMonth()]}${tahun(d)}`; };
  const hariTgl = (s) => { const d = tglObj(s); return `${HARI[d.getDay()]}, ${d.getDate()} ${BULAN[d.getMonth()]}${tahun(d)}`; };
  const selisih = (a, b) => Math.round((tglObj(b) - tglObj(a)) / 864e5);
  const namaBulan = (ym) => { const [y, m] = ym.split('-').map(Number); return `${BULAN[m - 1]} ${y}`; };
  const rp = (n) => `Rp ${n.toLocaleString('id-ID')}`;
  const namaPendek = (n) => n.split(',')[0];
  const tombol = (cls, teks, ikon, srTambah) => {
    const b = el('button', cls);
    b.type = 'button';
    if (ikon) b.append(svgIcon(ikon));
    b.append(el('span', null, teks));
    if (srTambah) b.append(el('span', 'sr-only', srTambah));
    return b;
  };
  const chip = (cls, ikon, teks) => {
    const s = el('span', `st st--${cls}`);
    s.append(svgIcon(ikon), el('span', null, teks));
    return s;
  };
  const kode = (t) => el('code', null, t);
  let menit = 32;   // jam tiruan: tindakan pertama tercatat pukul 10.32
  const jamKini = () => `10.${String(Math.min(menit++, 59)).padStart(2, '0')}`;
  const catat = (isi, k, j) => { LOG.unshift({ w: `11 Des, ${jamKini()}`, s: 'Anda', p: 'Admin', isi, k, j, baru: true }); };

  /* 3. Tampilan: #pengguna (bawaan), #banner, #editor, #pengaturan, #kesehatan, #log */
  const NAMA_VIEW = { pengguna: 'Pengguna dan peran', banner: 'Banner beranda', editor: 'Editor banner', pengaturan: 'Pengaturan', kesehatan: 'Kesehatan sistem', log: 'Log aktivitas' };
  const JUDUL_VIEW = { pengguna: '#sapa', banner: '#bn-h', editor: '#ed-h', pengaturan: '#pt-h', kesehatan: '#ks-h', log: '#lg-h' };
  const BAGIAN = {
    domain: ['pengaturan', '#dm-h'], iuran: ['pengaturan', '#iu-h'], libur: ['pengaturan', '#lb-h'], kategori: ['pengaturan', '#kt-h'],
    rawat: ['pengaturan', '#rw-h'], pengurus: ['pengguna', '#jb-h'], akun: ['pengguna', '#ak-h'],
  };
  let viewNow = 'pengguna';
  const tampilkan = (nama, fokus) => {
    if (nama === 'editor' && !edNow) bukaEditor('bn1', false);
    viewNow = nama;
    const menu = nama === 'editor' ? 'banner' : nama;
    $$('[data-view]').forEach((v) => { v.hidden = v.dataset.view !== nama; });
    $$('[data-view-link]').forEach((a) => {
      if (a.dataset.viewLink === menu) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    document.title = `${NAMA_VIEW[nama]}: Ruang Sistem, MGMP Bahasa Inggris SMP Kabupaten Sampang`;
    renderSemua();
    if (nama === 'editor') { renderPv(); requestAnimationFrame(skala); }
    if (fokus) {
      window.scrollTo(0, 0);
      $(JUDUL_VIEW[nama]).focus({ preventScroll: true });
    }
  };
  const keBagian = (id) => {
    const [v, h] = BAGIAN[id];
    if (viewNow !== v) {
      history.pushState(null, '', `#${v}`);
      tampilkan(v, false);
    }
    /* tunggu lembar Menu (HP) tertutup dulu, supaya fokus tidak direbut tombol Menu */
    setTimeout(() => {
      const t = $(h);
      if (!t) return;
      (t.closest('section.panel') || t).scrollIntoView({ block: 'start' });
      t.focus({ preventScroll: true });
    }, 60);
  };
  window.addEventListener('hashchange', () => {
    const n = location.hash.slice(1);
    if (NAMA_VIEW[n]) tampilkan(n, true);
    else if (BAGIAN[n]) keBagian(n);
  });
  const fokusCadangan = () => {
    const a = document.activeElement;
    const hilang = !a || a === document.body || a.offsetParent === null || a.closest('dialog:not([open])');
    if (hilang) { const t = $(JUDUL_VIEW[viewNow]); if (t) t.focus(); }
  };
  const fokusNanti = (sel) => setTimeout(() => { const t = typeof sel === 'string' ? $(sel) : sel; if (t && t.offsetParent !== null) t.focus(); else fokusCadangan(); }, 0);

  /* Isian yang perlu dilengkapi Admin sendiri (bukan menunggu berkas pengurus) */
  const kurang = () => (domainTgl ? 0 : 1);
  const renderAngka = () => {
    const n = kurang();
    const c = $('[data-count-atur]');
    c.hidden = !n;
    c.firstElementChild.textContent = n;
    c.lastElementChild.textContent = `, ${n} isian perlu dilengkapi`;
    $$('[data-nav-n]').forEach((x) => { x.hidden = !n; x.textContent = n; });
    $$('[data-nav-n-sr]').forEach((x) => { x.textContent = n ? `, ${n} isian perlu dilengkapi` : ''; });
    $('[data-rawat-pita]').hidden = !rawat;
  };
  const linkKe = (teks, id) => { const a = el('a', null, teks); a.href = `#${id}`; a.dataset.ke = id; return a; };
  const renderDigest = () => {
    const d = $('[data-digest]');
    d.replaceChildren();
    if (rawat) d.append('Mode pemeliharaan sedang aktif. ', linkKe('Matikan', 'rawat'), ' setelah selesai. ');
    else d.append('Semua layanan berjalan normal. ');
    const bag = [];
    if (!domainTgl) bag.push([linkKe('Tanggal kedaluwarsa domain', 'domain'), ' belum dicatat, jadi pengingat perpanjangan belum berjalan']);
    bag.forEach((b, i) => { d.append(...b, i === bag.length - 1 ? '. ' : '; '); });
    d.append('Yang masih ditunggu dari pengurus: QRIS iuran dan scan tanda tangan untuk sertifikat.');
  };

  /* 4. Pengguna dan peran */
  const jumlahAdmin = () => ORANG.filter((o) => o.admin && o.status === 'aktif').length;
  const pemegang = (k) => ORANG.find((o) => o.jabatan === k);
  const tetapAk = { id: null, prev: null, teks: '' };
  const tandaBaru = new Set();
  const barisJabatan = (o, labelJabatan, kodeList) => {
    const li = el('li', `jb${tandaBaru.has(o.id) && labelJabatan === 'Admin' ? ' is-baru' : ''}`);
    const kiri = el('div', 'jb__kiri');
    kiri.append(el('p', 'jb__jabatan', labelJabatan));
    const n = el('p', 'jb__nama', o.nama);
    if (o.saya) n.append(el('small', null, 'Anda'));
    if (o.cadangan && labelJabatan === 'Admin') n.append(el('small', null, 'cadangan'));
    kiri.append(n);
    const peran = el('p', 'jb__peran');
    peran.append(el('span', null, kodeList.ruang), ...kodeList.kode.map(kode));
    const masuk = el('p', 'jb__masuk', o.masuk ? (o.masuk === 'Sekarang' ? 'Sedang masuk' : `Masuk ${o.masuk}`) : 'Belum pernah masuk');
    const aksi = el('div', 'jb__aksi');
    const b = tombol('btn btn--ghost btn--s', 'Ubah', 'i-pen', `: peran ${o.nama}`);
    b.dataset.peran = o.id;
    b.dataset.asal = 'jb';
    aksi.append(b);
    li.append(kiri, peran, masuk, aksi);
    return li;
  };
  const renderJabatan = () => {
    const daftar = JABATAN.map((j) => {
      const o = pemegang(j.kode);
      return o ? barisJabatan(o, j.nama, { ruang: j.ruang, kode: [j.kode] }) : null;
    }).filter(Boolean);
    ORANG.filter((o) => o.admin && o.status === 'aktif').forEach((o) => {
      daftar.push(barisJabatan(o, 'Admin', { ruang: 'Ruang Sistem', kode: ['admin'] }));
    });
    $('[data-jabatan]').replaceChildren(...daftar);
  };

  const SARING_AK = [['semua', 'Semua'], ['pengurus', 'Pengurus'], ['admin', 'Admin'], ['menunggu', 'Menunggu verifikasi'], ['nonaktif', 'Nonaktif']];
  let saringAk = 'semua';
  let cariAk = '';
  const cocokAk = (o, k) => ({
    semua: true, pengurus: !!o.jabatan, admin: o.admin, menunggu: o.status === 'menunggu', nonaktif: o.status === 'nonaktif',
  }[k]);
  const renderAkun = () => {
    const nA = jumlahAdmin();
    $('[data-ak-lead]').textContent = `${AKTIF} anggota aktif, 3 pendaftar menunggu verifikasi, dan 2 akun nonaktif. Ada ${nA} admin; minimal 2 supaya akses tidak hilang bila satu orang berhalangan. Di sini hanya contoh sebagian akun.`;
    $('[data-ak-saring]').replaceChildren(...SARING_AK.map(([k, nama]) => {
      const b = el('button');
      b.type = 'button';
      b.dataset.saringAk = k;
      b.setAttribute('aria-pressed', String(k === saringAk));
      b.append(nama, ' ', el('span', 'saring__n', String(ORANG.filter((o) => cocokAk(o, k)).length)));
      return b;
    }));
    const q = cariAk.trim().toLowerCase();
    const daftar = ORANG.filter((o) => cocokAk(o, saringAk) && (!q || `${o.nama} ${o.sekolah || ''}`.toLowerCase().includes(q)));
    $('[data-ak-list]').replaceChildren(...(daftar.length ? daftar.map((o) => {
      const tr = el('tr', tandaBaru.has(o.id) ? 'is-baru' : '');
      const t1 = el('td');
      const nm = el('p', 'ak-nama', o.nama);
      const j = o.jabatan ? jab(o.jabatan) : null;
      if (o.saya || o.sekolah) nm.append(el('small', null, o.saya ? 'Akun Anda' : o.sekolah));
      t1.append(nm);
      const t2 = el('td');
      const pr = el('div', 'ak-peran');
      if (o.admin) pr.append(el('span', 'tag tag--admin', 'Admin'));
      if (j) pr.append(el('span', 'tag tag--peran', j.pendek || j.nama));
      if (o.anggota && o.status === 'aktif') pr.append(el('span', 'tag', 'Anggota'));
      if (o.status !== 'aktif') pr.append(el('span', 'ak-ket', o.status === 'menunggu' ? 'Belum ada peran' : 'Akses dicabut'));
      t2.append(pr);
      const t3 = el('td');
      t3.append({ aktif: () => chip('ok', 'i-check', 'Aktif'), menunggu: () => chip('warn', 'i-clock', 'Menunggu verifikasi'), nonaktif: () => chip('abu', 'i-minus', 'Nonaktif') }[o.status]());
      if (o.ket) t3.append(el('p', 'ak-ket', o.ket));
      const t4 = el('td', 'ak-masuk', o.status === 'aktif' ? (o.masuk || 'Belum pernah') : 'Tidak ada');
      const t5 = el('td');
      if (o.status === 'aktif') {
        const b = tombol('btn btn--ghost btn--s', 'Ubah peran', 'i-pen', `: ${o.nama}`);
        b.dataset.peran = o.id;
        b.dataset.asal = 'ak';
        t5.append(b);
      } else if (o.status === 'menunggu') {
        const a = el('a', 'btn btn--ghost btn--s');
        a.href = 'ruang-administrasi.html';
        a.append(svgIcon('i-external'), el('span', null, 'Periksa'), el('span', 'sr-only', ` pendaftaran ${o.nama} di Ruang Administrasi`));
        t5.append(a);
      } else {
        const b = tombol('btn btn--ghost btn--s', 'Aktifkan', 'i-refresh', `: ${o.nama}`);
        b.dataset.soon = '';
        t5.append(b);
      }
      tr.append(t1, t2, t3, t4, t5);
      return tr;
    }) : [(() => { const tr = el('tr', 'ak-kosong'); const td = el('td', null, 'Tidak ada akun yang cocok. Coba nama lain atau pilih Semua.'); td.colSpan = 5; tr.append(td); return tr; })()]));
    $('[data-ak-jumlah]').textContent = `Menampilkan ${daftar.length} akun contoh.`;
    const h = $('[data-ak-hasil]');
    h.hidden = !tetapAk.id;
    if (tetapAk.id) {
      const s = el('span');
      s.append(svgIcon('i-check'), tetapAk.teks);
      const u = tombol('link-btn', 'Urungkan', 'i-undo', ': perubahan peran');
      u.dataset.urungPeran = '';
      h.replaceChildren(s, u);
    }
  };
  $('[data-ak-saring]').addEventListener('click', (e) => {
    const b = e.target.closest('[data-saring-ak]');
    if (!b) return;
    saringAk = b.dataset.saringAk;
    renderAkun();
    $(`[data-saring-ak="${saringAk}"]`).focus();
  });
  $('[data-ak-cari]').addEventListener('input', (e) => { cariAk = e.target.value; renderAkun(); });

  /* 5. Laci Ubah peran */
  const dPr = $('#peran');
  let prNow = null;
  let prAsal = 'ak';
  const prJab = $('[data-pr-jabatan]');
  const prAdmin = $('[data-pr-admin]');
  prJab.replaceChildren(el('option', null, 'Tidak ada'), ...JABATAN.map((j) => {
    const o = el('option', null, j.nama);
    o.value = j.kode;
    return o;
  }));
  prJab.firstElementChild.value = '';
  const prSalah = (f, errSel, teks) => {
    const err = $(errSel);
    if (teks) { f.setAttribute('aria-invalid', 'true'); err.hidden = false; err.querySelector('span').textContent = teks; }
    else { f.removeAttribute('aria-invalid'); err.hidden = true; }
  };
  const renderPrCatatan = () => {
    const c = $('[data-pr-catatan]');
    const baruAdmin = prAdmin.checked && !prNow.admin;
    c.classList.toggle('is-awas', baruAdmin);
    c.replaceChildren(svgIcon(baruAdmin ? 'i-warn' : 'i-info'), el('span', null, baruAdmin
      ? 'Admin bisa membuka semua data, termasuk NIP, nomor WhatsApp, dan bukti iuran anggota. Berikan hanya kepada pengelola teknis.'
      : 'Perubahan berlaku paling lambat 10 menit, saat peran pengguna dicek ulang.'));
  };
  const renderSesi = () => {
    const o = prNow;
    const s = $('[data-pr-sesi]');
    const b = $('[data-pr-keluar]');
    $('[data-pr-yakin]').hidden = true;
    if (o.saya) { s.textContent = 'Ini akun Anda. Untuk keluar dari perangkat lain, pakai menu Profil.'; b.hidden = true; return; }
    if (!o.perangkat) { s.textContent = o.masuk ? 'Tidak ada sesi aktif. Pengguna harus masuk lagi dengan akun Google.' : 'Belum pernah masuk.'; b.hidden = true; return; }
    s.textContent = `Masuk di ${o.perangkat} perangkat. Terakhir ${o.masuk}.`;
    b.hidden = false;
  };
  const bukaPeran = (id, from) => {
    prNow = ORANG.find((o) => o.id === id);
    prAsal = from.dataset.asal || 'ak';
    const o = prNow;
    const j = o.jabatan ? jab(o.jabatan) : null;
    const kartu = $('[data-pr-orang]');
    const av = el('span', 'avatar', o.nama.replace(/^(Moh\.|Abd\.|Ach\.)\s*/, '').charAt(0));
    av.setAttribute('aria-hidden', 'true');
    kartu.replaceChildren(av, el('b', null, o.nama), el('span', null, o.saya ? `${j.nama} dan pengelola website. Akun Google terhubung.` : `${j ? j.nama : o.sekolah}. Akun Google terhubung.`));
    $('[data-pr-anggota]').checked = o.anggota;
    $('[data-pr-anggota-teks]').textContent = o.anggota ? 'Guru yang sudah diverifikasi. Membuka Ruang Guru.' : 'Akun ini bukan anggota.';
    prJab.value = o.jabatan || '';
    prJab.disabled = !o.anggota;
    $('[data-pr-jabatan-hint]').textContent = o.anggota ? 'Sesuai SK. Membuka ruang kerja jabatan itu.' : 'Jabatan pengurus hanya untuk anggota.';
    prAdmin.checked = o.admin;
    prSalah(prJab, '#pr-jabatan-err');
    prSalah(prAdmin, '#pr-admin-err');
    renderPrCatatan();
    renderSesi();
    openDialog(dPr, from);
    $('.drawer__body', dPr).scrollTop = 0;
    $('#pr-judul').focus();
  };
  prJab.addEventListener('change', () => prSalah(prJab, '#pr-jabatan-err'));
  prAdmin.addEventListener('change', () => { prSalah(prAdmin, '#pr-admin-err'); renderPrCatatan(); });
  $('[data-pr-keluar]').addEventListener('click', () => { $('[data-pr-yakin]').hidden = false; $('[data-pr-yakin-ya]').focus(); });
  $('[data-pr-yakin-batal]').addEventListener('click', () => { $('[data-pr-yakin]').hidden = true; $('[data-pr-keluar]').focus(); });
  $('[data-pr-yakin-ya]').addEventListener('click', () => {
    const o = prNow;
    const n = o.perangkat;
    o.perangkat = 0;
    catat(`mengeluarkan ${o.nama} dari ${n} perangkat`, 'sesi.cabut', 'akses');
    renderSesi();
    renderLog();
    $('#ps-h').setAttribute('tabindex', '-1');
    $('#ps-h').focus();
    toast(`${namaPendek(o.nama)} dikeluarkan dari semua perangkat. Ia harus masuk lagi dengan akun Google.`);
  });
  $('[data-pr-simpan]').addEventListener('click', () => {
    const o = prNow;
    const jBaru = prJab.value;
    const aBaru = prAdmin.checked;
    let salah = null;
    if (jBaru !== (o.jabatan || '')) {
      const p = jBaru ? pemegang(jBaru) : null;
      const teks = jBaru && p
        ? `${jab(jBaru).nama} saat ini dijabat ${p.nama}, jadi tidak bisa dipilih di sini. Ganti pemegang jabatan lewat Pergantian kepengurusan bersama nomor SK-nya supaya riwayat periode tetap utuh.`
        : `Jabatan sesuai SK tidak dicabut di sini. Pakai Pergantian kepengurusan bersama nomor SK perubahan.`;
      prSalah(prJab, '#pr-jabatan-err', teks);
      salah = salah || prJab;
    }
    if (o.admin && !aBaru && jumlahAdmin() <= 2) {
      prSalah(prAdmin, '#pr-admin-err', 'Harus ada minimal 2 admin. Tambahkan admin lain dulu sebelum mencabut peran ini.');
      salah = salah || prAdmin;
    }
    if (salah) { salah.focus(); return; }
    if (aBaru === o.admin) { dPr.close(); toast('Tidak ada perubahan peran.'); return; }
    const prev = { admin: o.admin };
    o.admin = aBaru;
    const teks = aBaru ? `${o.nama} sekarang Admin. Berlaku paling lambat 10 menit.` : `Peran Admin dicabut dari ${o.nama}.`;
    catat(aBaru ? `memberi peran Admin kepada ${o.nama}` : `mencabut peran Admin dari ${o.nama}`, 'penugasan.ubah', 'akses');
    Object.assign(tetapAk, { id: o.id, prev, teks });
    tandaBaru.clear();
    tandaBaru.add(o.id);
    dPr.close();
    renderSemua();
    fokusNanti(prAsal === 'ak' ? '[data-ak-hasil]' : `[data-jabatan] [data-peran="${o.id}"]`);
    toast(teks);
  });
  const urungPeran = () => {
    const o = ORANG.find((x) => x.id === tetapAk.id);
    if (!o) return;
    Object.assign(o, tetapAk.prev);
    catat(`membatalkan perubahan peran ${o.nama}`, 'penugasan.ubah', 'akses');
    tetapAk.id = null;
    tandaBaru.clear();
    renderSemua();
    fokusNanti(`[data-ak-list] [data-peran="${o.id}"]`);
    toast(`Dibatalkan. Peran ${namaPendek(o.nama)} kembali seperti semula.`);
  };

  /* 6. Banner */
  const statusBn = (b) => {
    if (b.jeda) return ['abu', 'i-pause', 'Dijeda'];
    if (b.mulai > HARI_INI) return ['abu', 'i-clock', `Mulai ${tglPendek(b.mulai)}`];
    return ['ok', 'i-play', 'Tayang'];
  };
  const utamaAktif = () => BANNER.filter((b) => b.posisi === 'utama' && b.selesai >= HARI_INI);
  let bnBaru = null;
  const kartuBn = (b) => {
    const li = el('li', `bn${b.posisi === 'pita' ? ' bn--pita' : ''}${b.jeda ? ' is-jeda' : ''}${bnBaru === b.id ? ' is-baru' : ''}`);
    const g = el('div', 'bn__gambar');
    if (b.posisi === 'pita') {
      g.append(svgIcon('i-megaphone'));
      const p = el('p', null, `${b.judul} `);
      if (b.tombol[0] && b.tombol[0].label) p.append(el('u', null, b.tombol[0].label));
      g.append(p);
    } else {
      const img = el('img');
      img.src = b.src || GAMBAR[b.gambar].src;
      img.alt = '';
      img.width = 1920;
      img.height = 640;
      g.append(img, el('span', 'bn__urut', `Urutan ${b.urutan}`));
    }
    const isi = el('div', 'bn__isi');
    const atas = el('div', 'bn__atas');
    const h = el('h3', 'bn__judul', b.posisi === 'pita' ? 'Pita pengumuman' : b.judul);
    h.id = `${b.id}-h`;
    h.tabIndex = -1;
    atas.append(h, chip(...statusBn(b)));
    const meta = el('dl', 'bn__meta');
    const sisa = selisih(HARI_INI, b.selesai);
    const total = b.tombol.reduce((t, x) => t + (x.klik || 0), 0);
    [
      ['Masa tayang', `${tglPendek(b.mulai)} sampai ${tglPendek(b.selesai)}`, !b.jeda && sisa >= 0 && sisa <= 7 ? (sisa === 0 ? 'Turun malam ini' : `Turun ${sisa} hari lagi`) : ''],
      ['Tampil untuk', SASARAN[b.sasaran]],
      ['Klik tombol', b.tombol.filter((x) => x.label).map((x) => `${x.label} ${x.klik || 0}`).join(', ') || 'Tanpa tombol', b.tombol.length > 1 ? `${total} total` : ''],
      ['Dipasang oleh', b.oleh, b.diubah && b.oleh !== 'Anda' ? 'Diubah Anda hari ini' : ''],
    ].forEach(([k, v, kecil]) => {
      const d = el('div');
      const dd = el('dd', null, v);
      if (kecil) dd.append(el('small', null, kecil));
      d.append(el('dt', null, k), dd);
      meta.append(d);
    });
    const aksi = el('div', 'bn__aksi');
    const u = tombol('btn btn--secondary btn--s', 'Ubah', 'i-pen', `: ${b.judul}`);
    u.dataset.ubahBn = b.id;
    const j = tombol('btn btn--ghost btn--s', b.jeda ? 'Tayangkan lagi' : 'Jeda', b.jeda ? 'i-play' : 'i-pause', `: ${b.judul}`);
    j.dataset.jeda = b.id;
    aksi.append(u, j);
    isi.append(atas, meta, aksi);
    li.append(g, isi);
    return li;
  };
  const renderBanner = () => {
    const ut = BANNER.filter((b) => b.posisi === 'utama').sort((a, b) => a.urutan - b.urutan);
    const n = utamaAktif().length;
    const slot = $('[data-slot]');
    const kotak = el('span', 'slot__kotak');
    kotak.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < MAKS_UTAMA; i += 1) kotak.append(el('i', i < n ? '' : 'is-kosong'));
    slot.replaceChildren(kotak, `${n} dari ${MAKS_UTAMA} slot terpakai`);
    $('[data-bn-utama]').replaceChildren(...ut.map(kartuBn));
    $('[data-bn-pita]').replaceChildren(...BANNER.filter((b) => b.posisi === 'pita').map(kartuBn));
    $('[data-bn-lalu]').replaceChildren(...BANNER_LALU.map((b) => {
      const li = el('li', 'bn');
      const g = el('div', 'bn__gambar');
      const img = el('img');
      img.src = GAMBAR[b.gambar].src;
      img.alt = '';
      img.width = 1920;
      img.height = 640;
      g.append(img);
      const isi = el('div', 'bn__isi');
      isi.append(el('h3', 'bn__judul', b.judul), el('p', 'rs-muted', `${tglPendek(b.mulai)} sampai ${tglPendek(b.selesai)}. ${b.klik} klik.`));
      li.append(g, isi);
      return li;
    }));
  };

  /* 7. Editor banner dan pratinjau */
  const ED = {
    judul: $('#ed-judul'), sub: $('#ed-sub'), alt: $('#ed-alt'), pita: $('#ed-pita'), fokus: $('#ed-fokus'),
    mulai: $('#ed-mulai'), selesai: $('#ed-selesai'), urut: $('#ed-urut'), sasaran: $('#ed-sasaran'),
    menyatu: $('[data-ed-menyatu]'), tab: $('[data-ed-tab]'), file: $('[data-ed-file]'),
    tb: [1, 2].map((i) => ({ label: $(`#tb${i}-label`), url: $(`#tb${i}-url`), gaya: $(`#tb${i}-gaya`) })),
  };
  let edNow = null;
  let edBaru = false;
  let unggahan = null;   // { src, nama } gambar dari perangkat, hanya di browser ini
  let idBaru = 0;
  const posisi = () => $('[name="ed-posisi"]:checked').value;
  const gambarDipilih = () => ($('[name="ed-gambar"]:checked') || {}).value || 'workshop';
  const srcGambar = (k) => (k === 'unggahan' && unggahan ? unggahan.src : (GAMBAR[k] || GAMBAR.workshop).src);
  const renderPilihanGambar = () => {
    const pilihan = [...(unggahan ? [['unggahan', { src: unggahan.src, nama: 'Unggahan Anda' }]] : []), ...Object.entries(GAMBAR)];
    const kini = gambarDipilih();
    $('[data-ed-gambar]').replaceChildren(...pilihan.map(([k, g]) => {
      const lab = el('label');
      const r = el('input');
      r.type = 'radio';
      r.name = 'ed-gambar';
      r.value = k;
      r.setAttribute('aria-describedby', 'ed-gb-hint');
      const img = el('img');
      img.src = g.src;
      img.alt = '';
      img.width = 1920;
      img.height = 640;
      lab.append(r, img, el('span', null, g.nama));
      return lab;
    }));
    const t = $(`[name="ed-gambar"][value="${kini}"]`) || $('[name="ed-gambar"]');
    t.checked = true;
  };
  const isiUrutan = (maks, nilai) => {
    ED.urut.replaceChildren(...Array.from({ length: maks }, (_, i) => { const o = el('option', null, String(i + 1)); o.value = String(i + 1); return o; }));
    ED.urut.value = String(Math.min(nilai, maks));
  };
  const salahEd = (f, on, teks) => {
    const err = $(`#${f.id}-err`);
    if (on) f.setAttribute('aria-invalid', 'true'); else f.removeAttribute('aria-invalid');
    if (err) { err.hidden = !on; const s = err.querySelector('[data-err-teks]'); if (s && teks) s.textContent = teks; }
  };
  const bersihkanSalah = () => {
    $$('[data-ed-form] [aria-invalid]').forEach((f) => f.removeAttribute('aria-invalid'));
    $$('[data-ed-form] .field-error').forEach((e) => { e.hidden = true; });
  };
  const bukaEditor = (id, pindah = true) => {
    edBaru = !id;
    const nUtama = utamaAktif().length;
    edNow = id ? JSON.parse(JSON.stringify(BANNER.find((b) => b.id === id))) : {
      id: `bn${++idBaru + 10}`, posisi: 'utama', gambar: 'kelas', fokus: 67, menyatu: false, urutan: nUtama + 1,
      judul: '', sub: '', alt: '', tombol: [{ label: '', url: '', gaya: 'utama', klik: 0 }, { label: '', url: '', gaya: 'kedua', klik: 0 }],
      tab: false, mulai: HARI_INI, selesai: '', sasaran: 'semua', jeda: false, oleh: 'Anda',
    };
    const b = edNow;
    while (b.tombol.length < 2) b.tombol.push({ label: '', url: '', gaya: 'kedua', klik: 0 });
    $('[data-ed-judul]').textContent = edBaru ? 'Banner baru' : b.posisi === 'pita' ? 'Ubah pita pengumuman' : 'Ubah banner';
    $(`[name="ed-posisi"][value="${b.posisi}"]`).checked = true;
    $$('[name="ed-posisi"]').forEach((r) => { r.disabled = !edBaru && r.value !== b.posisi; });
    renderPilihanGambar();
    if (b.gambar) { const r = $(`[name="ed-gambar"][value="${b.gambar}"]`); if (r) r.checked = true; }
    ED.fokus.value = b.fokus || 67;
    ED.menyatu.checked = !!b.menyatu;
    ED.judul.value = b.posisi === 'utama' ? b.judul : '';
    ED.pita.value = b.posisi === 'pita' ? b.judul : '';
    ED.sub.value = b.sub || '';
    ED.alt.value = b.alt || '';
    b.tombol.forEach((t, i) => { ED.tb[i].label.value = t.label; ED.tb[i].url.value = t.url; ED.tb[i].gaya.value = t.gaya; });
    ED.tab.checked = !!b.tab;
    ED.mulai.value = b.mulai;
    ED.mulai.min = edBaru ? HARI_INI : '';
    ED.selesai.value = b.selesai;
    ED.sasaran.value = b.sasaran;
    isiUrutan(edBaru ? nUtama + 1 : Math.max(nUtama, 1), b.urutan || nUtama + 1);
    $('[data-ed-file-info]').textContent = 'jpg, png, atau webp sampai 5 MB. Dikompres di browser sebelum dikirim.';
    $('[data-ed-file-info]').classList.remove('is-warn');
    bersihkanSalah();
    $('[data-ed-slot-err]').hidden = true;
    sesuaikanEditor();
    if (pindah) {
      if (location.hash === '#editor') tampilkan('editor', true);
      else location.hash = 'editor';
    }
  };
  const sesuaikanEditor = () => {
    const pita = posisi() === 'pita';
    $('[data-ed-utama]').hidden = pita;
    $('[data-ed-pita]').hidden = !pita;
    $('[data-tb="2"]').hidden = pita;
    $('[data-tb1-h]').textContent = pita ? 'Tombol' : 'Tombol 1';
    $('[data-tb-gaya]').hidden = pita;
    $('[data-ed-urut-wadah]').hidden = pita;
    $('[data-ed-sub-wadah]').hidden = ED.menyatu.checked;
    $('[data-ed-tombol-legend]').textContent = pita ? 'Tombol pita' : 'Tombol';
    const j = ED.judul.value.trim().length;
    const hj = $('[data-ed-judul-hint]');
    hj.textContent = j > 55 ? `${j} karakter. Lebih dari 55, judul jadi tiga baris di HP.` : `${j} karakter. Paling enak dibaca di bawah 55.`;
    hj.classList.toggle('is-warn', j > 55);
    $('[data-ed-sub-hint]').textContent = `${ED.sub.value.trim().length} dari 140 karakter. Tanggal, tempat, dan JP cukup di sini.`;
    $('[data-ed-pita-hint]').textContent = `${ED.pita.value.trim().length} dari 100 karakter. Di HP pita bisa menjadi dua baris.`;
    $('[data-ed-alt-hint]').textContent = ED.menyatu.checked ? 'Wajib: tulis ulang isi tulisan di gambar.' : 'Untuk pembaca layar. Kosongkan bila gambar hanya hiasan.';
    $('[data-ed-fokus-hint]').textContent = `${ED.fokus.value}% dari kiri. Geser sampai bagian penting gambar terlihat di bingkai HP.`;
    const m = ED.mulai.value;
    const s = ED.selesai.value;
    let hint = 'Banner muncul dan turun sendiri sesuai tanggal ini.';
    if (m && s && s >= m && s >= HARI_INI) {
      if (m > HARI_INI) hint = `Tayang ${selisih(m, s) + 1} hari, ${hariTgl(m)} sampai ${hariTgl(s)}. Muncul pukul 00.00, turun pukul 23.59.`;
      else if (m === HARI_INI) hint = `Tayang mulai hari ini sampai ${hariTgl(s)}, ${selisih(m, s) + 1} hari. Turun otomatis pukul 23.59.`;
      else hint = `Sudah tayang sejak ${tglPanjang(m)}. Turun otomatis ${hariTgl(s)} pukul 23.59.`;
    }
    $('[data-ed-tgl-hint]').textContent = hint;
    $('[data-ed-simpan-teks]').textContent = m > HARI_INI ? 'Simpan dan jadwalkan' : edBaru ? 'Simpan dan tayangkan' : 'Simpan perubahan';
  };

  /* Pratinjau: dibangun di ukuran asli (1440 dan 390 px), lalu diperkecil agar pas di bingkai */
  const pitaAktif = () => BANNER.find((b) => b.posisi === 'pita' && !b.jeda && b.mulai <= HARI_INI && b.selesai >= HARI_INI);
  const elPita = (teks, label, baru) => {
    const d = el('div', `px-pita${baru ? ' is-baru' : ''}`);
    const p = el('p', null, `${teks || 'Teks pengumuman'} `);
    if (label) p.append(el('u', null, label));
    d.append(svgIcon('i-megaphone'), p);
    return d;
  };
  const elKepala = () => {
    const h = el('div', 'px-head');
    const img = el('img');
    img.src = 'aset/logo-168.webp';
    img.alt = '';
    const b = el('b', null, 'MGMP Bahasa Inggris');
    b.append(el('small', null, 'SMP Kabupaten Sampang'));
    h.append(img, b, el('i'), el('s'), el('s'), el('s'), el('s'));
    return h;
  };
  const elHero = (d, lebar) => {
    const hero = el('div', `px-hero${d.menyatu ? ' is-menyatu' : ''}${d.redup ? ' is-redup' : ''}`);
    const img = el('img');
    img.src = d.src;
    img.alt = '';
    img.style.objectPosition = lebar ? '50% 50%' : `${d.fokus}% 50%`;
    const layer = el('div', 'px-layer');
    const paper = el('div', 'px-paper ruled');
    paper.append(el('h2', `ruled__title${d.judul ? '' : ' is-kosong'}`, d.judul || 'Judul banner'));
    if (d.sub) paper.append(el('p', 'ruled__text', d.sub));
    const tbs = d.tombol.filter((t) => t.label);
    if (tbs.length) {
      const a = el('div', 'ruled__actions');
      tbs.forEach((t) => a.append(el('span', `px-btn px-btn--${t.gaya}`, t.label)));
      paper.append(a);
    }
    layer.append(paper);
    hero.append(img, layer);
    return hero;
  };
  const dataPv = () => {
    const pita = posisi() === 'pita';
    const tb = ED.tb.map((t, i) => ({ label: t.label.value.trim(), gaya: i === 0 || !pita ? t.gaya.value : 'utama' }));
    if (pita) {
      const b1 = BANNER.filter((b) => b.posisi === 'utama' && !b.jeda).sort((a, b) => a.urutan - b.urutan)[0];
      return {
        pita: { teks: ED.pita.value.trim(), label: tb[0].label, baru: true },
        hero: { src: srcGambar(b1.gambar), fokus: b1.fokus, judul: b1.judul, sub: b1.sub, tombol: b1.tombol, redup: true },
      };
    }
    const p = pitaAktif();
    return {
      pita: p ? { teks: p.judul, label: p.tombol[0].label } : null,
      hero: {
        src: srcGambar(gambarDipilih()), fokus: ED.fokus.value, menyatu: ED.menyatu.checked,
        judul: ED.judul.value.trim(), sub: ED.menyatu.checked ? '' : ED.sub.value.trim(), tombol: tb,
      },
    };
  };
  const renderPv = () => {
    if (!edNow) return;
    const d = dataPv();
    [['lebar', 1440], ['hp', 390]].forEach(([k, w]) => {
      const stage = $(`[data-pv="${k}"]`);
      const px = el('div', `px px--${k}`);
      px.style.width = `${w}px`;
      if (d.pita) px.append(elPita(d.pita.teks, d.pita.label, d.pita.baru));
      px.append(elKepala(), elHero(d.hero, k === 'lebar'));
      stage.replaceChildren(px);
    });
    skala();
  };
  const baselineOf = (x) => {
    const probe = document.createElement('span');
    probe.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline';
    x.prepend(probe);
    const y = probe.getBoundingClientRect().top;
    probe.remove();
    return y;
  };
  const mod = (a, m) => ((a % m) + m) % m;
  /* Garis buku tulis pas di bawah huruf judul, sama dengan js/beranda.js, dengan memperhitungkan skala */
  const rapikanGaris = (paper, s) => {
    const title = $('.ruled__title', paper);
    const text = $('.ruled__text', paper);
    if (!title || !s) return;
    paper.style.setProperty('--text-nudge', '0px');
    const r = parseFloat(getComputedStyle(paper).getPropertyValue('--r')) || 22;
    const top = paper.getBoundingClientRect().top;
    const bTitle = (baselineOf(title) - top) / s;
    paper.style.setProperty('--rule-shift', `${mod(bTitle - r + 1, r).toFixed(2)}px`);
    if (text) {
      let dlt = mod(bTitle - (baselineOf(text) - top) / s, r);
      if (dlt > r / 2) dlt -= r;
      paper.style.setProperty('--text-nudge', `${dlt.toFixed(2)}px`);
    }
  };
  const skala = () => {
    $$('[data-pv-wadah]').forEach((w) => {
      const stage = $('.pv__stage', w);
      const px = stage.firstElementChild;
      if (!px || !w.clientWidth) return;
      const s = w.clientWidth / parseFloat(px.style.width);
      stage.style.transform = `scale(${s})`;
      w.style.height = `${Math.ceil(px.offsetHeight * s)}px`;
      $$('.ruled', px).forEach((p) => rapikanGaris(p, s));
    });
  };
  if ('ResizeObserver' in window) new ResizeObserver(() => { if (viewNow === 'editor') skala(); }).observe($('[data-pv-wadah="lebar"]'));
  if (document.fonts) document.fonts.ready.then(() => { if (viewNow === 'editor') renderPv(); });

  const formEd = $('[data-ed-form]');
  formEd.addEventListener('input', (e) => {
    if (e.target.matches('[aria-invalid]') && e.target.value.trim()) salahEd(e.target, false);
    if (e.target === ED.mulai || e.target === ED.selesai) { salahEd(ED.mulai, false); salahEd(ED.selesai, false); $('#ed-tgl-err').hidden = true; }
    sesuaikanEditor();
    renderPv();
  });
  formEd.addEventListener('change', (e) => {
    if (e.target.name === 'ed-posisi') { bersihkanSalah(); $('[data-ed-slot-err]').hidden = true; }
    sesuaikanEditor();
    renderPv();
  });
  formEd.addEventListener('submit', (e) => e.preventDefault());
  ED.file.addEventListener('change', () => {
    const f = ED.file.files[0];
    const info = $('[data-ed-file-info]');
    if (!f) return;
    const ukuran = f.size < 1048576 ? `${Math.max(1, Math.round(f.size / 1024))} KB` : `${(f.size / 1048576).toLocaleString('id-ID', { maximumFractionDigits: 1 })} MB`;
    if (!/^image\/(png|jpeg|webp)$/.test(f.type)) {
      info.textContent = `${f.name} bukan jpg, png, atau webp. Pilih berkas gambar lain.`;
      info.classList.add('is-warn');
      return;
    }
    if (f.size > 5 * 1048576) {
      info.textContent = `${f.name} berukuran ${ukuran}, lebih dari 5 MB. Kecilkan dulu atau pilih gambar lain.`;
      info.classList.add('is-warn');
      return;
    }
    if (unggahan) URL.revokeObjectURL(unggahan.src);
    unggahan = { src: URL.createObjectURL(f), nama: f.name };
    renderPilihanGambar();
    $('[name="ed-gambar"][value="unggahan"]').checked = true;
    info.textContent = `${f.name}, ${ukuran}. Di mockup gambar hanya ditampilkan di browser ini, tidak diunggah.`;
    info.classList.remove('is-warn');
    renderPv();
  });

  const cekTautan = (v) => {
    if (!v) return null;
    if (/^javascript:/i.test(v)) return 'Tautan javascript: tidak diizinkan.';
    if (/^http:\/\//i.test(v)) return 'Pakai https:// supaya aman.';
    if (/^(wa\.me|www\.|youtu)/i.test(v)) return `Tambahkan https:// di depan, menjadi https://${v}.`;
    if (!/^(\/|https:\/\/[^\s]+\.[^\s]+|mailto:[^\s]+@[^\s]+)/i.test(v) || /\s/.test(v)) return 'Tautan harus diawali /, https://, atau mailto:, tanpa spasi.';
    return null;
  };
  $('[data-ed-simpan]').addEventListener('click', () => {
    bersihkanSalah();
    const slotErr = $('[data-ed-slot-err]');
    slotErr.hidden = true;
    const pita = posisi() === 'pita';
    const salah = [];
    const judul = (pita ? ED.pita : ED.judul).value.trim();
    if (!judul) { salahEd(pita ? ED.pita : ED.judul, true); salah.push(pita ? ED.pita : ED.judul); }
    if (!pita && ED.menyatu.checked && !ED.alt.value.trim()) { salahEd(ED.alt, true); salah.push(ED.alt); }
    ED.tb.slice(0, pita ? 1 : 2).forEach((t) => {
      const l = t.label.value.trim();
      const u = t.url.value.trim();
      if (u && !l) { salahEd(t.label, true); salah.push(t.label); }
      const e = l && !u ? 'Isi tautan tombol ini.' : cekTautan(u);
      if (e) { salahEd(t.url, true, e); salah.push(t.url); }
    });
    const m = ED.mulai.value;
    const s = ED.selesai.value;
    let tglTeks = '';
    if (!m || !s) tglTeks = 'Pilih tanggal mulai dan selesai tayang.';
    else if (s < m) tglTeks = 'Tanggal selesai harus sama dengan atau setelah tanggal mulai.';
    else if (s < HARI_INI) tglTeks = 'Tanggal selesai sudah lewat. Pilih hari ini atau setelahnya.';
    else if (edBaru && m < HARI_INI) tglTeks = 'Tanggal mulai sudah lewat. Pilih hari ini atau setelahnya.';
    if (tglTeks) {
      $('[data-ed-tgl-teks]').textContent = tglTeks;
      $('#ed-tgl-err').hidden = false;
      const f = !m || (edBaru && m < HARI_INI) ? ED.mulai : ED.selesai;
      f.setAttribute('aria-invalid', 'true');
      salah.push(f);
    }
    if (salah.length) { salah[0].focus(); return; }
    /* Aturan slot: maksimal 5 banner utama; pita hanya satu pada satu waktu */
    let slot = '';
    if (pita) {
      const lain = BANNER.find((b) => b.posisi === 'pita' && b.id !== edNow.id && !b.jeda && b.selesai >= m && b.mulai <= s);
      if (lain) slot = `Hanya satu pita yang bisa tayang pada satu waktu, dan pita yang sekarang tayang sampai ${hariTgl(lain.selesai)}. Jeda pita itu dulu, atau mulai tayang setelah tanggal itu.`;
    } else if (edBaru && utamaAktif().length >= MAKS_UTAMA) {
      slot = 'Kelima slot banner utama sudah terpakai, termasuk yang dijeda atau terjadwal. Majukan tanggal selesai salah satu banner, atau tunggu sampai ada yang turun.';
    }
    if (slot) { $('[data-ed-slot-teks]').textContent = slot; slotErr.hidden = false; slotErr.focus(); return; }

    const b = edNow;
    Object.assign(b, {
      posisi: posisi(), judul, sub: pita || ED.menyatu.checked ? '' : ED.sub.value.trim(), alt: ED.alt.value.trim(),
      gambar: pita ? undefined : gambarDipilih(), src: !pita && gambarDipilih() === 'unggahan' ? unggahan.src : undefined,
      fokus: Number(ED.fokus.value), menyatu: !pita && ED.menyatu.checked, tab: ED.tab.checked,
      mulai: m, selesai: s, sasaran: ED.sasaran.value,
    });
    b.tombol = ED.tb.slice(0, pita ? 1 : 2).map((t, i) => ({
      /* hitungan klik dimulai lagi dari 0 bila tautan tombol diganti */
      label: t.label.value.trim(), url: t.url.value.trim(), gaya: pita ? 'utama' : t.gaya.value,
      klik: (b.tombol[i] || {}).url === t.url.value.trim() ? (b.tombol[i].klik || 0) : 0,
    })).filter((t, i) => i === 0 || t.label);
    if (!edBaru) b.diubah = true;
    if (!pita) {
      /* geser urutan banner lain agar tidak ada nomor ganda */
      const urutBaru = Number(ED.urut.value);
      const lain = BANNER.filter((x) => x.posisi === 'utama' && x.id !== b.id).sort((x, y) => x.urutan - y.urutan);
      lain.splice(urutBaru - 1, 0, b);
      lain.forEach((x, i) => { x.urutan = i + 1; });
    }
    const idx = BANNER.findIndex((x) => x.id === b.id);
    if (idx >= 0) BANNER[idx] = b; else BANNER.push(b);
    const nama = pita ? 'pita pengumuman' : `banner "${b.judul}"`;
    catat(`${edBaru ? 'memasang' : 'mengubah'} ${nama}`, edBaru ? 'banner.buat' : 'banner.ubah', 'konten');
    bnBaru = b.id;
    const kapan = m > HARI_INI ? `Mulai tayang ${hariTgl(m)}.` : 'Sudah tayang di Beranda.';
    edNow = null;
    location.hash = 'banner';
    fokusNanti(`#${b.id}-h`);
    toast(`${pita ? 'Pita pengumuman' : 'Banner'} tersimpan. ${kapan}`);
  });

  /* 8. Pengaturan */
  const renderRawat = () => {
    const s = $('[data-rawat]');
    s.setAttribute('aria-checked', String(!!rawat));
    $('[data-rawat-label]').textContent = rawat ? 'Nyala' : 'Mati';
    $('[data-rawat-teks]').textContent = rawat
      ? `Nyala sejak pukul ${rawat}. Pengunjung melihat halaman "Situs sedang dirawat"; dashboard hanya bisa dibuka Admin.`
      : 'Mati. Situs dan dashboard terbuka seperti biasa.';
    $('#rawat').classList.toggle('is-on', !!rawat);
  };
  $('[data-rawat]').addEventListener('click', (e) => {
    if (!rawat) { openDialog($('#rawat-yakin'), e.currentTarget); $('#ry-h').focus(); return; }
    rawat = false;
    catat('mematikan mode pemeliharaan', 'pengaturan.pemeliharaan', 'sistem');
    renderSemua();
    toast('Mode pemeliharaan dimatikan. Situs terbuka lagi untuk semua orang.');
  });
  $('[data-rawat-ya]').addEventListener('click', () => {
    rawat = jamKini();
    menit -= 1;
    catat('menyalakan mode pemeliharaan', 'pengaturan.pemeliharaan', 'sistem');
    $('#rawat-yakin').close();
    renderSemua();
    toast('Mode pemeliharaan menyala. Jangan lupa mematikannya setelah selesai.');
  });

  const domainInfo = () => {
    if (!domainTgl) return null;
    const n = selisih(HARI_INI, domainTgl);
    const ch = n <= 30 ? ['warn', 'i-warn', 'Segera perpanjang'] : n <= 60 ? ['warn', 'i-clock', 'Mendekati batas'] : ['ok', 'i-check', 'Aman'];
    return { n, ch };
  };
  const renderDomain = () => {
    const info = domainInfo();
    const c = $('[data-dm-chip]');
    c.replaceChildren(info ? chip(...info.ch) : chip('warn', 'i-warn', 'Belum dicatat'));
    $('[data-dm-form]').hidden = !!domainTgl;
    const h = $('[data-dm-hasil]');
    h.hidden = !domainTgl;
    if (domainTgl) {
      const ing = [isoTambah(domainTgl, -60), isoTambah(domainTgl, -30)].filter((t) => t > HARI_INI);
      const p = el('p', null, `Berakhir ${hariTgl(domainTgl)}, ${info.n} hari lagi. ${ing.length ? `Pengingat dikirim ${ing.map(tglPanjang).join(' dan ')}.` : 'Masa pengingat sudah mulai; perpanjang secepatnya.'}`);
      const b = tombol('btn btn--ghost btn--s', 'Ubah tanggal', 'i-pen');
      b.dataset.dmUbah = '';
      h.replaceChildren(p, b);
    }
    /* panel di Kesehatan */
    const k = $('[data-dk]');
    const wrap = el('div', 'dk-isi');
    if (domainTgl) {
      wrap.append(chip(...info.ch), el('p', null, `mgmpbigsampang.or.id berakhir ${hariTgl(domainTgl)}, ${info.n} hari lagi.`));
    } else {
      const a = el('a', 'btn btn--secondary btn--s');
      a.href = '#domain';
      a.dataset.ke = 'domain';
      a.append(svgIcon('i-pen'), el('span', null, 'Catat di Pengaturan'));
      wrap.append(chip('warn', 'i-warn', 'Belum dicatat'), el('p', null, 'Tanggal kedaluwarsa mgmpbigsampang.or.id belum dicatat, jadi pengingat 60 dan 30 hari belum berjalan. Domain yang terlewat membuat situs tidak bisa dibuka.'), a);
    }
    k.replaceChildren(wrap);
  };
  $('[data-dm-form]').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = $('#dm-tgl');
    const v = f.value;
    const err = $('#dm-err');
    if (!v || v <= HARI_INI) {
      $('[data-dm-err-teks]').textContent = v ? 'Tanggal itu sudah lewat. Bila domain sudah berakhir, perpanjang di registrar dulu.' : 'Pilih tanggal kedaluwarsa.';
      err.hidden = false;
      f.setAttribute('aria-invalid', 'true');
      f.focus();
      return;
    }
    err.hidden = true;
    f.removeAttribute('aria-invalid');
    domainTgl = v;
    catat(`mencatat tanggal kedaluwarsa domain: ${tglPanjang(v)}`, 'pengaturan.ubah', 'sistem');
    renderSemua();
    fokusNanti('[data-dm-hasil]');
    toast('Tanggal kedaluwarsa domain tersimpan. Pengingat perpanjangan aktif.');
  });
  $('#dm-tgl').addEventListener('input', () => { $('#dm-err').hidden = true; $('#dm-tgl').removeAttribute('aria-invalid'); });

  /* Tarif iuran per golongan: berlaku mulai bulan tertentu, bulan sebelumnya tidak berubah (PLANNING §8.3) */
  const tarifKini = (g) => TARIF.filter((t) => t.gol === g && t.mulai <= '2026-12').slice(-1)[0];
  const tarifTerjadwal = (g) => TARIF.find((t) => t.gol === g && t.mulai > '2026-12');
  const rpTarif = (n) => (n ? rp(n) : 'Tidak ditagih');
  const rpTarifKalimat = (n) => (n ? rp(n) : 'tidak ditagih');
  const iuHasil = { teks: '', prev: null };
  const renderTarif = () => {
    const tb = el('table', 'iu-tabel');
    const cap = el('caption', 'sr-only', 'Tarif iuran per golongan yang berlaku sekarang');
    const head = el('tr');
    ['Golongan', 'Anggota aktif', 'Per bulan'].forEach((t) => { const th = el('th', null, t); th.scope = 'col'; head.append(th); });
    const body = el('tbody');
    Object.entries(GOL).forEach(([g, d]) => {
      const tr = el('tr');
      const th = el('th');
      th.scope = 'row';
      th.append(el('b', null, `Golongan ${g}`), el('span', null, d.nama));
      const k = tarifKini(g);
      const j = tarifTerjadwal(g);
      const td = el('td', 'iu-rp', rpTarif(k.nominal));
      if (j) td.append(el('small', null, `${rpTarif(j.nominal)} mulai ${namaBulan(j.mulai)}`));
      tr.append(th, el('td', 'iu-n', `${d.n} orang`), td);
      body.append(tr);
    });
    const thead = el('thead');
    thead.append(head);
    tb.append(cap, thead, body);
    const total = Object.entries(GOL).reduce((t, [g, d]) => t + d.n * tarifKini(g).nominal, 0);
    $('[data-iu-kini]').replaceChildren(tb, el('p', 'rs-muted', `Bila semua lunas, iuran masuk ${rp(total)} sebulan. Berlaku sejak ${namaBulan('2026-01')}.`));
    const terjadwal = TARIF.filter((t) => t.mulai > '2026-12');
    $('[data-iu-riwayat]').replaceChildren(...terjadwal.map((t) => {
      const li = el('li');
      li.append(el('b', null, `Golongan ${t.gol}, ${rpTarif(t.nominal)}`), `mulai ${namaBulan(t.mulai)}`, chip('abu', 'i-clock', 'Terjadwal'));
      return li;
    }));
    const h = $('[data-iu-hasil]');
    h.hidden = !iuHasil.teks;
    if (iuHasil.teks) {
      const sp = el('span', null, iuHasil.teks);
      const u = tombol('link-btn', 'Urungkan', 'i-undo', ': tarif baru');
      u.dataset.urungTarif = '';
      h.replaceChildren(sp, u);
    }
  };
  const iuGol = $('[data-iu-gol]');
  const iuNom = $('#iu-nominal');
  const iuMulai = $('[data-iu-mulai]');
  iuMulai.replaceChildren(...['2027-01', '2027-02', '2027-03', '2027-04', '2027-05', '2027-06', '2027-07'].map((m) => { const o = el('option', null, namaBulan(m)); o.value = m; return o; }));
  const nilaiNom = () => { const d = iuNom.value.replace(/\D/g, ''); return d === '' ? null : Number(d); };
  const renderIuPratinjau = () => {
    const n = nilaiNom();
    const g = iuGol.value;
    const k = tarifKini(g);
    const p = $('[data-iu-pratinjau]');
    if (n === null || n === k.nominal) { p.textContent = ''; return; }
    const bulanSebelum = iuMulai.value === '2027-01' ? 'Desember 2026' : namaBulan(`2027-${String(Number(iuMulai.value.slice(5)) - 1).padStart(2, '0')}`);
    p.textContent = n
      ? `Mulai tagihan ${namaBulan(iuMulai.value)}, ${GOL[g].n} anggota golongan ${g} ditagih ${rp(n)} per bulan, atau ${rp(n * GOL[g].n)} sebulan. Tagihan sampai ${bulanSebelum} tetap ${rpTarifKalimat(k.nominal)}.`
      : `Mulai ${namaBulan(iuMulai.value)}, ${GOL[g].n} anggota golongan ${g} tidak ditagih lagi. Tagihan sampai ${bulanSebelum} tetap ${rp(k.nominal)}.`;
  };
  const isiForm = () => {
    const t = tarifTerjadwal(iuGol.value);
    iuNom.value = t ? t.nominal.toLocaleString('id-ID') : '';
    iuMulai.value = t ? t.mulai : '2027-01';
    $('#iu-nominal-err').hidden = true;
    iuNom.removeAttribute('aria-invalid');
    renderIuPratinjau();
  };
  iuNom.addEventListener('input', () => {
    const n = nilaiNom();
    iuNom.value = n === null ? '' : n.toLocaleString('id-ID');
    $('#iu-nominal-err').hidden = true;
    iuNom.removeAttribute('aria-invalid');
    renderIuPratinjau();
  });
  iuMulai.addEventListener('change', renderIuPratinjau);
  iuGol.addEventListener('change', isiForm);
  const bukaTarif = (buka) => {
    $('[data-iu-form]').hidden = !buka;
    $('[data-iu-buka]').hidden = buka;
    $('[data-iu-buka]').setAttribute('aria-expanded', String(buka));
    if (buka) { isiForm(); iuGol.focus(); } else $('[data-iu-buka]').focus();
  };
  $('[data-iu-buka]').addEventListener('click', () => bukaTarif(true));
  $('[data-iu-batal]').addEventListener('click', () => bukaTarif(false));
  $('[data-iu-form]').addEventListener('submit', (e) => {
    e.preventDefault();
    const n = nilaiNom();
    const g = iuGol.value;
    const k = tarifKini(g);
    let teks = '';
    if (n === null) teks = 'Isi tarif dalam rupiah. Isi 0 bila golongan ini tidak ditagih.';
    else if (n > 0 && n < 1000) teks = 'Tarif paling sedikit Rp 1.000, atau 0 bila tidak ditagih.';
    else if (n > 100000) teks = 'Lebih dari Rp 100.000 per bulan. Periksa lagi angkanya.';
    else if (n === k.nominal) teks = `Tarif sama dengan yang berlaku sekarang, ${rpTarifKalimat(k.nominal)}.`;
    if (teks) {
      $('[data-iu-err-teks]').textContent = teks;
      $('#iu-nominal-err').hidden = false;
      iuNom.setAttribute('aria-invalid', 'true');
      iuNom.focus();
      return;
    }
    iuHasil.prev = TARIF.map((t) => ({ ...t }));
    const lama = TARIF.findIndex((t) => t.gol === g && t.mulai > '2026-12');
    if (lama >= 0) TARIF.splice(lama, 1);
    TARIF.push({ gol: g, nominal: n, mulai: iuMulai.value });
    iuHasil.teks = `Golongan ${g}: ${n ? rp(n) : 'tidak ditagih'} mulai ${namaBulan(iuMulai.value)}. Bendahara mendapat notifikasi.`;
    catat(`menjadwalkan tarif iuran golongan ${g} ${n ? rp(n) : 'Rp 0'} mulai ${namaBulan(iuMulai.value)}`, 'iuran.aturTarif', 'keuangan');
    $('[data-iu-form]').hidden = true;
    $('[data-iu-buka]').hidden = false;
    $('[data-iu-buka]').setAttribute('aria-expanded', 'false');
    renderSemua();
    fokusNanti('[data-iu-hasil]');
    toast(iuHasil.teks);
  });
  const urungTarif = () => {
    TARIF.splice(0, TARIF.length, ...iuHasil.prev);
    catat('membatalkan jadwal tarif iuran baru', 'iuran.aturTarif', 'keuangan');
    iuHasil.teks = '';
    renderSemua();
    fokusNanti('[data-iu-buka]');
    toast('Dibatalkan. Tarif per golongan tidak berubah.');
  };

  /* 9. Kesehatan */
  const WR = [['Sab', '5 Des', 1.2], ['Min', '6 Des', 0.9], ['Sen', '7 Des', 1.3], ['Sel', '8 Des', 1.4], ['Rab', '9 Des', 1.6], ['Kam', '10 Des', 1.5], ['Jum', '11 Des', 1.3]];
  const KUOTA = [
    { nama: 'Penyimpanan Drive', isi: 3.2, maks: 15, teks: '3,2 GB dari 15 GB', ket: 'Dibagi dengan Gmail organisasi. Foto dikompres sekitar 300 KB.' },
    { nama: 'Email hari ini', isi: 12, maks: 100, teks: '12 dari 100', ket: 'Hanya untuk hal penting; notifikasi utama lewat dashboard.' },
    { nama: 'Waktu trigger hari ini', isi: 4, maks: 90, teks: '4 dari 90 menit', ket: 'Tagihan bulanan, tutup presensi, pengingat, dan cadangan.' },
    { nama: 'Permintaan bersamaan tertinggi', isi: 22, maks: 30, teks: '22 dari sekitar 30', ket: 'Sabtu, 28 November, saat 41 guru memindai QR presensi Rapat rutin November. Permintaan yang tertolak dicoba ulang otomatis.', warn: 'Perlu dipantau' },
  ];
  const SS = [['MGMP_DB_Utama', 1284, 'log_aktivitas'], ['MGMP_DB_Konten', 1906, 'media'], ['MGMP_DB_Kegiatan', 2640, 'presensi'], ['MGMP_DB_Keuangan', 1903, 'iuran']];
  const renderKesehatan = () => {
    const ly = [
      { nama: 'Situs publik', ket: rawat ? 'Cloudflare Pages. Menampilkan halaman pemeliharaan.' : 'Cloudflare Pages. Terakhir diperbarui Rabu, 9 Desember.', st: rawat ? ['warn', 'i-power', 'Pemeliharaan'] : ['ok', 'i-check', 'Normal'] },
      { nama: 'Server data', ket: 'Google Apps Script. Nilai tengah waktu jawab hari ini 1,3 detik.', st: ['ok', 'i-check', 'Normal'] },
      { nama: 'Masuk dengan Google', ket: 'Google Identity Services. 38 kali masuk hari ini.', st: ['ok', 'i-check', 'Normal'] },
      {
        nama: 'Cadangan mingguan', id: 'cadangan', st: cadangan.jalan ? ['abu', 'i-refresh', 'Berjalan'] : ['ok', 'i-check', 'Berhasil'],
        ket: cadangan.jalan ? 'Menyalin 4 spreadsheet ke folder Backup.' : `Terakhir ${cadangan.waktu}: 4 spreadsheet ke folder Backup, 8 salinan terakhir disimpan. Berikutnya Minggu, 13 Desember, 02.00.`,
      },
    ];
    $('[data-layanan]').replaceChildren(...ly.map((l) => {
      const li = el('li', `ly${l.id === 'cadangan' && cadangan.jalan ? ' is-jalan' : ''}`);
      const kanan = el('div', 'ly__kanan');
      kanan.append(chip(...l.st));
      if (l.id === 'cadangan') {
        const b = tombol('btn btn--secondary btn--s', 'Cadangkan sekarang', 'i-database');
        b.dataset.cadangkan = '';
        b.disabled = cadangan.jalan;
        kanan.append(b);
      }
      li.append(el('p', 'ly__nama', l.nama), el('p', 'ly__ket', l.ket), kanan);
      return li;
    }));
    const pill = $('[data-ly-pill]');
    pill.textContent = rawat ? 'Pemeliharaan' : 'Semua normal';
    pill.className = `pill ${rawat ? 'is-warn' : 'is-ok'}`;
    $('[data-wr]').replaceChildren(...WR.map(([h, t, v], i) => {
      const li = el('li', i === WR.length - 1 ? 'is-hari-ini' : '');
      const bar = el('span', 'bar bar--target');
      bar.setAttribute('aria-hidden', 'true');
      bar.style.setProperty('--p', Math.round((v / 4) * 100));
      bar.style.setProperty('--t', 75);
      bar.append(el('span'));
      li.append(el('span', null, i === WR.length - 1 ? 'Hari ini' : `${h} ${t.split(' ')[0]}`), bar, el('b', null, `${v.toLocaleString('id-ID')} dtk`));
      return li;
    }));
    $('[data-kuota]').replaceChildren(...KUOTA.map((q) => {
      const li = el('li', q.warn ? 'is-warn' : '');
      const atas = el('p', 'kq-atas');
      atas.append(el('span', null, q.nama), el('b', null, q.teks));
      const bar = el('span', 'bar');
      bar.setAttribute('aria-hidden', 'true');
      bar.style.setProperty('--p', Math.round((q.isi / q.maks) * 100));
      bar.append(el('span'));
      const ket = el('p', 'kq-ket');
      if (q.warn) ket.append(chip('warn', 'i-warn', q.warn));
      ket.append(el('span', null, q.ket));
      li.append(atas, bar, ket);
      return li;
    }));
    $('[data-ss]').replaceChildren(...SS.map(([f, n, t]) => {
      const tr = el('tr');
      const td3 = el('td');
      td3.append(kode(t));
      tr.append(el('td', null, f), el('td', null, n.toLocaleString('id-ID')), td3);
      return tr;
    }));
  };
  const cadangkan = () => {
    cadangan.jalan = true;
    renderKesehatan();
    $('#ly-h').setAttribute('tabindex', '-1');
    $('#ly-h').focus();
    setTimeout(() => {
      cadangan.jalan = false;
      cadangan.waktu = `hari ini, ${jamKini()}`;
      catat('menjalankan cadangan manual 4 spreadsheet', 'cadangan.jalankan', 'sistem');
      renderSemua();
      fokusNanti('[data-cadangkan]');
      toast('Cadangan selesai: 4 spreadsheet tersalin ke folder Backup. Salinan terlama dihapus, 8 tetap tersimpan.');
    }, 1600);
  };

  /* 10. Log aktivitas */
  const SARING_LG = [['semua', 'Semua'], ['akses', 'Peran dan akses'], ['konten', 'Konten dan kegiatan'], ['keuangan', 'Keuangan'], ['sistem', 'Sistem']];
  let saringLg = 'semua';
  const renderLog = () => {
    $('[data-lg-saring]').replaceChildren(...SARING_LG.map(([k, nama]) => {
      const b = el('button');
      b.type = 'button';
      b.dataset.saringLg = k;
      b.setAttribute('aria-pressed', String(k === saringLg));
      b.append(nama, ' ', el('span', 'saring__n', String(LOG.filter((x) => k === 'semua' || x.j === k).length)));
      return b;
    }));
    const daftar = LOG.filter((x) => saringLg === 'semua' || x.j === saringLg);
    $('[data-log]').replaceChildren(...(daftar.length ? daftar.map((x) => {
      const li = el('li', `lg${x.baru ? ' is-baru' : ''}`);
      const isi = el('p', 'lg__isi');
      isi.append(el('b', null, x.s), x.p ? ` (${x.p}) ` : ' ', `${x.isi}.`);
      const kd = el('p', 'lg__kode');
      kd.append(kode(x.k));
      li.append(el('p', 'lg__waktu', x.w), isi, kd);
      return li;
    }) : [el('li', 'lg-kosong', 'Belum ada catatan di kelompok ini.')]));
  };
  $('[data-lg-saring]').addEventListener('click', (e) => {
    const b = e.target.closest('[data-saring-lg]');
    if (!b) return;
    saringLg = b.dataset.saringLg;
    renderLog();
    $(`[data-saring-lg="${saringLg}"]`).focus();
  });

  /* 11. Klik bersama */
  const renderSemua = () => {
    renderAngka();
    renderDigest();
    renderJabatan();
    renderAkun();
    renderBanner();
    renderRawat();
    renderDomain();
    renderTarif();
    renderKesehatan();
    renderLog();
  };
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-peran], [data-urung-peran], [data-bn-baru], [data-ubah-bn], [data-jeda], [data-ke], [data-dm-ubah], [data-urung-tarif], [data-cadangkan]');
    if (!t) return;
    if (t.dataset.peran) bukaPeran(t.dataset.peran, t);
    else if ('urungPeran' in t.dataset) urungPeran();
    else if ('bnBaru' in t.dataset) bukaEditor(null);
    else if (t.dataset.ubahBn) bukaEditor(t.dataset.ubahBn);
    else if (t.dataset.jeda) {
      const b = BANNER.find((x) => x.id === t.dataset.jeda);
      b.jeda = !b.jeda;
      catat(`${b.jeda ? 'menjeda' : 'menayangkan lagi'} ${b.posisi === 'pita' ? 'pita pengumuman' : `banner "${b.judul}"`}`, 'banner.jeda', 'konten');
      renderSemua();
      fokusNanti(`[data-jeda="${b.id}"]`);
      toast(b.jeda ? `Dijeda: ${b.posisi === 'pita' ? 'pita pengumuman' : b.judul}. Tidak tampil di Beranda sampai ditayangkan lagi.` : `Tayang lagi: ${b.posisi === 'pita' ? 'pita pengumuman' : b.judul}.`);
    } else if (t.dataset.ke) { e.preventDefault(); keBagian(t.dataset.ke); }
    else if ('dmUbah' in t.dataset) {
      $('#dm-tgl').value = domainTgl;
      $('[data-dm-form]').hidden = false;
      $('[data-dm-hasil]').hidden = true;
      $('#dm-tgl').focus();
    } else if ('urungTarif' in t.dataset) urungTarif();
    else if ('cadangkan' in t.dataset) cadangkan();
  });
  dPr.addEventListener('close', () => setTimeout(fokusCadangan, 0));
  /* Lembar Menu (HP) mengembalikan fokus ke tombol Menu saat tertutup; pindahkan lagi ke judul tampilan tujuan */
  $$('#menu-sheet [data-view-link]').forEach((a) => a.addEventListener('click', () => {
    setTimeout(() => { const t = $(JUDUL_VIEW[a.dataset.viewLink]); if (t) t.focus({ preventScroll: true }); }, 60);
  }));

  /* Mulai */
  const awal = location.hash.slice(1);
  tampilkan(NAMA_VIEW[awal] ? awal : 'pengguna', false);
  if (BAGIAN[awal]) keBagian(awal);
})();
