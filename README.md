# iCAR landing page

![iCAR V23 oranye, mulai Rp399,9 juta](foto/og.jpg)

Situs jualan untuk Jasmine Azzahra, sales mobil iCAR V23 dan V27 di ASCO Automotive.
Tujuannya satu: pengunjung melihat mobil dan harganya, lalu menghubungi Jasmine lewat WhatsApp atau telepon.

Alamatnya `icarbekasi.com`, dan pembeli yang dituju ada di Bekasi.

Ini halaman pribadi sales, bukan situs resmi iCAR Indonesia.

## Daftar halaman

| Alamat | Pencarian yang dijawab |
|---|---|
| `/` | iCAR Bekasi, test drive, pilih tipe dan warna |
| `/harga-icar-v23/` | Harga, cicilan, promo, dan interior V23 |
| `/harga-icar-v27/` | Harga, beda tipe, interior, dan inden V27 |
| `/dealer-icar-bekasi/` | Dealer terdekat dari Bekasi dan Cikarang, dan jaraknya |

Satu pencarian dijawab satu halaman. Dua halaman yang isinya sama akan saling berebut di Google, jadi jangan membuat halaman test drive terpisah, dan jangan membuat halaman per kecamatan.

Halaman baru cukup satu folder berisi `index.html`. Tambahkan alamatnya di `HALAMAN` di `uji/cek.test.mjs`, lalu tes akan menunjukkan apa yang belum lengkap.

## Isi halaman utama

1. Foto utama, harga mulai, dan tombol test drive
2. Perkenalan sales
3. Cari dealer iCAR di Bekasi: test drive, showroom terdekat, dan harga
4. Pilih mobil: tipe, warna, sudut pandang, dan harga
5. Semua warna V23, lalu foto luar dan dalam V23 dan V27
6. Aksesoris: foto dan dua video
7. Cara bayar dan hitungan cicilan V23
8. Tanya jawab, serah terima, dan alamat showroom
9. Atur test drive: tiga pertanyaan yang menjadi pesan WhatsApp

## Arah desain

Pembacanya calon pembeli 35 sampai 58 tahun yang sudah punya mobil off-road. Tulisan besar, kalimat pendek, tanpa animasi.

| Keputusan | Alasan |
|---|---|
| Satu sudut foto dipotong miring | Mengikuti bodi V23 yang kotak dan huruf V di logonya |
| Tombol bersudut kecil, bukan lonjong | Sama tegasnya dengan mobilnya |
| Oranye hanya untuk tombol utama dan pilihan aktif | Orang langsung tahu apa yang harus ditekan |
| Hijau hanya untuk bagian Jasmine dan test drive | Menandai bagian yang berhubungan dengan orangnya |
| Foto V23 lebih besar daripada V27 | V23 siap, V27 masih inden |
| Jawaban lebih besar daripada pertanyaan | Bisa dibaca sekilas |
| Montserrat | Hurufnya lebar dan jelas di layar HP |
| Tombol "Menu" memakai tulisan, bukan tiga garis | Lebih mudah dikenali |

## Tech stack

| Bagian | Yang dipakai |
|---|---|
| Halaman | HTML, satu berkas per halaman |
| Tampilan | CSS biasa, tanpa framework |
| Interaksi | JavaScript biasa (ES module), tanpa library |
| Huruf | Montserrat, disimpan di repo ini |
| Gambar dan video | WebP dua ukuran (desktop dan HP), MP4 H.264 tanpa suara |
| Tes | Penguji bawaan Node.js (`node:test`) |
| Database, server, build | Tidak ada |

Tidak ada `package.json` dan tidak ada yang perlu di-install untuk menjalankan halaman ini.

## Menjalankan di komputer

Yang dibutuhkan: [Git](https://git-scm.com) dan [Node.js](https://nodejs.org) versi 22.12 atau lebih baru.

1. Ambil kodenya.

   ```sh
   git clone https://github.com/yiak-dev/icar-landing-page.git
   cd icar-landing-page
   ```

2. Jalankan server lokal. Saat pertama kali, jawab `y` bila diminta mengunduh `serve`.

   ```sh
   npx serve .
   ```

3. Buka alamat yang muncul di terminal, biasanya http://localhost:3000.

Jangan membuka `index.html` dengan klik dua kali. Browser memblokir `app.js` bila halaman tidak dibuka lewat server.

## Menjalankan tes

```sh
node --test
```

Hasil yang benar: `pass 15` dan `fail 0`. Jalankan setiap selesai mengubah sesuatu. Tes ini memeriksa:

- harga sama di tabel, foto utama, deskripsi, contoh cicilan, dan data Google, di semua halaman
- aturan keamanan halaman tidak dilanggar
- tautan WhatsApp dan telepon menuju nomor yang benar
- hitungan cicilan benar, dan tabel cicilan sama dengan kalkulator
- test drive hanya dijanjikan di Jabodetabek
- semua foto dan video yang dipakai ada, dan tidak ada yang menganggur
- menu sama di semua halaman, dan tautan antarhalaman tidak ada yang putus
- judul, deskripsi, sitemap, dan `robots.txt` lengkap, dan menyebut Bekasi

## Susunan berkas

| Berkas | Isi |
|---|---|
| `index.html` | Halaman utama: tulisan, tabel harga dan spesifikasi, data untuk Google |
| `harga-icar-v23/`, `harga-icar-v27/`, `dealer-icar-bekasi/` | Halaman lain, masing-masing satu `index.html` |
| `style.css` | Tampilan semua halaman |
| `app.js` | Pilih mobil, geser foto, hitung cicilan, susun pesan WhatsApp, di semua halaman |
| `404.html` | Halaman saat alamat salah |
| `sitemap.xml` | Alamat halaman untuk mesin pencari |
| `robots.txt` | Izin untuk mesin pencari, dan letak `sitemap.xml` |
| `foto/` | Foto. Akhiran `-s` adalah versi HP |
| `foto/datar/` | Mobil berlatar transparan untuk pilihan warna |
| `foto/warna/` | Foto semua warna V23 |
| `foto/mobil/` | Foto luar dan dalam |
| `foto/aksesoris/` | Foto aksesoris |
| `foto/video/` | Video dan gambar sampulnya |
| `uji/cek.test.mjs` | Tes |
| `.nojekyll` | Hanya dipakai bila halaman ditayangkan di GitHub Pages |

## Mengubah isi

### Harga

1. Ubah `data-harga` dan tulisan harga di dua tabel `data-banding` di `index.html`. Pilihan mobil dan hitungan cicilan membaca dari sana.
2. Salin kedua tabel itu apa adanya ke `harga-icar-v23/index.html` dan `harga-icar-v27/index.html`.
3. Ubah harga yang sama di foto utama, bagian "Ada dua mobil", deskripsi di `<head>`, contoh cara bayar, dan data Google (`application/ld+json`). Lakukan juga di dua halaman harga dan halaman dealer.
4. Ubah tabel cicilan di `harga-icar-v23/index.html`. Angka yang benar ditunjukkan oleh tes.
5. Buat ulang `foto/og.jpg`, karena harganya tertulis di gambar.
6. Jalankan tes sampai lulus. Tes tidak bisa membaca tulisan di `og.jpg`.

### Jawaban di bagian Interior

Isinya diambil dari brosur iCAR Indonesia (V27 15 Desember 2026, V23 21 Desember 2026), kecuali tiga hal ini:

| Isi | Sumber |
|---|---|
| V23 dirakit di Indonesia | Pernyataan Presiden Direktur Chery Group Indonesia di Otodriver, 23 Mei 2026. Kotanya berbeda-beda di berita, jadi tidak ditulis |
| V27 5 kursi, versi 7 kursi direncanakan 2027 | Purwakarta Update 25 November 2026, Kumparan 26 November 2026 |
| V27 Adventurer sekitar 165 km dengan listrik saja | Antara 2 Desember 2026, CNN Indonesia 23 November 2026 |

Jumlah kursi V23 sengaja ditulis "paling nyaman untuk 4 orang". Brosurnya hanya menyebut dua sandaran kepala di baris kedua, dan media menulis 4 maupun 5 kursi. Ganti setelah ada kepastian dari ASCO.

### Nama, nomor, dan foto sales

1. Ganti nomor `6285779111761` di `app.js` dan di keempat `index.html`.
2. Ganti nama "Jasmine" di keempat `index.html`, `app.js`, dan `uji/cek.test.mjs`.
3. Ganti `foto/jasmine-azzahra-sales-icar.webp` dan `foto/jasmine-kecil.webp`.
4. Jalankan tes.

### Foto

1. Simpan dua ukuran dengan nama yang sama: `nama.webp` dan `nama-s.webp` (lebar 800 px).
2. Bila jumlah atau keterangan foto berubah, ubah daftar `FOTO` di `app.js` dan jumlahnya di `uji/cek.test.mjs`.
3. Samarkan pelat nomor, wajah, dan rumah pembeli.

### Bunga cicilan

Ubah `BUNGA` di awal `app.js`. Angkanya hanya untuk ilustrasi.

## Pesan WhatsApp

Setiap tombol membuka WhatsApp dengan pesan yang sudah ditulis dan kode di akhir, misalnya `(kode: WEB-TEMU)`. Kode ini menunjukkan tombol mana yang ditekan.

Untuk mengetahui asal pengunjung, tambahkan `?dari=` di alamat yang dibagikan. Contoh: `?dari=ig` mengubah kodenya menjadi `WEB-IG-TEMU`. Kode ini terbawa saat pengunjung pindah ke halaman lain di situs ini.

## Statistik

Halaman mengirim hitungan ke `/hitung` di alamatnya sendiri. Server meneruskannya ke [GoatCounter](https://www.goatcounter.com) yang berjalan di server yang sama. Pengaturannya `STATISTIK` di awal `app.js`. Kosongkan `situs` untuk mematikan.

| Nama di dasbor | Artinya |
|---|---|
| `/`, `/harga-icar-v23/`, dan alamat lainnya | Halaman itu dibuka |
| `City: ...` | Perkiraan kota pengunjung, misalnya `Bekasi, West Java, ID` |
| `WhatsApp click: ...` | Tombol WhatsApp ditekan, dirinci per letak tombol |
| `WhatsApp city: ...` | Perkiraan kota orang yang menekan tombol WhatsApp |
| `Chat variant: ...`, `Chat color: ...`, dan `Chat` lainnya | Pilihan yang sedang aktif saat tombol WhatsApp ditekan |
| `Select variant: ...`, `Select color: ...`, dan `Select` lainnya | Pilihan diganti, belum tentu lanjut chat |
| `Phone click: ...`, `Map click: ...`, `Instagram click: ...` | Tautan itu ditekan |
| `Nav click: ...` | Menu atau tombol menuju bagian itu ditekan |
| `Dialog open: ...` | Hitungan cicilan, tabel perbandingan, atau alamat dibuka |
| `Gallery: ...`, `Video play: ...` | Galeri digeser atau video diputar |
| `Section view: ...` | Bagian itu ada di tengah layar paling sedikit 1 detik |

Istilah untuk tiap bagian dan tombol ada di `ISTILAH` di `app.js`. Kode di pesan WhatsApp tetap seperti semula, misalnya `WEB-TEMU` sama dengan `WhatsApp click: booking form`.

Kota ditebak dari alamat IP oleh Cloudflare dan dikirim balik server lewat header `X-Kota`. Hasilnya perkiraan: pengguna data seluler sering terbaca di Jakarta. Tanpa Cloudflare, baris `City` tidak muncul.

Setiap nama dihitung satu kali per orang per kunjungan. Sumber pengunjung diambil dari `?dari=`. Bila kosong, dari situs asalnya.

Kunjungan di `localhost` dan kunjungan robot, misalnya alat periksa Google, tidak dihitung. Untuk membuka halaman asli tanpa ikut dihitung, pakai `https://icarbekasi.com/?dari=tes`.

## Menayangkan halaman

Repo ini hanya menyimpan kode. GitHub Pages tidak diaktifkan di sini.

1. Siapkan hosting berkas statis dengan HTTPS.
2. Alamat `https://icarbekasi.com` sudah tertulis di kode. Bila alamatnya berubah, ganti di semua halaman, `sitemap.xml`, dan `robots.txt`. Contoh untuk Git Bash, macOS memakai `sed -i ''`:

   ```sh
   sed -i 's#https://icarbekasi.com#https://alamat-baru.com#g' index.html */index.html sitemap.xml robots.txt
   ```

3. Jalankan tes.
4. Unggah semua berkas kecuali `uji/`, `README.md`, dan `.gitignore`.
5. Atur hosting supaya alamat yang salah menampilkan `404.html`.
6. Bila statistik dipakai, teruskan `POST /hitung` ke `/count` milik GoatCounter. Tanpa itu halaman tetap jalan, hanya tidak ada hitungan.
7. Buka alamat baru, lalu coba satu tombol WhatsApp dan satu video.
8. Daftarkan alamatnya di Google Search Console dan Bing Webmaster Tools, lalu kirim `sitemap.xml`.
9. Setiap kali isi berubah, ubah tanggalnya di `sitemap.xml`, lalu beri tahu Bing, Yandex, Naver, dan Seznam lewat IndexNow, satu perintah untuk tiap alamat yang berubah. Kuncinya berkas `bc4d8bec719f02f6b9004fa6752bb881.txt`, memang boleh dilihat umum:

   ```sh
   curl "https://www.bing.com/indexnow?url=https://icarbekasi.com/&key=bc4d8bec719f02f6b9004fa6752bb881"
   ```

## Keamanan

- Content Security Policy hanya mengizinkan berkas dari alamat halaman ini sendiri. Kode, gaya, dan gambar dari situs lain ditolak, dan halaman tidak mengirim apa pun ke situs lain.
- Tidak ada `innerHTML`, form, atau cookie. Nama, nomor, dan isi pesan pengunjung tidak ikut tercatat di statistik.
- Halaman menolak ditampilkan di dalam situs lain.
- Google Analytics atau Meta Pixel tidak akan berjalan sebelum aturan di `<head>` dilonggarkan.
- Alamatnya lewat proxy Cloudflare, jadi alamat server tidak tampil di DNS. Di Cloudflare, Browser Cache TTL harus "Respect Existing Headers". Selain itu, perubahan `app.js` dan `style.css` telat sampai ke pengunjung.
- `.github/workflows/pantau.yml` dijadwalkan membuka situs dari luar tiap 15 menit. Bila gagal, GitHub mengirim email. GitHub sering melewatkan jadwal itu: dalam 11,5 jam pertama hanya jalan dua kali. Jadi ini pemantau cadangan, bukan andalan. Jadwalnya berhenti sendiri bila repo ini 60 hari tanpa commit, lalu perlu dinyalakan lagi di tab Actions.

## Hak pakai

Merek, logo, dan foto milik pemiliknya masing-masing. Jangan dipakai ulang tanpa izin.
