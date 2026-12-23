import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { hitung, jawabWilayah, pesanTemu, linkWA, asalKunjungan, berkasFoto, berkasDatar, juta, rupiah, WARNA, WILAYAH, TUJUAN, MODEL, WA, BUNGA, STATISTIK, dihitung, namaIsian, ISTILAH } from '../app.js';

const baca = f => fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const html = baca('index.html'), css = baca('style.css'), js = baca('app.js'), hilang = baca('404.html');
const tipe = [...html.matchAll(/data-id="([^"]+)" data-nama="([^"]+)" data-harga="(\d+)"[^>]*>[^<]+<span>([^<]+)</g)].map(([, id, nama, harga, teks]) => ({ id, nama, harga: +harga, teks }));
const ld = JSON.parse(html.match(/<script type="application\/ld\+json">\s*([\s\S]*?)\s*<\/script>/)[1])['@graph'];
const ada = f => fs.existsSync(new URL('../' + f, import.meta.url));

test('harga sama di tabel, hero, deskripsi, contoh cicilan, dan data Google', () => {
  assert.equal(tipe.length, 6);
  for (const t of tipe) assert.equal(t.teks, juta(t.harga));
  const offer = ld.filter(x => x.offers).flatMap(x => x.offers);
  assert.deepEqual(offer.map(o => o.price), tipe.map(t => t.harga));
  const polos = html.replaceAll('&nbsp;', ' ');
  for (const m of ['v23', 'v27']) {
    const murah = juta(Math.min(...tipe.filter(t => t.id.startsWith(m)).map(t => t.harga)));
    assert.ok(polos.includes('Mulai ' + murah));
    for (const n of ['name="description"', 'property="og:description"']) assert.ok(polos.split(n)[1].split('>')[0].includes(murah));
  }
  const x = tipe[0].harga;
  assert.ok(polos.includes(rupiah(x / 10)) && polos.includes(rupiah(x / 2)));
});

test('CSP ketat dan tidak ada yang melanggarnya', () => {
  const csp = html.match(/Content-Security-Policy" content="([^"]+)"/)[1];
  assert.match(csp, /default-src 'none'/);
  assert.doesNotMatch(csp, /unsafe|\*|https?:/);
  assert.match(csp, /connect-src 'self';/); // dipakai statistik, dan Lighthouse membaca robots.txt lewat aturan ini
  for (const h of [html, hilang]) {
    assert.doesNotMatch(h, /<style|\sstyle=|\son[a-z]+=|javascript:/i);
    assert.ok([...h.matchAll(/<script(?![^>]*ld\+json)[^>]*>/g)].every(([s]) => s.includes('src="app.js"')));
  }
  assert.doesNotMatch(js, /innerHTML|outerHTML|insertAdjacentHTML|document\.write|\beval\b|new Function/);
  assert.ok([...html.matchAll(/<a [^>]*target="_blank"[^>]*>/g)].every(([a]) => a.includes('noopener')));
});

test('statistik hanya menghitung di alamat asli dan tidak menghitung percobaan sendiri', () => {
  assert.equal(dihitung(STATISTIK.situs, ''), true);
  assert.equal(dihitung(STATISTIK.situs, 'ig'), true);
  assert.equal(dihitung(STATISTIK.situs, 'tes'), false);
  assert.equal(dihitung('localhost', ''), false);
  assert.ok(html.includes(`https://${STATISTIK.situs}/`));
  assert.match(STATISTIK.alamat, /^\/[a-z]+$/);
  assert.deepEqual(namaIsian('studio-warna-V23'), ['warna', 'V23']);
  assert.deepEqual(namaIsian('tenor'), ['tenor', '']);
  const kode = [...html.matchAll(/<(?:section|dialog)[^>]* id="([^"]+)"|data-wa="([^"]+)"/g)].map(m => m[1] || m[2]);
  assert.ok(kode.length > 15);
  assert.deepEqual(kode.filter(k => !ISTILAH[k]), []); // bagian dan tombol baru harus diberi istilah
});

test('kode asal dari alamat dibersihkan', () => {
  assert.equal(asalKunjungan('?dari=IG-Bio'), 'ig-bio');
  assert.equal(asalKunjungan('?dari=<img src=x onerror=alert(1)>'), 'imgsrcxonerroralert1');
  assert.equal(asalKunjungan('?dari=' + 'a'.repeat(99)).length, 20);
  assert.equal(asalKunjungan(''), '');
});

test('tautan WhatsApp selalu ke nomor Jasmine dan berakhir dengan kode', () => {
  const teks = u => new URL(u).searchParams.get('text');
  assert.ok(linkWA('Halo', 'temu').startsWith(`https://wa.me/${WA}?text=`));
  assert.ok(teks(linkWA('Halo', 'temu')).endsWith('\n\n(kode: WEB-TEMU)'));
  assert.ok(teks(linkWA('Halo', 'temu', 'ig')).endsWith('(kode: WEB-IG-TEMU)'));
  assert.ok([...html.matchAll(/wa\.me\/(\d+)/g)].every(([, n]) => n === WA));
  assert.ok([...html.matchAll(/tel:\+(\d+)/g)].every(([, n]) => n === WA));
});

test('hitungan cicilan', () => {
  assert.deepEqual(hitung({ harga: 100, skema: '5050' }), { sekarang: 50, nanti: 50 });
  assert.deepEqual(hitung({ harga: 1200, skema: 'cicil', dp: 50, tenor: 1 }), { uangMuka: 600, bulanan: 52.5 });
});

test('contoh cicilan di tanya jawab sama dengan kalkulator', () => {
  const { uangMuka, bulanan } = hitung({ harga: tipe[0].harga, skema: 'cicil', dp: 10, tenor: 3 });
  const polos = html.replaceAll('&nbsp;', ' ');
  assert.ok(polos.includes(`uang muka ${rupiah(uangMuka)}, lalu sekitar Rp${(bulanan / 1e6).toFixed(1).replace('.', ',')} juta per bulan selama 3 tahun`));
  assert.ok(polos.includes(`bunga flat ${BUNGA}% per tahun`));
});

test('test drive hanya dijanjikan di Jabodetabek', () => {
  for (const w of WILAYAH) for (const t of TUJUAN) for (const m of MODEL) {
    const s = { wilayah: w.id, tujuan: t.id, model: m.id }, jawab = jawabWilayah(s);
    assert.ok(pesanTemu(s).startsWith('Halo Jasmine, '));
    if (!w.testDrive) assert.match(jawab, /Test drive baru bisa di Jabodetabek/);
    if (!w.testDrive && t.id === 'coba') assert.match(pesanTemu(s), /saat ke Jabodetabek/);
  }
  assert.match(pesanTemu({ wilayah: 'bekasi', tujuan: 'coba', model: 'V23' }), /saya di Bekasi dan mau test drive iCAR V23/);
  assert.match(jawabWilayah({ wilayah: 'jateng', tujuan: 'ketemu', model: 'V23' }), /belum ada dealer/);
});

test('semua berkas yang dipakai ada, dan tidak ada foto yang menganggur', () => {
  const pakai = new Set([...html.matchAll(/(?:src|href|poster)="((?!https?:|#|tel:)[^"]+)"/g)].map(m => m[1]));
  for (const [, isi] of html.matchAll(/srcset="([^"]+)"/g)) isi.split(', ').forEach(x => pakai.add(x.split(' ')[0]));
  for (const [, f] of css.matchAll(/url\(([^)]+)\)/g)) pakai.add(f);
  for (const [, f] of html.matchAll(/"https:\/\/[^"]*?\/(foto\/[^"]+)"/g)) pakai.add(f);
  const dua = f => { pakai.add(`foto/${f}.webp`); pakai.add(`foto/${f}-s.webp`); };
  for (const [m, b, n] of [['v23', 'luar', 6], ['v23', 'dalam', 4], ['v27', 'luar', 5], ['v27', 'dalam', 4], ['aks', 'luar', 7]]) for (let i = 0; i < n; i++) dua(berkasFoto(m, b, i));
  for (const m of ['V23', 'V27']) for (const w of WARNA[m]) for (const s of m === 'V23' ? ['depan', 'kiri', 'kanan'] : ['kiri', 'kanan']) for (const t of tipe.filter(t => t.id.startsWith(m.toLowerCase()))) dua(berkasDatar(m, s, w.id, t.id));
  for (const w of WARNA.V23) for (const s of ['samping', 'belakang']) pakai.add(`foto/warna/icar-v23-${w.id}-${s}.webp`);
  assert.deepEqual([...pakai].filter(f => !ada(f)), []);
  const semua = fs.readdirSync(new URL('../foto', import.meta.url), { recursive: true, withFileTypes: true }).filter(f => f.isFile()).map(f => (f.parentPath + '/' + f.name).replaceAll('\\', '/').replace(/^.*\/foto\//, 'foto/'));
  assert.deepEqual(semua.filter(f => !pakai.has(f)), []);
});

test('dasar SEO', () => {
  const judul = html.match(/<title>([^<]+)</)[1], des = html.match(/name="description" content="([^"]+)"/)[1], kanon = html.match(/rel="canonical" href="([^"]+)"/)[1];
  assert.ok(judul.length <= 60 && des.length <= 170, `${judul.length} ${des.length}`);
  assert.ok(kanon.startsWith('https://') && baca('sitemap.xml').includes(`<loc>${kanon}</loc>`) && html.includes(`og:url" content="${kanon}"`));
  assert.ok(baca('robots.txt').includes(`Sitemap: ${kanon}sitemap.xml`));
  assert.doesNotMatch(baca('robots.txt'), /Disallow: \/\s/);
  assert.equal(html.match(/<h1/g).length, 1);
  for (const t of [judul, des, html.match(/<h1>([^<]+)</)[1]]) assert.match(t, /iCAR.*Bekasi/);
  assert.doesNotMatch(html, /noindex/);
  assert.equal(ld.find(x => x['@type'] === 'WebSite').name, html.match(/og:site_name" content="([^"]+)"/)[1]);
  assert.ok([...html.matchAll(/<img [^>]*>/g)].every(([i]) => /\salt="/.test(i)));
});
