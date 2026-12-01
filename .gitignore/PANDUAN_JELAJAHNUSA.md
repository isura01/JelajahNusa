# Panduan Lengkap Website JelajahNusa

Dokumen belajar Sertifikasi Kompetensi RPL • Web Design • Tahun Pelajaran 2026/2027

## Cara memakai panduan ini

Panduan ini menjelaskan semua yang ada di website JelajahNusa: apa saja yang dipakai, di mana letaknya, dan bagaimana cara kerjanya. Urutannya mengikuti kompetensi yang diuji di brief: HTML, CSS, CSS Layouting, Bootstrap, DOM Manipulation, dan Responsive Web Design. Bagian akhir berisi alur demo, pertanyaan yang mungkin ditanyakan penguji beserta jawabannya, cara cepat mengubah isi website, dan glosarium.

Saran belajar: buka file aslinya (`index.html`, `style.css`, `script.js`) di samping panduan ini, lalu cari nama class, id, atau fungsi yang disebut. Kalau kamu bisa menunjuk bagian kodenya sambil menjelaskan, penguji biasanya sudah yakin bahwa kamu paham.

Catatan penulisan: nama class, id, fungsi, dan kode ditulis dengan format `seperti ini`.

## 1. Gambaran umum proyek

- Jenis website: Single Page Website, yaitu satu file `index.html` yang berisi banyak section. Berpindah menu tidak membuka halaman baru, hanya menggulir ke section yang dituju.
- Tema: biro perjalanan wisata JelajahNusa dengan empat destinasi (Bali, Raja Ampat, Bromo, Labuan Bajo) dan empat paket wisata.
- Tidak ada backend (server). Form booking dan form kontak hanya simulasi: data divalidasi di browser lalu muncul notifikasi, tidak ada yang dikirim ke mana pun. Ini sesuai brief (“simulasi, tanpa backend”).
- Teknologi yang dipakai: HTML5, CSS3 (file eksternal), Bootstrap 5.3.3, JavaScript murni (DOM), Bootstrap Icons 1.11.3, Swiper 11 (carousel ulasan), Google Fonts, dan Google Maps (iframe).
- Bootstrap, ikon, Swiper, dan font dimuat lewat CDN (alamat internet), jadi website perlu koneksi internet saat dibuka.

Urutan isi halaman dari atas ke bawah:

- Navbar (menu tetap di atas): Home, About, Destinations, Packages, Contact, plus tombol Booking Sekarang.
- Home (hero): judul, subjudul, dua tombol CTA, gelombang SVG.
- About: foto, deskripsi, empat nilai layanan.
- Kenapa Memilih Kami: enam kartu alasan (latar biru tua).
- Destinations: empat kartu destinasi.
- Packages: empat kartu paket + form Booking.
- Momen Perjalanan (galeri): enam foto, klik untuk membuka modal.
- Ulasan Pelanggan: carousel Swiper berisi delapan ulasan contoh.
- Contact: informasi kontak + formulir kontak.
- Footer: nama brand, tautan, kontak, peta Google Maps.
- Komponen yang muncul saat dibutuhkan: modal detail paket, modal galeri, dan toast (notifikasi).

Menu navbar hanya lima sesuai brief. Section Kenapa Memilih Kami, Galeri, dan Ulasan adalah tambahan dan tidak masuk menu.

## 2. Struktur folder dan hubungan antar file

Struktur yang dipakai sekarang:

- `index.html` (halaman utama)
- `assets/style.css` (seluruh gaya buatan sendiri)
- `assets/script.js` (seluruh JavaScript buatan sendiri)
- `assets/images/` berisi foto (`hero.jpg`, `gallery.jpg`, `bali.jpg`, `raja-ampat.jpg`, `bromo.jpg`, `labuan-bajo.jpg`, foto paket, `gallery-01.jpg` sampai `gallery-06.jpg`) dan logo (`favicon.ico`, `favicon.svg`, `favicon.png`).

PERHATIAN: struktur di brief (bagian 8) menuliskan `assets/css/style.css` dan `assets/js/script.js`, yaitu CSS dan JS berada di subfolder sendiri. Struktur kamu sekarang menaruhnya langsung di `assets/`. Agar persis sesuai brief, buat folder `assets/css` dan `assets/js`, pindahkan filenya, lalu ubah tiga hal:

- Di `index.html`: `href="assets/css/style.css"`.
- Di `index.html`: `src="assets/js/script.js"`.
- Di `style.css`, pada `.hero`: `url("../images/hero.jpg")`. Path gambar di dalam CSS dihitung dari lokasi file CSS itu sendiri, bukan dari `index.html`, jadi perlu `../` untuk naik satu folder.

Cara file saling terhubung:

- Di bagian `<head>`, tag `<link rel="stylesheet">` memanggil CSS. Urutannya: Bootstrap CSS, Bootstrap Icons, Swiper CSS, lalu `style.css` paling akhir. Alasannya: kalau dua aturan sama kuat, aturan yang ditulis belakangan menang, sehingga gaya buatan sendiri bisa menimpa gaya Bootstrap.
- Di akhir `<body>`, tag `<script src>` memanggil JavaScript dengan urutan: Bootstrap bundle, Swiper, lalu `script.js`. Alasannya: `script.js` memakai objek `bootstrap` dan `Swiper`, jadi dua library itu harus dimuat lebih dulu. Script juga ditaruh paling bawah supaya semua elemen HTML sudah ada saat `getElementById` dijalankan; kalau elemen belum ada, hasilnya `null` dan terjadi error.
- Pembagian tugas: HTML untuk struktur dan isi, CSS untuk tampilan, JavaScript untuk perilaku (interaksi).
- Path relatif: `assets/images/bali.jpg` berarti “dari folder tempat `index.html` berada, masuk ke assets, lalu images”. Kalau nama file atau huruf besar-kecilnya berbeda sedikit saja, gambar tidak muncul.

## 3. HTML: yang dipakai dan cara kerjanya

### 3.1 Kerangka dokumen

- `<!DOCTYPE html>`: memberi tahu browser bahwa ini dokumen HTML5 (mode standar).
- `<html lang="id">`: bahasa halaman adalah Indonesia (membantu pembaca layar dan mesin pencari).
- `<meta charset="UTF-8">`: pengkodean karakter agar huruf dan simbol (misalnya titik tengah, tanda kutip) tampil benar.
- `<meta name="viewport" content="width=device-width, initial-scale=1">`: kunci tampilan responsive di HP. Tanpa ini HP menampilkan halaman seperti layar desktop yang diperkecil.
- `<title>`: judul di tab browser. `<meta name="description">`: ringkasan untuk mesin pencari.
- Tiga tag `<link rel="icon">` / `apple-touch-icon`: logo kecil di tab browser (ico untuk browser lama, svg untuk browser modern, png untuk perangkat Apple).
- `<link rel="preconnect">`: mempercepat sambungan ke server Google Fonts.

### 3.2 Elemen semantik

Elemen semantik adalah tag yang namanya menjelaskan fungsinya, bukan sekadar kotak kosong (`div`). Yang dipakai:

- `<header>`: membungkus navbar.
- `<nav>`: kelompok navigasi (navbar utama dan tautan di footer, yang diberi `aria-label`).
- `<main>`: isi utama halaman, hanya satu.
- `<section id="...">`: bagian-bagian halaman (home, about, why, destinations, packages, gallery, reviews, contact).
- `<article>`: unit konten yang berdiri sendiri, dipakai untuk kartu destinasi, paket, ulasan, dan alasan.
- `<footer>`: bagian penutup.

Manfaatnya: struktur jelas dibaca manusia dan mesin, pembaca layar bisa melompat antar bagian, dan SEO lebih baik.

Hierarki heading: hanya satu `<h1>` (judul hero). Setiap section memakai `<h2>` sebagai judul. Kartu dan sub-bagian memakai `<h3>`. Heading tidak dilompati (h1 lalu h2 lalu h3) supaya outline dokumen rapi.

### 3.3 Atribut yang sering muncul

- `id`: nama unik satu elemen. Dipakai sebagai target tautan (`#about`), target JavaScript (`getElementById`), dan selector CSS (`#mainNav`). Tidak boleh ada dua id yang sama.
- `class`: label yang boleh dipakai banyak elemen, dasar untuk styling CSS dan Bootstrap.
- `data-*`: atribut data buatan sendiri yang bisa dibaca JavaScript. Contoh: `data-paket="bali"` pada tombol Detail Paket, dan `data-index="0"` pada foto galeri.
- `aria-*` dan `role`: informasi tambahan untuk teknologi bantu, misalnya `aria-label="Buka menu"`, `aria-hidden="true"` pada ikon dekoratif, `role="status"` pada toast.
- `alt` pada gambar: teks pengganti yang menjelaskan isi foto.
- `href`, `src`, `type`, `for`, `placeholder`, `min`, `max`, `value`, `title`, `loading`.

### 3.4 Tautan dan navigasi satu halaman

- `<a href="#about">` melompat ke elemen dengan `id="about"`. Itulah dasar navigasi single page.
- Gulir halus (smooth) diatur CSS lewat `html { scroll-behavior: smooth; }`.
- `section { scroll-margin-top: 70px; }` memberi jarak agar judul section tidak tertutup navbar yang menempel di atas.
- `href="tel:+622518376224"` membuka aplikasi telepon, `href="mailto:..."` membuka aplikasi email.
- `target="_blank"` membuka tab baru, dipasangkan dengan `rel="noopener noreferrer"` demi keamanan.

### 3.5 Gambar

- `<img src="..." alt="...">`. Di CSS, foto kartu diatur dengan `aspect-ratio: 4 / 3` dan `object-fit: cover` agar semua foto seragam tanpa gepeng.
- Foto hero tidak memakai `<img>`, tapi `background` di CSS, karena fungsinya sebagai latar.

### 3.6 Form

- `<form id="formBooking" novalidate>`: atribut `novalidate` mematikan validasi bawaan browser agar yang berjalan adalah validasi buatan sendiri di JavaScript.
- `<label for="bkNama">` terhubung ke `<input id="bkNama">`. Klik label otomatis memfokuskan input, dan pembaca layar tahu fungsi kolomnya.
- Tipe input yang dipakai: `text`, `email`, `tel`, `date`, `number`, plus `<select>` (dropdown paket) dan `<textarea>` (pesan).
- Atribut `min="1" max="20" value="1"` pada jumlah peserta, `placeholder` sebagai contoh isi.
- Di bawah tiap kolom ada `<div class="invalid-feedback" id="errBkNama">` tempat pesan error. Id-nya diisi oleh JavaScript.
- `<button type="submit">` mengirim form (memicu event submit). `<button type="button">` tombol biasa yang tidak mengirim form (dipakai untuk Detail Paket, panah, dll).

### 3.7 iframe Google Maps

`<iframe src="https://www.google.com/maps?q=...&output=embed">` menampilkan halaman peta di dalam halaman kita. `title` wajib untuk aksesibilitas, `loading="lazy"` menunda pemuatan sampai peta hampir terlihat, `referrerpolicy="no-referrer"` tidak membocorkan alamat website ke Google. Peta ini ada di footer.

### 3.8 SVG

Gelombang di bawah hero adalah SVG inline: `<svg viewBox="0 0 1440 120" preserveAspectRatio="none">` berisi `<path d="..." fill="#ffffff">`.

- `viewBox` menentukan kanvas (lebar 1440, tinggi 120). Semua koordinat di `path` mengacu ke kanvas ini.
- `preserveAspectRatio="none"` membuat gambar boleh melar mengikuti lebar layar.
- Atribut `d` berisi perintah: `M` (pindah titik awal), `C` (kurva Bezier), `L` (garis lurus), `Z` (tutup bentuk).
- Warna `fill` harus sama dengan latar section di bawahnya (About berlatar putih) agar menyatu.
- SVG adalah standar web bawaan browser (W3C), bukan fitur Bootstrap. Keunggulannya tetap tajam di ukuran berapa pun dan filenya sangat kecil.

### 3.9 Ikon, entitas, dan lain-lain

- Ikon: `<i class="bi bi-compass-fill"></i>`. Ini font ikon dari Bootstrap Icons; `bi` adalah kelas dasar, `bi-compass-fill` memilih gambarnya.
- Entitas HTML: `&copy;` menjadi simbol hak cipta, `&amp;` menjadi tanda &. Tanda & di dalam URL pada atribut ditulis `&amp;`.
- Tag `<body>` membawa `data-bs-spy="scroll"`, `data-bs-target="#menuNav"`, `data-bs-root-margin="-40% 0px -55% 0px"` untuk scrollspy, dan `tabindex="0"` yang dibutuhkan scrollspy.
- Komentar HTML ditulis `<!-- seperti ini -->` dan dipakai untuk memberi label tiap section.

## 4. CSS Fundamental

### 4.1 External CSS dan cara menulis aturan

CSS ditulis di file terpisah (`style.css`) lalu dipanggil dengan `<link>`. Ini yang disebut external CSS, sesuai syarat brief. (Dua cara lain: internal di tag `<style>`, dan inline di atribut `style`.)

Bentuk satu aturan: `selector { properti: nilai; }`. Komentar ditulis `/* seperti ini */`. File `style.css` dibagi 13 bagian bernomor dengan daftar isi di atas, supaya mudah dicari.

### 4.2 Jenis selector yang dipakai

- Selector elemen: `body`, `img`, `section`, `h1`. Mengenai semua tag tersebut.
- Selector class (diawali titik): `.btn-sunset`, `.dest-card`, `.hero`. Mengenai semua elemen berkelas itu.
- Selector ID (diawali pagar): `#mainNav`. Hanya satu elemen.
- Selector grup (dipisah koma): `h1, h2, h3, .navbar-brand` memberi gaya yang sama ke semuanya.
- Selector turunan (dipisah spasi): `.hero h1` berarti h1 yang berada di dalam `.hero`; `#mainNav .nav-link` berarti link di dalam navbar.
- Selector gabungan tanpa spasi: `#mainNav.scrolled` berarti elemen `#mainNav` yang sekaligus punya class `scrolled`. Inilah yang dipakai untuk mengubah navbar saat di-scroll.
- Pseudo-class (diawali satu titik dua): `:hover` (saat kursor di atas), `:focus` dan `:focus-visible` (saat dipilih dengan keyboard), `:first-child` dan `:last-child` (anak pertama dan terakhir), `:not()` (pengecualian), `:disabled`.
- Pseudo-element (diawali dua titik dua): `::before` menyisipkan konten buatan sebelum isi elemen. Dipakai pada `.about-photo::before` (kotak dekoratif di belakang foto) dan `.fasilitas-list li::before` (ikon centang pada daftar fasilitas, lewat `content: "\F26A"` dan `font-family: bootstrap-icons`).

### 4.3 Kekuatan aturan (specificity) dan cascade

Kalau dua aturan bertabrakan, yang menang ditentukan: gaya inline, lalu id, lalu class/pseudo-class, lalu elemen. Kalau sama kuat, yang ditulis belakangan menang (itulah alasan `style.css` dimuat paling akhir). `!important` memaksa menang; di website ini dipakai hanya pada `.dest-loc` karena aturan `.dest-body p` lebih kuat daripada `.dest-loc` sehingga harus dipaksa.

### 4.4 Variabel CSS

Di atas file ada `:root { --navy: #17324b; --ocean: #1b6b76; ... }`. Variabel dipanggil dengan `var(--navy)`. Keuntungan: ubah satu nilai, semua tempat yang memakainya ikut berubah. `:root` adalah elemen paling atas dokumen sehingga variabel berlaku di mana-mana.

### 4.5 Box Model

Setiap elemen adalah kotak berlapis dari dalam ke luar: content, padding (jarak isi ke garis tepi), border (garis tepi), margin (jarak ke elemen lain).

- Bootstrap (lewat Reboot) mengatur `box-sizing: border-box`, artinya `width` sudah termasuk padding dan border, sehingga kotak tidak membengkak.
- Contoh `.booking-box`: `padding: 38px` (ruang dalam), `border-radius: 24px` (sudut), `margin-top: 64px` (jarak dari atas).
- Singkatan padding/margin: 1 nilai = semua sisi; 2 nilai = atas-bawah lalu kiri-kanan; 4 nilai = atas, kanan, bawah, kiri (searah jarum jam). Contoh `.pack-body { padding: 18px 20px 22px; }` (3 nilai = atas, kiri-kanan, bawah).
- `gap` memberi jarak antar anak di flex dan grid tanpa perlu margin.

### 4.6 Warna, latar, dan bayangan

- Format warna: hex (`#17324b`), `rgba(23, 50, 75, 0.1)` (dengan transparansi), nama (`white`), dan variabel (`var(--sun)`).
- `background` pada hero memakai dua lapis: `linear-gradient(...)` (lapisan gelap agar teks terbaca) di atas `url("images/hero.jpg") center / cover no-repeat`. `cover` membuat foto memenuhi area tanpa gepeng.
- Gradasi (`linear-gradient`) juga dipakai pada kotak booking dan section Kenapa Memilih Kami.
- `box-shadow: 0 12px 26px rgba(...)` membuat bayangan (geser-x geser-y blur warna). Ini yang membuat desain tidak terlihat flat.
- `border-radius` melengkungkan sudut; `50%` membuat lingkaran.

### 4.7 Tipografi

- Dua font dari Google Fonts: Bricolage Grotesque (judul, brand, harga) dan Plus Jakarta Sans (isi). Ada cadangan `sans-serif` kalau font gagal dimuat.
- Properti: `font-family`, `font-size`, `font-weight` (400 biasa sampai 800 sangat tebal), `line-height` (tinggi baris), `text-align`, `text-shadow`, `text-decoration`, `text-underline-offset`, `overflow-wrap: anywhere` (memecah teks panjang seperti email agar tidak keluar kotak).
- `clamp(2.4rem, 4.2vw, 3.6rem)` pada judul hero: ukuran font mengikuti lebar layar, tapi tidak pernah lebih kecil dari 2.4rem atau lebih besar dari 3.6rem.

### 4.8 Satuan

- `px`: piksel tetap. `rem`: kelipatan ukuran font dasar (1rem biasanya 16px). `%`: persen dari elemen induk. `vh`/`vw`: persen dari tinggi/lebar layar (hero memakai `min-height: 100vh`). `fr`: pecahan ruang pada grid.

### 4.9 Efek interaktif

- `transition: transform 0.25s, box-shadow 0.25s` membuat perubahan terjadi halus, bukan mendadak.
- `transform`: `translateY(-4px)` mengangkat kartu saat hover, `scale(1.08)` memperbesar foto, `rotate(-1deg)` memiringkan sedikit foto galeri.
- Contoh hover kartu: `.dest-card:hover { transform: translateY(-4px); }`.
- `@media (prefers-reduced-motion: reduce)` mematikan animasi untuk pengguna yang memilih mengurangi gerakan di sistemnya.

### 4.10 Properti pendukung lain

- `aspect-ratio` (menjaga rasio foto), `object-fit: cover` (foto mengisi kotak), `overflow: hidden` (memotong isi yang keluar kotak, dipakai agar foto ikut sudut melengkung), `cursor: zoom-in` (kursor kaca pembesar di galeri), `z-index` (urutan tumpukan), `opacity`, `outline` (garis fokus keyboard).

## 5. CSS Layouting

Website memakai Flexbox, CSS Grid, dan Position, ditambah grid dari Bootstrap (yang sebenarnya dibangun di atas flexbox).

### 5.1 Flexbox

Flexbox menyusun anak-anak elemen dalam satu baris atau satu kolom. Properti yang dipakai:

- `display: flex` (mengaktifkan) dan `display: inline-flex` (versi sebaris).
- `flex-direction: column` (menyusun ke bawah).
- `justify-content` (rata di sumbu utama): `center`, `space-between`.
- `align-items` (rata di sumbu silang): `center`.
- `gap` (jarak antar anak) dan `flex-wrap: wrap` (boleh turun baris).
- `flex-shrink: 0` (jangan menyusut), `margin-top: auto` (dorong ke bawah).

Tempat penggunaannya:

- `.hero`: konten hero berada di tengah vertikal (`align-items: center`).
- `.hero-buttons`: dua tombol berdampingan, boleh turun baris di HP.
- `.value-card`, `.contact-list li`, `.review-person`, `.why-icon`: ikon di kiri dan teks di kanan, sejajar tengah.
- `.contact-info`: `flex-direction: column` dan `margin-top: auto` pada `.contact-note` sehingga tagline selalu menempel di dasar kartu.
- `.galeri-footer`: lokasi, panah, dan tombol Jelajahi dibagi rata dengan `space-between`.
- `.review-swiper .swiper-slide { display: flex; height: auto; }`: membuat semua kartu ulasan sama tinggi.

### 5.2 CSS Grid

Grid menyusun elemen dalam baris dan kolom sekaligus (dua dimensi).

- `.fasilitas-list { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }`: fasilitas di modal paket tampil dua kolom; di HP diubah menjadi `1fr` (satu kolom).
- `.footer-nav-list` (di HP): tautan footer dua kolom lewat `grid-template-columns: 1fr 1fr`.
- Perbedaan singkat: flexbox untuk satu arah (baris atau kolom), grid untuk tata letak dua arah.

### 5.3 Position dan z-index

- `position: relative`: elemen tetap di tempatnya, tapi menjadi patokan bagi anaknya yang `absolute`. Contoh `.hero`, `.about-photo`, `.pack-photo`, `.review-card`.
- `position: absolute`: diletakkan bebas terhadap induk `relative` memakai `top/left/right/bottom`. Contoh `.hero-wave` (dasar hero), `.about-badge`, `.pack-duration` (badge durasi di foto paket), `.review-quote`, `.galeri-close`.
- `position: fixed`: menempel di layar walau di-scroll. Navbar (class `fixed-top`) dan wadah toast (`position-fixed`).
- `z-index`: urutan tumpukan; angka besar di atas. Contoh: teks hero `z-index: 2` di atas gelombang `z-index: 1`.

### 5.4 Trik tinggi

- `min-height: 100vh` membuat hero setinggi layar.
- `height: 100%` pada `.contact-info` membuat kartu kiri setinggi form di kanan.

## 6. Bootstrap 5

Bootstrap adalah kumpulan CSS dan JavaScript siap pakai. Di website ini dipasang lewat CDN versi 5.3.3: satu file CSS di `<head>` dan satu file `bootstrap.bundle.min.js` di akhir `<body>` (bundle sudah termasuk Popper, pustaka untuk posisi pop-up).

### 6.1 Grid System

Grid Bootstrap membagi lebar menjadi 12 kolom. Strukturnya selalu `container` lalu `row` lalu `col-*`.

- `container`: pembungkus dengan lebar maksimum yang menyesuaikan layar dan memberi margin kiri-kanan.
- `row`: baris yang menampung kolom (berbasis flexbox).
- `col-*`: kolom. Angkanya adalah jumlah kolom yang diambil dari 12.
- Breakpoint: `sm` mulai 576px, `md` 768px, `lg` 992px, `xl` 1200px. Class tanpa breakpoint (`col-6`) berlaku di semua ukuran; `col-lg-3` berlaku mulai 992px ke atas dan di bawahnya otomatis satu kolom penuh.
- `g-3`, `g-4`, `g-5`: gutter (jarak antar kolom).

Contoh yang dipakai:

- Kartu destinasi dan paket: `col-md-6 col-lg-3` (HP: 1 kolom; tablet: 2; desktop: 4).
- Galeri: `col-6 col-lg-4` (HP: 2 kolom; desktop: 3).
- Kenapa Memilih Kami: `col-12 col-md-6 col-lg-4` (HP 1, tablet 2, desktop 3).
- About, Booking, dan Contact: `col-lg-5` + `col-lg-7` (desktop berdampingan, HP bertumpuk).
- Footer: `col-12 col-lg-3`, `col-12 col-sm-6 col-lg-2`, `col-12 col-sm-6 col-lg-3`, `col-12 col-lg-4`.
- Row di dalam kolom (nested): kartu nilai layanan di About berada di dalam `col-lg-7`.

### 6.2 Komponen Bootstrap yang dipakai

Brief mensyaratkan minimal 3 komponen. Yang dipakai jauh lebih banyak:

- Navbar: `navbar navbar-expand-lg fixed-top`, `navbar-brand`, `navbar-nav`, `nav-item`, `nav-link`. `expand-lg` artinya menu terbentang di layar 992px ke atas dan menjadi tombol hamburger di bawahnya. `fixed-top` menempelkan navbar di atas layar.
- Collapse: tombol hamburger memakai `data-bs-toggle="collapse"` dan `data-bs-target="#menuNav"` untuk membuka dan menutup menu.
- Scrollspy: atribut di `<body>` membuat link menu otomatis diberi class `active` sesuai section yang sedang terlihat.
- Modal: `modal fade`, `modal-dialog`, `modal-content`, `modal-header`, `modal-body`, `modal-footer`. Variasi: `modal-lg` (lebar), `modal-dialog-centered` (di tengah), `modal-dialog-scrollable` (isi bisa digulir). Ada dua modal: detail paket dan galeri.
- Toast: `toast-container`, `toast`, `toast-body` untuk notifikasi kecil yang hilang sendiri.
- Form: `form-label`, `form-control`, `form-select`, dan `invalid-feedback` (pesan error yang muncul ketika input diberi class `is-invalid`).
- Button: `btn`, `btn-lg`, `btn-sm`, `btn-outline-secondary`.
- Close button: `btn-close` dengan `data-bs-dismiss="modal"` atau `"toast"`.

### 6.3 Utility class

Class kecil untuk mengatur tampilan tanpa menulis CSS:

- Jarak: `mt-2`, `mt-lg-0`, `ms-auto`, `ms-lg-3`, `p-3`, `mb-3` (m = margin, p = padding, angka = ukuran, huruf sisi: t atas, b bawah, s kiri, e kanan).
- Flex: `d-flex`, `gap-2`, `align-items-start`, `align-items-center`.
- Posisi: `position-fixed`, `bottom-0`, `end-0`.
- Lain-lain: `text-center`, `w-100` (lebar penuh), `img-fluid` (gambar responsif).

### 6.4 Class buatan sendiri di atas Bootstrap

Tombol memakai gabungan class Bootstrap dan class buatan, misalnya `btn btn-sunset`: `btn` memberi bentuk dasar, `btn-sunset` (di `style.css`) memberi warna koral. Cara ini disebut menimpa (override) gaya Bootstrap, dan bisa berhasil karena `style.css` dimuat setelah Bootstrap.

### 6.5 Yang bukan Bootstrap

- Bootstrap Icons (class `bi bi-...`) adalah pustaka ikon terpisah dari tim yang sama.
- Swiper (carousel ulasan) adalah library lain, bukan Bootstrap Carousel.
- Kartu (`dest-card`, `pack-card`, `review-card`, `why-card`) memakai class buatan sendiri, bukan komponen `.card` Bootstrap.

## 7. Penjelasan per section

Bagian ini membahas tiap bagian halaman: tujuannya, struktur HTML, class CSS penting, dan perilaku JavaScript-nya.

### 7.1 Navbar

- Tujuan: menu navigasi yang selalu terlihat di atas layar.
- HTML: `<nav class="navbar navbar-expand-lg fixed-top" id="mainNav">` berisi logo (`navbar-brand`, ikon kompas + teks JelajahNusa), tombol hamburger, dan daftar menu di dalam `<div class="collapse navbar-collapse" id="menuNav">`. Tombol Booking Sekarang adalah link ke `#booking`.
- CSS: di posisi paling atas navbar transparan dengan teks putih. Setelah halaman digulir lebih dari 60px, JavaScript menambahkan class `scrolled` dan CSS (`#mainNav.scrolled`) mengubahnya menjadi putih dengan bayangan dan teks biru tua. Link menu yang aktif diberi latar kuning (`.nav-link.active`).
- Di layar di bawah 992px, menu yang terbuka diberi latar biru tua lewat media query agar teks putihnya tetap terbaca.
- JavaScript: fungsi `aturNavbar()` untuk efek scroll, dan penutupan menu otomatis di HP setelah link diklik.
- Scrollspy Bootstrap menandai link aktif tanpa JavaScript tambahan.

### 7.2 Home (hero)

- Tujuan: kesan pertama. Berisi judul h1, subjudul, dua tombol CTA, dan gelombang.
- Judul persis sesuai brief: “Jelajahi Keindahan Indonesia Bersama JelajahNusa”. Kata JelajahNusa dibungkus `<span class="hero-brand">` dan diberi warna kuning yang sama dengan ikon logo di navbar.
- Tombol Explore Destinations menuju `#destinations`, tombol View Packages menuju `#packages` (memenuhi syarat “seluruh tombol harus berfungsi”).
- CSS: `.hero` memakai `min-height: 100vh`, `display: flex`, dan latar berlapis (gradasi gelap + foto). `.hero-wave` adalah SVG gelombang yang diletakkan `absolute` di dasar.

### 7.3 About

- Tujuan: memperkenalkan JelajahNusa. Judul “Your Journey, Our Passion” dan deskripsi sesuai brief.
- Foto di kiri (`.about-photo`) dengan kotak dekoratif di belakangnya (pseudo-element `::before`) dan badge melayang (`.about-badge`, `position: absolute`).
- Empat nilai layanan sesuai brief: Paket Perjalanan Terkurasi, Pemandu Berpengalaman, Harga Transparan, Dukungan Pelanggan. Masing-masing berupa `.value-card` dengan ikon di kotak berwarna (`.value-icon`).
- Grid: `col-lg-5` (foto) dan `col-lg-7` (teks), di dalamnya `row g-3` dengan `col-sm-6` untuk kartu nilai (dua kolom).

### 7.4 Kenapa Memilih Kami

- Tujuan: meyakinkan pengunjung lewat enam alasan: Itinerari Terencana, Pemandu Berpengalaman, Harga Transparan, Fasilitas Lengkap, Booking Mudah, Dukungan Pelanggan.
- Latar biru tua bergradasi (`.why`) agar berbeda dari section lain. Kartu `.why-card` semi-transparan dengan ikon kuning (`.why-icon`).
- Grid `col-12 col-md-6 col-lg-4`. Tidak ada JavaScript.
- Section ini tambahan di luar brief dan tidak ada di menu navbar.

### 7.5 Destinations

- Tujuan: menampilkan empat destinasi (minimal empat sesuai brief). Tiap kartu berisi foto, nama, lokasi, dan deskripsi singkat.
- Struktur kartu: `.dest-card` berisi `.dest-photo` (foto) dan `.dest-body` (judul h3, `.dest-loc` dengan ikon pin, deskripsi).
- Efek: saat kartu di-hover, kartu naik sedikit dan foto membesar pelan (`transform`, `transition`); `overflow: hidden` pada `.dest-photo` memotong bagian foto yang keluar.
- Data teks sesuai tabel brief: Bali, Raja Ampat (Papua Barat Daya), Bromo (Jawa Timur), Labuan Bajo (Nusa Tenggara Timur).

### 7.6 Packages (kartu paket)

- Tujuan: menampilkan empat paket: Bali Escape, Bromo Sunrise Trip, Raja Ampat Discovery, Labuan Bajo Explorer, lengkap dengan durasi dan harga per orang sesuai brief.
- Struktur: `.pack-card` berisi `.pack-photo` (foto + badge durasi `.pack-duration`) dan `.pack-body` (nama, destinasi, harga `.pack-price`, tombol Detail Paket).
- Tombol Detail Paket: `<button class="btn btn-ocean w-100 btn-detail" data-paket="bali">`. Class `btn-detail` dipakai JavaScript untuk menemukan semua tombol; `data-paket` memberi tahu paket mana yang dibuka.

### 7.7 Booking

- Tujuan: form pemesanan paket (syarat brief: “tampilkan form untuk booking paket yang ada”). Berada di dalam section Packages (`id="booking"`).
- Kolom kiri: judul, penjelasan, dan kotak Estimasi total (`#bookingTotal`) yang berubah otomatis.
- Kolom kanan: form `#formBooking` dengan nama, email, telepon, paket (dropdown), tanggal keberangkatan, dan jumlah peserta, plus tombol Pesan Sekarang.
- Perilaku lengkap (validasi, hitung total, batas tanggal) dijelaskan di bagian JavaScript.

### 7.8 Galeri (Momen Perjalanan)

- Tujuan: enam foto yang bisa diklik. Tiap foto adalah `<button class="gallery-item" data-index="0">` (tombol, bukan sekadar gambar, supaya bisa dioperasikan dengan keyboard).
- Klik membuka modal galeri berisi foto besar dan teks. Isinya diambil dari array `dataGaleri` di JavaScript sesuai `data-index`.
- Grid `col-6 col-lg-4`: dua kolom di HP, tiga di desktop.

### 7.9 Ulasan Pelanggan

- Tujuan: bukti sosial berupa carousel delapan ulasan. Setiap ulasan adalah `.swiper-slide` berisi `.review-card` (tanda kutip, bintang, lokasi, teks, avatar).
- Teks dan bintang adalah contoh untuk demo, ditandai “Contoh ulasan” dan harus diganti data asli sebelum dipublikasikan.
- Carousel dijalankan oleh Swiper: tampil 1 kartu di HP, 2 kartu mulai 576px, 3 kartu mulai 992px. Tombol panah dan penomoran (misalnya 1 / 8) ada di `.review-controls`.

### 7.10 Contact

- Tujuan: informasi kontak dan formulir. Judul dan deskripsi sesuai brief (“Let's Plan Your Next Trip”).
- Kiri (`.contact-info`): alamat Jl. Poras No. 7 Bogor, telepon (0251) 8376 224, email hello@jelajahnusa.id, Instagram @jelajahnusa. Telepon dan email berupa link `tel:` dan `mailto:`. Di bawah ada tagline dan link yang menggulir ke peta di footer.
- Kanan (`.contact-form`): Nama Lengkap, Email, Subjek, Pesan, dan tombol Kirim Pesan, sesuai brief. Validasi diatur JavaScript.

### 7.11 Footer

- Empat kolom: (1) logo, tagline, deskripsi singkat; (2) tautan Jelajahi; (3) Hubungi Kami dengan ikon; (4) Lokasi Kami berisi peta Google Maps dan link Buka peta di Google Maps.
- Bagian bawah: hak cipta 2026 dengan garis pemisah.
- Peta memakai `<iframe>` (lihat bagian 3.7). Kolom peta memiliki `id="lokasi"` sebagai tujuan link dari section Contact.

### 7.12 Modal detail paket

- `#modalPaket` adalah satu modal yang dipakai ulang untuk keempat paket. Isinya (judul, foto, destinasi, durasi, harga, highlight, daftar fasilitas) dikosongkan di HTML dan diisi JavaScript saat tombol Detail Paket diklik.
- Memenuhi seluruh syarat brief: foto lebih besar, nama paket dan destinasi, durasi, harga per orang, deskripsi, fasilitas, tombol Tutup, dan tombol Pesan Paket.
- Tombol Pesan Paket menutup modal, memilih paket di form booking, menggulir ke form, dan menampilkan toast. Ini memenuhi opsi “arahkan pengguna ke formulir dengan nama paket terisi” pada brief.

### 7.13 Modal galeri

- `#modalGaleri` menampilkan foto besar dengan label destinasi, nomor foto (01 / 06), judul, kategori, deskripsi, lokasi, panah kiri-kanan, dan tombol Jelajahi Indonesia yang menggulir ke Destinations.
- Tombol tutup (`.galeri-close`) berlatar sama dengan modal. Tanda X digambar lewat `background-image` karena class `btn-close-white` bawaan Bootstrap memakai `filter` yang membalik warna latar tombol dan membuat X tidak terlihat.

### 7.14 Toast

- `#toastNotif` di pojok kanan bawah. Satu toast dipakai untuk semua notifikasi: teks (`#toastPesan`) dan ikon (`#toastIcon`) diganti lewat fungsi `tampilkanNotif()`. Ikon centang biru untuk sukses, ikon seru merah untuk error. Hilang otomatis setelah 4,5 detik.

## 8. JavaScript DOM: bagian demi bagian

### 8.1 Konsep dasar

- DOM (Document Object Model) adalah representasi HTML sebagai pohon objek yang bisa dibaca dan diubah JavaScript. DOM Manipulation berarti mengambil elemen, mengubah isinya atau tampilannya, dan merespons aksi pengguna.
- Mengambil elemen: `document.getElementById("id")` (satu elemen berdasarkan id), `document.querySelector(".kelas")` (elemen pertama yang cocok dengan selector CSS), `document.querySelectorAll("#menuNav a")` (semua yang cocok), `document.getElementsByClassName("btn-detail")` (semua berdasarkan class).
- Mengubah isi: `.textContent` (mengganti teks biasa, aman), `.innerHTML` (mengganti dengan HTML; di sini hanya dipakai untuk mengosongkan daftar), `.value` (isi input), `.src` dan `.alt` (atribut gambar).
- Mengubah atribut dan class: `.setAttribute("min", nilai)`, `.getAttribute("data-paket")`, `.classList.add("scrolled")`, `.classList.remove(...)`, `.classList.contains(...)`, `.className`.
- Membuat elemen: `document.createElement("li")` lalu `.appendChild(item)`.
- Event (kejadian): `elemen.addEventListener("click", function () { ... })`. Event yang dipakai: `click`, `submit`, `input`, `change`, `scroll`, `keydown`, serta event modal Bootstrap `hidden.bs.modal`.
- Gaya penulisan: JavaScript klasik (`var`, `function`, perulangan `for`) tanpa fitur modern seperti arrow function, sehingga mudah dibaca dan dijelaskan.
- Di dalam fungsi event, kata kunci `this` menunjuk ke elemen yang sedang diklik atau diubah. Dipakai misalnya pada `this.getAttribute("data-paket")`.
- Banyak kode memakai objek `bootstrap` (milik Bootstrap): `new bootstrap.Modal(...)`, `bootstrap.Toast.getOrCreateInstance(...)`, `bootstrap.Collapse.getOrCreateInstance(...)`.

### 8.2 Bagian 1: data paket

`var dataPaket = { bali: {...}, bromo: {...}, rajaampat: {...}, labuanbajo: {...} }` adalah objek yang menyimpan data keempat paket. Setiap paket punya: `nama`, `destinasi`, `durasi`, `harga` (angka, bukan teks, supaya bisa dihitung), `foto`, `deskripsi`, dan `fasilitas` (array berisi daftar teks). Kunci objek (`bali`, `bromo`, ...) sama dengan nilai `data-paket` pada tombol dan `value` pada dropdown booking, sehingga satu kunci dipakai di tiga tempat. Mengakses data: `dataPaket["bali"].nama` atau `dataPaket[idPaket].harga`.

Kenapa data dipisah dari HTML: modal cukup satu, isinya berganti sesuai paket, dan harga bisa dihitung untuk estimasi total.

### 8.3 Bagian 2: fungsi bantu

- `formatRupiah(angka)`: mengubah angka 2450000 menjadi teks “Rp2.450.000” dengan `"Rp" + angka.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")`. Pola di antara garis miring adalah regular expression: sisipkan titik di setiap posisi yang diikuti kelipatan tiga digit sampai akhir angka.
- `emailValid(email)`: memakai pola `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` lalu `.test(email)`. Artinya: ada teks tanpa spasi/@, lalu satu @, lalu teks, lalu titik, lalu teks. Mengembalikan `true` atau `false`.
- `tampilkanNotif(pesan, jenis)`: mengisi `#toastPesan` dengan `textContent`, mengganti `className` ikon sesuai jenis (“sukses” atau “error”), lalu memunculkan toast dengan `bootstrap.Toast.getOrCreateInstance(elemen, { delay: 4500 }).show()`.
- `tandaiSalah(inputId, errorId, pesan)`: menambah class `is-invalid` pada input dan mengisi pesan error. Bootstrap otomatis menampilkan garis merah dan teks `invalid-feedback`.
- `tandaiBenar(inputId)`: melepas class `is-invalid`.
- `bersihkanSaatMengetik(daftarId)`: perulangan `for` yang memasang event `input` dan `change` pada tiap kolom, sehingga tanda merah hilang begitu pengguna mulai memperbaiki isinya.

### 8.4 Bagian 3: navbar

- `aturNavbar()`: jika `window.scrollY` (jarak gulir dari atas, dalam piksel) lebih dari 60, tambahkan class `scrolled`; jika tidak, lepas. Dipasang pada event `scroll` dan dipanggil sekali saat halaman dimuat supaya posisi awalnya benar.
- JavaScript hanya menentukan kapan class ditempel. Perubahan warnanya sepenuhnya diatur CSS (`#mainNav.scrolled`).
- Menutup menu HP: `querySelectorAll("#menuNav a")` mengambil semua link, perulangan memasang event `click`, dan jika menu sedang terbuka (`classList.contains("show")`) maka `bootstrap.Collapse.getOrCreateInstance(menuCollapse).hide()`.

### 8.5 Bagian 4: modal detail paket

- `modalPaket = new bootstrap.Modal(modalPaketEl)` membuat objek modal. Metodenya `.show()` dan `.hide()`.
- Variabel `paketTerpilih` menyimpan id paket yang sedang dibuka; `pindahKeBooking` adalah penanda (true/false) untuk gerakan setelah modal tertutup.
- `bukaDetailPaket(idPaket)`: ambil data dari `dataPaket`, isi elemen modal dengan `textContent`, `src`, `alt`, kosongkan daftar fasilitas (`innerHTML = ""`), buat satu `<li>` per fasilitas dengan `createElement` dan `appendChild`, lalu `modalPaket.show()`.
- Pemasangan klik: `getElementsByClassName("btn-detail")` mengambil keempat tombol, perulangan `for` memasang event `click`, dan di dalamnya `this.getAttribute("data-paket")` mengambil id paket.
- Tombol Pesan Paket: mengisi dropdown `#bkPaket` dengan paket terpilih, memanggil `hitungTotal()`, menyalakan penanda `pindahKeBooking`, lalu menutup modal.
- Event `hidden.bs.modal` terjadi setelah modal benar-benar tertutup (animasi selesai). Jika penanda menyala: matikan penanda, `scrollIntoView({ behavior: "smooth", block: "center" })` ke form booking, tampilkan toast, dan fokuskan kolom nama (`focus({ preventScroll: true })`). Digulir setelah modal tertutup supaya tidak bentrok dengan penguncian scroll milik modal.

### 8.6 Bagian 5: form booking

- Batas tanggal: `new Date()` mengambil tanggal sekarang. `getMonth()` dimulai dari 0 sehingga ditambah 1. `("0" + angka).slice(-2)` memastikan dua digit. Hasilnya teks berformat `YYYY-MM-DD` disimpan di `teksHariIni`, lalu `setAttribute("min", teksHariIni)` membuat kalender menonaktifkan tanggal yang sudah lewat.
- `hitungTotal()`: baca paket terpilih dan jumlah (`parseInt(nilai, 10)` mengubah teks menjadi bilangan bulat), hitung `harga × jumlah`, tulis ke `#bookingTotal` dengan `formatRupiah()`. Dipanggil saat dropdown berubah (`change`), jumlah diketik (`input`), dan setelah form direset.
- Submit: `event.preventDefault()` mencegah browser memuat ulang halaman. Isi semua kolom dibaca dengan `.value.trim()` (`trim` membuang spasi di awal dan akhir).
- Aturan validasi: nama tidak kosong; email tidak kosong dan lolos `emailValid`; telepon tidak kosong dan cocok pola `/^[0-9+]{9,15}$/` (9 sampai 15 karakter angka atau plus); paket sudah dipilih; tanggal tidak kosong dan tidak lebih kecil dari `teksHariIni` (teks berformat YYYY-MM-DD bisa dibandingkan langsung karena urutan huruf sama dengan urutan tanggal); jumlah 1 sampai 20 (`isNaN` mengecek bukan angka).
- Variabel `valid` dimulai `true` dan diubah `false` setiap ada kolom salah. Di akhir, jika `valid`: tampilkan toast sukses berisi nama, paket, jumlah, dan total, lalu `formBooking.reset()` dan `hitungTotal()`. Jika tidak: toast error.

### 8.7 Bagian 6: form kontak

Polanya sama dengan booking tetapi lebih sederhana: nama, email (format dicek), subjek, dan pesan wajib diisi. Jika valid: toast sukses dan `formKontak.reset()`; jika tidak: kolom bermasalah ditandai merah dan muncul toast error. Ini memenuhi tiga syarat brief: kolom tidak boleh kosong, email harus valid, dan ada pesan error serta notifikasi sukses.

### 8.8 Bagian 7: galeri

- `dataGaleri` adalah array berisi enam objek (`foto`, `judul`, `destinasi`, `kategori`, `lokasi`, `deskripsi`). Urutannya harus sama dengan urutan foto di HTML (`data-index` 0 sampai 5).
- `tampilkanGaleri(nomor)`: jika nomor kurang dari 0, loncat ke foto terakhir; jika melewati jumlah foto, kembali ke foto pertama (berputar). Lalu mengisi semua elemen modal. Nomor ditampilkan dua digit, misalnya “01 / 06”.
- Klik foto: membaca `data-index` (`parseInt`), memanggil `tampilkanGaleri`, lalu `modalGaleri.show()`.
- Tombol panah memanggil `tampilkanGaleri(galeriAktif - 1)` atau `+ 1`. Event `keydown` pada modal membuat panah kiri dan kanan di keyboard berfungsi sama.
- Tombol Jelajahi Indonesia: menyalakan penanda `pindahKeDestinasi` dan menutup modal; setelah event `hidden.bs.modal`, halaman menggulir ke `#destinations`.

### 8.9 Bagian 8: carousel ulasan (Swiper)

- Syarat: `if (reviewSwiperEl && typeof Swiper !== "undefined")`. Artinya carousel hanya dibuat jika elemennya ada dan library Swiper berhasil dimuat; kalau internet putus, script tidak error.
- Pengaturan utama: `slidesPerView: 1` (kartu terlihat), `spaceBetween: 16` (jarak), `grabCursor`, `keyboard` (bisa digeser dengan panah keyboard), `navigation` (menghubungkan tombol `.review-prev` dan `.review-next`), `pagination` bertipe `fraction` (penomoran 1 / 8), `a11y` (teks bantuan pembaca layar), dan `breakpoints` (576px: 2 kartu, 992px: 3 kartu).
- Setelah dibuat, class `is-ready` ditambahkan ke wadah. CSS menyembunyikan tombol dan penomoran sampai class itu ada, sehingga kalau Swiper gagal dimuat tidak ada tombol mati yang tampil.

### 8.10 Ringkasan event dan alurnya

- Klik Detail Paket: baca `data-paket`, isi modal, tampilkan modal.
- Klik Pesan Paket: isi dropdown booking, hitung total, tutup modal, saat tertutup gulir ke form dan tampilkan toast.
- Ubah dropdown atau jumlah peserta: hitung ulang estimasi total.
- Submit form: cegah reload, validasi, tandai kolom salah, tampilkan toast.
- Gulir halaman: ubah warna navbar.
- Klik foto galeri: isi dan tampilkan modal galeri; panah atau keyboard untuk berpindah foto.
- Klik link menu di HP: tutup menu.

## 9. Responsive Web Design

Responsive berarti tampilan menyesuaikan ukuran layar (desktop dan smartphone) tanpa perlu membuat website terpisah. Tiga pilarnya:

- Meta viewport (`width=device-width, initial-scale=1`) agar HP memakai lebar layarnya sendiri.
- Layout fleksibel: grid Bootstrap, flexbox, ukuran dalam persen dan `rem`, gambar `max-width: 100%`.
- Media query: aturan CSS yang hanya berlaku pada lebar layar tertentu.

### 9.1 Breakpoint yang dipakai

- Bootstrap: `sm` 576px, `md` 768px, `lg` 992px, `xl` 1200px. Class seperti `col-md-6` dan `col-lg-3` berlaku mulai ukuran itu ke atas.
- Buatan sendiri di `style.css` (bagian 13):
  - `@media (max-width: 991.98px)`: berlaku di bawah 992px. Dipakai untuk memberi latar gelap pada menu hamburger yang terbuka.
  - `@media (max-width: 767.98px)`: berlaku di bawah 768px (HP). Dipakai untuk penyesuaian tampilan HP.
- Kenapa angkanya 991.98 dan 767.98: supaya tidak tumpang tindih dengan breakpoint Bootstrap yang dimulai tepat di 992 dan 768 (Bootstrap sendiri memakai pola yang sama).
- Brief menyebut desktop (1200px ke atas), tablet (768 sampai 1199px), dan mobile (di bawah 768px). Website ini difokuskan ke desktop dan smartphone; ukuran tablet ditangani otomatis oleh class `md` dan `lg` pada grid, jadi tetap tampil rapi.

### 9.2 Apa yang berubah di HP

- Navbar berubah menjadi tombol hamburger dengan menu yang membuka ke bawah.
- Judul hero mengecil (`clamp`), tombol CTA memenuhi lebar layar (`width: 100%`).
- Kartu destinasi, paket, dan alasan menjadi satu kolom; galeri dua kolom; ulasan satu kartu per tampilan.
- Padding section dikurangi dari 80px ke 60px; padding form dan kartu dikurangi supaya muat.
- Daftar fasilitas di modal menjadi satu kolom.
- Baris bawah modal galeri (lokasi, panah, tombol) disusun ke bawah (`flex-direction: column`).
- Tautan footer menjadi dua kolom (grid) dan peta sedikit lebih tinggi.
- `.about-badge` digeser dari `right: -10px` ke `right: 6px` agar tidak keluar dari layar.
- `.row.g-5` diberi gutter lebih kecil supaya tidak menyebabkan geser horizontal.

### 9.3 Tidak boleh ada scroll horizontal

Brief mensyaratkan tidak ada horizontal scrolling. Penyebab yang sudah dicegah: gambar dibatasi `max-width: 100%`, teks panjang (email) dipecah dengan `overflow-wrap: anywhere`, elemen yang keluar kotak dipotong `overflow: hidden`, dan elemen dekoratif disesuaikan di HP.

### 9.4 Cara menguji

- Buka website di browser, tekan F12, lalu klik ikon perangkat (atau Ctrl + Shift + M) untuk mode responsive.
- Coba lebar sekitar 1366px (desktop) dan 375px atau 390px (HP). Pastikan tidak ada scroll ke samping.
- Coba semua fitur di mode HP: menu hamburger, Detail Paket, Pesan Paket, form, galeri, dan carousel ulasan.
- Ambil screenshot desktop dan mobile, karena brief meminta keduanya sebagai hasil kumpulan.

## 10. Library dan sumber eksternal (CDN)

CDN (Content Delivery Network) adalah server publik yang menyimpan file library sehingga kita cukup memanggilnya lewat alamat URL, tanpa mengunduh. Konsekuensinya website butuh internet saat dibuka.

- Bootstrap 5.3.3 (CSS dan JavaScript bundle): grid, navbar, modal, toast, form, tombol. Dari cdn.jsdelivr.net.
- Bootstrap Icons 1.11.3: ikon seperti kompas, lokasi, bintang, telepon. Dari cdn.jsdelivr.net.
- Swiper 11: carousel ulasan. Dari cdn.jsdelivr.net.
- Google Fonts: Bricolage Grotesque dan Plus Jakarta Sans.
- Google Maps (iframe): peta lokasi di footer. Tidak butuh API key.
- Dari pembuat sendiri: `style.css`, `script.js`, foto, dan favicon.

Urutan pemanggilan penting: Bootstrap bundle dan Swiper dimuat sebelum `script.js` karena script memakainya.

## 11. Palet warna dan tipografi

### 11.1 Warna

Empat warna utama dan tiga warna netral, semuanya disimpan sebagai variabel di `:root`:

- Biru tua `--navy` `#17324b`: judul, teks penting, footer, kartu kontak, section Kenapa Memilih Kami.
- Teal `--ocean` `#1b6b76`: tombol Detail Paket, kotak booking, ikon, tombol panah ulasan. Varian lebih gelap `--ocean-dark` `#15515b` untuk hover.
- Koral `--coral` `#b95443`: tombol utama (Explore, Booking, Kirim Pesan), ikon lokasi.
- Kuning emas `--sun` `#f2c46d`: ikon logo, menu aktif, badge durasi, tagline, ikon alasan, kata JelajahNusa di hero.
- Netral: putih `--white`, abu muda `--sky` `#f1f6f5` (latar section), dan abu teks `--text` `#435365` (paragraf).
- Warna pelengkap ditulis langsung: koral gelap `#a44839` (harga dan hover), emas gelap `#a9741d` (bintang), dan abu-abu garis tepi. Dipilih agak gelap supaya kontras terhadap latar putih cukup baik.

### 11.2 Tipografi

- Judul: Bricolage Grotesque (tebal 600 sampai 800). Isi: Plus Jakarta Sans (400 sampai 700).
- Ukuran judul memakai `clamp()` agar menyesuaikan layar; ukuran lain memakai `rem`.

### 11.3 Prinsip desain

- Tidak flat: ada gradasi, bayangan berlapis, kartu yang terangkat saat hover, dan lapisan foto.
- Tanpa strip panjang atau garis dekoratif di atas judul section.
- Tanpa warna hijau tua; palet bertema laut dan matahari terbenam, sesuai tema wisata.

## 12. Aksesibilitas dan kualitas

- `alt` deskriptif pada gambar penting; ikon dekoratif diberi `aria-hidden="true"`.
- `<label for>` pada semua kolom form dan `aria-label` pada tombol berisi ikon saja (hamburger, tutup, panah).
- Pembaca layar: `role="status"` dan `aria-live="polite"` pada toast agar notifikasi dibacakan.
- Fokus keyboard: aturan `:focus-visible` memberi garis tebal berwarna pada elemen yang dipilih dengan Tab.
- Target sentuh minimal 44px (tombol, link menu, kolom input, tautan footer) agar mudah ditekan di HP.
- Kontras warna teks dijaga memadai; warna harga dan bintang sengaja digelapkan.
- `prefers-reduced-motion`: animasi dimatikan bagi pengguna yang meminta.
- Keyboard: Tab untuk berpindah, Enter untuk menekan tombol, Esc menutup modal (bawaan Bootstrap), panah kiri-kanan di modal galeri dan carousel ulasan.
- Performa: `loading="lazy"` pada peta; satu toast dipakai ulang; modal paket satu saja untuk empat paket.

## 13. Pemetaan ke brief (checklist)

### 13.1 Ketentuan umum dan navigasi

- Single page website dengan beberapa section: terpenuhi (`index.html` satu halaman).
- Navigasi Home, About, Destinations, Packages, Contact: terpenuhi di navbar.
- Seluruh konten utama ditampilkan: terpenuhi (teks mengikuti brief).
- Seluruh tombol dan fitur interaktif berfungsi: terpenuhi (CTA, Detail Paket, Tutup, Pesan Paket, Kirim Pesan, panah galeri, dan lainnya).

### 13.2 Konten per menu

- Home: judul, subjudul, dua tombol CTA, foto lanskap sebagai latar.
- About: judul, deskripsi, empat nilai layanan.
- Destinations: empat kartu (foto, nama, lokasi, deskripsi singkat).
- Packages: empat kartu (foto, nama, destinasi, durasi, harga per orang, tombol Detail Paket) dan form booking.
- Contact: judul, deskripsi, alamat, telepon, email, Instagram, dan form (Nama Lengkap, Email, Subjek, Pesan, tombol Kirim Pesan).

### 13.3 Fitur interaktif

- Detail paket dalam modal: terpenuhi (foto besar, nama, destinasi, durasi, harga, highlight, fasilitas, tombol Tutup).
- Simulasi pemesanan: tombol Pesan Paket di modal mengarahkan ke form booking dengan paket terisi, dan form booking memunculkan notifikasi saat valid.
- Validasi form kontak: kolom tidak boleh kosong, format email valid, pesan error, dan notifikasi sukses.

### 13.4 Ketentuan teknis

- HTML: HTML5, elemen semantik, hierarki heading yang tepat (bagian 3).
- CSS Fundamental: external CSS, selector, class, ID, box model, warna, tipografi, spacing, border, pseudo-class (bagian 4).
- CSS Layouting: Flexbox dan Grid (bagian 5).
- Bootstrap: Bootstrap 5, Grid System, dan komponen jauh di atas minimal tiga: Navbar, Modal, Toast, Form, Button, Collapse, Scrollspy (bagian 6).
- DOM Manipulation: event klik, mengambil dan mengubah elemen, modal detail paket, validasi form (bagian 8).
- Responsive: desktop dan HP tanpa scroll horizontal (bagian 9).

### 13.5 Kriteria keberhasilan

Semua section navigasi ada, konten utama tampil, empat paket bisa dibuka detailnya lewat modal, simulasi pemesanan berjalan, form kontak tervalidasi, dan layout bisa dipakai di desktop dan HP.

### 13.6 Hal yang perlu dicek sebelum dikumpulkan

- Struktur folder: brief menulis `assets/css/style.css` dan `assets/js/script.js`. Sesuaikan jika ingin persis sama (lihat bagian 2).
- Nama file foto: brief menyebut `hero.jpg`, `bali.jpg`, `raja-ampat.jpg`, `bromo.jpg`, `labuan-bajo.jpg`, dan `gallery-01.jpg` sampai `gallery-06.jpg`. Pastikan semuanya ada dan cocok dengan yang dipanggil di HTML.
- Foto harus relevan dan boleh dipakai bebas.
- Ulasan masih contoh; ganti dengan data asli atau jelaskan bahwa itu contoh demo.
- Siapkan screenshot desktop dan mobile, serta demo modal paket dan validasi form.

## 14. Alur demo presentasi

Brief meminta demo modal detail paket dan validasi form, plus presentasi singkat tentang HTML, CSS/Bootstrap, DOM Manipulation, dan Responsive. Urutan yang disarankan (sekitar 5 sampai 7 menit):

- Pembuka (30 detik): sebutkan nama proyek, bahwa ini single page website untuk biro perjalanan JelajahNusa, dan teknologinya (HTML5, CSS, Bootstrap 5, JavaScript DOM).
- Tur halaman (1 menit): gulir dari Home sampai Footer sambil menyebut section, lalu klik menu navbar untuk menunjukkan navigasi dan perubahan warna navbar saat digulir.
- Struktur HTML (1 menit): tunjukkan elemen semantik (`header`, `nav`, `main`, `section`, `article`, `footer`), satu `h1`, dan hierarki heading.
- CSS dan Bootstrap (1,5 menit): tunjukkan variabel warna di `:root`, contoh box model, flexbox dan grid, lalu grid Bootstrap (`col-md-6 col-lg-3`) dan komponen (navbar, modal, toast, form).
- Demo modal paket (1 menit): klik Detail Paket, tunjukkan isi modal berubah per paket, klik Tutup, lalu buka lagi dan klik Pesan Paket untuk menunjukkan form terisi paketnya.
- Demo validasi (1 menit): kirim form kosong (muncul pesan error dan toast), isi email salah (muncul pesan format), lalu isi benar (muncul toast sukses dan total harga).
- Responsive (1 menit): buka mode HP di DevTools, tunjukkan menu hamburger, kartu satu kolom, dan tidak ada scroll horizontal.
- Penutup (30 detik): sebutkan pengembangan yang mungkin, misalnya backend untuk menyimpan booking.

Tips: jelaskan sambil menunjuk kodenya. Kalau lupa, ingat alur dasarnya: HTML menyediakan elemen, CSS mendandani, JavaScript mengambil elemen lalu bereaksi terhadap klik atau submit.

## 15. Pertanyaan yang mungkin ditanyakan penguji

### HTML

- Apa itu HTML semantik? Tag yang namanya menjelaskan fungsinya, seperti `header`, `nav`, `main`, `section`, `article`, `footer`. Manfaatnya: struktur jelas, SEO dan aksesibilitas lebih baik.
- Apa beda id dan class? `id` unik untuk satu elemen (dipakai sebagai target link, JavaScript, dan CSS), `class` boleh dipakai banyak elemen untuk pengelompokan gaya.
- Kenapa ada `<meta name="viewport">`? Agar HP memakai lebar layarnya sendiri sehingga tampilan responsive tidak diperkecil seperti desktop.
- Apa fungsi `alt` pada gambar? Teks pengganti jika gambar gagal dimuat, dan dibacakan pembaca layar.
- Apa itu atribut `data-*`? Atribut buatan sendiri untuk menyimpan data di HTML yang bisa dibaca JavaScript, misalnya `data-paket="bali"`.
- Kenapa `<script>` ditaruh di akhir body? Agar semua elemen sudah ada ketika JavaScript berjalan, dan library (Bootstrap, Swiper) sudah dimuat lebih dulu.
- Apa fungsi `novalidate` pada form? Mematikan validasi bawaan browser agar validasi buatan sendiri yang berjalan.

### CSS

- Apa itu box model? Setiap elemen berupa kotak dengan lapisan content, padding, border, dan margin. Dengan `box-sizing: border-box`, lebar sudah termasuk padding dan border.
- Apa beda margin dan padding? Padding adalah jarak di dalam kotak (antara isi dan border), margin adalah jarak di luar kotak (ke elemen lain).
- Apa beda internal, inline, dan external CSS? Inline di atribut `style`, internal di tag `<style>`, external di file `.css` yang dipanggil `<link>`. Proyek ini memakai external sesuai brief.
- Apa itu pseudo-class? Selector untuk keadaan khusus elemen, contoh `:hover`, `:focus`, `:first-child`. Pseudo-element (`::before`) untuk bagian tertentu atau konten buatan.
- Apa itu variabel CSS? Nilai yang disimpan sekali di `:root` (`--navy`) dan dipanggil dengan `var(--navy)`, sehingga mengubah warna cukup di satu tempat.
- Kenapa `style.css` dipanggil setelah Bootstrap? Karena kalau dua aturan sama kuat, yang belakangan menang, sehingga gaya kita bisa menimpa gaya Bootstrap.
- Beda `fixed`, `absolute`, `relative`? `relative` tetap di tempat dan menjadi patokan, `absolute` diletakkan terhadap induk `relative`, `fixed` menempel di layar walau digulir.
- Apa itu media query? Aturan CSS yang hanya berlaku pada kondisi tertentu, misalnya lebar layar di bawah 768px.

### Layout dan Bootstrap

- Beda flexbox dan grid? Flexbox menyusun satu dimensi (baris atau kolom), grid dua dimensi (baris dan kolom). Contoh di proyek: flexbox pada hero dan kartu nilai, grid pada daftar fasilitas.
- Bagaimana grid Bootstrap bekerja? Lebar dibagi 12 kolom. Struktur `container`, `row`, `col-*`. Class seperti `col-md-6 col-lg-3` mengatur jumlah kolom per ukuran layar.
- Komponen Bootstrap apa yang dipakai? Navbar, Collapse, Scrollspy, Modal, Toast, Form, Button, dan banyak utility class.
- Bagaimana modal Bootstrap dibuka? Lewat JavaScript: `var m = new bootstrap.Modal(elemen); m.show();` dan ditutup dengan `m.hide()` atau tombol ber-atribut `data-bs-dismiss="modal"`.
- Apa fungsi `data-bs-toggle` dan `data-bs-target`? Atribut agar Bootstrap bisa mengaktifkan komponen tanpa JavaScript tambahan, misalnya tombol hamburger membuka menu yang ditunjuk `data-bs-target`.
- Apakah Swiper dan Bootstrap Icons bagian Bootstrap? Bukan. Bootstrap Icons pustaka ikon terpisah, Swiper library carousel dari pihak lain.

### JavaScript

- Apa itu DOM? Representasi halaman HTML sebagai pohon objek yang bisa diambil dan diubah JavaScript.
- Bagaimana modal detail paket diisi? Data paket disimpan di objek `dataPaket`. Saat tombol diklik, JavaScript membaca `data-paket`, mengambil datanya, lalu mengisi elemen modal dengan `textContent`, `src`, dan membuat daftar fasilitas dengan `createElement`.
- Apa fungsi `event.preventDefault()`? Mencegah perilaku bawaan, yaitu form memuat ulang halaman saat dikirim, agar validasi bisa berjalan.
- Bagaimana validasi email dilakukan? Dengan regular expression yang memeriksa pola teks@teks.teks, dijalankan memakai `.test()`.
- Apa beda `textContent` dan `innerHTML`? `textContent` mengganti teks biasa dan lebih aman; `innerHTML` memasukkan HTML dan berisiko jika berasal dari input pengguna.
- Bagaimana estimasi total dihitung? `harga paket × jumlah peserta`, lalu diformat menjadi rupiah dengan `formatRupiah`.
- Apa itu event listener? Fungsi yang dipasang pada elemen dan dijalankan saat suatu kejadian terjadi, misalnya `addEventListener("click", fungsi)`.
- Kenapa memakai `var` dan `function` biasa? Gaya klasik yang mudah dibaca dan dijelaskan. `let`, `const`, dan arrow function adalah penulisan modern yang fungsinya setara untuk kasus ini.
- Bagaimana navbar berubah warna saat digulir? JavaScript memantau `window.scrollY` dan menambah class `scrolled` setelah lebih dari 60px. CSS `#mainNav.scrolled` yang mengubah warnanya.
- Kenapa pindah ke form dilakukan setelah event `hidden.bs.modal`? Supaya gulir terjadi setelah modal benar-benar tertutup dan tidak bentrok dengan penguncian scroll milik modal.
- Kenapa tidak ada backend? Brief meminta simulasi. Data hanya divalidasi di browser dan tidak disimpan. Pengembangan berikutnya bisa memakai backend dan database.

### Umum

- Apa itu CDN? Server publik penyimpan file library yang dipanggil lewat URL sehingga tidak perlu mengunduh; konsekuensinya butuh internet.
- Apa itu SVG? Format gambar berbasis rumus garis, tetap tajam di ukuran berapa pun. Di sini dipakai untuk gelombang di bawah hero.
- Bagaimana kamu memastikan website responsive? Meta viewport, grid Bootstrap, flexbox, media query, dan diuji di mode perangkat DevTools tanpa scroll horizontal.
- Apa yang akan kamu kembangkan? Contoh: backend untuk menyimpan booking, pembayaran, halaman detail per destinasi, mode gelap, dan ulasan asli dari pelanggan.

## 16. Cheat sheet: mau ubah apa, ubah di mana

- Judul atau teks hero: `index.html`, di dalam section `#home`.
- Warna utama: `style.css`, blok `:root` di bagian atas.
- Foto: ganti file di `assets/images` dengan nama yang sama, atau ubah atribut `src` di HTML.
- Harga paket: tiga tempat harus sama. (1) `.pack-price` pada kartu di HTML, (2) teks `<option>` di dropdown `#bkPaket`, (3) `harga` di `dataPaket` pada `script.js`.
- Tambah paket baru: (1) satu kartu baru dengan tombol `data-paket="kuncibaru"`, (2) satu `<option value="kuncibaru">` di dropdown booking, (3) satu objek baru `kuncibaru: {...}` di `dataPaket`. Kunci harus sama di ketiganya.
- Fasilitas, durasi, atau deskripsi di modal paket: objek `dataPaket` di `script.js`.
- Teks modal galeri: array `dataGaleri` di `script.js`.
- Tambah atau hapus ulasan: salin atau hapus satu blok `<div class="swiper-slide">` di section `#reviews`.
- Lokasi peta: atribut `src` pada `<iframe>` di footer, dan link Buka peta di bawahnya.
- Nomor telepon dan email: ada di section Contact dan di footer (dan di `href="tel:"` serta `href="mailto:"`). Ubah semuanya.
- Lama notifikasi: `delay: 4500` di fungsi `tampilkanNotif`.
- Titik navbar berubah warna: angka `60` di fungsi `aturNavbar`.
- Jumlah kolom kartu per layar: class `col-md-6 col-lg-3` pada pembungkus kartu.
- Batas jumlah peserta: atribut `max` pada input, angka `20` pada validasi di `script.js`, dan teks pesan errornya.
- Font: tag `<link>` Google Fonts di `<head>` dan `font-family` di CSS.
- Menu navbar baru: tambah `<li>` di navbar dan section dengan `id` yang sama.

## 17. Masalah umum dan solusinya

- Gambar tidak muncul: cek nama file (huruf besar-kecil dan ekstensi), lokasi folder, dan path di HTML atau CSS. Path di CSS dihitung dari lokasi file CSS.
- Tampilan berantakan atau ikon hilang: biasanya internet putus sehingga CDN gagal dimuat.
- Tombol tidak berfungsi: tekan F12 lalu buka tab Console dan baca pesan error merah. Penyebab umum: `id` di HTML tidak sama dengan di `script.js`, atau urutan pemanggilan script salah.
- Modal tidak terbuka: pastikan Bootstrap JS dimuat sebelum `script.js` dan id modal benar.
- Peta kosong: butuh internet, dan pastikan `src` iframe benar.
- Carousel ulasan tidak bergeser: pastikan Swiper dimuat sebelum `script.js` dan nama class `swiper`, `swiper-wrapper`, `swiper-slide` tidak salah.
- Perubahan CSS tidak terlihat: simpan file, lalu refresh paksa dengan Ctrl + Shift + R karena browser menyimpan cache. Pastikan juga yang diedit adalah file yang benar.
- Favicon tidak berubah: cache favicon biasanya lama; coba refresh paksa atau tutup dan buka tab baru.
- Navbar tidak menempel di atas: pastikan class `fixed-top` masih ada dan tidak ada CSS lain yang mengubah posisinya.

## 18. Glosarium

- Anchor: link ke bagian lain dalam halaman memakai `#id`.
- Array: daftar nilai berurutan, misalnya `fasilitas`.
- Atribut: keterangan tambahan pada tag HTML, misalnya `src`, `class`, `id`.
- Backend: sisi server yang menyimpan dan memproses data. Tidak ada di proyek ini.
- Breakpoint: lebar layar tempat tampilan berganti.
- CDN: server publik penyimpan library.
- CTA (Call To Action): tombol ajakan bertindak, misalnya Explore Destinations.
- DOM: pohon objek yang mewakili halaman HTML.
- Event: kejadian seperti klik, submit, atau gulir.
- Flexbox: sistem tata letak satu dimensi.
- Grid: sistem tata letak dua dimensi.
- Gutter: jarak antar kolom pada grid.
- Hero: bagian paling atas halaman yang berisi pesan utama.
- Modal: jendela pop-up di atas halaman.
- Objek: kumpulan pasangan nama dan nilai, misalnya `dataPaket`.
- Override: menimpa gaya lain dengan aturan yang lebih kuat atau lebih akhir.
- Parse: membaca teks menjadi angka atau struktur data, misalnya `parseInt`.
- Placeholder: teks contoh di dalam kolom input.
- Pseudo-class dan pseudo-element: selector untuk keadaan dan bagian khusus elemen.
- Regular expression (regex): pola teks untuk mencocokkan atau mengganti string.
- Responsive: tampilan menyesuaikan ukuran layar.
- Scrollspy: fitur yang menandai menu aktif sesuai section yang terlihat.
- Selector: bagian CSS yang menentukan elemen mana yang diberi gaya.
- Semantik: tag yang maknanya sesuai fungsinya.
- Specificity: tingkat kekuatan selector saat aturan bertabrakan.
- Toast: notifikasi kecil yang hilang sendiri.
- Utility class: class kecil bawaan Bootstrap untuk mengatur jarak, posisi, dan sebagainya.
- Variabel CSS: nilai bernama yang bisa dipakai ulang dengan `var()`.
- Viewport: area layar yang terlihat oleh pengguna.

## 19. Rencana belajar singkat

- Tahap 1: baca bagian 1 sampai 3, lalu buka `index.html` dan tunjuk setiap section serta elemen semantiknya.
- Tahap 2: baca bagian 4 sampai 6, lalu buka `style.css` dan cari contoh tiap jenis selector, box model, flexbox, grid, position, dan komponen Bootstrap.
- Tahap 3: baca bagian 8 sambil membuka `script.js`. Latihan: jelaskan alur klik Detail Paket sampai modal muncul, dan alur submit form sampai toast muncul, tanpa melihat catatan.
- Tahap 4: baca bagian 9 sampai 13 lalu latih demo di bagian 14.
- Tahap 5: ulangi pertanyaan di bagian 15 dengan kata-katamu sendiri sambil menunjuk kodenya.

## 20. Pemetaan ke rubrik penilaian

Rubrik penilaian memeriksa sembilan aspek. Tiap aspek (kecuali Tanya Jawab) dinilai dari enam indikator dengan skor 1 sampai 4.

- Navbar: kelengkapan menu, fungsi navigasi, desain visual, layout dan konsistensi, kenyamanan pakai, dan responsive (hamburger di HP).
- Hero: headline, deskripsi, gambar latar relevan, layout dan tipografi, tombol CTA yang jelas dan mengarah ke section yang sesuai, dan responsive.
- About: profil dan layanan, kualitas konten, visual, layout, alur baca yang logis, dan responsive.
- Destinations: nama, lokasi, deskripsi singkat, gambar berkualitas, kerapian kartu, dan responsive.
- Packages: nama paket, destinasi, durasi, harga per orang, dan highlight perjalanan di kartu; foto relevan; detail paket di modal (foto, nama, destinasi, durasi, harga, fasilitas); kemudahan membandingkan paket.
- Contact: informasi kontak sesuai brief, form lengkap (Nama Lengkap, Email, Subjek, Pesan, Kirim Pesan), validasi wajib isi dan format email, dan responsive.
- Booking: input data pemesan, pilihan paket, jumlah peserta, pengolahan data, kalkulasi total harga yang akurat, validasi (wajib diisi dan jumlah peserta sesuai ketentuan), dan responsive.
- Footer: identitas dan deskripsi singkat, alamat atau kontak, tautan cepat (quick links), ikon atau tautan media sosial, desain dan layout konsisten, dan responsive.
- Tanya Jawab: kemampuan menjelaskan dan menjawab pertanyaan penguji dengan tepat (skor 1 sampai 4). Bagian 14 dan 15 panduan ini dibuat untuk bagian ini.

Cara menjawab: untuk tiap aspek, siapkan satu kalimat yang menyebut apa yang ada di website dan kode mana yang mengaturnya (class, id, atau fungsi), lalu tunjukkan langsung di browser.
