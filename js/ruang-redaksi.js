/* Mockup Ruang Redaksi (Koordinator Bidang Publikasi dan Dokumentasi). Kerangka bersama ada di dashboard.js.
   1 data contoh · 2 alat bantu · 3 tampilan · 4 Beranda · 5 naskah · 6 penyunting · 7 dokumentasi · 8 lembar kontak
   9 banner · 10 klik bersama */
(() => {
  'use strict';
  const { $, $$, el, svgIcon, toast, openDialog } = window.Dash;

  /* 1. Data contoh. Di situs asli diambil dari tab `berita`, `album`, `media`, `banner`, dan `agenda`.
        Kegiatan sama dengan Ruang Administrasi; berita terbit sama dengan Beranda; 17 dari 18 sama dengan Ruang Kendali. */
  const HARI_INI = '2026-12-11';
  const KINI = '2026-12-11T10:30';
  const BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  const BLN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  const SAYA = 'Siti Nurul Azizah, S.Pd.';
  const BIDANG = {
    asesmen: 'Evaluasi dan Asesmen', kompetensi: 'Pengembangan Kompetensi Guru', literasi: 'Literasi dan Karya Inovatif',
    publikasi: 'Publikasi dan Dokumentasi', sekretaris: 'Sekretaris',
  };
  const KATEGORI = ['Kegiatan', 'Pengumuman', 'Materi', 'Panduan'];
  const GAMBAR = {
    workshop: { src: 'aset/ilustrasi/workshop.svg', nama: 'Workshop' },
    kelas: { src: 'aset/ilustrasi/kelas.svg', nama: 'Kelas' },
    rapat: { src: 'aset/ilustrasi/rapat.svg', nama: 'Rapat' },
    speech: { src: 'aset/ilustrasi/speech.svg', nama: 'Lomba' },
    anggota: { src: 'aset/ilustrasi/anggota.svg', nama: 'Anggota' },
    materi: { src: 'aset/ilustrasi/materi.svg', nama: 'Materi' },
  };

  /* Kegiatan yang perlu didokumentasikan. 15 kegiatan lain tahun ini sudah lengkap. */
  const KEG_LAIN = 15;
  const KEG_LAIN_DIBERITAKAN = 15;
  const KEGIATAN = [
    { id: 'd1', tgl: '2026-11-21', judul: 'Workshop Asesmen Formatif', tempat: 'SMPN 2 Sampang', video: 'tidak', notulen: 'tidak' },
    { id: 'd2', tgl: '2026-11-25', judul: 'Lomba menulis guru, Hari Guru Nasional', tempat: 'SMPN 1 Sampang', video: '26 Nov', notulen: 'tidak' },
    { id: 'd3', tgl: '2026-11-28', judul: 'Rapat rutin November', tempat: 'SMPN 1 Camplong', video: 'tidak', notulen: '30 Nov' },
    { id: 'd4', tgl: '2026-12-14', judul: 'Workshop Deep Learning untuk Guru Bahasa Inggris', tempat: 'SMPN 1 Sampang', petugas: 'Hasan Basri, S.Pd.', notulen: 'tidak' },
    { id: 'd5', tgl: '2026-12-21', judul: 'Rapat rutin Desember', tempat: 'SMPN 1 Torjun', notulen: 'nanti' },
    { id: 'd6', tgl: '2027-01-16', judul: 'Speech Contest antar-SMP 2027', tempat: 'GOR Sampang', jauh: true },
  ];

  /* Naskah: diajukan (perlu disunting), draf, terjadwal, terbit, dikembalikan. Nama anggota di luar pengurus adalah rekaan. */
  const NASKAH = [
    {
      id: 'n1', status: 'diajukan', kategori: 'Kegiatan', kegiatan: 'd1', sampul: 'workshop',
      judul: 'Workshop Asesmen Formatif MGMP Bahasa Inggris SMP Kabupaten Sampang Tahun 2026',
      ringkasan: '',
      isi: 'Sebanyak 38 guru Bahasa Inggris SMP se-Kabupaten Sampang mengikuti Workshop Asesmen Formatif di SMPN 2 Sampang, Sabtu (21/11). Workshop ini diselenggarakan Bidang Evaluasi dan Asesmen MGMP.\n\nPeserta berlatih menyusun exit ticket, rubrik sederhana, dan memberi umpan balik tertulis yang membangun. Tiap kelompok lalu mencoba instrumennya pada rekaman kelas dan membahas hasilnya bersama.\n\nMateri dan contoh instrumen sudah bisa diunduh anggota di Bank Materi. Peserta yang hadir mendapat sertifikat 4 JP.',
      penulis: 'Siti Aisyiyah, S.Pd.', bidang: 'asesmen', diajukan: '9 Desember, 14.10', urut: 1,
    },
    {
      id: 'n2', status: 'diajukan', kategori: 'Pengumuman', kegiatan: 'd4', sampul: 'kelas',
      judul: 'Kursi Workshop Deep Learning tinggal 23',
      ringkasan: 'Masih ada 23 kursi untuk workshop Senin, 14 Desember, di SMPN 1 Sampang. Bersertifikat 4 JP.',
      isi: 'Pendaftaran Workshop Deep Learning untuk Guru Bahasa Inggris masih dibuka. Sampai Kamis (10/12), 37 guru sudah mendaftar dari kuota 60 kursi.\n\nWorkshop berlangsung Senin, 14 Desember 2026, pukul 08.00 sampai 12.00 di SMPN 1 Sampang. Peserta diminta membawa laptop; materi dibagikan sehari sebelumnya.\n\nDaftar lewat menu Agenda di Ruang Guru.',
      penulis: 'Ariza Fitriyani, S.Pd.', bidang: 'kompetensi', diajukan: '10 Desember, 20.05', urut: 2,
    },
    {
      id: 'n3', status: 'draf', kategori: 'Panduan', kegiatan: '', sampul: 'anggota',
      judul: 'Cara mengirim foto kegiatan lewat Ruang Guru', ringkasan: '',
      isi: 'Setiap anggota bisa mengirim foto kegiatan MGMP. Buka Ruang Guru, pilih kegiatan di Riwayat kehadiran, lalu ketuk Kirim foto.\n\nKirim foto yang terang dan tidak buram. Foto yang terpilih tampil di Galeri dengan nama pengirimnya.',
      penulis: SAYA, bidang: 'publikasi', diubah: '8 Des',
    },
    {
      id: 'n4', status: 'terjadwal', kategori: 'Pengumuman', kegiatan: 'd6', sampul: 'speech',
      judul: 'Tiga hari lagi pendaftaran Speech Contest ditutup',
      ringkasan: 'Daftarkan siswa Anda sebelum Minggu, 20 Desember. Lomba berlangsung 16 Januari 2027 di GOR Sampang.',
      isi: 'Pendaftaran Speech Contest antar-SMP 2027 ditutup Minggu, 20 Desember 2026. Setiap sekolah boleh mendaftarkan dua siswa.\n\nLomba berlangsung Sabtu, 16 Januari 2027, di GOR Sampang. Juknis lengkap ada di halaman lomba.',
      penulis: SAYA, bidang: 'publikasi', jadwal: { tgl: '2026-12-17', jam: '07:00' },
    },
    { id: 'b1', status: 'terbit', kategori: 'Pengumuman', kegiatan: 'd6', sampul: 'speech', judul: 'Pendaftaran Speech Contest antar-SMP 2027 dibuka sampai 20 Desember', penulis: 'Mardiyah, S.Pd., M.Pd.', bidang: 'literasi', terbit: '2026-12-09', dibaca: 368 },
    { id: 'b2', status: 'terbit', kategori: 'Materi', kegiatan: '', sampul: 'materi', judul: 'Kisi-kisi dan contoh soal sumatif semester ganjil sudah bisa diunduh anggota', penulis: 'Siti Aisyiyah, S.Pd.', bidang: 'asesmen', terbit: '2026-12-04', dibaca: 297 },
    { id: 'b3', status: 'terbit', kategori: 'Kegiatan', kegiatan: 'd3', sampul: 'rapat', judul: 'Rapat rutin November: 41 guru menyusun modul ajar pembelajaran mendalam', penulis: SAYA, bidang: 'publikasi', terbit: '2026-11-28', dibaca: 412 },
    { id: 'b4', status: 'terbit', kategori: 'Kegiatan', kegiatan: 'd2', sampul: 'anggota', judul: 'Juara lomba menulis guru Hari Guru Nasional 2026', penulis: 'Mardiyah, S.Pd., M.Pd.', bidang: 'literasi', terbit: '2026-11-26', dibaca: 254 },
  ];

  /* Album. a1 berisi foto kiriman anggota yang belum dipilih (lembar kontak). */
  const PENGIRIM = ['Moh. Rofiq, S.Pd.', 'Nur Faizah, S.Pd.', 'Hasan Basri, S.Pd.'];
  const FOTO = [
    ['workshop', '0%', 0], ['workshop', '50%', 0], ['workshop', '100%', 0], ['kelas', '0%', 0], ['kelas', '50%', 0],
    ['kelas', '100%', 1], ['rapat', '0%', 1], ['rapat', '50%', 1], ['rapat', '100%', 1],
    ['anggota', '42%', 2], ['anggota', '71%', 2], ['anggota', '100%', 2],
  ].map(([g, pos, p], i) => ({ id: `f${i + 1}`, no: i + 1, src: GAMBAR[g].src, pos, oleh: PENGIRIM[p] }));
  const ALBUM = [
    { id: 'a1', kegiatan: 'd1', judul: 'Workshop Asesmen Formatif', tgl: '2026-11-21', status: 'menunggu', foto: FOTO },
    { id: 'a2', kegiatan: 'd3', judul: 'Rapat rutin November', tgl: '2026-11-28', status: 'terbit', terbit: '29 Nov', jml: 18, video: 0, sampul: 'rapat' },
    { id: 'a3', kegiatan: 'd2', judul: 'Lomba menulis guru, Hari Guru Nasional', tgl: '2026-11-25', status: 'terbit', terbit: '26 Nov', jml: 24, video: 1, sampul: 'anggota' },
    { id: 'a4', kegiatan: '', judul: 'Pelatihan Canva untuk media ajar', tgl: '2026-08-22', status: 'terbit', terbit: '24 Agu', jml: 31, video: 0, sampul: 'materi' },
  ];
  const A1 = ALBUM[0];

  /* Banner utama di Beranda (sama dengan beranda.html). Klik per tombol. */
  const BANNER = [
    { id: 'bn1', judul: 'Workshop Deep Learning untuk Guru Bahasa Inggris', gambar: 'workshop', urutan: 1, mulai: '2026-12-01', selesai: '2026-12-14', sasaran: 'Semua pengunjung', tombol: [['Daftar sekarang', 64], ['Lihat agenda', 23]], jeda: false },
    { id: 'bn2', judul: 'Speech Contest antar-SMP 2027', gambar: 'speech', urutan: 2, mulai: '2026-12-09', selesai: '2026-12-20', sasaran: 'Semua pengunjung', tombol: [['Daftarkan siswa', 33], ['Baca ketentuan', 8]], jeda: false },
    { id: 'bn3', judul: 'Kartu anggota kini ada di HP Anda', gambar: 'anggota', urutan: 3, mulai: '2026-11-01', selesai: '2026-12-31', sasaran: 'Semua pengunjung', tombol: [['Masuk', 12], ['Daftar jadi anggota', 7]], jeda: false },
  ];
  const BANNER_LALU = [
    { judul: 'Hari Guru Nasional 2026: kirim naskah lomba menulis', gambar: 'anggota', mulai: '2026-11-01', selesai: '2026-11-25', klik: 156 },
  ];

  /* 2. Alat bantu */
  const tglObj = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const isoTambah = (s, n) => { const d = tglObj(s); d.setDate(d.getDate() + n); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const tahun = (d) => (d.getFullYear() !== 2026 ? ` ${d.getFullYear()}` : '');
  const tglPendek = (s) => { const d = tglObj(s); return `${d.getDate()} ${BLN[d.getMonth()]}${tahun(d)}`; };
  const tglPanjang = (s) => { const d = tglObj(s); return `${d.getDate()} ${BULAN[d.getMonth()]}${tahun(d)}`; };
  const hariTgl = (s) => { const d = tglObj(s); return `${HARI[d.getDay()]}, ${d.getDate()} ${BULAN[d.getMonth()]}${tahun(d)}`; };
  const selisih = (a, b) => Math.round((tglObj(b) - tglObj(a)) / 864e5);
  const jamTitik = (j) => j.replace(':', '.');
  const namaPendek = (n) => n.split(',')[0];
  const angka = (n) => n.toLocaleString('id-ID');
  const tombol = (cls, teks, ikon, srTambah) => {
    const b = el('button', cls);
    b.type = 'button';
    if (ikon) b.append(svgIcon(ikon));
    b.append(el('span', null, teks));
    if (srTambah) b.append(el('span', 'sr-only', srTambah));
    return b;
  };
  const tautan = (cls, teks, href, ikon) => {
    const a = el('a', cls);
    a.href = href;
    if (ikon) a.append(svgIcon(ikon));
    a.append(el('span', null, teks));
    return a;
  };
  const chip = (cls, ikon, teks) => {
    const s = el('span', `st st--${cls}`);
    s.append(svgIcon(ikon), el('span', null, teks));
    return s;
  };
  let menit = 32;   // jam tiruan: tindakan pertama tercatat pukul 10.32
  const waktuKini = () => `11 Desember, 10.${String(Math.min(menit++, 59)).padStart(2, '0')}`;
  const keg = (id) => KEGIATAN.find((k) => k.id === id);
  const batasDok = (k) => isoTambah(k.tgl, 3);
  const telat = (n) => {
    const k = keg(n.kegiatan);
    if (!k || n.kategori !== 'Kegiatan' || n.status === 'terbit' || k.tgl >= HARI_INI) return null;
    const lewat = selisih(batasDok(k), HARI_INI);
    return lewat > 0 ? `Kegiatan ${tglPanjang(k.tgl)}; batas berita ${tglPanjang(batasDok(k))} sudah lewat ${lewat} hari.` : null;
  };

  const diajukan = () => NASKAH.filter((n) => n.status === 'diajukan').sort((a, b) => a.urut - b.urut);
  const fotoTunggu = () => (A1.status === 'menunggu' ? A1.foto.length : 0);
  const tetap = new Map();   // naskah yang baru diputuskan: tetap tampil di tempat asalnya dengan Urungkan
  let tetapAlbum = false;

  /* 3. Tampilan: #beranda (bawaan), #berita, #galeri, #banner */
  const NAMA_VIEW = { beranda: 'Beranda Redaksi', berita: 'Berita', galeri: 'Galeri', banner: 'Banner beranda' };
  const JUDUL_VIEW = { beranda: '#sapa', berita: '#br-h', galeri: '#gl-h', banner: '#bnr-h' };
  const BAGIAN = { antrean: '#an-h', dokumentasi: '#dk-h', terpopuler: '#tp-h' };
  let viewNow = 'beranda';
  const tampilkan = (nama, fokus) => {
    viewNow = nama;
    $$('[data-view]').forEach((v) => { v.hidden = v.dataset.view !== nama; });
    $$('[data-view-link]').forEach((a) => {
      if (a.dataset.viewLink === nama) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    document.title = `${NAMA_VIEW[nama]}: Ruang Redaksi, MGMP Bahasa Inggris SMP Kabupaten Sampang`;
    renderSemua();
    if (fokus) {
      window.scrollTo(0, 0);
      $(JUDUL_VIEW[nama]).focus({ preventScroll: true });
    }
  };
  const keBagian = (id) => {
    if (viewNow !== 'beranda') {
      history.pushState(null, '', '#beranda');
      tampilkan('beranda', false);
    }
    /* tunggu lembar Menu (HP) tertutup dulu, supaya fokus tidak direbut tombol Menu */
    setTimeout(() => {
      const sec = document.getElementById(id);
      const h = $(BAGIAN[id]);
      if (!sec || !h) return;
      sec.scrollIntoView({ block: 'start' });
      h.focus({ preventScroll: true });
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
    if (!hilang) return;
    const t = $(JUDUL_VIEW[viewNow]);
    if (t) t.focus();
  };
  const fokusDi = (sel) => {
    setTimeout(() => {
      const t = $(`[data-view="${viewNow}"] ${sel}`);
      if (t) t.focus(); else fokusCadangan();
    }, 0);
  };

  /* 4. Beranda */
  const renderAngka = () => {
    const nD = diajukan().length;
    const nF = fotoTunggu();
    const c1 = $('[data-count-berita]');
    c1.hidden = nD === 0;
    c1.firstElementChild.textContent = nD;
    c1.lastElementChild.textContent = `, ${nD} naskah menunggu disunting`;
    const c2 = $('[data-count-galeri]');
    c2.hidden = nF === 0;
    c2.firstElementChild.textContent = nF;
    c2.lastElementChild.textContent = `, ${nF} foto menunggu dipilih`;
    $$('[data-nav-n]').forEach((c) => { c.hidden = nD === 0; c.textContent = nD; });
    $$('[data-nav-n-sr]').forEach((c) => { c.textContent = nD ? `, ${nD} naskah menunggu disunting` : ''; });
    const p = $('[data-an-pill]');
    p.textContent = nD ? `${nD} naskah` : 'Beres';
    p.className = `pill ${nD ? 'is-tunggu' : 'is-ok'}`;
  };

  const linkKe = (teks, id) => { const a = el('a', null, teks); a.href = `#${id}`; a.dataset.ke = id; return a; };
  const linkView = (teks, id) => { const a = el('a', null, teks); a.href = `#${id}`; return a; };
  const renderDigest = () => {
    const d = $('[data-digest]');
    d.replaceChildren();
    const nD = diajukan().length;
    const nF = fotoTunggu();
    if (nD) d.append(linkKe(`${nD} naskah`, 'antrean'), ' menunggu disunting');
    if (nF) d.append(nD ? ' dan ' : '', linkView(`${nF} foto kiriman anggota`, 'galeri'), ' belum dipilih');
    d.append(nD || nF ? '. ' : 'Naskah dan foto kiriman sudah beres. ');
    const lewat = KEGIATAN.filter((k) => dokStatus(k).kode === 'lewat');
    if (lewat.length) d.append('Dokumentasi ', linkKe(lewat[0].judul, 'dokumentasi'), ' sudah lewat batas 3 hari. ');
  };

  const renderAntrean = () => {
    const daftar = NASKAH.filter((n) => n.status === 'diajukan' || (tetap.get(n.id) || {}).asal === 'diajukan')
      .sort((a, b) => (a.urut || 9) - (b.urut || 9));
    $('[data-antrean]').replaceChildren(...(daftar.length ? daftar.map((n) => kartuNaskah(n, 'diajukan'))
      : [el('li', 'nk-kosong', 'Tidak ada naskah yang menunggu. Naskah baru dari bidang lain muncul di sini dan di lonceng notifikasi.')]));
    const draf = NASKAH.filter((n) => n.status === 'draf').length;
    const jadwal = NASKAH.filter((n) => n.status === 'terjadwal').sort((a, b) => (a.jadwal.tgl + a.jadwal.jam).localeCompare(b.jadwal.tgl + b.jadwal.jam));
    const lain = $('[data-an-lain]');
    lain.replaceChildren();
    const bag = [];
    if (draf) bag.push(`${draf} draf Anda`);
    if (jadwal.length) bag.push(`${jadwal.length} berita terjadwal (berikutnya ${hariTgl(jadwal[0].jadwal.tgl)}, ${jamTitik(jadwal[0].jadwal.jam)})`);
    lain.hidden = !bag.length;
    if (bag.length) lain.append(`Juga ada ${bag.join(' dan ')}. `, linkView('Buka Berita', 'berita'));
  };

  const renderFotoRingkas = () => {
    const w = $('[data-ft-ringkas]');
    const dipilihList = A1.foto.filter((f) => pilih.has(f.id));
    if (A1.status === 'terbit') {
      const p = el('p', 'ft-teks');
      p.append('Album ', el('b', null, A1.judul), ` terbit dengan ${A1.jmlTerbit} foto. Tidak ada foto lain yang menunggu dipilih.`);
      const a = el('p', 'ft-aksi');
      a.append(tautan('btn btn--secondary btn--s', 'Lihat galeri', '#galeri', 'i-image'));
      w.replaceChildren(filmRingkas(A1.foto.filter((f) => A1.terpilih.includes(f.id)).slice(0, 3)), p, a);
      return;
    }
    const tampil = (dipilihList.length >= 3 ? dipilihList : [...dipilihList, ...A1.foto.filter((f) => !pilih.has(f.id))]).slice(0, 3);
    const p = el('p', 'ft-teks');
    if (dipilihList.length) p.append(el('b', null, `${dipilihList.length} dari ${A1.foto.length} foto`), ` sudah dilingkari untuk album ${A1.judul}, belum diterbitkan.`);
    else p.append(el('b', null, `${A1.foto.length} foto`), ` kiriman anggota untuk album ${A1.judul}. Lingkari yang layak terbit.`);
    const a = el('p', 'ft-aksi');
    a.append(tautan('btn btn--primary btn--s', 'Pilih foto', '#galeri', 'i-image'));
    w.replaceChildren(filmRingkas(tampil), p, a);
  };

  const renderTerpopuler = () => {
    const batas = isoTambah(HARI_INI, -30);
    const top = NASKAH.filter((n) => n.status === 'terbit' && n.terbit >= batas).sort((a, b) => b.dibaca - a.dibaca).slice(0, 4);
    const maks = Math.max(...top.map((n) => n.dibaca), 1);
    $('[data-tp]').replaceChildren(...top.map((n) => {
      const li = el('li');
      const bar = el('span', 'tp-bar');
      bar.setAttribute('aria-hidden', 'true');
      bar.style.setProperty('--p', Math.round((n.dibaca / maks) * 100));
      bar.append(el('span'));
      li.append(el('span', 'tp-judul', n.judul), el('span', 'tp-n', `${angka(n.dibaca)} kali`), bar);
      return li;
    }));
  };

  /* 5. Kartu naskah: dipakai di Beranda (Perlu disunting) dan halaman Berita */
  const tetapTeks = (n) => {
    if (n.status === 'terbit') return ['is-ok', 'i-check', `Terbit di Beranda, ${n.waktu}. ${n.penulis === SAYA ? 'Ketua' : `${namaPendek(n.penulis)} dan Ketua`} mendapat notifikasi.`];
    if (n.status === 'terjadwal') return ['is-jadwal', 'i-clock', `Terjadwal terbit ${hariTgl(n.jadwal.tgl)}, pukul ${jamTitik(n.jadwal.jam)}.`];
    if (n.status === 'dikembalikan') return ['is-kembali', 'i-undo', `Dikembalikan ke ${namaPendek(n.penulis)}, ${n.waktu}. Catatan: ${n.catatan}`];
    return ['is-jadwal', 'i-check', `Tersimpan sebagai draf, ${n.waktu}.`];
  };
  const kartuNaskah = (n, tab) => {
    const li = el('li', 'nk');
    li.dataset.naskah = n.id;
    const isi = el('div', 'nk__isi');
    const atas = el('p', 'nk__atas');
    atas.append(el('span', 'tag tag--kat', n.kategori));
    const t = tetap.get(n.id);
    const diSini = n.status === tab;   // false: sudah pindah status, tampil dengan hasil + Urungkan
    if (diSini && n.status === 'terjadwal') atas.append(chip('aksen', 'i-clock', `${hariTgl(n.jadwal.tgl)}, ${jamTitik(n.jadwal.jam)}`));
    if (diSini && n.status === 'terbit') atas.append(el('span', null, `Terbit ${tglPanjang(n.terbit)}`));
    if (diSini && n.status === 'draf') atas.append(el('span', null, `Diubah ${n.diubah}`));
    if (diSini && n.status === 'dikembalikan') atas.append(chip('warn', 'i-undo', 'Menunggu perbaikan penulis'));
    isi.append(atas, el('h3', 'nk__judul', n.judul));
    if (n.penulis !== SAYA) {
      const dari = `${n.penulis}, ${n.bidang === 'sekretaris' ? 'Sekretaris' : `Bidang ${BIDANG[n.bidang]}`}.`;
      isi.append(el('p', 'nk__dari', n.diajukan ? `${dari} Diajukan ${n.diajukan}.` : dari));
    } else if (n.status !== 'terbit') isi.append(el('p', 'nk__dari', 'Tulisan Anda.'));
    const tl = diSini ? telat(n) : null;
    if (tl) { const p = el('p', 'nk__telat'); p.append(svgIcon('i-warn'), el('span', null, tl)); isi.append(p); }
    li.append(isi);

    const aksi = el('div', 'nk__aksi');
    if (diSini) {
      if (n.status === 'diajukan') { const b = tombol('btn btn--secondary btn--s', 'Sunting', 'i-pen', `: ${n.judul}`); b.dataset.sunting = n.id; aksi.append(b); }
      if (n.status === 'draf') { const b = tombol('btn btn--secondary btn--s', 'Lanjutkan', 'i-pen', `: ${n.judul}`); b.dataset.sunting = n.id; aksi.append(b); }
      if (n.status === 'terjadwal') { const b = tombol('btn btn--secondary btn--s', 'Ubah', 'i-pen', `: ${n.judul}`); b.dataset.sunting = n.id; aksi.append(b); }
      if (n.status === 'terbit') {
        const s = el('span', 'nk__baca');
        s.append(svgIcon('i-eye'), `${angka(n.dibaca)} kali dibaca`);
        const b = tombol('btn btn--ghost btn--s', 'Lihat', 'i-external', `: ${n.judul}`);
        b.dataset.soon = '';
        aksi.append(s, b);
      }
    }
    if (aksi.childNodes.length) li.append(aksi);

    if (t && t.asal === tab && n.status !== tab) {
      const [cls, ikon, teks] = tetapTeks(n);
      const h = el('p', `nk__hasil ${cls}`);
      h.tabIndex = -1;
      h.dataset.hasil = n.id;
      const s = el('span');
      s.append(svgIcon(ikon), teks);
      const u = tombol('link-btn', 'Urungkan', 'i-undo', `: ${n.judul}`);
      u.dataset.urung = n.id;
      h.append(s, u);
      li.append(h);
    }
    return li;
  };

  const TAB = [['diajukan', 'Perlu disunting'], ['draf', 'Draf'], ['terjadwal', 'Terjadwal'], ['terbit', 'Terbit'], ['dikembalikan', 'Dikembalikan']];
  let tabNow = 'diajukan';
  const renderBerita = () => {
    const n = (st) => NASKAH.filter((x) => x.status === st).length;
    $('[data-br-saring]').replaceChildren(...TAB.filter(([k]) => k !== 'dikembalikan' || n(k) || tabNow === k).map(([k, nama]) => {
      const b = el('button');
      b.type = 'button';
      b.dataset.tab = k;
      b.setAttribute('aria-pressed', String(k === tabNow));
      b.append(nama, ' ', el('span', 'saring__n', String(n(k))));
      return b;
    }));
    const urut = {
      diajukan: (a, b) => (a.urut || 9) - (b.urut || 9),
      terjadwal: (a, b) => ((a.jadwal ? a.jadwal.tgl + a.jadwal.jam : '') > (b.jadwal ? b.jadwal.tgl + b.jadwal.jam : '') ? 1 : -1),
      terbit: (a, b) => ((a.terbit || '') < (b.terbit || '') ? 1 : -1),
    }[tabNow] || (() => 0);
    const daftar = NASKAH.filter((x) => x.status === tabNow || (tetap.get(x.id) || {}).asal === tabNow).sort(urut);
    const kosong = {
      diajukan: 'Tidak ada naskah yang menunggu disunting.', draf: 'Tidak ada draf. Pakai Tulis berita untuk memulai.',
      terjadwal: 'Tidak ada berita terjadwal.', terbit: 'Belum ada berita terbit.', dikembalikan: 'Tidak ada naskah yang dikembalikan.',
    }[tabNow];
    $('[data-br-list]').replaceChildren(...(daftar.length ? daftar.map((x) => kartuNaskah(x, tabNow)) : [el('li', 'nk-kosong', kosong)]));
  };
  $('[data-br-saring]').addEventListener('click', (e) => {
    const b = e.target.closest('[data-tab]');
    if (!b) return;
    tabNow = b.dataset.tab;
    renderBerita();
    $(`[data-br-saring] [data-tab="${tabNow}"]`).focus();
  });

  /* 6. Penyunting */
  const dlg = $('#sunting');
  const SN = {
    judul: $('#sn-judul'), ringkas: $('#sn-ringkas'), isi: $('#sn-isi'), kat: $('#sn-kat'), keg: $('#sn-keg'),
    tgl: $('#sn-tgl'), jam: $('#sn-jam'), catatan: $('#sn-catatan'),
  };
  SN.kat.replaceChildren(...KATEGORI.map((k) => { const o = el('option', null, k); o.value = k; return o; }));
  SN.keg.replaceChildren(el('option', null, 'Tidak terkait kegiatan'), ...KEGIATAN.map((k) => {
    const o = el('option', null, `${k.judul}, ${tglPendek(k.tgl)}`);
    o.value = k.id;
    return o;
  }));
  SN.keg.firstElementChild.value = '';
  $('[data-sn-sampul]').replaceChildren(...Object.entries(GAMBAR).map(([k, g]) => {
    const lab = el('label');
    const r = el('input');
    r.type = 'radio';
    r.name = 'sn-sampul';
    r.value = k;
    const img = el('img');
    img.src = g.src;
    img.alt = '';
    img.width = 960;
    img.height = 640;
    lab.append(r, img, el('span', null, g.nama));
    return lab;
  }));
  $('[data-sn-laci]').tabIndex = -1;
  let snNow = null;
  let snBaru = false;
  let idBaru = 0;
  const waktu = () => $('[name="sn-waktu"]:checked').value;
  const sampulDipilih = () => ($('[name="sn-sampul"]:checked') || {}).value || 'workshop';
  const snSalah = (f, on, teks) => {
    if (on) f.setAttribute('aria-invalid', 'true'); else f.removeAttribute('aria-invalid');
    const err = $(`#${f.id}-err`);
    if (err) err.hidden = !on;
    if (teks) $('[data-sn-jadwal-teks]').textContent = teks;
  };
  const jadwalSalah = (on, teks) => {
    [SN.tgl, SN.jam].forEach((f) => { if (on) f.setAttribute('aria-invalid', 'true'); else f.removeAttribute('aria-invalid'); });
    $('#sn-jadwal-err').hidden = !on;
    if (teks) $('[data-sn-jadwal-teks]').textContent = teks;
  };
  const renderPratinjau = () => {
    const j = SN.judul.value.trim();
    const r = SN.ringkas.value.trim();
    $('[data-sn-kartu-img]').src = GAMBAR[sampulDipilih()].src;
    $('[data-sn-kartu-kat]').textContent = SN.kat.value;
    $('[data-sn-kartu-tgl]').textContent = waktu() === 'jadwal' && SN.tgl.value ? tglPanjang(SN.tgl.value) : '11 Desember 2026';
    const kj = $('[data-sn-kartu-judul]');
    kj.textContent = j || 'Judul berita';
    kj.classList.toggle('is-kosong', !j);
    const kr = $('[data-sn-kartu-ringkas]');
    kr.textContent = r || 'Ringkasan belum ditulis.';
    kr.classList.toggle('is-kosong', !r);
    const pj = j.length;
    const hj = $('[data-sn-judul-hint]');
    hj.textContent = pj > 70 ? `${pj} karakter. Lebih dari 70 karakter, jadi judul terpotong di kartu Beranda.` : `${pj} karakter. Di bawah 70 karakter supaya utuh di kartu Beranda.`;
    hj.classList.toggle('is-warn', pj > 70);
    $('[data-sn-ringkas-hint]').textContent = `${r.length} dari 160 karakter. Tampil di kartu Beranda dan pratinjau WhatsApp.`;
    const jd = waktu() === 'jadwal';
    $('[data-sn-jadwal]').hidden = !jd;
    $('[data-sn-terbit-teks]').textContent = jd ? 'Jadwalkan' : 'Terbitkan';
  };
  const snMode = (kembali) => {
    $('[data-sn-catatan]').hidden = !kembali;
    $('[data-sn-biasa]').hidden = kembali;
    $('[data-sn-mode-kembali]').hidden = !kembali;
    snSalah(SN.catatan, false);
    if (kembali) { SN.catatan.focus(); SN.catatan.scrollIntoView({ block: 'center' }); }
  };
  const bukaSunting = (id, from) => {
    snBaru = !id;
    snNow = id ? NASKAH.find((n) => n.id === id) : {
      id: `n${++idBaru + 10}`, status: 'baru', kategori: 'Kegiatan', kegiatan: '', sampul: 'workshop',
      judul: '', ringkasan: '', isi: '', penulis: SAYA, bidang: 'publikasi',
    };
    const n = snNow;
    $('[data-sn-laci]').textContent = { diajukan: 'Sunting naskah', draf: 'Lanjutkan draf', terjadwal: 'Ubah berita terjadwal', baru: 'Tulis berita' }[n.status] || 'Sunting naskah';
    SN.judul.value = n.judul;
    SN.ringkas.value = n.ringkasan || '';
    SN.isi.value = n.isi || '';
    SN.kat.value = n.kategori;
    SN.keg.value = n.kegiatan || '';
    $(`[name="sn-sampul"][value="${n.sampul}"]`).checked = true;
    const jd = n.status === 'terjadwal';
    $(`[name="sn-waktu"][value="${jd ? 'jadwal' : 'sekarang'}"]`).checked = true;
    SN.tgl.value = jd ? n.jadwal.tgl : '2026-12-14';
    SN.jam.value = jd ? n.jadwal.jam : '07:00';
    SN.catatan.value = '';
    [SN.judul, SN.ringkas, SN.isi].forEach((f) => snSalah(f, false));
    jadwalSalah(false);

    const dari = $('[data-sn-dari]');
    dari.replaceChildren();
    if (n.penulis !== SAYA) {
      const p = el('p');
      p.append(el('b', null, `Dari ${n.penulis}`), `, Koordinator Bidang ${BIDANG[n.bidang]}. Diajukan ${n.diajukan}.`);
      dari.append(p);
      const tl = telat(n);
      if (tl) { const w = el('p', 'nk__telat'); w.append(svgIcon('i-warn'), el('span', null, tl)); dari.append(w); }
    } else if (jd) {
      dari.append(el('p', null, `Terjadwal terbit ${hariTgl(n.jadwal.tgl)}, pukul ${jamTitik(n.jadwal.jam)}. Simpan draf untuk membatalkan jadwal.`));
    }
    $('[data-sn-kembali]').hidden = n.penulis === SAYA;
    $('[data-sn-draf]').hidden = n.penulis !== SAYA;
    snMode(false);
    renderPratinjau();
    openDialog(dlg, from);
    $('.drawer__body', dlg).scrollTop = 0;
    $('[data-sn-laci]').focus();
  };
  [SN.judul, SN.ringkas, SN.isi].forEach((f) => f.addEventListener('input', () => {
    if (f.value.trim()) snSalah(f, false);
    renderPratinjau();
  }));
  [SN.kat, SN.keg].forEach((f) => f.addEventListener('change', renderPratinjau));
  [SN.tgl, SN.jam].forEach((f) => f.addEventListener('input', () => { jadwalSalah(false); renderPratinjau(); }));
  $('[data-sn-sampul]').addEventListener('change', renderPratinjau);
  $('[data-sn-waktu]').addEventListener('change', (e) => { if (e.target.name === 'sn-waktu') { jadwalSalah(false); renderPratinjau(); } });
  SN.catatan.addEventListener('input', () => { if (SN.catatan.value.trim()) snSalah(SN.catatan, false); });
  $('[data-sn-form]').addEventListener('submit', (e) => e.preventDefault());

  const periksa = (lengkap) => {
    const salah = [];
    if (!SN.judul.value.trim()) salah.push(SN.judul);
    if (lengkap && !SN.ringkas.value.trim()) salah.push(SN.ringkas);
    if (lengkap && !SN.isi.value.trim()) salah.push(SN.isi);
    [SN.judul, SN.ringkas, SN.isi].forEach((f) => snSalah(f, salah.includes(f)));
    let jadwalOk = true;
    if (lengkap && waktu() === 'jadwal') {
      if (!SN.tgl.value || !SN.jam.value) { jadwalSalah(true, 'Pilih tanggal dan jam terbit.'); jadwalOk = false; }
      else if (`${SN.tgl.value}T${SN.jam.value}` <= KINI) { jadwalSalah(true, 'Pilih waktu setelah sekarang (11 Desember, 10.30), atau pilih Terbitkan sekarang.'); jadwalOk = false; }
      else jadwalSalah(false);
      if (!jadwalOk) salah.push(SN.tgl);
    }
    if (salah.length) { salah[0].focus(); return false; }
    return true;
  };
  const ambilIsian = (n) => {
    Object.assign(n, {
      judul: SN.judul.value.trim(), ringkasan: SN.ringkas.value.trim(), isi: SN.isi.value.trim(),
      kategori: SN.kat.value, kegiatan: SN.keg.value, sampul: sampulDipilih(),
    });
  };
  const simpan = (statusBaru, ekstra) => {
    const n = snNow;
    const prev = JSON.parse(JSON.stringify(n));
    ambilIsian(n);
    delete n.jadwal;
    Object.assign(n, { status: statusBaru }, ekstra);
    if (snBaru) { NASKAH.push(n); tabNow = statusBaru; }
    else if (prev.status !== statusBaru) tetap.set(n.id, { asal: prev.status, prev });
    dlg.close();
    renderSemua();
    if (!snBaru && prev.status !== statusBaru) fokusDi(`[data-hasil="${n.id}"]`);
    return n;
  };
  $('[data-sn-terbit]').addEventListener('click', () => {
    if (!periksa(true)) return;
    if (waktu() === 'jadwal') {
      const n = simpan('terjadwal', { jadwal: { tgl: SN.tgl.value, jam: SN.jam.value } });
      toast(`Terjadwal: ${n.judul}. Terbit ${hariTgl(n.jadwal.tgl)}, pukul ${jamTitik(n.jadwal.jam)}.`);
    } else {
      const n = simpan('terbit', { terbit: HARI_INI, dibaca: 0, waktu: waktuKini() });
      toast(`Terbit di Beranda: ${n.judul}. ${n.penulis === SAYA ? 'Ketua' : `${namaPendek(n.penulis)} dan Ketua`} mendapat notifikasi.`);
    }
  });
  $('[data-sn-draf]').addEventListener('click', () => {
    if (!periksa(false)) return;
    const n = simpan('draf', { diubah: '11 Des', waktu: waktuKini() });
    toast(`Draf tersimpan: ${n.judul}.`);
  });
  $('[data-sn-kembali]').addEventListener('click', () => snMode(true));
  $('[data-sn-batal]').addEventListener('click', () => { snMode(false); $('[data-sn-kembali]').focus(); });
  $('[data-sn-kirim]').addEventListener('click', () => {
    const c = SN.catatan.value.trim();
    if (!c) { snSalah(SN.catatan, true); SN.catatan.focus(); return; }
    const n = simpan('dikembalikan', { catatan: c, waktu: waktuKini() });
    toast(`Catatan terkirim ke ${namaPendek(n.penulis)}. Naskah kembali ke penulis untuk diperbaiki.`);
  });
  const urungkan = (id) => {
    const n = NASKAH.find((x) => x.id === id);
    const t = tetap.get(id);
    if (!n || !t) return;
    Object.keys(n).forEach((k) => { if (!(k in t.prev)) delete n[k]; });
    Object.assign(n, t.prev);
    tetap.delete(id);
    renderSemua();
    fokusDi(`[data-sunting="${id}"]`);
    toast(`Dibatalkan. ${n.judul} kembali ke daftar ${TAB.find(([k]) => k === n.status)[1]}.`);
  };

  /* 7. Dokumentasi kegiatan: foto, berita, video, notulen */
  const liputan = (k) => {
    const urutan = ['terbit', 'terjadwal', 'diajukan', 'dikembalikan', 'draf'];
    return NASKAH.filter((n) => n.kegiatan === k.id && n.kategori === 'Kegiatan')
      .sort((a, b) => urutan.indexOf(a.status) - urutan.indexOf(b.status))[0];
  };
  const dokItem = (k) => {
    const lalu = k.tgl < HARI_INI;
    const al = ALBUM.find((a) => a.kegiatan === k.id);
    let foto;
    if (!lalu) foto = ['nanti', 'i-clock', 'Setelah acara'];
    else if (!al) foto = ['tunggu', 'i-alert', 'Belum ada'];
    else if (al.status === 'terbit') foto = ['ok', 'i-check', `Terbit ${al.terbit}`];
    else foto = ['tunggu', 'i-clock', `${al.foto.length} menunggu dipilih`];
    const n = liputan(k);
    let berita;
    if (!lalu) berita = ['nanti', 'i-clock', 'Setelah acara'];
    else if (!n) berita = ['tunggu', 'i-alert', 'Belum ada naskah'];
    else berita = {
      terbit: ['ok', 'i-check', `Terbit ${n.terbit ? tglPendek(n.terbit) : ''}`],
      terjadwal: ['tunggu', 'i-clock', `Terjadwal ${n.jadwal ? tglPendek(n.jadwal.tgl) : ''}`],
      diajukan: ['tunggu', 'i-clock', 'Menunggu disunting'],
      dikembalikan: ['tunggu', 'i-undo', 'Diperbaiki penulis'],
      draf: ['tunggu', 'i-pen', 'Masih draf'],
    }[n.status];
    const video = !lalu ? ['nanti', 'i-clock', k.video === 'tidak' ? 'Tidak direkam' : 'Bila direkam'] : k.video === 'tidak' ? ['na', 'i-minus', 'Tidak direkam'] : ['ok', 'i-check', `Terbit ${k.video}`];
    const notulen = k.notulen === 'tidak' ? ['na', 'i-minus', 'Tidak perlu'] : !lalu || k.notulen === 'nanti' ? ['nanti', 'i-clock', 'Dari Sekretaris'] : ['ok', 'i-check', `Dari Sekretaris, ${k.notulen}`];
    return { foto, berita, video, notulen, n };
  };
  const dokStatus = (k) => {
    if (k.tgl >= HARI_INI) return { kode: 'nanti' };
    const it = dokItem(k);
    const lengkap = [it.foto, it.berita, it.video, it.notulen].every(([s]) => s === 'ok' || s === 'na');
    if (lengkap) return { kode: 'lengkap' };
    const sisa = selisih(HARI_INI, batasDok(k));
    return sisa < 0 ? { kode: 'lewat', hari: -sisa } : { kode: 'sisa', hari: sisa };
  };
  const diberitakan = () => KEG_LAIN_DIBERITAKAN + KEGIATAN.filter((k) => k.tgl < HARI_INI && (liputan(k) || {}).status === 'terbit').length;
  const kegSelesai = () => KEG_LAIN + KEGIATAN.filter((k) => k.tgl < HARI_INI).length;
  const barisDok = (k) => {
    const d = tglObj(k.tgl);
    const li = el('li', 'dk');
    const box = el('span', 'dk__tgl');
    box.setAttribute('aria-hidden', 'true');
    box.append(el('b', null, d.getDate()), el('span', null, BLN[d.getMonth()]));
    const kepala = el('div', 'dk__kepala');
    const st = dokStatus(k);
    const ch = {
      nanti: () => chip('abu', 'i-calendar', k.tgl === isoTambah(HARI_INI, 3) ? '3 hari lagi' : `${selisih(HARI_INI, k.tgl)} hari lagi`),
      lengkap: () => chip('ok', 'i-check', 'Lengkap'),
      lewat: () => chip('warn', 'i-warn', 'Lewat batas 3 hari'),
      sisa: () => chip('aksen', 'i-clock', `Sisa ${st.hari} hari`),
    }[st.kode]();
    const sub = st.kode === 'nanti'
      ? `${hariTgl(k.tgl)}, ${k.tempat}. Petugas foto: ${k.petugas ? namaPendek(k.petugas) : 'belum ditentukan'}.`
      : `${tglPanjang(k.tgl)}, ${k.tempat}. ${st.kode === 'lewat' ? `Batas ${tglPanjang(batasDok(k))}, sudah lewat ${st.hari} hari.` : st.kode === 'lengkap' ? 'Semua dokumentasi sudah ada.' : `Batas ${tglPanjang(batasDok(k))}.`}`;
    kepala.append(el('h4', 'dk__judul', k.judul), ch, el('p', 'dk__sub', sub));
    const isi = el('div');
    isi.append(el('span', 'sr-only', `${hariTgl(k.tgl)}. `), kepala);
    li.append(box, isi);
    const it = dokItem(k);
    const dl = el('dl', 'dk__empat');
    [['Foto', it.foto], ['Berita', it.berita], ['Video', it.video], ['Notulen', it.notulen]].forEach(([nama, [s, ikon, teks]]) => {
      const div = el('div', `is-${s}`);
      const dd = el('dd');
      dd.append(svgIcon(ikon), el('span', null, teks));
      div.append(el('dt', null, nama), dd);
      dl.append(div);
    });
    li.append(dl);
    return li;
  };
  const renderDokumentasi = () => {
    $('[data-dk-lead]').textContent = `${diberitakan()} dari ${kegSelesai()} kegiatan 2026 sudah diberitakan. Target: berita dan galeri terbit paling lambat 3 hari setelah acara.`;
    const nilai = { lewat: 0, sisa: 1, lengkap: 2 };
    const lalu = KEGIATAN.filter((k) => k.tgl < HARI_INI).sort((a, b) => (nilai[dokStatus(a).kode] - nilai[dokStatus(b).kode]) || (a.tgl < b.tgl ? 1 : -1));
    const nanti = KEGIATAN.filter((k) => k.tgl >= HARI_INI && !k.jauh);
    $('[data-dk-lalu]').replaceChildren(...lalu.map(barisDok));
    $('[data-dk-nanti]').replaceChildren(...nanti.map(barisDok));
  };

  /* 8. Lembar kontak: lingkari foto yang layak terbit */
  const pilih = new Set();
  let sampul = null;
  const LINGKAR = 'M38 20 C62 6 116 8 134 30 C150 50 138 82 100 91 C64 99 20 90 12 64 C5 42 22 20 56 13 C66 11 76 10 86 11';
  const lingkar = () => {
    const NS = 'http://www.w3.org/2000/svg';
    const s = document.createElementNS(NS, 'svg');
    s.setAttribute('class', 'fr__lingkar');
    s.setAttribute('viewBox', '0 0 150 100');
    s.setAttribute('preserveAspectRatio', 'none');
    s.setAttribute('aria-hidden', 'true');
    const p = document.createElementNS(NS, 'path');
    p.setAttribute('d', LINGKAR);
    p.setAttribute('pathLength', '100');
    s.append(p);
    return s;
  };
  const gambarFoto = (f, cls) => {
    const img = el('img', cls);
    img.src = f.src;
    img.alt = '';
    img.width = 1920;
    img.height = 640;
    img.loading = 'lazy';
    img.style.objectPosition = `${f.pos} 50%`;
    return img;
  };
  const filmRingkas = (foto) => {
    const ol = el('ul', 'film film--ringkas');
    ol.setAttribute('aria-hidden', 'true');
    foto.forEach((f) => {
      const li = el('li', `fr${pilih.has(f.id) || (A1.terpilih || []).includes(f.id) ? ' is-pilih' : ''}`);
      const w = el('div', 'fr__wadah');
      w.append(gambarFoto(f, 'fr__img'), lingkar());
      li.append(w);
      ol.append(li);
    });
    return ol;
  };
  const kontakHitung = () => {
    const h = $('[data-kt-hitung]');
    if (!h) return;
    const s = A1.foto.find((f) => f.id === sampul);
    h.replaceChildren(`${pilih.size} dari ${A1.foto.length} dilingkari`, el('span', null, s ? `. Sampul: foto ${s.no}.` : pilih.size ? '. Belum ada sampul.' : '.'));
  };
  const perbaruiBingkai = (f) => {
    const li = $(`[data-foto="${f.id}"]`);
    if (!li) return;
    const on = pilih.has(f.id);
    li.classList.toggle('is-pilih', on);
    $('.fr__btn', li).setAttribute('aria-pressed', String(on));
    const s = $('.fr__sampul', li);
    s.hidden = !on;
    s.setAttribute('aria-pressed', String(sampul === f.id));
  };
  const perbaruiSemuaBingkai = () => { A1.foto.forEach(perbaruiBingkai); kontakHitung(); };
  const pastikanSampul = () => {
    if (sampul && !pilih.has(sampul)) sampul = null;
    if (!sampul && pilih.size) sampul = A1.foto.find((f) => pilih.has(f.id)).id;
  };
  const renderKontak = () => {
    const nama = PENGIRIM.map(namaPendek);
    $('[data-kt-sub]').textContent = `${hariTgl(A1.tgl)} 2026, SMPN 2 Sampang. Kiriman ${nama.slice(0, -1).join(', ')}, dan ${nama[nama.length - 1]}.`;
    const pill = $('[data-kt-pill]');
    const isi = $('[data-kt-isi]');
    if (A1.status === 'terbit') {
      pill.textContent = 'Terbit';
      pill.className = 'pill is-ok';
      const p = el('p', 'kontak__selesai');
      p.tabIndex = -1;
      p.dataset.albumHasil = '';
      const s = el('span');
      s.append(svgIcon('i-check'), `Album terbit di Galeri dengan ${A1.jmlTerbit} foto, ${A1.waktu}. Sampul: foto ${A1.foto.find((f) => f.id === A1.sampulId).no}. Foto lain tetap tersimpan di Drive.`);
      p.append(s);
      if (tetapAlbum) {
        const u = tombol('link-btn', 'Urungkan', 'i-undo', ': terbitkan album');
        u.dataset.urungAlbum = '';
        p.append(u);
      }
      isi.replaceChildren(p, filmRingkasTerbit());
      return;
    }
    pill.textContent = `${A1.foto.length} menunggu`;
    pill.className = 'pill is-tunggu';
    const alat = el('div', 'kontak__alat');
    const hitung = el('p', 'kontak__hitung');
    hitung.dataset.ktHitung = '';
    hitung.setAttribute('aria-live', 'polite');
    const link = el('div', 'kontak__link');
    const semua = tombol('link-btn', 'Lingkari semua');
    semua.dataset.ktSemua = '';
    const hapus = tombol('link-btn', 'Hapus semua lingkaran');
    hapus.dataset.ktHapus = '';
    link.append(semua, hapus);
    alat.append(hitung, link);
    const tunjuk = el('p', 'kontak__petunjuk');
    tunjuk.append(svgIcon('i-pen'), el('span', null, 'Ketuk foto untuk melingkarinya; ketuk lagi untuk menghapus lingkaran. Foto pertama yang dilingkari menjadi sampul; ganti dengan tombol Sampul.'));
    const ol = el('ul', 'film');
    ol.setAttribute('aria-label', `Lembar kontak ${A1.judul}`);
    A1.foto.forEach((f) => {
      const li = el('li', 'fr');
      li.dataset.foto = f.id;
      const w = el('div', 'fr__wadah');
      const b = el('button', 'fr__btn');
      b.type = 'button';
      b.dataset.lingkari = f.id;
      b.setAttribute('aria-pressed', 'false');
      b.setAttribute('aria-label', `Foto ${f.no} dari ${namaPendek(f.oleh)}`);
      b.append(gambarFoto(f), lingkar());
      const s = el('button', 'fr__sampul');
      s.type = 'button';
      s.dataset.sampul = f.id;
      s.setAttribute('aria-pressed', 'false');
      s.append(svgIcon('i-star'), el('span', null, 'Sampul'), el('span', 'sr-only', ` foto ${f.no}`));
      s.hidden = true;
      w.append(b, s);
      const tepi = el('p', 'fr__tepi');
      tepi.setAttribute('aria-hidden', 'true');
      tepi.append(el('span', 'fr__no', String(f.no)), el('span', 'fr__oleh', namaPendek(f.oleh)));
      li.append(w, tepi);
      ol.append(li);
    });
    const kaki = el('div', 'kontak__kaki');
    kaki.append(el('p', 'rd-muted', 'Foto yang tidak dilingkari tetap tersimpan di Drive dan tidak tampil di situs. Pengirim foto terpilih mendapat notifikasi.'));
    const t = tombol('btn btn--primary', 'Terbitkan album', 'i-send');
    t.dataset.ktTerbit = '';
    kaki.append(t);
    const err = el('p', 'field-error');
    err.dataset.ktErr = '';
    err.hidden = true;
    err.append(svgIcon('i-alert'), el('span', null, 'Lingkari minimal satu foto sebelum menerbitkan album.'));
    isi.replaceChildren(alat, tunjuk, ol, err, kaki);
    perbaruiSemuaBingkai();
  };
  const filmRingkasTerbit = () => {
    const f = A1.foto.filter((x) => A1.terpilih.includes(x.id));
    const ul = filmRingkas(f);
    ul.classList.remove('film--ringkas');
    return ul;
  };
  $('[data-kt-isi]').addEventListener('click', (e) => {
    const b = e.target.closest('[data-lingkari], [data-sampul], [data-kt-semua], [data-kt-hapus], [data-kt-terbit], [data-urung-album]');
    if (!b) return;
    if (b.dataset.lingkari) {
      const f = A1.foto.find((x) => x.id === b.dataset.lingkari);
      if (pilih.has(f.id)) pilih.delete(f.id); else pilih.add(f.id);
      pastikanSampul();
      $('[data-kt-err]').hidden = true;
      perbaruiSemuaBingkai();
      renderFotoRingkas();
    } else if (b.dataset.sampul) {
      sampul = b.dataset.sampul;
      perbaruiSemuaBingkai();
    } else if ('ktSemua' in b.dataset) {
      A1.foto.forEach((f) => pilih.add(f.id));
      pastikanSampul();
      $('[data-kt-err]').hidden = true;
      perbaruiSemuaBingkai();
      renderFotoRingkas();
    } else if ('ktHapus' in b.dataset) {
      pilih.clear();
      sampul = null;
      perbaruiSemuaBingkai();
      renderFotoRingkas();
    } else if ('ktTerbit' in b.dataset) {
      if (!pilih.size) {
        $('[data-kt-err]').hidden = false;
        $('[data-lingkari]').focus();
        return;
      }
      Object.assign(A1, { status: 'terbit', terbit: '11 Des', jmlTerbit: pilih.size, terpilih: [...pilih], sampulId: sampul, waktu: waktuKini() });
      tetapAlbum = true;
      renderSemua();
      $('[data-album-hasil]').focus();
      toast(`Album ${A1.judul} terbit dengan ${A1.jmlTerbit} foto. Pengirim foto terpilih mendapat notifikasi.`);
    } else if ('urungAlbum' in b.dataset) {
      A1.status = 'menunggu';
      tetapAlbum = false;
      renderSemua();
      $('[data-kt-terbit]').focus();
      toast('Album batal diterbitkan. Lingkaran foto tetap tersimpan.');
    }
  });

  const renderAlbum = () => {
    const daftar = ALBUM.filter((a) => a.status === 'terbit').sort((a, b) => (a.id === 'a1' ? -1 : b.id === 'a1' ? 1 : a.tgl < b.tgl ? 1 : -1));
    $('[data-album]').replaceChildren(...daftar.map((a) => {
      const li = el('li', `album${a.id === 'a1' ? ' is-baru' : ''}`);
      const img = a.id === 'a1' ? gambarFoto(A1.foto.find((f) => f.id === A1.sampulId)) : el('img');
      if (a.id !== 'a1') { img.src = GAMBAR[a.sampul].src; img.alt = ''; img.width = 1920; img.height = 640; img.loading = 'lazy'; }
      const isi = el('div', 'album__isi');
      const jml = a.id === 'a1' ? `${A1.jmlTerbit} foto` : `${a.jml} foto${a.video ? `, ${a.video} video` : ''}`;
      isi.append(el('h3', 'album__judul', a.judul), el('p', 'album__sub', `${tglPanjang(a.tgl)}. ${jml}. Terbit ${a.terbit}.`));
      li.append(img, isi);
      return li;
    }));
  };

  /* 9. Banner */
  const klikTotal = (b) => b.tombol.reduce((t, [, n]) => t + n, 0);
  const renderBanner = () => {
    const aktif = BANNER.filter((b) => !b.jeda).length;
    $('[data-bnr-lead]').textContent = `Banner utama di bagian atas Beranda. ${aktif} banner tayang; ${BANNER.length} dari 5 slot terpakai. Banner turun otomatis saat masa tayangnya habis, dan bisa dijeda kapan saja. Editor banner lengkap ada di Ruang Sistem dan dipakai bersama Admin.`;
    $('[data-bnr-list]').replaceChildren(...BANNER.map((b) => {
      const li = el('li', `bn${b.jeda ? ' is-jeda' : ''}`);
      const g = el('div', 'bn__gambar');
      const img = el('img');
      img.src = GAMBAR[b.gambar].src;
      img.alt = '';
      img.width = 1920;
      img.height = 640;
      g.append(img, el('span', 'bn__urut', `Urutan ${b.urutan}`));
      const isi = el('div', 'bn__isi');
      const atas = el('div', 'bn__atas');
      const h = el('h2', 'bn__judul', b.judul);
      h.id = `${b.id}-h`;
      atas.append(h, b.jeda ? chip('abu', 'i-pause', 'Dijeda') : chip('ok', 'i-play', 'Tayang'));
      const meta = el('dl', 'bn__meta');
      const sisa = selisih(HARI_INI, b.selesai);
      [['Posisi', 'Banner utama'], ['Masa tayang', `${tglPendek(b.mulai)} sampai ${tglPendek(b.selesai)}`, sisa <= 7 ? `Turun ${sisa} hari lagi` : ''], ['Sasaran', b.sasaran]].forEach(([k, v, kecil]) => {
        const d = el('div');
        const dd = el('dd', null, v);
        if (kecil) dd.append(el('small', null, kecil));
        d.append(el('dt', null, k), dd);
        meta.append(d);
      });
      const klik = el('div', 'bn__klik');
      klik.append(el('p', 'bn__klik-h', `Klik tombol, ${klikTotal(b)} total`));
      const ul = el('ul');
      const maks = Math.max(...b.tombol.map(([, n]) => n), 1);
      b.tombol.forEach(([nama, n]) => {
        const r = el('li');
        const bar = el('span', 'tp-bar');
        bar.setAttribute('aria-hidden', 'true');
        bar.style.setProperty('--p', Math.round((n / maks) * 100));
        bar.append(el('span'));
        r.append(el('span', null, nama), bar, el('b', null, String(n)));
        ul.append(r);
      });
      klik.append(ul);
      const aksi = el('div', 'bn__aksi');
      const j = tombol('btn btn--secondary btn--s', b.jeda ? 'Tayangkan lagi' : 'Jeda', b.jeda ? 'i-play' : 'i-pause', `: ${b.judul}`);
      j.dataset.jeda = b.id;
      const u = tombol('btn btn--ghost btn--s', 'Ubah', 'i-pen', `: ${b.judul}`);
      u.dataset.soon = '';
      aksi.append(j, u);
      isi.append(atas, meta, klik, aksi);
      li.append(g, isi);
      return li;
    }));
    $('[data-bnr-lalu]').replaceChildren(...BANNER_LALU.map((b) => {
      const li = el('li', 'bn');
      const g = el('div', 'bn__gambar');
      const img = el('img');
      img.src = GAMBAR[b.gambar].src;
      img.alt = '';
      img.width = 1920;
      img.height = 640;
      g.append(img);
      const isi = el('div', 'bn__isi');
      isi.append(el('h3', 'bn__judul', b.judul), el('p', 'rd-muted', `${tglPendek(b.mulai)} sampai ${tglPendek(b.selesai)}. ${b.klik} klik.`));
      li.append(g, isi);
      return li;
    }));
    $('[data-bn-ringkas]').replaceChildren(...BANNER.map((b) => {
      const li = el('li');
      const img = el('img');
      img.src = GAMBAR[b.gambar].src;
      img.alt = '';
      img.width = 1920;
      img.height = 640;
      const sub = el('p', 'bnr-sub');
      const s1 = el('span');
      s1.append(svgIcon(b.jeda ? 'i-pause' : 'i-play'), b.jeda ? 'Dijeda' : 'Tayang');
      const s2 = el('span');
      s2.append(svgIcon('i-pointer'), `${klikTotal(b)} klik`);
      sub.append(s1, s2);
      const sisa = selisih(HARI_INI, b.selesai);
      if (!b.jeda && sisa <= 7) { const s3 = el('span', 'is-warn'); s3.append(svgIcon('i-clock'), `Turun ${sisa} hari lagi`); sub.append(s3); }
      li.append(img, el('p', 'bnr-judul', b.judul), sub);
      return li;
    }));
  };

  /* 10. Klik bersama */
  const renderSemua = () => {
    renderAngka();
    renderDigest();
    renderAntrean();
    renderFotoRingkas();
    renderDokumentasi();
    renderTerpopuler();
    renderBerita();
    renderKontak();
    renderAlbum();
    renderBanner();
  };
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-sunting], [data-urung], [data-tulis], [data-jeda], [data-ke]');
    if (!t) return;
    if (t.dataset.sunting) bukaSunting(t.dataset.sunting, t);
    else if (t.dataset.urung) urungkan(t.dataset.urung);
    else if ('tulis' in t.dataset) bukaSunting(null, t);
    else if (t.dataset.jeda) {
      const b = BANNER.find((x) => x.id === t.dataset.jeda);
      b.jeda = !b.jeda;
      renderSemua();
      fokusDi(`[data-jeda="${b.id}"]`);
      toast(b.jeda ? `Banner dijeda: ${b.judul}. Tidak tampil di Beranda sampai ditayangkan lagi.` : `Banner tayang lagi: ${b.judul}.`);
    } else if (t.dataset.ke) { e.preventDefault(); keBagian(t.dataset.ke); }
  });
  dlg.addEventListener('close', () => setTimeout(fokusCadangan, 0));

  /* Mulai */
  const awal = location.hash.slice(1);
  tampilkan(NAMA_VIEW[awal] ? awal : 'beranda', false);
  if (BAGIAN[awal]) keBagian(awal);
})();
