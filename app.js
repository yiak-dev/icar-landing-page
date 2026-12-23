export const WA = '6285779111761';
export const BUNGA = 5; // bunga flat per tahun, hanya untuk ilustrasi cicilan

export const WARNA = {
  V23: [{ id: 'oranye', nama: 'Oranye', resmi: 'Warm Orange', hex: '#F0691E' }, { id: 'hijau', nama: 'Hijau', resmi: 'Stone Green', hex: '#8A9486' }, { id: 'hitam', nama: 'Hitam', resmi: 'Carbon Black', hex: '#25262B' }, { id: 'putih', nama: 'Putih', resmi: 'Khaki White', hex: '#F1F1EF' }],
  V27: [{ id: 'perunggu', nama: 'Perunggu', resmi: 'Desert Bronze', hex: '#C9AE84' }, { id: 'putih', nama: 'Putih', resmi: 'Moonstone White', hex: '#E4E4E2' }, { id: 'hitam', nama: 'Hitam', resmi: 'Obsidian Black', hex: '#232326' }]
};
const RINGKAS = { V23: ['jarak', 'tenaga', 'penggerak', 'kamera'], V27: ['tenaga', 'akselerasi', 'penggerak', 'atap'] };

export const WILAYAH = [
  { id: 'bekasi', label: 'Bekasi', testDrive: true },
  { id: 'jabodetabek', label: 'Jabodetabek lainnya', asal: 'Jabodetabek', testDrive: true },
  { id: 'jabar', label: 'Bandung, Jawa Barat', showroom: 'Bandung' },
  { id: 'jatim', label: 'Surabaya, Jawa Timur', showroom: 'Surabaya' },
  { id: 'jateng', label: 'Jawa Tengah', tanpaDealer: true },
  { id: 'lain', label: 'Kota lain' }
];
export const TUJUAN = [{ id: 'coba', label: 'Test drive' }, { id: 'ketemu', label: 'Ketemu dulu' }, { id: 'tanya', label: 'Tanya harga' }];
export const MODEL = [{ id: 'V23', label: 'V23' }, { id: 'V27', label: 'V27' }, { id: 'V23 dan V27', label: 'Keduanya' }];

const FOTO = {
  v23: { luar: ['Depan', 'Depan samping', 'Samping', 'Belakang samping', 'Belakang', 'Pintu depan terbuka'], dalam: ['Kemudi dan layar', 'Kursi depan', 'Kursi belakang', 'Bagasi'],
    fakta: [['4,22 meter', 'Panjang mobil'], ['372 liter', 'Bagasi'], ['15,4 inci', 'Layar tengah']], ingat: 'Foto unit asli. Plat disamarkan.' },
  v27: { luar: ['Depan', 'Depan samping', 'Samping', 'Belakang samping', 'Belakang'], dalam: ['Kemudi dan layar', 'Kursi depan', 'Kursi belakang', 'Bagasi'],
    fakta: [['5,05 meter', 'Panjang mobil'], ['1,89 meter', 'Tinggi mobil'], ['Lebih dari 1.000 km', 'Tipe Adventurer dan Ranger']], ingat: 'Foto luar memakai unit Inggris. V27 di Indonesia membawa ban cadangan di pintu belakang. Jok cokelat hanya di tipe Ranger.' },
  aks: { luar: ['Rak atap, ban kasar, pelat samping', 'Lampu atap dan pelindung depan', 'Pelindung depan besi', 'Tas samping dan stiker', 'Gaya klasik, velg putih', 'Stiker merah putih', 'V27 dengan rak dan tenda samping'] }
};
export const berkasFoto = (mobil, bagian, i) => mobil === 'aks' ? `aksesoris/icar-${i === 6 ? 'v27' : 'v23'}-aksesoris-${i + 1}` : `mobil/icar-${mobil}-${bagian}-${i + 1}`;
export const berkasDatar = (model, sudut, warna, tipe) => 'datar/' + [model.toLowerCase(), sudut, ...(model === 'V23' && sudut !== 'depan' ? [tipe === 'v23-z' ? 'z' : 'xy'] : []), warna].join('-');

export const rupiah = n => 'Rp' + Math.round(n).toLocaleString('id-ID');
export const juta = n => 'Rp' + (n / 1e6).toLocaleString('id-ID') + ' juta';
const cari = (daftar, id) => daftar.find(x => x.id === id);

/* Alamat halaman boleh diberi ?dari=ig supaya asal pengunjung ikut di kode pesan. Hanya huruf kecil, angka, dan tanda hubung yang lolos. */
export const asalKunjungan = alamat => (new URLSearchParams(alamat).get('dari') || '').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 20);
export const linkWA = (pesan, tombol, asal = '') => `https://wa.me/${WA}?text=${encodeURIComponent(`${pesan}\n\n(kode: ${['web', asal, tombol].filter(Boolean).join('-').toUpperCase()})`)}`;

/* Statistik kunjungan dan klik, dikirim ke server sendiri. Tanpa cookie dan tanpa layanan luar. Isi pesan WhatsApp tidak ikut dikirim.
   situs kosong = mati. Alamat dengan ?dari=tes tidak dihitung, untuk mencoba halaman sendiri.
   Robot juga tidak dihitung. Tandanya tulisan "compatible;" di nama programnya, misalnya alat periksa Google. */
export const STATISTIK = { alamat: '/hitung', situs: 'icarbekasi.com' };
export const dihitung = (situs, asal, program = '') => situs === STATISTIK.situs && asal !== 'tes' && !program.includes('compatible;');
/* Istilah di dasbor statistik untuk kode bagian, tombol, dan pilihan. Kode yang tidak ada di sini ditulis apa adanya. */
export const ISTILAH = {
  atas: 'top', jasmine: 'about', bekasi: 'bekasi', 'dua-mobil': 'models', harga: 'pricing', warna: 'colors', putar: 'gallery', aksesoris: 'accessories', bayar: 'financing', tanya: 'faq', 'serah-terima': 'deliveries', coba: 'test drive',
  cicilan: 'installment table', kalkulator: 'calculator', promo: 'promo', interior: 'interior', beda: 'comparison', 'surat-bekasi': 'Bekasi registration', tenaga: 'powertrain', inden: 'pre-order', showroom: 'showrooms', cikarang: 'dealer questions',
  'harga-v23': 'V23 price page', 'otr-v23': 'V23 Bekasi price', 'harga-v27': 'V27 price page', 'inden-v27': 'V27 pre-order', dealer: 'dealer page',
  cicil: 'installment', spek: 'comparison', alamat: 'showrooms', aks: 'accessories', header: 'header', bantu: 'help me choose', 'bayar-v27': 'financing V27', temu: 'booking form', kontak: 'footer', bawah: 'sticky bar', simulasi: 'calculator',
  v23: 'V23', v27: 'V27', 'studio-V23': 'configurator V23', 'studio-V27': 'configurator V27', jabodetabek: 'other Greater Jakarta', jabar: 'West Java', jatim: 'East Java', jateng: 'Central Java', lain: 'other city', ketemu: 'meeting', 'tujuan-tanya': 'price inquiry', 'V23 dan V27': 'both', 5050: '50:50'
};
const ISIAN = { warna: 'color', wilayah: 'area', tujuan: 'intent', skema: 'payment', dp: 'down payment' };
export const namaIsian = nama => nama.match(/^(?:studio-)?(.+?)(?:-(V\d+))?$/).slice(1).map(x => x || ''); // "studio-warna-V23" jadi ['warna', 'V23']

export function hitung({ harga, skema, dp, tenor }) {
  if (skema === '5050') return { sekarang: harga / 2, nanti: harga / 2 };
  const uangMuka = harga * dp / 100;
  return { uangMuka, bulanan: (harga - uangMuka) * (1 + BUNGA / 100 * tenor) / (tenor * 12) };
}

export function jawabWilayah({ wilayah, tujuan, model }) {
  const w = cari(WILAYAH, wilayah);
  if (w.testDrive) {
    if (tujuan === 'tanya') return 'Tulis tipe yang Anda incar. Saya kirim harga dan promo yang sedang berlaku.';
    if (tujuan === 'ketemu') return 'Bisa. Kirim hari dan jam yang cocok, nanti kita sepakati tempatnya.';
    return model === 'V23' ? 'Bisa, dan gratis. Kirim hari dan jamnya, saya cocokkan dengan jadwal unit.' : 'Test drive gratis. V27 masih inden, jadi saya cek dulu unit yang bisa dicoba.';
  }
  const awal = w.tanpaDealer ? 'Di Jawa Tengah belum ada dealer. ' : w.showroom ? `ASCO sudah punya showroom iCAR di ${w.showroom}. ` : '';
  if (tujuan === 'tanya') return awal + 'Tulis tipe yang Anda incar, saya kirim harganya lewat chat. Test drive baru bisa di Jabodetabek.';
  if (tujuan === 'ketemu' && w.showroom) return `Bisa lihat unitnya di showroom ASCO ${w.showroom}. Saya pastikan dulu unit yang ada. Test drive baru bisa di Jabodetabek.`;
  return awal + 'Test drive baru bisa di Jabodetabek. Kita mulai dari chat, lalu atur jadwalnya saat Anda ke Jabodetabek.';
}

export function pesanTemu({ wilayah, tujuan, model }) {
  const w = cari(WILAYAH, wilayah), mobil = 'iCAR ' + model;
  const asal = w.id === 'lain' ? 'saya di luar Jabodetabek' : 'saya di ' + (w.asal || w.label);
  const mau = tujuan === 'tanya' ? 'mau tanya harga ' + mobil
    : tujuan === 'ketemu' ? 'mau ketemu untuk lihat ' + mobil
    : 'mau test drive ' + mobil + (w.testDrive ? '' : ' saat ke Jabodetabek');
  return [`Halo Jasmine, ${asal} dan ${mau}.`, w.id === 'lain' && 'Kota saya: ', tujuan !== 'tanya' && 'Hari dan jam yang cocok: ', 'Mobil saya sekarang: '].filter(Boolean).join('\n');
}

if (typeof document !== 'undefined') pasang();

function pasang() {
  if (self !== top) { document.body.replaceChildren(); return; } // halaman tidak boleh ditempel di situs lain

  const satu = (s, d = document) => d.querySelector(s), semua = (s, d = document) => [...d.querySelectorAll(s)];
  const buat = (tag, atur, ...isi) => {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(atur || {})) if (v !== false) e.setAttribute(k, v === true ? '' : v);
    e.append(...isi);
    return e;
  };
  const tekan = (daftar, aktif) => daftar.forEach(b => b.setAttribute('aria-pressed', b === aktif));
  const asal = asalKunjungan(location.search);
  const sambung = (a, pesan) => { a.href = linkWA(pesan, a.dataset.wa, asal); a.target = '_blank'; a.rel = 'noopener'; };
  /* Kode asal ikut ke halaman lain di situs ini. Pesan WhatsApp dari sana tetap membawa asalnya, dan ?dari=tes tetap tidak dihitung. */
  if (asal) semua('a[href^="/"]').forEach(a => { const u = new URL(a.href); u.searchParams.set('dari', asal); a.href = u.pathname + u.search + u.hash; });
  const hitungIni = dihitung(location.hostname, asal, navigator.userAgent), sudah = new Set();
  const situsAsal = document.referrer.startsWith(location.origin + '/') ? '' : document.referrer; // pindah halaman di situs ini bukan sumber pengunjung
  const catat = async (nama, isi) => {
    const p = nama ? `${nama}: ${ISTILAH[isi] || isi}` : location.pathname;
    if (!hitungIni || sudah.has(p)) return;
    sudah.add(p);
    const q = new URLSearchParams({ p, r: asal || situsAsal, s: [screen.width, screen.height, devicePixelRatio] });
    if (nama) q.set('e', 'true'); else q.set('t', document.title);
    try { return await fetch(`${STATISTIK.alamat}?${q}`, { method: 'POST', keepalive: true }); } catch { /* statistik gagal tidak boleh mengganggu halaman */ }
  };
  const pasangFoto = (img, nama, besar = 1400) => { img.srcset = `foto/${nama}-s.webp 800w, foto/${nama}.webp ${besar}w`; img.src = `foto/${nama}.webp`; };
  const pilihan = (nama, judul, isi, aktif, type = 'radio') => buat('fieldset', { class: `j-pilih j-${nama}` }, buat('legend', null, judul),
    buat('div', null, ...isi.map(x => buat('label', null, buat('input', { type, name: nama, value: x.id, checked: x.id === aktif }), buat('span', null, ...(x.isi || [x.label]))))));

  /* Harga dan spesifikasi dibaca dari tabel perbandingan di HTML, jadi angkanya hanya ditulis di satu tempat. */
  const VARIAN = semua('[data-banding]').flatMap(t => semua('thead [data-id]', t).map((th, i) => ({
    ...th.dataset, model: t.dataset.banding, harga: +th.dataset.harga,
    spek: Object.fromEntries(semua('tbody tr', t).map(tr => [tr.dataset.k, [tr.cells[0].textContent, tr.cells[i + 1].textContent]]))
  })));
  const namaVarian = v => `iCAR ${v.model} ${v.nama}`;

  /* Halaman harga dan dealer hanya punya sebagian alat di bawah ini. */
  const temu = satu('[data-temu]');
  if (temu) {
    const jawab = buat('p', { class: 'j-jawab', 'aria-live': 'polite' }), pesan = buat('p', { class: 'j-pesan' }), kirim = buat('a', { class: 'btn', 'data-wa': 'temu' }, 'Kirim ke WhatsApp Jasmine');
    temu.append(pilihan('wilayah', 'Anda di mana?', WILAYAH, 'bekasi'), pilihan('tujuan', 'Mau apa dulu?', TUJUAN, 'coba'), pilihan('model', 'Mobil yang mana?', MODEL, 'V23'),
      buat('div', { class: 'j-hasil' }, jawab, buat('p', { class: 'j-label' }, 'Pesan yang akan terkirim'), pesan, kirim));
    const segarkan = () => {
      const s = Object.fromEntries(['wilayah', 'tujuan', 'model'].map(n => [n, satu(`[name=${n}]:checked`, temu).value]));
      jawab.textContent = jawabWilayah(s); pesan.textContent = pesanTemu(s); sambung(kirim, pesanTemu(s));
    };
    temu.addEventListener('change', segarkan); segarkan();
  }

  const simulasi = satu('[data-simulasi]'), tipe = buat('select', { name: 'tipe' }, ...VARIAN.filter(v => v.model === 'V23').map(v => buat('option', { value: v.id }, `V23 ${v.nama}, ${rupiah(v.harga)}`)));
  if (simulasi) {
    const angka = (a, akhir) => a.map(n => ({ id: String(n), label: n + akhir })), p = c => buat('p', { class: c });
    const label = p('j-label'), besar = p('j-besar'), rinci = p('j-rinci'), catatan = p('j-catatan'), minta = buat('a', { class: 'btn', 'data-wa': 'simulasi' }, 'Minta hitungan resmi');
    besar.setAttribute('aria-live', 'polite');
    simulasi.append(buat('div', { class: 'j-atur' }, pilihan('skema', 'Cara bayar', [{ id: 'cicil', label: 'Cicilan' }, { id: '5050', label: '50:50' }], 'cicil'), buat('label', { class: 'j-varian' }, 'Tipe', tipe),
      pilihan('dp', 'Uang muka', angka([10, 20, 30, 40, 50], '%'), '10'), pilihan('tenor', 'Lama cicilan (tahun)', angka([1, 2, 3, 4, 5], ''), '3')), buat('div', { class: 'j-hasil' }, label, besar, rinci, minta, catatan));
    const nilai = n => satu(`[name=${n}]:checked`, simulasi).value;
    const segarkan = () => {
      const v = cari(VARIAN, tipe.value), nama = namaVarian(v), skema = nilai('skema'), dp = +nilai('dp'), tenor = +nilai('tenor'), h = hitung({ harga: v.harga, skema, dp, tenor }), cicil = skema === 'cicil';
      satu('.j-dp', simulasi).hidden = satu('.j-tenor', simulasi).hidden = !cicil;
      label.textContent = cicil ? 'Perkiraan cicilan per bulan' : 'Dibayar sekarang';
      besar.textContent = rupiah(cicil ? h.bulanan : h.sekarang);
      rinci.textContent = cicil ? `Uang muka ${rupiah(h.uangMuka)}, dicicil ${tenor * 12} bulan.` : `${rupiah(h.nanti)} lagi dibayar tahun depan. Tidak ada cicilan bulanan.`;
      catatan.textContent = cicil ? `Ilustrasi dengan bunga flat ${BUNGA}% per tahun, belum termasuk asuransi dan biaya administrasi. Angka resmi mengikuti leasing.` : 'Skema 50:50 mengikuti syarat dan ketentuan ASCO.';
      sambung(minta, cicil ? `Halo Jasmine, tolong hitungkan cicilan resmi ${nama}.\nHarga ${rupiah(v.harga)}\nUang muka ${dp}%, ${rupiah(h.uangMuka)}\nLama cicilan ${tenor * 12} bulan`
        : `Halo Jasmine, saya mau tanya syarat 50:50 untuk ${nama}.\nHarga ${rupiah(v.harga)}\nSekarang ${rupiah(h.sekarang)}, tahun depan ${rupiah(h.nanti)}`);
    };
    simulasi.addEventListener('change', segarkan); segarkan();
    simulasi.segarkan = segarkan;
  }

  semua('[data-studio]').forEach(el => {
    const model = el.dataset.studio, isi = VARIAN.filter(v => v.model === model), warna = WARNA[model], v27 = model === 'V27';
    const foto = buat('img', { width: 1400, height: 645, loading: 'lazy', sizes: '(min-width:1000px) 780px, 65vw' }), p = c => buat('p', { class: c }), nama = p('j-nama'), uang = p('j-uang'), cocok = p('j-cocok'), ringkas = buat('dl', { class: 'j-ringkas' });
    const tanya = buat('a', { class: 'btn', 'data-wa': 'studio-' + model }, v27 ? 'Tanya inden' : 'Tanya unit ini');
    const kedua = v27 ? buat('a', { class: 'btn garis', 'data-wa': 'bayar-v27' }, 'Tanya cara bayar') : buat('button', { class: 'btn garis', type: 'button', 'data-dialog': 'cicil' }, 'Hitung cicilan');
    el.append(buat('div', { class: 'j-panggung' }, foto),
      buat('div', { class: 'j-kendali' }, pilihan('studio-sudut-' + model, 'Lihat dari', [...(v27 ? [] : [{ id: 'depan', label: 'Depan' }]), { id: 'kiri', label: 'Kiri' }, { id: 'kanan', label: 'Kanan' }], 'kiri'),
        pilihan('studio-varian-' + model, 'Pilih tipe', isi.map(v => ({ id: v.id, isi: [buat('b', null, v.nama), juta(v.harga)] })), isi[0].id), pilihan('studio-warna-' + model, 'Pilih warna', warna.map(w => ({ id: w.id, label: w.nama })), warna[0].id)),
      buat('div', { class: 'j-pilihan', 'aria-live': 'polite' }, nama, uang, cocok, ringkas), buat('div', { class: 'j-aksi' }, tanya, kedua));
    semua('[name^=studio-warna] + span', el).forEach((s, i) => s.style.setProperty('--cat', warna[i].hex));
    const nilai = n => satu(`[name^=studio-${n}]:checked`, el).value;
    const segarkan = () => {
      const v = cari(VARIAN, nilai('varian')), w = cari(warna, nilai('warna')), sudut = nilai('sudut');
      pasangFoto(foto, berkasDatar(model, sudut, w.id, v.id), sudut === 'depan' ? 1000 : 1400);
      foto.alt = `${namaVarian(v)} warna ${w.nama.toLowerCase()}, tampak ${sudut === 'depan' ? 'depan' : 'samping ' + sudut}`;
      nama.textContent = `${model} ${v.nama}, ${w.nama} (${w.resmi})`; uang.textContent = rupiah(v.harga); cocok.textContent = v.cocok;
      ringkas.replaceChildren(...RINGKAS[model].map(k => buat('div', null, buat('dt', null, v.spek[k][0]), buat('dd', null, v.spek[k][1]))));
      sambung(tanya, `Halo Jasmine, ${v27 ? 'bagaimana inden' : 'apakah'} ${namaVarian(v)} warna ${w.nama} (${w.resmi})${v27 ? '' : ' tersedia'}? Harga di halaman ${rupiah(v.harga)}.`);
      if (v27) sambung(kedua, `Halo Jasmine, bagaimana cara bayar ${namaVarian(v)}? Harga di halaman ${rupiah(v.harga)}.`); else kedua.dataset.hitung = v.id;
    };
    el.addEventListener('change', segarkan); segarkan();
  });

  const bantu = satu('.bantu'), buka = m => { satu(`[data-studio=${m}]`).append(bantu); semua('[data-studio]').forEach(e => { e.hidden = e.dataset.studio !== m; }); tekan(semua('[data-tab]'), satu(`[data-tab=${m}]`)); };
  if (bantu) buka('V23');

  const sudut = semua('[data-sudut]');
  sudut.forEach(b => b.addEventListener('click', () => {
    tekan(sudut, b);
    semua('[data-warna]').forEach(i => { const f = `foto/warna/icar-v23-${i.dataset.warna}-${b.dataset.sudut}`; i.srcset = b.dataset.sudut === 'depan' ? `${f}-s.webp 800w, ${f}.webp 1260w` : ''; i.src = f + '.webp'; });
  }));

  const pengamat = new IntersectionObserver(daftar => daftar.forEach(x => { if (x.isIntersecting) { pengamat.unobserve(x.target); x.target.tampil(); } }), { rootMargin: '700px' });
  semua('[data-putar]').forEach(el => {
    let mobil = el.dataset.putar, bagian = 'luar', i = 0, x0 = null;
    const img = satu('.putar img', el), kotak = satu('.putar', el), teks = satu('.bilah p', el), fakta = satu('.fakta', el);
    const tulis = () => {
      const d = FOTO[mobil], n = d[bagian][i];
      teks.replaceChildren(n, buat('span', null, `Foto ${i + 1} dari ${d[bagian].length}`));
      if (fakta) { fakta.replaceChildren(...d.fakta.map(([a, b]) => buat('li', null, buat('b', null, a), b))); satu('.ingat', el).textContent = d.ingat; }
    };
    const tampil = () => {
      const f = berkasFoto(mobil, bagian, i);
      pasangFoto(img, f); kotak.style.backgroundImage = `url(foto/${f}-s.webp)`;
      img.alt = `iCAR ${f.includes('v27') ? 'V27' : 'V23'}, ${FOTO[mobil][bagian][i].toLowerCase()}`;
      tulis();
    };
    const geser = n => { const j = FOTO[mobil][bagian].length; i = (i + n + j) % j; tampil(); catat('Gallery', mobil); };
    semua('[data-geser]', el).forEach(b => b.addEventListener('click', () => geser(+b.dataset.geser)));
    for (const [kunci, ubah] of [['set', v => { bagian = v; }], ['mobil', v => { mobil = v; }]]) {
      const tombol = semua(`[data-${kunci}]`, el);
      tombol.forEach(b => b.addEventListener('click', () => { ubah(b.dataset[kunci]); i = 0; tekan(tombol, b); tampil(); }));
    }
    kotak.addEventListener('pointerdown', e => { x0 = e.clientX; kotak.setPointerCapture(e.pointerId); });
    kotak.addEventListener('pointermove', e => { if (x0 === null) return; const d = e.clientX - x0; if (Math.abs(d) > 70) { geser(d < 0 ? 1 : -1); x0 = e.clientX; } });
    for (const n of ['pointerup', 'pointercancel']) kotak.addEventListener(n, () => { x0 = null; });
    tulis(); // ditulis sejak awal supaya tinggi halaman tidak berubah saat digulir, dan tautan ke bagian di bawahnya mendarat tepat
    el.tampil = tampil; pengamat.observe(el);
  });

  semua('video').forEach(v => { v.tampil = () => { v.poster = v.dataset.poster; }; pengamat.observe(v); });

  semua('[data-saklar]').forEach(s => s.addEventListener('change', () => s.closest('[data-banding]').classList.toggle('hanya-beda', s.checked)));
  semua('a[data-pesan]').forEach(a => sambung(a, a.dataset.pesan));

  const menu = satu('#menu');
  menu.addEventListener('click', e => { if (e.target.closest('a')) menu.hidePopover?.(); });

  document.addEventListener('click', e => {
    const t = e.target.closest('[data-tab],[data-buka],[data-ambil],[data-dialog],[data-tutup]');
    if (!t) return;
    const d = t.dataset;
    if (d.tab || d.buka) buka(d.tab || d.buka);
    if (d.ambil) { buka('V23'); satu(`[data-studio=V23] [value=${d.ambil}]`).click(); }
    if (d.hitung) { tipe.value = d.hitung; simulasi.segarkan(); }
    if (d.dialog) document.getElementById(d.dialog).showModal();
    if ('tutup' in d) t.closest('dialog').close();
  });

  if (hitungIni) pantau();

  function pantau() {
    const alat = '[data-studio],[data-temu],[data-simulasi]';
    const catatIsian = (awal, i) => {
      const [nama, model] = namaIsian(i.name), v = cari(VARIAN, i.value);
      if (v) catat(awal + ' variant', `${v.model} ${v.nama}`);
      else if (nama === 'warna') catat(awal + ' color', `${model} ${cari(WARNA[model], i.value).resmi}`);
      else if (nama !== 'sudut') catat(`${awal} ${ISIAN[nama] || nama}`, ISTILAH[`${nama}-${i.value}`] || ISTILAH[i.value] || i.nextElementSibling.textContent);
    };
    /* Perkiraan kota berasal dari alamat IP dan dikirim balik oleh server, misalnya "Bekasi, West Java, ID". */
    let kota = '';
    catat().then(r => { kota = [...new Set((r?.headers.get('X-Kota') || '').split(', ').filter(Boolean))].join(', '); if (kota) catat('City', kota); });

    document.addEventListener('click', e => {
      const t = e.target.closest('a,button');
      if (!t) return;
      const d = t.dataset, ke = t.getAttribute('href') || '', kotak = t.closest(alat);
      if (d.wa) {
        catat('WhatsApp click', d.wa);
        if (kota) catat('WhatsApp city', kota);
        if (kotak) semua('input:checked,select', kotak).filter(i => i.name && !i.closest('.j-pilih[hidden]')).forEach(i => catatIsian('Chat', i));
      } else if (ke.startsWith('tel:')) catat('Phone click', t.closest('section').id);
      else if (ke.includes('google.com/maps')) catat('Map click', t.textContent.replace('Buka peta ', ''));
      else if (ke.includes('instagram.com')) catat('Instagram click', t.textContent);
      else if (ke.includes('#')) catat('Nav click', ke.split('#')[1]);
      else if (d.dialog) catat('Dialog open', d.dialog);
      else if (d.tab) catat('Select model', d.tab);
    }, true);
    document.addEventListener('change', e => { if (e.target.closest(alat)) catatIsian('Select', e.target); });
    semua('video').forEach(v => v.addEventListener('play', () => catat('Video play', v.getAttribute('src').split('/').pop())));

    /* Bagian dihitung terbaca bila berada di tengah layar paling sedikit satu detik, jadi gulir cepat tidak ikut. */
    const jeda = new Map();
    const baca = new IntersectionObserver(daftar => daftar.forEach(({ target, isIntersecting }) => {
      clearTimeout(jeda.get(target));
      if (isIntersecting) jeda.set(target, setTimeout(() => { baca.unobserve(target); catat('Section view', target.id); }, 1000));
    }), { rootMargin: '-50% 0px' });
    semua('main section[id]:not(#atas)').forEach(s => baca.observe(s));
  }
}
