# Panduan Presentasi JelajahNusa

Dokumen ini bisa dipakai sebagai alur presentasi dan catatan untuk menjelaskan kode website JelajahNusa.

## Gambaran proyek

JelajahNusa adalah website satu halaman untuk memperkenalkan layanan wisata ke beberapa destinasi di Indonesia. Pengunjung dapat melihat informasi destinasi dan paket, membuka detail paket, mencoba simulasi pemesanan, melihat galeri, dan mengisi formulir kontak.

Website ini dibuat dengan HTML, CSS, JavaScript, Bootstrap 5, dan Bootstrap Icons. Data serta interaksi berjalan di browser. Formulir booking dan kontak belum terhubung ke server, database, email, atau sistem pembayaran. Pesan berhasil yang muncul adalah konfirmasi simulasi.

## Susunan file

| File atau folder | Fungsi |
| --- | --- |
| `index.html` | Struktur halaman, konten, formulir, modal, toast, dan pemanggilan berkas CSS serta JavaScript. |
| `assets/style.css` | Warna, tipografi, tata letak, tampilan komponen, efek interaksi, dan aturan responsif. |
| `assets/script.js` | Data paket, validasi formulir, kalkulasi harga, modal, notifikasi, interaksi navigasi, galeri, dan carousel ulasan. |
| `assets/images/` | Foto yang digunakan pada hero, destinasi, paket, dan galeri. |

Bootstrap, Bootstrap Icons, Google Fonts, dan Swiper dimuat melalui CDN. Koneksi internet diperlukan agar aset eksternal tersebut dapat dimuat.

## Alur presentasi

### 1. Pembukaan

Contoh narasi:

> Saya membuat JelajahNusa, sebuah website satu halaman untuk menampilkan informasi destinasi dan paket wisata. Pengunjung bisa melihat detail paket, mencoba alur booking, dan mengirim pesan melalui formulir kontak.

### 2. Jelaskan bagian halaman

Urutkan penjelasan mengikuti susunan halaman:

1. **Home**: bagian pembuka dengan judul, deskripsi singkat, dan tombol yang mengarah ke destinasi atau paket.
2. **About**: ringkasan layanan dan nilai yang ditampilkan oleh JelajahNusa.
3. **Destinations**: kartu destinasi Bali, Raja Ampat, Bromo, dan Labuan Bajo.
4. **Packages**: daftar paket dengan durasi dan harga, disertai tombol untuk membuka detail.
5. **Booking**: formulir untuk mengisi identitas, paket, tanggal keberangkatan, dan jumlah peserta.
6. **Gallery**: foto yang dapat dibuka lebih besar melalui modal.
7. **Ulasan**: empat contoh ulasan berlabel demo dengan penilaian bintang dan identitas `Anonymous`. Teks, identitas, dan nilainya bukan data pelanggan sungguhan. Kartunya dapat digeser atau dipindah lewat tombol dan paginasi Swiper.
8. **Contact**: informasi kontak statis dan formulir pesan.
9. **Footer**: nama website, tagline, dan informasi hak cipta yang tertulis di halaman.

Navigasi di bagian atas memakai tautan ke ID section, misalnya `href="#packages"` menuju elemen `id="packages"`. Tombol menu pada layar kecil menggunakan komponen Collapse Bootstrap.

### 3. Jelaskan fungsi kode

#### HTML di `index.html`

- Elemen seperti `header`, `main`, `section`, `article`, dan `footer` membagi halaman menjadi bagian yang jelas.
- Atribut `id` menjadi tujuan navigasi dan pengait bagi JavaScript.
- Class Bootstrap seperti `container`, `row`, dan `col-lg-3` membantu menyusun grid yang menyesuaikan lebar layar.
- Elemen `form`, `input`, `select`, dan `button` membentuk formulir serta kontrol interaksi.
- Elemen modal dan toast disiapkan di HTML. JavaScript mengisi konten atau menampilkannya saat dibutuhkan.
- Elemen `script` di akhir `body` memuat Bootstrap JavaScript lebih dulu, lalu `assets/script.js` agar komponen Bootstrap tersedia saat skrip proyek berjalan.

#### CSS di `assets/style.css`

- `:root` menyimpan variabel warna agar warna utama bisa digunakan berulang.
- Aturan umum menetapkan font, warna teks, jarak scroll, dan indikator fokus keyboard.
- Bagian CSS yang dikelompokkan berdasarkan komponen mengatur navbar, hero, kartu, formulir, modal, toast, dan footer.
- Media query mengubah ukuran teks, jarak, menu, dan susunan komponen pada layar yang lebih kecil.
- `prefers-reduced-motion` mengurangi transisi dan scroll halus bagi pengunjung yang mengatur preferensi gerakan lebih sedikit.
- Bootstrap menyediakan grid dan komponen dasar, sedangkan CSS proyek menentukan tampilan khusus JelajahNusa.

#### JavaScript di `assets/script.js`

- `dataPaket` menyimpan nama paket, destinasi, durasi, harga, foto, deskripsi, dan daftar fasilitas. Data ini dipakai oleh modal dan kalkulasi booking.
- `formatRupiah()` mengubah angka menjadi tampilan harga berformat Rupiah.
- `emailValid()` memeriksa pola dasar alamat email.
- `tampilkanNotif()` menampilkan toast dengan pesan sukses atau kesalahan.
- `tandaiSalah()` dan `tandaiBenar()` memberi atau menghapus status validasi pada input.
- `aturNavbar()` memberi class `scrolled` pada navbar saat halaman digulir.
- `bukaDetailPaket()` mengisi modal dengan data paket yang dipilih.
- Tombol **Pesan Paket** pada modal memilih paket di formulir booking, menggulir ke formulir, lalu memindahkan fokus ke kolom nama.
- `hitungTotal()` mengalikan harga paket dengan jumlah peserta dan memperbarui estimasi total.
- Handler submit booking memeriksa kolom wajib, pola email, nomor telepon, tanggal, serta jumlah peserta. Jika lolos, website menampilkan notifikasi simulasi dan mereset formulir.
- Handler submit kontak memeriksa nama, email, subjek, dan pesan. Jika lolos, website menampilkan notifikasi simulasi dan mereset formulir.
- Handler galeri mengisi modal foto dengan gambar dan keterangannya saat foto dipilih.
- Carousel ulasan memakai Swiper: satu kartu di ponsel, dua di tablet, tiga di desktop. Tombol panah, paginasi, dan tombol keyboard semuanya menggerakkan carousel. Jika Swiper tidak termuat, kontrol disembunyikan dan keempat ulasan tetap terbaca sebagai tumpukan kartu.

### 4. Demo langsung yang disarankan

1. Klik tautan navigasi, lalu tunjukkan perpindahan ke section yang sesuai.
2. Gulir halaman dan perlihatkan perubahan tampilan navbar.
3. Buka salah satu **Detail Paket**. Tunjukkan informasi yang berubah mengikuti paket.
4. Klik **Pesan Paket**. Tunjukkan paket terpilih pada formulir dan perubahan estimasi total.
5. Coba kirim formulir booking dalam keadaan kosong, lalu tunjukkan pesan validasi.
6. Isi data contoh yang valid, pilih tanggal hari ini atau setelahnya, lalu tunjukkan notifikasi simulasi.
7. Klik foto pada galeri untuk membuka modal, lalu tutup modal.
8. Tunjukkan bagian **Ulasan** dan jelaskan bahwa teks serta nilai bintangnya masih contoh demo, bukan data pelanggan. Geser carousel, lalu coba tombol panah dan paginasinya.
9. Coba formulir kontak dengan kolom kosong untuk memperlihatkan validasi.
10. Jika memungkinkan, ubah lebar browser ke ukuran ponsel dan tunjukkan menu navigasi serta susunan konten yang menyesuaikan layar.

Gunakan data contoh saat demo. Jangan memasukkan informasi pribadi sungguhan karena formulir ini hanya simulasi di sisi browser.

### 5. Penutup

Contoh narasi:

> Struktur HTML menyusun konten, CSS mengatur tampilan dan responsivitas, sementara JavaScript menjalankan interaksi seperti modal, validasi, dan estimasi harga. Saat ini alur booking dan formulir kontak hanya simulasi. Pengembangan berikutnya dapat menghubungkan formulir ke backend jika diperlukan.

## Cara menjalankan

1. Buka folder proyek di editor atau file explorer.
2. Pastikan folder `assets` tetap berada di samping `index.html`.
3. Buka `index.html` di browser. Server aplikasi tidak diperlukan untuk demo statis ini.
4. Pastikan perangkat terhubung ke internet agar Bootstrap, Google Fonts, dan Swiper dari CDN dapat dimuat.

## Catatan saat menjelaskan

- Harga dan informasi paket ditulis sebagai data di file proyek, bukan diambil dari layanan pemesanan langsung.
- Validasi formulir berjalan di browser. Validasi ini tidak menggantikan pemeriksaan di server.
- Notifikasi booking dan kontak menyatakan simulasi; tidak ada pengiriman data ke penyedia layanan.
- Ulasan, identitas `Anonymous`, dan penilaian bintang di bagian Ulasan adalah contoh untuk demo. Ganti dengan data pelanggan sungguhan sebelum website dipublikasikan.
- Informasi alamat, nomor telepon, email, dan Instagram yang tampil merupakan teks di halaman. Pastikan informasinya sesuai sebelum website dipublikasikan.
