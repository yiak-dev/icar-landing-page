import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { hitung, jawabWilayah, pesanTemu, linkWA, asalKunjungan, berkasFoto, berkasDatar, juta, rupiah, WARNA, WILAYAH, TUJUAN, MODEL, WA, BUNGA, STATISTIK, dihitung, namaIsian, ISTILAH } from '../app.js';

const baca = f => fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8').replaceAll('\r\n', '\n');
const ada = f => fs.existsSync(new URL('../' + f, import.meta.url));
const html = baca('index.html'), css = baca('style.css'), js = baca('app.js'), hilang = baca('404.html');
/* Alamat halaman dan isinya. Halaman baru cukup ditambahkan di sini. */
const HALAMAN = { '/': html, ...Object.fromEntries(['harga-icar-v23', 'harga-icar-v27', 'dealer-icar-bekasi'].map(n => [`/${n}/`, baca(`${n}/index.html`)])) };
const v23 = HALAMAN['/harga-icar-v23/'], v27 = HALAMAN['/harga-icar-v27/'], dealer = HALAMAN['/dealer-icar-bekasi/'];
const tiap = cek => { for (const [alamat, h] of Object.entries(HALAMAN)) cek(h, alamat); };

const bersih = t => t.replaceAll('&nbsp;', ' ');
const tabelTipe = h => [...h.matchAll(/data-id="([^"]+)" data-nama="([^"]+)" data-harga="(\d+)"[^>]*>[^<]+<span>([^<]+)</g)].map(([, id, nama, harga, teks]) => ({ id, nama, harga: +harga, teks }));
const dataGoogle = h => JSON.parse(h.match(/<script type="application\/ld\+json">\s*([\s\S]*?)\s*<\/script>/)[1])['@graph'];
const tipe = tabelTipe(html), ld = dataGoogle(html);
const milik = m => tipe.filter(t => t.id.startsWith(m.toLowerCase()));
const jutaBulat = n => `Rp${(n / 1e6).toFixed(1).replace('.', ',')} juta`; // pembulatan untuk cicilan per bulan

test('harga sama di tabel, hero, deskripsi, contoh cicilan, dan data Google', () => {
  assert.equal(tipe.length, 6);
  for (const t of tipe) assert.equal(t.teks, juta(t.harga));
  const offer = ld.filter(x => x.offers).flatMap(x => x.offers);
  assert.deepEqual(offer.map(o => o.price), tipe.map(t => t.harga));
  const polos = bersih(html);
  for (const m of ['v23', 'v27']) {
    const murah = juta(Math.min(...milik(m).map(t => t.harga)));
    assert.ok(polos.includes('Mulai ' + murah));
    for (const n of ['name="description"', 'property="og:description"']) assert.ok(polos.split(n)[1].split('>')[0].includes(murah));
  }
  const x = tipe[0].harga;
  assert.ok(polos.includes(rupiah(x / 10)) && polos.includes(rupiah(x / 2)));
});

test('halaman harga memakai tabel dan harga yang sama dengan halaman utama', () => {
  const blok = (h, m) => h.match(new RegExp(`<div class="banding" data-banding="${m}">[\\s\\S]*?</table></div>`))[0];
  for (const [m, h] of [['V23', v23], ['V27', v27]]) {
    const isi = milik(m), polos = bersih(h);
    assert.equal(blok(h, m), blok(html, m));
    const daftar = [...h.matchAll(/<li><b>([^<]+)<\/b><span class="uang">([^<]+)<\/span>/g)].map(([, nama, uang]) => [nama.replace('Tipe ', ''), uang]);
    assert.deepEqual(daftar, isi.map(t => [t.nama, rupiah(t.harga)]));
    assert.deepEqual(dataGoogle(h).find(x => x.offers).offers.map(o => [o.name, o.price]), isi.map(t => [`iCAR ${m} ${t.nama}`, t.harga]));
    for (const n of ['name="description"', 'property="og:description"']) assert.ok(polos.split(n)[1].split('>')[0].includes(`mulai ${juta(isi[0].harga)}`));
    for (const [a, b] of [[0, 1], [1, 2]]) assert.ok(polos.includes(`menambah ${juta(isi[b].harga - isi[a].harga)}`));
  }
  for (const m of ['V23', 'V27']) assert.ok(bersih(dealer).includes(`${m} mulai ${juta(milik(m)[0].harga)}`));
});

test('halaman harga menjawab yang sering dicari orang: interior, jumlah kursi, dan warna', () => {
  for (const [m, h] of [['V23', v23], ['V27', v27]]) {
    const bagian = bersih(h.split('id="interior"')[1]?.split('</section>')[0] || '');
    assert.ok(bagian.includes(`<h2>Interior iCAR ${m}</h2>`), m);
    assert.deepEqual([...bagian.matchAll(/<img src="\/foto\/([^"]+)\.webp"/g)].map(x => x[1]), [0, 1, 2, 3].map(i => berkasFoto(m.toLowerCase(), 'dalam', i)));
    const jawab = Object.fromEntries([...bagian.matchAll(/<dt>([^<]+)<\/dt><dd>([\s\S]*?)<\/dd>/g)].map(([, tanya, isi]) => [tanya, isi.replace(/<[^>]+>/g, '')]));
    /* Brosur V23 hanya menyebut dua sandaran kepala di baris kedua. Media menulis 4 dan 5 kursi, jadi jumlah resminya tidak ditulis. */
    assert.match(jawab['Berapa seater?'], m === 'V23' ? /^Paling nyaman untuk 4 orang/ : /^5 kursi/);
    for (const w of WARNA[m]) assert.match(jawab['Warna apa saja?'], new RegExp(w.nama, 'i'));
  }
  assert.match(v27, /REEV/);
});

test('CSP ketat dan tidak ada yang melanggarnya', () => {
  const csp = html.match(/Content-Security-Policy" content="([^"]+)"/)[1];
  assert.match(csp, /default-src 'none'/);
  assert.doesNotMatch(csp, /unsafe|\*|https?:/);
  assert.match(csp, /connect-src 'self';/); // dipakai statistik, dan Lighthouse membaca robots.txt lewat aturan ini
  tiap(h => assert.ok(h.includes(`Content-Security-Policy" content="${csp}"`)));
  for (const h of [...Object.values(HALAMAN), hilang]) {
    assert.doesNotMatch(h, /<style|\sstyle=|\son[a-z]+=|javascript:/i);
    assert.ok([...h.matchAll(/<script(?![^>]*ld\+json)[^>]*>/g)].every(([s]) => /src="\/?app\.js"/.test(s)));
    assert.ok([...h.matchAll(/<a [^>]*target="_blank"[^>]*>/g)].every(([a]) => a.includes('noopener')));
  }
  assert.doesNotMatch(js, /innerHTML|outerHTML|insertAdjacentHTML|document\.write|\beval\b|new Function/);
});

test('statistik tidak menghitung alat periksa Google dan robot lain', () => {
  const googleHP = 'Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.8154.58 Mobile Safari/537.36 (compatible; Google-InspectionTool/1.0)';
  const googlePC = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.8154.58 Safari/537.36 (compatible; Google-InspectionTool/1.0)';
  const bing = 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm) Chrome/143.0.0.0 Safari/537.36';
  for (const robot of [googleHP, googlePC, bing]) assert.equal(dihitung(STATISTIK.situs, '', robot), false, robot);
  const android = 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Mobile Safari/537.36';
  const iphone = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Mobile/15E148 Safari/604.1';
  for (const orang of [android, iphone]) assert.equal(dihitung(STATISTIK.situs, '', orang), true, orang);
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
  tiap((h, alamat) => {
    const kode = [...h.matchAll(/<(?:section|dialog)[^>]* id="([^"]+)"|data-wa="([^"]+)"/g)].map(m => m[1] || m[2]);
    assert.ok(kode.length > 6);
    assert.deepEqual(kode.filter(k => !ISTILAH[k]), [], alamat); // bagian dan tombol baru harus diberi istilah
    assert.match(h, /<section class="[^"]+" id="atas">/); // bagian pertama tidak dihitung sebagai bagian yang dibaca
  });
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
  tiap(h => {
    for (const pola of [/wa\.me\/(\d+)/g, /tel:\+(\d+)/g]) { const nomor = [...h.matchAll(pola)]; assert.ok(nomor.length && nomor.every(([, n]) => n === WA)); }
    assert.ok([...h.matchAll(/<a [^>]*data-wa="[^>]*>/g)].every(([a]) => /data-pesan="Halo Jasmine, /.test(a)));
  });
});

test('hitungan cicilan', () => {
  assert.deepEqual(hitung({ harga: 100, skema: '5050' }), { sekarang: 50, nanti: 50 });
  assert.deepEqual(hitung({ harga: 1200, skema: 'cicil', dp: 50, tenor: 1 }), { uangMuka: 600, bulanan: 52.5 });
});

test('contoh cicilan di tanya jawab sama dengan kalkulator', () => {
  const { uangMuka, bulanan } = hitung({ harga: tipe[0].harga, skema: 'cicil', dp: 10, tenor: 3 });
  const polos = bersih(html);
  assert.ok(polos.includes(`uang muka ${rupiah(uangMuka)}, lalu sekitar ${jutaBulat(bulanan)} per bulan selama 3 tahun`));
  assert.ok(polos.includes(`bunga flat ${BUNGA}% per tahun`));
});

test('tabel cicilan di halaman harga V23 sama dengan kalkulator', () => {
  const baris = [...v23.matchAll(/<tr role="row" data-dp="(\d+)"(?: data-tenor="(\d+)")?>.*?<\/tr>/g)];
  assert.equal(baris.length, 8);
  for (const [tr, dp, tenor] of baris) {
    const isi = [...tr.matchAll(/<td role="cell">([^<]+)</g)].map(m => m[1]);
    assert.deepEqual(isi, milik('V23').map(({ harga }) => tenor ? jutaBulat(hitung({ harga, skema: 'cicil', dp: +dp, tenor: +tenor }).bulanan) : juta(harga * dp / 100)), `${dp}% ${tenor || ''}`);
    if (tenor) assert.ok(tr.includes(`Per bulan, ${tenor} tahun`));
  }
  const polos = bersih(v23), lima = hitung({ harga: tipe[0].harga, skema: 'cicil', dp: 10, tenor: 5 }).bulanan;
  assert.ok(polos.includes(`uang muka 10% sekitar ${jutaBulat(lima)} per bulan selama 5 tahun`));
  assert.ok(polos.includes(`bunga flat ${BUNGA}% per tahun, belum termasuk asuransi dan biaya administrasi`));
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
  const pakai = new Set(), tambah = f => pakai.add(f.replace(/^\//, ''));
  tiap((h, alamat) => {
    for (const [, f] of h.matchAll(/(?:\s|data-)(?:src|poster|href)="((?!https?:|#|tel:)[^"#]+)[^"]*"/g)) {
      assert.ok(alamat === '/' || f.startsWith('/'), `${alamat} memakai alamat relatif ${f}`);
      tambah(f.endsWith('/') ? f + 'index.html' : f);
    }
    for (const [, isi] of h.matchAll(/srcset="([^"]+)"/g)) isi.split(', ').forEach(x => tambah(x.split(' ')[0]));
    for (const [, f] of h.matchAll(/"https:\/\/[^"]*?\/(foto\/[^"]+)"/g)) tambah(f);
  });
  for (const [, f] of css.matchAll(/url\(([^)]+)\)/g)) tambah(f);
  const dua = f => { tambah(`foto/${f}.webp`); tambah(`foto/${f}-s.webp`); };
  for (const [m, b, n] of [['v23', 'luar', 6], ['v23', 'dalam', 4], ['v27', 'luar', 5], ['v27', 'dalam', 4], ['aks', 'luar', 7]]) for (let i = 0; i < n; i++) dua(berkasFoto(m, b, i));
  for (const m of ['V23', 'V27']) for (const w of WARNA[m]) for (const s of m === 'V23' ? ['depan', 'kiri', 'kanan'] : ['kiri', 'kanan']) for (const t of milik(m)) dua(berkasDatar(m, s, w.id, t.id));
  for (const w of WARNA.V23) for (const s of ['samping', 'belakang']) tambah(`foto/warna/icar-v23-${w.id}-${s}.webp`);
  assert.deepEqual([...pakai].filter(f => !ada(f)), []);
  const semua = fs.readdirSync(new URL('../foto', import.meta.url), { recursive: true, withFileTypes: true }).filter(f => f.isFile()).map(f => (f.parentPath + '/' + f.name).replaceAll('\\', '/').replace(/^.*\/foto\//, 'foto/'));
  assert.deepEqual(semua.filter(f => !pakai.has(f)), []);
});

test('tautan ke bagian halaman tidak ada yang putus, dan menu semua halaman sama', () => {
  const punya = (h, id) => h.includes(` id="${id}"`);
  tiap((h, alamat) => {
    for (const [, ke, id] of h.matchAll(/href="(\/[^"#.]*)?#([^"]+)"/g)) assert.ok(punya(HALAMAN[ke || alamat], id), `${alamat} menuju ${ke || ''}#${id}`);
    for (const [, d] of h.matchAll(/data-dialog="([^"]+)"/g)) assert.ok(punya(h, d), `${alamat} membuka ${d}`);
    for (const ke of Object.keys(HALAMAN)) assert.ok(h.includes(`href="${ke}"`), `${alamat} tidak menautkan ${ke}`);
  });
  const menu = h => h.match(/<nav id="menu"[^>]*>(.*?)<\/nav>/)[1].replace(' aria-current="page"', '').replaceAll('href="/#', 'href="#');
  const kaki = h => h.match(/<nav aria-label="Halaman lain">.*?<\/nav>/)[0];
  tiap((h, alamat) => {
    assert.equal(menu(h), menu(html), alamat);
    assert.equal(kaki(h), kaki(html), alamat);
    if (alamat !== '/') assert.ok(h.includes(`href="${alamat}" aria-current="page"`), alamat);
  });
});

test('dasar SEO', () => {
  const satu = (h, pola) => h.match(pola)[1], sitemap = baca('sitemap.xml'), judul = new Set(), isi = new Set();
  tiap((h, alamat) => {
    const kanon = `https://${STATISTIK.situs}${alamat}`, t = satu(h, /<title>([^<]+)</), des = satu(h, /name="description" content="([^"]+)"/);
    judul.add(t); isi.add(des);
    assert.ok(t.length <= 60 && des.length <= 160, `${alamat} ${t.length} ${des.length}`);
    assert.ok(h.includes(`rel="canonical" href="${kanon}"`) && h.includes(`og:url" content="${kanon}"`) && sitemap.includes(`<loc>${kanon}</loc>`), alamat);
    assert.ok(h.includes(`og:title" content="${t}"`) && h.includes(`og:description" content="${des}"`), alamat);
    assert.equal(h.match(/<h1/g).length, 1);
    for (const x of [t, des, satu(h, /<h1>([^<]+)</)]) assert.match(x, /iCAR.*Bekasi|Bekasi.*iCAR/);
    assert.doesNotMatch(h, /noindex/);
    assert.ok([...h.matchAll(/<img [^>]*>/g)].every(([i]) => /\salt="/.test(i) && /\swidth="\d+"/.test(i) && /\sheight="\d+"/.test(i)), alamat);
    const halaman = dataGoogle(h).find(x => x['@type'] === 'WebPage');
    assert.deepEqual([halaman.url, halaman.name], [kanon, t]);
    assert.doesNotMatch(h, /—|–/);
  });
  assert.equal(judul.size, Object.keys(HALAMAN).length);
  assert.equal(isi.size, Object.keys(HALAMAN).length);
  assert.equal(sitemap.match(/<loc>/g).length, Object.keys(HALAMAN).length);
  assert.ok(baca('robots.txt').includes(`Sitemap: https://${STATISTIK.situs}/sitemap.xml`));
  assert.doesNotMatch(baca('robots.txt'), /Disallow: \/\s/);
  assert.equal(ld.find(x => x['@type'] === 'WebSite').name, html.match(/og:site_name" content="([^"]+)"/)[1]);
});
