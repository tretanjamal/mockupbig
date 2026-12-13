/* Mockup Ruang Bidang (Koordinator Bidang), contoh Bidang Literasi dan Karya Inovatif. Kerangka bersama ada di dashboard.js.
   1 data contoh · 2 alat bantu · 3 tampilan · 4 Beranda · 5 English Corner · 6 kurasi · 7 program kerja
   8 perbarui progres · 9 laporan · 10 klik bersama */
(() => {
  'use strict';
  const { $, $$, el, svgIcon, toast, openDialog } = window.Dash;

  /* 1. Data contoh. Di situs asli diambil dari tab `program_kerja`, `karya`, `english_corner`, `laporan_bidang`.
        Angka program sama dengan Ruang Kendali; RAB Speech Contest sama dengan Ruang Keuangan dan Ruang Kendali. */
  const HARI_INI = '2026-12-11';
  const BATAS_DEKAT = '2027-01-01';   // 3 minggu dari hari ini (aturan yang sama dengan Ruang Kendali)
  const BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  const BLN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  const KOORD = 'Mardiyah, S.Pd., M.Pd.';

  /* Program kerja 2026. awal = progres 1 Desember (untuk laporan bulanan). */
  const KARYA_TERBIT_AWAL = 20;
  const KARYA_TARGET = 25;
  const PROGRAM = [
    {
      id: 'g1', n: 'Lomba menulis guru, Hari Guru Nasional', target: 'Lomba terlaksana dengan minimal 15 naskah',
      pj: KOORD, mulai: '2026-10-01', t: '2026-11-25', p: 100, awal: 100,
      bukti: ['Daftar peserta dan naskah.pdf', 'Foto penyerahan hadiah, 12 foto', 'Laporan kegiatan.pdf'],
      catatan: ['25 November', '21 naskah masuk. Juara diumumkan pada peringatan Hari Guru Nasional.'],
    },
    {
      id: 'g2', n: 'English Corner: Word of the Day', target: 'Satu kosakata tiap hari sekolah sepanjang 2026',
      pj: 'Penulis bergiliran, 4 anggota', mulai: '2026-01-05', t: '2026-12-31', p: 90, awal: 82,
      bukti: ['Rekap Januari dan Februari.pdf', 'Rekap Maret dan April.pdf', 'Rekap Mei dan Juni.pdf', 'Rekap Juli dan Agustus.pdf', 'Rekap September dan Oktober.pdf', 'Rekap November.pdf'],
      catatan: ['1 Desember', 'Rekap kosakata November sudah diunggah.'],
    },
    {
      id: 'g3', n: 'Kurasi karya dan praktik baik', target: `${KARYA_TARGET} karya anggota terbit di halaman Karya Inovatif tahun ini`,
      pj: KOORD, mulai: '2026-01-05', t: '2026-12-31', p: 80, awal: 76, otomatis: true,
      bukti: ['Karya terbit triwulan 1.pdf', 'Karya terbit triwulan 2.pdf', 'Karya terbit triwulan 3.pdf', 'Karya terbit Oktober dan November.pdf'],
      catatan: ['3 Desember', 'Satu karya terbit bulan ini. Empat kiriman baru masuk pekan ini.'],
    },
    {
      id: 'g4', n: 'Persiapan Speech Contest antar-SMP 2027', target: 'Juknis, pendaftaran, juri, dan tempat siap sebelum pendaftaran ditutup',
      pj: `${KOORD} bersama panitia`, mulai: '2026-11-16', t: '2026-12-20', p: 45, awal: 25,
      bukti: ['Juknis Speech Contest 2027.pdf'],
      catatan: ['9 Desember', 'Juknis terkirim dan pendaftaran dibuka. Juri dan GOR menunggu RAB disetujui Ketua.'],
    },
    {
      id: 'g5', n: 'Donasi buku cerita untuk perpustakaan sekolah', target: 'Buku cerita bahasa Inggris terkumpul dan diserahkan ke 5 sekolah',
      pj: KOORD, mulai: '2026-12-01', t: '2026-12-23', p: 20, awal: 0,
      bukti: [],
      catatan: ['3 Desember', 'Masih rencana kegiatan. Menunggu data sekolah penerima dari anggota.'],
    },
  ];

  const JENIS_KARYA = {
    praktik: { nama: 'Praktik baik', ikon: 'i-cap' },
    media: { nama: 'Media inovatif', ikon: 'i-image' },
    ptk: { nama: 'PTK ringkas', ikon: 'i-file-text' },
    artikel: { nama: 'Artikel', ikon: 'i-newspaper' },
  };
  /* Kiriman anggota, urut dari yang paling lama menunggu. Nama anggota rekaan. */
  const KARYA = [
    {
      id: 'k1', jenis: 'ptk', judul: 'PTK ringkas: speaking dengan teknik think-pair-share', oleh: 'Siti Holifah, S.Pd.', sekolah: 'SMPN 3 Torjun', dikirim: '5 Des',
      isi: 'Dua siklus di kelas 9. Siswa berpikir sendiri, berdiskusi berpasangan, lalu tampil berbicara. Rata-rata nilai speaking naik dari 64 menjadi 78.',
      lampiran: 'PTK think-pair-share.pdf, 9 halaman',
    },
    {
      id: 'k2', jenis: 'praktik', judul: 'Story mapping untuk teks recount di kelas 8', oleh: 'Lailatul Fitriyah, S.Pd.', sekolah: 'SMPN 2 Camplong', dikirim: '7 Des',
      isi: 'Siswa memetakan alur cerita liburan dengan peta bergambar sebelum menulis. Dilengkapi lembar kerja dan contoh hasil siswa.',
      lampiran: 'Story mapping recount.pdf, 6 halaman',
    },
    {
      id: 'k3', jenis: 'artikel', judul: 'Lima menit small talk untuk membuka kelas', oleh: 'Abd. Wahid, S.Pd.', sekolah: 'SMPN 1 Sreseh', dikirim: '9 Des',
      isi: 'Tips memulai pelajaran dengan obrolan ringan dalam bahasa Inggris, lengkap dengan 20 pertanyaan pembuka yang bisa dipakai bergantian.',
      lampiran: 'Small talk.docx, 3 halaman',
    },
    {
      id: 'k4', jenis: 'media', judul: 'Kartu kosakata bergambar tema pasar tradisional', oleh: 'Moh. Rofiq, S.Pd.', sekolah: 'SMPN 1 Omben', dikirim: '10 Des',
      isi: '24 kartu bergambar barang di pasar Madura dengan kata bahasa Inggrisnya, untuk permainan tebak kata di kelas 7. Siap cetak di kertas A4.',
      lampiran: 'Kartu kosakata pasar.pdf, 6 halaman',
    },
  ];
  KARYA.forEach((k) => { k.status = 'tunggu'; });
  const KARYA_TERBIT_DES = 1;   // sudah terbit bulan ini sebelum hari ini

  /* English Corner: hari ini dan pekan depan (hari sekolah). Penulis bergiliran; nama anggota rekaan. */
  const PENULIS = ['Nur Faizah, S.Pd.', 'Ahmad Fauzi, S.Pd.', 'Ummu Kulsum, S.Pd.', 'Hasan Basri, S.Pd.', KOORD];
  const KATA = [
    { tgl: '2026-12-11', kata: 'resilient', kelas: 'adjective', ipa: '/rɪˈzɪliənt/', arti: 'tangguh; cepat bangkit setelah mengalami kesulitan', contoh: 'Our students are resilient. They try again after every mistake.', penulis: PENULIS[0], terbit: true },
    { tgl: '2026-12-14', kata: 'curious', kelas: 'adjective', ipa: '/ˈkjʊəriəs/', arti: 'ingin tahu', contoh: 'Curious students ask the best questions.', penulis: PENULIS[1] },
    { tgl: '2026-12-15', kata: 'borrow', kelas: 'verb', ipa: '/ˈbɒrəʊ/', arti: 'meminjam', contoh: 'You can borrow this storybook from the library.', penulis: PENULIS[2] },
    { tgl: '2026-12-16', giliran: PENULIS[0] },
    { tgl: '2026-12-17', kata: 'rehearse', kelas: 'verb', ipa: '/rɪˈhɜːs/', arti: 'berlatih sebelum tampil', contoh: 'The finalists rehearse their speeches every afternoon.', penulis: PENULIS[3] },
    { tgl: '2026-12-18', giliran: PENULIS[1] },
  ];
  const KATA_TERBIT_DES = 9;    // hari sekolah 1 sampai 11 Desember

  /* Alur pengajuan yang sedang berjalan di tempat lain (hanya dibaca) */
  const ALUR = [
    {
      jenis: 'RAB kegiatan', ikon: 'i-calc', judul: 'Speech Contest antar-SMP 2027', nilai: 'Rp 3.200.000',
      langkah: [['Diajukan', '8 Des', 'done'], ['Bendahara', '9 Des', 'done'], ['Ketua', 'Sekarang', 'kini'], ['Dana cair', '', '']],
      ket: 'Bendahara: dana cukup. Anda meminta keputusan sebelum 20 Desember supaya GOR bisa dipesan.',
    },
    {
      jenis: 'Kegiatan baru', ikon: 'i-calendar', judul: 'Lomba Story Telling antar-SMP',
      langkah: [['Diusulkan', '8 Des', 'done'], ['Ketua', '9 Des', 'done'], ['Sekretaris', 'Sekarang', 'kini'], ['Kalender', '', '']],
      ket: 'Disetujui Ketua. Sekretaris yang menetapkan tanggalnya; usulan Anda Sabtu, 6 Februari 2027.',
    },
  ];

  const AGENDA = [
    { tgl: '2026-12-20', judul: 'Batas pendaftaran Speech Contest antar-SMP 2027', tempat: 'Daring', ket: '27 siswa dari 18 sekolah sudah mendaftar' },
    { tgl: '2026-12-23', judul: 'Donasi buku cerita bahasa Inggris untuk perpustakaan sekolah', rencana: true },
    { tgl: '2027-01-16', judul: 'Speech Contest antar-SMP 2027', jam: '07.30 sampai 15.00', tempat: 'GOR Sampang' },
    { tgl: '2027-02-06', judul: 'Lomba Story Telling antar-SMP', usulan: true, ket: 'Tanggal usulan, menunggu dijadwalkan Sekretaris' },
  ];

  const TUGAS = [
    { id: 't1', teks: 'Kirim juknis Speech Contest ke semua SMP', tenggat: '2026-12-05', selesai: '4 Des' },
    { id: 't2', teks: 'Kumpulkan data sekolah yang perpustakaannya perlu buku cerita', tenggat: '2026-12-15' },
    { id: 't3', teks: 'Usulkan dua juri Speech Contest dari luar MGMP', tenggat: '2026-12-18' },
  ];

  const LAPORAN_LALU = [
    { judul: 'Laporan bulanan November 2026', sub: 'Terkirim 30 November', baca: 'Dibaca Ketua 1 Desember' },
    { judul: 'Laporan kegiatan: Lomba menulis guru, Hari Guru Nasional', sub: 'Terkirim 28 November', baca: 'Dibaca Ketua 29 November' },
    { judul: 'Laporan bulanan Oktober 2026', sub: 'Terkirim 31 Oktober', baca: 'Dibaca Ketua 2 November' },
  ];

  /* 2. Alat bantu */
  const tglObj = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const tglPendek = (s) => { const d = tglObj(s); return `${d.getDate()} ${BLN[d.getMonth()]}${d.getFullYear() !== 2026 ? ' ' + d.getFullYear() : ''}`; };
  const tglPanjang = (s) => { const d = tglObj(s); return `${d.getDate()} ${BULAN[d.getMonth()]}${d.getFullYear() !== 2026 ? ' ' + d.getFullYear() : ''}`; };
  const hariTgl = (s) => { const d = tglObj(s); return `${HARI[d.getDay()]}, ${d.getDate()} ${BULAN[d.getMonth()]}`; };
  const selisihHari = (a, b) => Math.round((tglObj(b) - tglObj(a)) / 864e5);
  const namaPendek = (n) => n.split(',')[0];
  const tombol = (cls, teks, ikon, srTambah) => {
    const b = el('button', cls);
    b.type = 'button';
    if (ikon) b.append(svgIcon(ikon));
    b.append(el('span', null, teks));
    if (srTambah) b.append(el('span', 'sr-only', srTambah));
    return b;
  };
  let menit = 32;   // jam tiruan: tindakan pertama tercatat pukul 10.32
  const waktuKini = () => `11 Desember, 10.${String(Math.min(menit++, 59)).padStart(2, '0')}`;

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
  const statusBidang = () => {
    const st = PROGRAM.map(statusProg);
    return st.includes('terlambat') ? 'terlambat' : st.includes('perhatian') ? 'perhatian' : 'sesuai';
  };
  const rataBidang = () => Math.round(PROGRAM.reduce((t, g) => t + g.p, 0) / PROGRAM.length);
  const bar = (p) => {
    const b = el('span', 'bd-bar');
    b.style.setProperty('--p', p);
    b.setAttribute('aria-hidden', 'true');
    b.append(el('span'));
    return b;
  };

  const karyaTerbit = () => KARYA.filter((k) => k.status === 'terbit').length;
  const kurasiTunggu = () => KARYA.filter((k) => k.status === 'tunggu');
  const kataKosong = () => KATA.filter((k) => !k.kata);
  const hitungOtomatis = () => {
    const g3 = PROGRAM.find((g) => g.otomatis);
    g3.p = Math.round(((KARYA_TERBIT_AWAL + karyaTerbit()) / KARYA_TARGET) * 100);
  };

  const tetapKurasi = new Set();   // diputuskan barusan: tetap tampil di daftar sampai halaman dimuat ulang
  let baruKata = null;

  /* 3. Tampilan: #beranda (bawaan), #proker, #laporan */
  const NAMA_VIEW = { beranda: 'Beranda Bidang', proker: 'Program kerja', laporan: 'Laporan bidang' };
  const JUDUL_VIEW = { beranda: '#sapa', proker: '#pr-h', laporan: '#lp-h' };
  const BAGIAN = { kurasi: '#kurasi-h', 'english-corner': '#ec-h', pengajuan: '#alur-h' };
  let viewNow = 'beranda';
  const tampilkan = (nama, fokus) => {
    viewNow = nama;
    $$('[data-view]').forEach((v) => { v.hidden = v.dataset.view !== nama; });
    $$('[data-view-link]').forEach((a) => {
      if (a.dataset.viewLink === nama) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    document.title = `${NAMA_VIEW[nama]}: Ruang Bidang Literasi, MGMP Bahasa Inggris SMP Kabupaten Sampang`;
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
    else if (BAGIAN[n]) keBagian(n);
  });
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
      if (!h.hasAttribute('tabindex')) h.setAttribute('tabindex', '-1');
      sec.scrollIntoView({ block: 'start' });
      h.focus({ preventScroll: true });
    }, 60);
  };
  const fokusCadangan = () => {
    const a = document.activeElement;
    const hilang = !a || a === document.body || a.offsetParent === null || a.closest('dialog:not([open])');
    if (!hilang) return;
    const t = $(JUDUL_VIEW[viewNow]);
    if (t) t.focus();
  };

  /* 4. Beranda */
  const renderAngka = () => {
    const n = kurasiTunggu().length;
    $$('[data-count-kurasi]').forEach((c) => {
      c.hidden = n === 0;
      c.firstElementChild.textContent = n;
      c.lastElementChild.textContent = `, ${n} menunggu kurasi`;
    });
    $$('[data-nav-n]').forEach((c) => { c.hidden = n === 0; c.textContent = n; });
    $$('[data-nav-n-sr]').forEach((c) => { c.textContent = n ? `, ${n} karya menunggu kurasi` : ''; });
    $$('[data-sheet-kurasi]').forEach((c) => { c.hidden = n === 0; c.textContent = n; });
    const pk = $('[data-kurasi-pill]');
    pk.textContent = n ? `${n} menunggu` : 'Selesai';
    pk.classList.toggle('is-ok', n === 0);
    const kosong = kataKosong().length;
    const pe = $('[data-ec-pill]');
    pe.textContent = kosong ? `${kosong} hari belum terisi` : 'Pekan depan lengkap';
    pe.classList.toggle('is-warn', kosong > 0);
    pe.classList.toggle('is-ok', kosong === 0);
  };

  const tautanBagian = (teks, id) => {
    const a = el('a', null, teks);
    a.href = `#${id}`;
    a.dataset.ke = id;
    return a;
  };
  const renderDigest = () => {
    const d = $('[data-digest]');
    d.replaceChildren();
    const nK = kurasiTunggu().length;
    const nE = kataKosong().length;
    if (nK) d.append(tautanBagian(`${nK} karya`, 'kurasi'), ' menunggu kurasi');
    if (nE) {
      if (nK) d.append(' dan ');
      d.append(tautanBagian(`${nE} hari English Corner`, 'english-corner'), ' pekan depan belum ada kosakatanya');
    }
    d.append(nK || nE ? '. ' : 'Kurasi dan English Corner pekan depan sudah beres. ');
    d.append(tautanBagian('RAB Speech Contest', 'pengajuan'), ' sudah lolos Bendahara dan tinggal menunggu keputusan Ketua.');
  };

  const renderPkRingkas = () => {
    $('[data-pk-ringkas]').replaceChildren(...PROGRAM.map((g) => {
      const li = el('li');
      const st = statusProg(g);
      const aksi = el('span', 'pk-aksi');
      if (g.otomatis) {
        aksi.append(el('span', 'tag tag--auto', 'Otomatis'), el('span', 'sr-only', ', dihitung dari karya yang terbit'));
      } else {
        const b = tombol('btn btn--secondary btn--s', 'Perbarui', null, ` progres: ${g.n}`);
        b.dataset.perbarui = g.id;
        aksi.append(b);
      }
      const nama = el('span', 'pk-nama', g.n);
      nama.append(el('span', 'sr-only', `, progres ${g.p}%`));
      li.append(nama, bar(g.p), el('span', 'pk-pct', `${g.p}%`), stTag(st), aksi);
      $('.pk-pct', li).setAttribute('aria-hidden', 'true');
      return li;
    }));
  };

  const renderAlur = () => {
    $('[data-alur]').replaceChildren(...ALUR.map((a) => {
      const li = el('li', 'alur');
      const atas = el('p', 'alur__atas');
      const j = el('span');
      j.append(svgIcon(a.ikon), a.jenis);
      atas.append(j);
      if (a.nilai) atas.append(el('b', null, a.nilai));
      const ol = el('ol', 'langkah');
      ol.setAttribute('aria-label', `Tahapan ${a.judul}`);
      a.langkah.forEach(([nama, tgl, st]) => {
        const s = el('li', st === 'done' ? 'is-done' : st === 'kini' ? 'is-kini' : '');
        if (st === 'kini') s.setAttribute('aria-current', 'step');
        const titik = el('span', 'langkah__titik');
        titik.setAttribute('aria-hidden', 'true');
        s.append(titik, el('b', null, nama), el('span', 'sr-only', st === 'done' ? ', selesai' : st === 'kini' ? ', sedang di tahap ini' : ', belum'));
        s.append(el('span', null, tgl));
        ol.append(s);
      });
      li.append(atas, el('h3', 'alur__judul', a.judul), ol, el('p', 'alur__ket', a.ket));
      return li;
    }));
  };

  const renderAgenda = () => {
    $('[data-agenda]').replaceChildren(...AGENDA.map((g) => {
      const d = tglObj(g.tgl);
      const li = el('li', g.usulan ? 'is-usulan' : '');
      const box = el('span', 'ag-tgl');
      box.setAttribute('aria-hidden', 'true');
      box.append(el('b', null, d.getDate()), el('span', null, BLN[d.getMonth()]));
      const isi = el('div');
      isi.append(el('span', 'sr-only', `${HARI[d.getDay()]}, ${tglPanjang(g.tgl)}: `), el('p', 'ag-judul', g.judul));
      const sub = el('p', 'ag-sub');
      if (g.jam) { const s = el('span'); s.append(svgIcon('i-clock'), g.jam); sub.append(s); }
      if (g.tempat) { const s = el('span'); s.append(svgIcon('i-map-pin'), g.tempat); sub.append(s); }
      if (g.ket) sub.append(el('span', null, g.ket));
      if (sub.childNodes.length) isi.append(sub);
      if (g.rencana || g.usulan) {
        const t = el('p', 'ag-tag');
        t.append(el('span', g.rencana ? 'tag tag--rencana' : 'tag tag--usulan', g.rencana ? 'Rencana kegiatan' : 'Usulan'));
        isi.append(t);
      }
      li.append(box, isi);
      return li;
    }));
  };

  const renderTugas = () => {
    $('[data-tugas]').replaceChildren(...TUGAS.map((t) => {
      const li = el('li');
      const lab = el('label', 'tg');
      const cb = el('input');
      cb.type = 'checkbox';
      cb.checked = Boolean(t.selesai);
      cb.dataset.tugas = t.id;
      const sisa = selisihHari(HARI_INI, t.tenggat);
      const sub = el('span', `tg__sub${!t.selesai && sisa <= 5 ? ' is-dekat' : ''}`,
        t.selesai ? `Selesai ${t.selesai}` : sisa < 0 ? `Tenggat ${tglPendek(t.tenggat)}, sudah lewat` : `Tenggat ${tglPendek(t.tenggat)}, ${sisa} hari lagi`);
      lab.append(cb, el('span', 'tg__teks', t.teks), sub);
      li.append(lab);
      return li;
    }));
  };
  $('[data-tugas]').addEventListener('change', (e) => {
    const cb = e.target.closest('[data-tugas]');
    if (!cb) return;
    const t = TUGAS.find((x) => x.id === cb.dataset.tugas);
    t.selesai = cb.checked ? '11 Des' : '';
    renderTugas();
    renderLaporan();
    $(`[data-tugas="${t.id}"]`).focus();
    toast(cb.checked ? `Ditandai selesai: ${t.teks}. Sekretaris melihatnya di notulen.` : `Tanda selesai dibatalkan: ${t.teks}.`);
  });

  /* 5. English Corner: catatan tempel */
  const isiCatatan = (wadah, k, label) => {
    const hari = el('p', 'ec-hari');
    if (label) hari.append(el('b', null, label), `, ${HARI[tglObj(k.tgl).getDay()]} ${tglObj(k.tgl).getDate()} ${BLN[tglObj(k.tgl).getMonth()]}`);
    else hari.append(`${HARI[tglObj(k.tgl).getDay()]}, ${tglObj(k.tgl).getDate()} ${BLN[tglObj(k.tgl).getMonth()]}`);
    const kata = el('p', 'ec-kata', k.kata || '');
    kata.lang = 'en';
    const info = el('p', 'ec-info');
    if (k.ipa) { const i = el('span', 'ipa', k.ipa); i.lang = 'en-fonipa'; info.append(i); }
    if (k.kelas) { const i = el('i', null, k.kelas); i.lang = 'en'; info.append(i); }
    wadah.replaceChildren(hari, kata, info);
    if (k.arti) wadah.append(el('p', 'ec-arti', k.arti));
  };
  const renderEC = () => {
    $('[data-ec-papan]').replaceChildren(...KATA.map((k) => {
      const kini = k.tgl === HARI_INI;
      const li = el('li', `ec-slot${kini ? ' is-kini' : ''}${baruKata === k.tgl ? ' is-baru' : ''}`);
      if (!k.kata) {
        const b = el('button', 'ec-note ec-kosong');
        b.type = 'button';
        b.dataset.isiKata = k.tgl;
        b.setAttribute('aria-label', `${hariTgl(k.tgl)}: belum ada kosakata, giliran ${namaPendek(k.giliran)}. Isi kosakata.`);
        const btn = el('span', 'ec-kosong__btn');
        btn.append(svgIcon('i-plus'), 'Isi kosakata');
        b.append(el('span', 'ec-hari', `${HARI[tglObj(k.tgl).getDay()]}, ${tglObj(k.tgl).getDate()} ${BLN[tglObj(k.tgl).getMonth()]}`), el('span', 'ec-kosong__teks', 'Belum ada kosakata'), el('span', 'ec-kosong__giliran', `Giliran ${namaPendek(k.giliran)}`), btn);
        li.append(b);
        return li;
      }
      const note = el('div', 'ec-note');
      isiCatatan(note, k, kini ? 'Hari ini' : '');
      const kaki = el('div', 'ec-kaki');
      kaki.append(el('span', null, `oleh ${namaPendek(k.penulis)}`));
      const st = el('span', 'ec-st');
      st.append(svgIcon(k.terbit ? 'i-check' : 'i-clock'), k.terbit ? 'Terbit pukul 06.00' : 'Terjadwal');
      kaki.append(st);
      if (!k.terbit) {
        const u = tombol('link-btn', 'Ubah', null, ` kosakata ${hariTgl(k.tgl)}`);
        u.dataset.isiKata = k.tgl;
        kaki.append(u);
      }
      note.append(kaki);
      li.append(note);
      return li;
    }));
  };

  const dlgKata = $('#kata');
  let kataNow = null;
  const kt = {
    kata: $('#kt-kata'), kelas: $('#kt-kelas'), ipa: $('#kt-ipa'), arti: $('#kt-arti'), contoh: $('#kt-contoh'), penulis: $('#kt-penulis'),
  };
  kt.penulis.replaceChildren(...PENULIS.map((p) => {
    const o = el('option', null, p === KOORD ? `${p} (saya)` : p);
    o.value = p;
    return o;
  }));
  const ktSalah = (f, on) => {
    f.toggleAttribute('aria-invalid', on);
    if (on) f.setAttribute('aria-invalid', 'true');
    const err = $(`#${f.id}-err`);
    if (err) err.hidden = !on;
  };
  const pratinjauKata = () => {
    const ipa = kt.ipa.value.trim();
    isiCatatan($('[data-kt-pratinjau]'), {
      tgl: kataNow.tgl, kata: kt.kata.value.trim(), kelas: kt.kelas.value,
      ipa: ipa && !ipa.startsWith('/') ? `/${ipa}/` : ipa, arti: kt.arti.value.trim(),
    }, '');
  };
  const bukaKata = (tgl, from) => {
    const k = KATA.find((x) => x.tgl === tgl);
    if (!k || k.terbit) return;
    kataNow = k;
    $('[data-kt-judul]').textContent = `Kosakata ${hariTgl(tgl)}`;
    kt.kata.value = k.kata || '';
    kt.kelas.value = k.kelas || 'noun';
    kt.ipa.value = k.ipa || '';
    kt.arti.value = k.arti || '';
    kt.contoh.value = k.contoh || '';
    kt.penulis.value = k.penulis || k.giliran;
    [kt.kata, kt.arti, kt.contoh].forEach((f) => ktSalah(f, false));
    $('[data-kt-simpan] span').textContent = k.kata ? 'Simpan perubahan' : 'Jadwalkan';
    pratinjauKata();
    openDialog(dlgKata, from);
    $('.drawer__body', dlgKata).scrollTop = 0;
    kt.kata.focus();
  };
  Object.values(kt).forEach((f) => f.addEventListener('input', () => {
    if (f.getAttribute('aria-invalid') === 'true' && f.value.trim()) ktSalah(f, false);
    pratinjauKata();
  }));
  $('[data-kt-simpan]').addEventListener('click', () => {
    const k = kataNow;
    const kata = kt.kata.value.trim();
    const salah = [];
    if (!kata || !/^[A-Za-z][A-Za-z' -]*$/.test(kata)) salah.push(kt.kata);
    if (!kt.arti.value.trim()) salah.push(kt.arti);
    if (!kt.contoh.value.trim()) salah.push(kt.contoh);
    [kt.kata, kt.arti, kt.contoh].forEach((f) => ktSalah(f, salah.includes(f)));
    if (salah.length) { salah[0].focus(); return; }
    const baru = !k.kata;
    const ipa = kt.ipa.value.trim();
    Object.assign(k, {
      kata, kelas: kt.kelas.value, ipa: ipa && !ipa.startsWith('/') ? `/${ipa}/` : ipa,
      arti: kt.arti.value.trim(), contoh: kt.contoh.value.trim(), penulis: kt.penulis.value,
    });
    baruKata = k.tgl;
    dlgKata.close();
    renderSemua();
    baruKata = null;
    setTimeout(() => {
      const u = $(`[data-ec-papan] [data-isi-kata="${k.tgl}"]`);
      if (u) u.focus();
    }, 0);
    const kabar = k.penulis === KOORD ? '' : ` ${namaPendek(k.penulis)} mendapat notifikasi.`;
    toast(`${baru ? 'Terjadwal' : 'Tersimpan'}: "${kata}" untuk ${hariTgl(k.tgl)}, terbit pukul 06.00.${kabar}`);
  });

  /* 6. Kurasi karya */
  const renderKurasi = () => {
    const ul = $('[data-kurasi]');
    const tampil = KARYA.filter((k) => k.status === 'tunggu' || tetapKurasi.has(k.id));
    if (!tampil.length) {
      ul.replaceChildren(el('li', 'rb-muted', 'Tidak ada karya yang menunggu kurasi. Kiriman baru muncul di sini dan di lonceng notifikasi.'));
      return;
    }
    ul.replaceChildren(...tampil.map((k) => {
      const j = JENIS_KARYA[k.jenis];
      const li = el('li', 'kr');
      li.dataset.karya = k.id;
      const ic = el('span', 'kr__ic');
      ic.setAttribute('aria-hidden', 'true');
      ic.append(svgIcon(j.ikon));
      const isi = el('div', 'kr__isi');
      isi.append(el('p', 'kr__jenis', j.nama), el('h3', 'kr__judul', k.judul), el('p', 'kr__dari', `${k.oleh}, ${k.sekolah}. Dikirim ${k.dikirim}.`));
      li.append(ic, isi);
      if (k.status === 'tunggu') {
        const aksi = el('div', 'kr__aksi');
        const b = tombol('btn btn--secondary btn--s', 'Tinjau', null, `: ${k.judul}`);
        b.dataset.tinjau = k.id;
        aksi.append(b);
        li.append(aksi);
      } else {
        const h = el('p', `kr__hasil ${k.status === 'terbit' ? 'is-terbit' : 'is-kembali'}`);
        h.tabIndex = -1;
        h.dataset.hasil = k.id;
        const s = el('span');
        s.append(svgIcon(k.status === 'terbit' ? 'i-check' : 'i-undo'),
          k.status === 'terbit'
            ? `Terbit di Karya Inovatif, kategori ${JENIS_KARYA[k.kategori].nama}. ${k.waktu}.`
            : `Dikembalikan ke penulis, ${k.waktu}. Catatan: ${k.catatan}`);
        const u = tombol('link-btn', 'Urungkan', 'i-undo', `: ${k.judul}`);
        u.dataset.urungKarya = k.id;
        h.append(s, u);
        li.append(h);
      }
      return li;
    }));
  };

  const dlgTj = $('#tinjau');
  let tjNow = null;
  const tjCek = () => $$('[data-tj-cek] input');
  const tjMode = (kembali) => {
    $('[data-tj-perbaikan]').hidden = !kembali;
    $('[data-tj-biasa]').hidden = kembali;
    $('[data-tj-mode-kembali]').hidden = !kembali;
    $('[data-tj-err]').hidden = true;
    $('[data-tj-cek]').classList.remove('is-salah');
    $('#tj-catatan-err').hidden = true;
    $('#tj-catatan').removeAttribute('aria-invalid');
    if (kembali) $('#tj-catatan').focus();
  };
  const bukaTinjau = (id, from) => {
    const k = KARYA.find((x) => x.id === id);
    if (!k) return;
    tjNow = k;
    const j = JENIS_KARYA[k.jenis];
    $('[data-tj-jenis]').replaceChildren(svgIcon(j.ikon), el('span', null, j.nama));
    $('[data-tj-judul]').textContent = k.judul;
    $('[data-tj-dari]').textContent = `${k.oleh}, ${k.sekolah}. Dikirim ${tglPanjang(`2026-12-${k.dikirim.split(' ')[0].padStart(2, '0')}`)}.`;
    $('[data-tj-isi]').textContent = k.isi;
    $('[data-tj-lampir]').replaceChildren(svgIcon('i-clip'), k.lampiran);
    tjCek().forEach((c) => { c.checked = false; });
    $('[data-tj-kategori]').value = k.jenis;
    $('#tj-catatan').value = '';
    tjMode(false);
    openDialog(dlgTj, from);
    $('.drawer__body', dlgTj).scrollTop = 0;
    $('#tj-judul').focus();
  };
  $('[data-tj-cek]').addEventListener('change', () => {
    if (tjCek().every((c) => c.checked)) {
      $('[data-tj-err]').hidden = true;
      $('[data-tj-cek]').classList.remove('is-salah');
    }
  });
  const fokusHasilKarya = (id) => {
    setTimeout(() => {
      const h = $(`[data-kurasi] [data-hasil="${id}"]`);
      if (h) h.focus(); else fokusCadangan();
    }, 0);
  };
  $('[data-tj-terbit]').addEventListener('click', () => {
    const belum = tjCek().filter((c) => !c.checked);
    if (belum.length) {
      $('[data-tj-err]').hidden = false;
      $('[data-tj-cek]').classList.add('is-salah');
      belum[0].focus();
      return;
    }
    const k = tjNow;
    Object.assign(k, { status: 'terbit', kategori: $('[data-tj-kategori]').value, waktu: waktuKini() });
    tetapKurasi.add(k.id);
    dlgTj.close();
    renderSemua();
    fokusHasilKarya(k.id);
    toast(`Terbit di Karya Inovatif: ${k.judul}. ${namaPendek(k.oleh)} mendapat notifikasi.`);
  });
  $('[data-tj-kembali]').addEventListener('click', () => tjMode(true));
  $('[data-tj-batal]').addEventListener('click', () => { tjMode(false); $('[data-tj-kembali]').focus(); });
  $('#tj-catatan').addEventListener('input', () => { $('#tj-catatan-err').hidden = true; $('#tj-catatan').removeAttribute('aria-invalid'); });
  $('[data-tj-kirim]').addEventListener('click', () => {
    const catatan = $('#tj-catatan').value.trim();
    if (!catatan) {
      $('#tj-catatan-err').hidden = false;
      $('#tj-catatan').setAttribute('aria-invalid', 'true');
      $('#tj-catatan').focus();
      return;
    }
    const k = tjNow;
    Object.assign(k, { status: 'kembali', catatan, waktu: waktuKini() });
    tetapKurasi.add(k.id);
    dlgTj.close();
    renderSemua();
    fokusHasilKarya(k.id);
    toast(`Catatan terkirim ke ${namaPendek(k.oleh)}. Karya kembali ke penulis untuk diperbaiki.`);
  });
  const urungKarya = (k) => {
    k.status = 'tunggu';
    k.waktu = '';
    renderSemua();
    const b = $(`[data-kurasi] [data-tinjau="${k.id}"]`);
    if (b) b.focus(); else fokusCadangan();
    toast(`Keputusan kurasi dibatalkan. ${k.judul} kembali menunggu.`);
  };

  /* 7. Program kerja */
  const renderProker = () => {
    const selesai = PROGRAM.filter((g) => statusProg(g) === 'selesai').length;
    $('[data-pr-lead]').textContent = `Bidang Literasi dan Karya Inovatif. ${PROGRAM.length} program, ${selesai} selesai, rata-rata ${rataBidang()}%. Status bidang: ${ST[statusBidang()].nama.toLowerCase()}. Ketua melihat angka yang sama di Ruang Kendali.`;
    $('[data-pk-list]').replaceChildren(...PROGRAM.map((g) => {
      const st = statusProg(g);
      const art = el('article', 'pk-kartu');
      art.id = `pk-${g.id}`;
      art.setAttribute('aria-labelledby', `pk-${g.id}-h`);
      const atas = el('div', 'pk-kartu__atas');
      const h = el('h2', 'pk-kartu__judul', g.n);
      h.id = `pk-${g.id}-h`;
      atas.append(h, stTag(st));

      const besar = el('div', 'pk-besar');
      const angka = el('p', 'pk-besar__angka', String(g.p));
      angka.append(el('small', null, '%'));
      const ket = [];
      if (g.otomatis) ket.push(`Dihitung otomatis: ${KARYA_TERBIT_AWAL + karyaTerbit()} dari ${KARYA_TARGET} karya terbit.`);
      else if (g.p > g.awal) ket.push(`Naik ${g.p - g.awal} poin sejak 1 Desember.`);
      else if (g.p === g.awal && st !== 'selesai') ket.push('Belum berubah sejak 1 Desember.');
      if (st === 'selesai') ket.push(`Selesai sebelum tenggat ${tglPanjang(g.t)}.`);
      else if (st === 'terlambat') ket.push(`Tenggat ${tglPanjang(g.t)} sudah lewat.`);
      else ket.push(`Tenggat ${selisihHari(HARI_INI, g.t)} hari lagi.`);
      besar.append(bar(g.p), angka, el('p', 'pk-besar__ket', ket.join(' ')));

      const meta = el('dl', 'pk-meta');
      [['Penanggung jawab', g.pj], ['Jadwal', `${tglPendek(g.mulai)} sampai ${tglPendek(g.t)}`], ['Bukti', g.bukti.length ? `${g.bukti.length} file` : 'Belum ada']].forEach(([k, v]) => {
        const d = el('div');
        d.append(el('dt', null, k), el('dd', null, v));
        meta.append(d);
      });

      const cat = el('p', 'pk-catatan');
      cat.append(el('b', null, `${g.catatan[0]}: `), g.catatan[1]);

      const aksi = el('div', 'pk-kartu__aksi');
      if (g.otomatis) {
        const b = tombol('btn btn--secondary btn--s', 'Buka kurasi', 'i-inbox');
        b.dataset.ke = 'kurasi';
        aksi.append(b);
      } else {
        const b = tombol(`btn ${st === 'selesai' ? 'btn--secondary' : 'btn--primary'} btn--s`, 'Perbarui progres', 'i-pen', `: ${g.n}`);
        b.dataset.perbarui = g.id;
        aksi.append(b);
      }
      if (g.bukti.length) {
        const lb = tombol('btn btn--ghost btn--s', 'Lihat bukti', 'i-clip', `: ${g.n}`);
        lb.dataset.soon = '';
        aksi.append(lb);
      }
      art.append(atas, el('p', 'pk-target', `Target: ${g.target}`), besar, meta, cat, aksi);
      return art;
    }));
  };

  /* 8. Perbarui progres */
  const dlgPb = $('#perbarui');
  const range = $('#pb-progres');
  let pbNow = null;
  let pbBaru = [];
  const pbErr = (teks) => {
    const e = $('[data-pb-err]');
    e.hidden = !teks;
    if (teks) e.replaceChildren(svgIcon('i-alert'), el('span', null, teks));
  };
  const renderPb = () => {
    const g = pbNow;
    const v = Number(range.value);
    $('[data-pb-nilai]').textContent = `${v}%`;
    range.setAttribute('aria-valuetext', `${v} persen`);
    $('[data-pb-sebelum]').textContent = `Sebelumnya ${g.p}%, ditulis ${g.catatan[0]}. Geser per 5 persen, atau pakai tombol panah.`;
    const st = statusProg({ p: v, t: g.t });
    const teks = {
      selesai: 'Status setelah disimpan: Selesai.',
      terlambat: `Status setelah disimpan: Terlambat. Tenggat ${tglPanjang(g.t)} sudah lewat.`,
      perhatian: `Status setelah disimpan: Perlu perhatian. Tenggat ${selisihHari(HARI_INI, g.t)} hari lagi dan progres masih di bawah 70%.`,
      jalan: 'Status setelah disimpan: Berjalan sesuai jadwal.',
    }[st];
    const box = $('[data-pb-status]');
    box.className = `pb-status is-${st}`;
    box.replaceChildren(svgIcon(ST[st].ikon), el('span', null, teks));
    const ul = $('[data-pb-bukti]');
    ul.replaceChildren(
      ...g.bukti.map((n) => { const li = el('li'); li.append(svgIcon('i-clip'), el('span', null, n)); return li; }),
      ...pbBaru.map((n, i) => {
        const li = el('li', 'is-baru');
        const hapus = el('button', 'icon-btn');
        hapus.type = 'button';
        hapus.dataset.hapusBukti = i;
        hapus.setAttribute('aria-label', `Hapus ${n}`);
        hapus.append(svgIcon('i-x'));
        li.append(svgIcon('i-upload'), el('span', null, n), el('span', 'bukti__baru', 'Baru'), hapus);
        return li;
      }),
    );
  };
  const bukaPerbarui = (id, from) => {
    const g = PROGRAM.find((x) => x.id === id);
    if (!g || g.otomatis) return;
    pbNow = g;
    pbBaru = [];
    $('[data-pb-judul]').textContent = g.n;
    $('[data-pb-sub]').textContent = `Target: ${g.target}. Tenggat ${tglPanjang(g.t)}.`;
    range.value = g.p;
    $('#pb-catatan').value = '';
    pbErr('');
    renderPb();
    openDialog(dlgPb, from);
    $('.drawer__body', dlgPb).scrollTop = 0;
    $('#pb-judul').focus();
  };
  range.addEventListener('input', () => { pbErr(''); renderPb(); });
  $('#pb-catatan').addEventListener('input', () => pbErr(''));
  $('[data-pb-file]').addEventListener('change', (e) => {
    pbBaru.push(...[...e.target.files].map((f) => f.name));
    e.target.value = '';
    pbErr('');
    renderPb();
  });
  $('[data-pb-bukti]').addEventListener('click', (e) => {
    const b = e.target.closest('[data-hapus-bukti]');
    if (!b) return;
    pbBaru.splice(Number(b.dataset.hapusBukti), 1);
    renderPb();
    $('[data-pb-file]').focus();
  });
  $('[data-pb-form]').addEventListener('submit', (e) => e.preventDefault());
  $('[data-pb-simpan]').addEventListener('click', () => {
    const g = pbNow;
    const v = Number(range.value);
    const catatan = $('#pb-catatan').value.trim();
    if (v === g.p && !pbBaru.length && !catatan) { pbErr('Belum ada yang berubah. Geser progres, tulis catatan, atau tambahkan bukti.'); range.focus(); return; }
    if (v === 100 && !g.bukti.length && !pbBaru.length) { pbErr('Program yang selesai perlu minimal satu bukti: foto, daftar hadir, atau dokumen.'); $('[data-pb-file]').focus(); return; }
    const lama = g.p;
    g.p = v;
    g.bukti.push(...pbBaru);
    const tambah = pbBaru.length ? `${pbBaru.length} bukti ditambahkan.` : '';
    g.catatan = ['11 Desember', catatan || (v !== lama ? `Progres ${lama}% menjadi ${v}%. ${tambah}`.trim() : tambah)];
    dlgPb.close();
    renderSemua();
    setTimeout(() => {
      const b = $(`[data-view="${viewNow}"] [data-perbarui="${g.id}"]`);
      if (b) b.focus();
      const kartu = viewNow === 'proker' ? $(`#pk-${g.id}`) : null;
      if (kartu) { kartu.classList.remove('is-sorot'); void kartu.offsetWidth; kartu.classList.add('is-sorot'); }
    }, 0);
    toast(`Progres tersimpan: ${g.n}, ${v}%. Ketua melihat angka yang sama di Ruang Kendali.`);
  });

  /* 9. Laporan bulanan */
  const LAP = { terkirim: '', snap: null };
  const lpField = { kendala: $('#lp-kendala'), rencana: $('#lp-rencana'), bantu: $('#lp-bantu') };
  const hasilBulanIni = () => {
    const terjadwal = KATA.filter((k) => k.kata && !k.terbit).length;
    const kosong = kataKosong().length;
    const kembali = KARYA.filter((k) => k.status === 'kembali').length;
    const tugasSelesai = TUGAS.filter((t) => t.selesai).length;
    return [
      'Pendaftaran Speech Contest antar-SMP 2027 dibuka 9 Desember; 27 siswa dari 18 sekolah sudah mendaftar.',
      `English Corner: ${KATA_TERBIT_DES} kosakata terbit sampai 11 Desember, ${terjadwal} terjadwal untuk pekan depan${kosong ? `, ${kosong} hari belum terisi` : ''}.`,
      `Kurasi karya: ${KARYA_TERBIT_DES + karyaTerbit()} karya terbit bulan ini${kembali ? `, ${kembali} dikembalikan untuk diperbaiki` : ''}, ${kurasiTunggu().length} menunggu kurasi.`,
      'RAB Speech Contest Rp 3.200.000 sudah diperiksa Bendahara dan menunggu keputusan Ketua.',
      'Usulan Lomba Story Telling antar-SMP disetujui Ketua 9 Desember dan menunggu dijadwalkan Sekretaris.',
      `Tugas dari notulen rapat pengurus November: ${tugasSelesai} dari ${TUGAS.length} selesai.`,
    ];
  };
  const renderLaporan = () => {
    const kirim = Boolean(LAP.terkirim);
    const prog = kirim ? LAP.snap.prog : PROGRAM.map((g) => ({ n: g.n, p: g.p, awal: g.awal, st: statusProg(g) }));
    const hasil = kirim ? LAP.snap.hasil : hasilBulanIni();
    $('[data-lp-proker]').replaceChildren(...prog.map((g) => {
      const tr = el('tr');
      const th = el('th', null, g.n);
      th.scope = 'row';
      th.append(el('br'), stTag(g.st));
      const td = el('td', null, `${g.p}%`);
      td.append(el('small', null, g.p === g.awal ? 'tetap' : `1 Des: ${g.awal}%`));
      tr.append(th, td);
      return tr;
    }));
    $('[data-lp-hasil]').replaceChildren(...hasil.map((h) => el('li', null, h)));

    const pill = $('[data-lp-pill]');
    pill.textContent = kirim ? 'Terkirim' : 'Draf';
    pill.classList.toggle('is-ok', kirim);
    $('[data-lp-batas]').textContent = kirim ? 'Isinya dibekukan saat dikirim. Tarik kembali bila perlu mengubah.' : 'Batas kirim 5 Januari 2027. Draf tersimpan otomatis.';
    const ban = $('[data-lp-terkirim]');
    ban.hidden = !kirim;
    if (kirim) {
      const s = el('span');
      s.append(svgIcon('i-check'), `Terkirim ke Ketua, ${LAP.terkirim}. Ketua mendapat notifikasi.`);
      const t = tombol('link-btn', 'Tarik kembali', 'i-undo');
      t.dataset.tarik = '';
      ban.replaceChildren(s, t);
    }
    Object.values(lpField).forEach((f) => { f.readOnly = kirim; });
    lpField.bantu.placeholder = kirim ? 'Tidak ada' : '';
    $('[data-lp-aksi]').hidden = kirim;

    const lalu = kirim ? [{ judul: 'Laporan bulanan Desember 2026', sub: `Terkirim ${LAP.terkirim}`, baca: '', baru: true }, ...LAPORAN_LALU] : LAPORAN_LALU;
    $('[data-lp-riwayat]').replaceChildren(...lalu.map((r) => {
      const li = el('li', r.baru ? 'is-baru' : '');
      const b = el('span', `lr-baca${r.baca ? '' : ' is-belum'}`);
      b.append(svgIcon(r.baca ? 'i-check' : 'i-clock'), r.baca || 'Belum dibaca Ketua');
      li.append(el('p', 'lr-judul', r.judul), el('p', 'lr-sub', r.sub), b);
      return li;
    }));
  };
  const lpSalah = (f, on) => {
    if (on) f.setAttribute('aria-invalid', 'true'); else f.removeAttribute('aria-invalid');
    $(`#${f.id}-err`).hidden = !on;
  };
  [lpField.kendala, lpField.rencana].forEach((f) => f.addEventListener('input', () => { if (f.value.trim()) lpSalah(f, false); }));
  $('[data-lp-simpan]').addEventListener('click', () => toast('Draf tersimpan. Belum terkirim ke Ketua.'));
  $('[data-lp-form]').addEventListener('submit', (e) => {
    e.preventDefault();
    const salah = [lpField.kendala, lpField.rencana].filter((f) => !f.value.trim());
    [lpField.kendala, lpField.rencana].forEach((f) => lpSalah(f, salah.includes(f)));
    if (salah.length) { salah[0].focus(); return; }
    LAP.terkirim = waktuKini();
    LAP.snap = { prog: PROGRAM.map((g) => ({ n: g.n, p: g.p, awal: g.awal, st: statusProg(g) })), hasil: hasilBulanIni() };
    renderLaporan();
    $('[data-lp-terkirim]').focus();
    toast('Laporan Desember terkirim ke Ketua.');
  });

  /* 10. Klik bersama */
  const renderSemua = () => {
    hitungOtomatis();
    renderAngka();
    renderDigest();
    renderEC();
    renderPkRingkas();
    renderKurasi();
    renderProker();
    renderLaporan();
  };
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-perbarui], [data-isi-kata], [data-tinjau], [data-urung-karya], [data-ke], [data-tarik]');
    if (!t) return;
    if (t.dataset.perbarui) bukaPerbarui(t.dataset.perbarui, t);
    else if (t.dataset.isiKata) bukaKata(t.dataset.isiKata, t);
    else if (t.dataset.tinjau) bukaTinjau(t.dataset.tinjau, t);
    else if (t.dataset.urungKarya) urungKarya(KARYA.find((k) => k.id === t.dataset.urungKarya));
    else if (t.dataset.ke) { e.preventDefault(); keBagian(t.dataset.ke); }
    else if ('tarik' in t.dataset) {
      LAP.terkirim = '';
      LAP.snap = null;
      renderLaporan();
      lpField.rencana.focus();
      toast('Laporan ditarik kembali dan menjadi draf lagi.');
    }
  });
  [dlgPb, dlgTj, dlgKata].forEach((d) => d.addEventListener('close', () => setTimeout(fokusCadangan, 0)));

  /* Mulai */
  renderAlur();
  renderAgenda();
  renderTugas();
  const awal = location.hash.slice(1);
  tampilkan(NAMA_VIEW[awal] ? awal : 'beranda', false);
  if (BAGIAN[awal]) keBagian(awal);
})();
