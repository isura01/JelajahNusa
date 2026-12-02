/* =========================================================
   JelajahNusa - script.js
   Isi:
   1. Data paket wisata
   2. Fungsi bantuan (format rupiah, notifikasi, cek email)
   3. Navbar (efek scroll, menu aktif, & menu HP)
   4. Modal detail paket + tombol Pesan Paket
   5. Form booking (validasi + estimasi total)
   6. Form kontak (validasi)
   7. Galeri foto (modal dengan teks, panah, dan tombol Jelajahi)
   8. Carousel ulasan (Swiper)
   9. Destinasi populer (rating + modal detail)
   ========================================================= */

/* ---------- 1. Data paket wisata ---------- */
var dataPaket = {
  bali: {
    nama: "Bali Escape",
    destinasi: "Bali",
    durasi: "3 Hari 2 Malam",
    harga: 2450000,
    foto: "assets/images/bali.jpg",
    deskripsi:
      "Nikmati pantai berpasir, pura-pura bersejarah, dan budaya Bali yang hangat. Perjalanan ditutup dengan menyaksikan sunset yang menawan di tepi pantai.",
    fasilitas: [
      "Transportasi selama tour",
      "Hotel 2 malam",
      "Tiket masuk wisata",
      "Pemandu berpengalaman",
      "Sarapan setiap pagi",
      "Dokumentasi foto",
    ],
  },
  bromo: {
    nama: "Bromo Sunrise Trip",
    destinasi: "Bromo, Jawa Timur",
    durasi: "2 Hari 1 Malam",
    harga: 1350000,
    foto: "assets/images/bromo.jpg",
    deskripsi:
      "Berangkat dini hari untuk melihat matahari terbit dari Penanjakan, lalu menyusuri lautan pasir menuju kawah Gunung Bromo.",
    fasilitas: [
      "Transportasi jeep Bromo",
      "Penginapan 1 malam",
      "Tiket masuk TNBTS",
      "Pemandu lokal",
      "Sarapan",
      "Jaket dan masker",
    ],
  },
  rajaampat: {
    nama: "Raja Ampat Discovery",
    destinasi: "Raja Ampat, Papua Barat Daya",
    durasi: "4 Hari 3 Malam",
    harga: 5750000,
    foto: "assets/images/raja-ampat.jpg",
    deskripsi:
      "Island hopping ke gugusan pulau karst, lalu snorkeling di antara terumbu karang dan ikan warna-warni yang menjadi daya tarik utama Raja Ampat.",
    fasilitas: [
      "Transfer pelabuhan",
      "Homestay 3 malam",
      "Perahu island hopping",
      "Peralatan snorkeling",
      "Pemandu lokal",
      "Makan 3 kali sehari",
    ],
  },
  labuanbajo: {
    nama: "Labuan Bajo Explorer",
    destinasi: "Labuan Bajo, Nusa Tenggara Timur",
    durasi: "3 Hari 2 Malam",
    harga: 3950000,
    foto: "assets/images/labuan-bajo.jpg",
    deskripsi:
      "Kunjungi Pulau Komodo, berlayar di antara pulau-pulau eksotis, dan nikmati pemandangan laut dari atas bukit saat matahari terbenam.",
    fasilitas: [
      "Kapal sailing",
      "Hotel 2 malam",
      "Tiket Taman Nasional Komodo",
      "Pemandu berpengalaman",
      "Makan di atas kapal",
      "Transfer bandara",
    ],
  },
};

/* ---------- 2. Fungsi bantuan ---------- */

// Mengubah angka 2450000 menjadi "Rp2.450.000"
function formatRupiah(angka) {
  return "Rp" + angka.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

// Mengecek format email sederhana
function emailValid(email) {
  var pola = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pola.test(email);
}

// Menampilkan notifikasi (toast). jenis: "sukses" atau "error"
function tampilkanNotif(pesan, jenis) {
  var ikon = document.getElementById("toastIcon");
  document.getElementById("toastPesan").textContent = pesan;

  if (jenis === "error") {
    ikon.className = "bi bi-exclamation-circle-fill toast-icon error";
  } else {
    ikon.className = "bi bi-check-circle-fill toast-icon";
  }

  var toast = bootstrap.Toast.getOrCreateInstance(
    document.getElementById("toastNotif"),
    { delay: 4500 },
  );
  toast.show();
}

// Menandai input salah / benar
function tandaiSalah(inputId, errorId, pesan) {
  document.getElementById(inputId).classList.add("is-invalid");
  document.getElementById(errorId).textContent = pesan;
}

function tandaiBenar(inputId) {
  document.getElementById(inputId).classList.remove("is-invalid");
}

// Menghapus tanda salah saat pengguna mulai mengetik lagi
function bersihkanSaatMengetik(daftarId) {
  for (var i = 0; i < daftarId.length; i++) {
    var elemen = document.getElementById(daftarId[i]);
    elemen.addEventListener("input", function () {
      this.classList.remove("is-invalid");
    });
    elemen.addEventListener("change", function () {
      this.classList.remove("is-invalid");
    });
  }
}

/* ---------- 3. Navbar ---------- */
var navbar = document.getElementById("mainNav");

function aturNavbar() {
  if (window.scrollY > 60) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
}

window.addEventListener("scroll", aturNavbar);
aturNavbar();

// Menandai menu navbar sesuai section yang sedang terlihat (menu "aktif")
var idMenu = ["home", "about", "destinations", "packages", "contact"];
var linkMenu = document.querySelectorAll("#menuNav .nav-link");

function aturMenuAktif() {
  // 120 = perkiraan tinggi navbar + sedikit jarak
  var posisiLayar = window.scrollY + 120;
  var idAktif = idMenu[0];

  // section terakhir yang bagian atasnya sudah terlewati = section yang aktif
  for (var i = 0; i < idMenu.length; i++) {
    var section = document.getElementById(idMenu[i]);
    if (section.offsetTop <= posisiLayar) {
      idAktif = idMenu[i];
    }
  }

  // kalau sudah mentok di dasar halaman, menu terakhir (Contact) yang aktif
  if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 5) {
    idAktif = idMenu[idMenu.length - 1];
  }

  // pasang class "active" pada link yang cocok, lepas dari yang lain
  for (var k = 0; k < linkMenu.length; k++) {
    if (linkMenu[k].getAttribute("href") === "#" + idAktif) {
      linkMenu[k].classList.add("active");
      linkMenu[k].setAttribute("aria-current", "true");
    } else {
      linkMenu[k].classList.remove("active");
      linkMenu[k].removeAttribute("aria-current");
    }
  }
}

window.addEventListener("scroll", aturMenuAktif);
aturMenuAktif();

// Menutup menu HP setelah salah satu link diklik
var menuCollapse = document.getElementById("menuNav");
var semuaLink = document.querySelectorAll("#menuNav a");

for (var i = 0; i < semuaLink.length; i++) {
  semuaLink[i].addEventListener("click", function () {
    if (menuCollapse.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(menuCollapse).hide();
    }
  });
}

/* ---------- 4. Modal detail paket ---------- */
var modalPaketEl = document.getElementById("modalPaket");
var modalPaket = new bootstrap.Modal(modalPaketEl);
var paketTerpilih = ""; // menyimpan id paket yang sedang dibuka
var pindahKeBooking = false; // penanda: setelah modal tertutup, scroll ke form booking

function bukaDetailPaket(idPaket) {
  var paket = dataPaket[idPaket];
  paketTerpilih = idPaket;

  document.getElementById("modalJudul").textContent = paket.nama;
  document.getElementById("modalFoto").src = paket.foto;
  document.getElementById("modalFoto").alt = "Foto paket " + paket.nama;
  document.getElementById("modalDestinasi").textContent = paket.destinasi;
  document.getElementById("modalDurasi").textContent = paket.durasi;
  document.getElementById("modalHarga").textContent = formatRupiah(paket.harga);
  document.getElementById("modalDeskripsi").textContent = paket.deskripsi;

  // isi daftar fasilitas
  var daftar = document.getElementById("modalFasilitas");
  daftar.innerHTML = "";
  for (var i = 0; i < paket.fasilitas.length; i++) {
    var item = document.createElement("li");
    item.textContent = paket.fasilitas[i];
    daftar.appendChild(item);
  }

  modalPaket.show();
}

// Pasang event klik pada semua tombol "Detail Paket"
var tombolDetail = document.getElementsByClassName("btn-detail");
for (var j = 0; j < tombolDetail.length; j++) {
  tombolDetail[j].addEventListener("click", function () {
    bukaDetailPaket(this.getAttribute("data-paket"));
  });
}

// Tombol "Pesan Paket": isi form booking dengan paket terpilih lalu pindah ke form
document.getElementById("btnPesanPaket").addEventListener("click", function () {
  document.getElementById("bkPaket").value = paketTerpilih;
  tandaiBenar("bkPaket");
  hitungTotal();
  pindahKeBooking = true;
  modalPaket.hide();
});

modalPaketEl.addEventListener("hidden.bs.modal", function () {
  if (pindahKeBooking) {
    pindahKeBooking = false;
    document
      .getElementById("booking")
      .scrollIntoView({ behavior: "smooth", block: "center" });
    tampilkanNotif(
      "Paket " +
        dataPaket[paketTerpilih].nama +
        " dipilih. Lengkapi data booking Anda.",
      "sukses",
    );
    document.getElementById("bkNama").focus({ preventScroll: true });
  }
});

/* ---------- 5. Form booking ---------- */
var formBooking = document.getElementById("formBooking");
var inputTanggal = document.getElementById("bkTanggal");

// Tanggal keberangkatan tidak boleh sebelum hari ini
var hariIni = new Date();
var bulan = ("0" + (hariIni.getMonth() + 1)).slice(-2);
var tanggal = ("0" + hariIni.getDate()).slice(-2);
var teksHariIni = hariIni.getFullYear() + "-" + bulan + "-" + tanggal;
inputTanggal.setAttribute("min", teksHariIni);

// Menghitung estimasi total = harga paket x jumlah peserta
function hitungTotal() {
  var idPaket = document.getElementById("bkPaket").value;
  var jumlah = parseInt(document.getElementById("bkJumlah").value, 10);
  var total = 0;

  if (idPaket !== "" && jumlah > 0) {
    total = dataPaket[idPaket].harga * jumlah;
  }
  document.getElementById("bookingTotal").textContent = formatRupiah(total);
}

document.getElementById("bkPaket").addEventListener("change", hitungTotal);
document.getElementById("bkJumlah").addEventListener("input", hitungTotal);
document.getElementById("bkTelepon").addEventListener("input", function () {
  var val = this.value.trim();
  if (val !== "" && /[^0-9]/.test(val)) {
    tandaiSalah(
      "bkTelepon",
      "errBkTelepon",
      "Nomor telepon hanya boleh berisi angka."
    );
  } else {
    tandaiBenar("bkTelepon");
  }
});
bersihkanSaatMengetik([
  "bkNama",
  "bkEmail",
  "bkPaket",
  "bkTanggal",
  "bkJumlah",
]);

formBooking.addEventListener("submit", function (event) {
  event.preventDefault();

  var nama = document.getElementById("bkNama").value.trim();
  var email = document.getElementById("bkEmail").value.trim();
  var telepon = document.getElementById("bkTelepon").value.trim();
  var paket = document.getElementById("bkPaket").value;
  var tgl = document.getElementById("bkTanggal").value;
  var jumlah = parseInt(document.getElementById("bkJumlah").value, 10);
  var valid = true;

  if (nama === "") {
    tandaiSalah("bkNama", "errBkNama", "Nama lengkap wajib diisi.");
    valid = false;
  } else {
    tandaiBenar("bkNama");
  }

  if (email === "") {
    tandaiSalah("bkEmail", "errBkEmail", "Email wajib diisi.");
    valid = false;
  } else if (!emailValid(email)) {
    tandaiSalah(
      "bkEmail",
      "errBkEmail",
      "Format email tidak valid. Contoh: nama@email.com",
    );
    valid = false;
  } else {
    tandaiBenar("bkEmail");
  }

  if (telepon === "") {
    tandaiSalah("bkTelepon", "errBkTelepon", "Nomor telepon wajib diisi.");
    valid = false;
  } else if (!/^[0-9+]{9,15}$/.test(telepon)) {
    tandaiSalah(
      "bkTelepon",
      "errBkTelepon",
      "Nomor telepon harus 9-15 digit angka.",
    );
    valid = false;
  } else {
    tandaiBenar("bkTelepon");
  }

  if (paket === "") {
    tandaiSalah("bkPaket", "errBkPaket", "Silakan pilih paket wisata.");
    valid = false;
  } else {
    tandaiBenar("bkPaket");
  }

  if (tgl === "") {
    tandaiSalah(
      "bkTanggal",
      "errBkTanggal",
      "Tanggal keberangkatan wajib diisi.",
    );
    valid = false;
  } else if (tgl < teksHariIni) {
    tandaiSalah(
      "bkTanggal",
      "errBkTanggal",
      "Tanggal tidak boleh sebelum hari ini.",
    );
    valid = false;
  } else {
    tandaiBenar("bkTanggal");
  }

  if (isNaN(jumlah) || jumlah < 1 || jumlah > 20) {
    tandaiSalah(
      "bkJumlah",
      "errBkJumlah",
      "Jumlah peserta antara 1 sampai 20 orang.",
    );
    valid = false;
  } else {
    tandaiBenar("bkJumlah");
  }

  if (valid) {
    var paketDipilih = dataPaket[paket];
    tampilkanDetailPembayaran({
      nama: nama,
      email: email,
      telepon: telepon,
      paket: paketDipilih,
      tanggal: tgl,
      jumlah: jumlah,
    });
    formBooking.reset();
    hitungTotal();
  } else {
    tampilkanNotif(
      "Data booking belum lengkap. Periksa kolom yang ditandai merah.",
      "error",
    );
  }
});

// Modal detail pembayaran setelah booking
var modalPembayaranEl = document.getElementById("modalPembayaran");
var modalPembayaran = new bootstrap.Modal(modalPembayaranEl);
var kodeBookingAktif = "";
var namaPemesanAktif = "";

function formatTanggalIndo(tglStr) {
  var bagian = tglStr.split("-");
  var bulanIndo = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember",
  ];
  var tahun = bagian[0];
  var bulanIdx = parseInt(bagian[1], 10) - 1;
  var hari = parseInt(bagian[2], 10);
  return hari + " " + bulanIndo[bulanIdx] + " " + tahun;
}

function tampilkanDetailPembayaran(data) {
  var totalBayar = data.paket.harga * data.jumlah;
  kodeBookingAktif = "JN-" + Math.floor(100000 + Math.random() * 900000);
  namaPemesanAktif = data.nama;

  document.getElementById("payKode").textContent = kodeBookingAktif;
  document.getElementById("payNama").textContent = data.nama;
  document.getElementById("payEmail").textContent = data.email;
  document.getElementById("payTelepon").textContent = data.telepon;
  document.getElementById("payPaket").textContent =
    data.paket.nama + " (" + data.paket.durasi + ")";
  document.getElementById("payTanggal").textContent = formatTanggalIndo(data.tanggal);
  document.getElementById("payPeserta").textContent = data.jumlah + " orang";
  document.getElementById("payRincianHarga").textContent =
    formatRupiah(data.paket.harga) + " x " + data.jumlah + " orang";
  document.getElementById("payTotal").textContent = formatRupiah(totalBayar);

  var btnKonfirmasi = document.getElementById("btnKonfirmasiBayar");
  btnKonfirmasi.disabled = false;
  btnKonfirmasi.textContent = "Konfirmasi Pembayaran";

  modalPembayaran.show();
}

document.getElementById("btnKonfirmasiBayar").addEventListener("click", function () {
  this.disabled = true;
  this.textContent = "Sudah Dikonfirmasi";

  modalPembayaran.hide();
  tampilkanNotif(
    "Terima kasih, " +
      namaPemesanAktif +
      "! Pembayaran untuk kode booking " +
      kodeBookingAktif +
      " berhasil disimulasikan.",
    "sukses",
  );
});

/* ---------- 6. Form kontak ---------- */
var formKontak = document.getElementById("formKontak");
bersihkanSaatMengetik(["ktNama", "ktEmail", "ktSubjek", "ktPesan"]);

formKontak.addEventListener("submit", function (event) {
  event.preventDefault();

  var nama = document.getElementById("ktNama").value.trim();
  var email = document.getElementById("ktEmail").value.trim();
  var subjek = document.getElementById("ktSubjek").value.trim();
  var pesan = document.getElementById("ktPesan").value.trim();
  var valid = true;

  if (nama === "") {
    tandaiSalah("ktNama", "errKtNama", "Nama lengkap tidak boleh kosong.");
    valid = false;
  } else {
    tandaiBenar("ktNama");
  }

  if (email === "") {
    tandaiSalah("ktEmail", "errKtEmail", "Email tidak boleh kosong.");
    valid = false;
  } else if (!emailValid(email)) {
    tandaiSalah(
      "ktEmail",
      "errKtEmail",
      "Format email tidak valid. Contoh: nama@email.com",
    );
    valid = false;
  } else {
    tandaiBenar("ktEmail");
  }

  if (subjek === "") {
    tandaiSalah("ktSubjek", "errKtSubjek", "Subjek tidak boleh kosong.");
    valid = false;
  } else {
    tandaiBenar("ktSubjek");
  }

  if (pesan === "") {
    tandaiSalah("ktPesan", "errKtPesan", "Pesan tidak boleh kosong.");
    valid = false;
  } else {
    tandaiBenar("ktPesan");
  }

  if (valid) {
    tampilkanNotif(
      "Pesan berhasil dikirim (simulasi). Tim JelajahNusa akan segera menghubungi Anda.",
      "sukses",
    );
    formKontak.reset();
  } else {
    tampilkanNotif(
      "Pesan belum terkirim. Periksa kolom yang ditandai merah.",
      "error",
    );
  }
});

/* ---------- 7. Galeri foto ---------- */

// Urutan data harus sama dengan urutan foto gallery-01 s.d. gallery-06
var dataGaleri = [
  {
    foto: "assets/images/gallery-01.jpg",
    judul: "Mengejar Matahari Terbit",
    destinasi: "Bromo",
    kategori: "Bromo · Matahari Terbit",
    lokasi: "Gunung Bromo, Jawa Timur",
    deskripsi:
      "Saksikan indahnya matahari terbit di atas Gunung Bromo. Cahaya keemasan pagi hari perlahan menyingkap lanskap pegunungan yang memukau, menciptakan pengalaman yang tak terlupakan.",
  },
  {
    foto: "assets/images/gallery-02.jpg",
    judul: "Menyusuri Lautan Pasir",
    destinasi: "Bromo",
    kategori: "Bromo · Petualangan",
    lokasi: "Lautan Pasir, Jawa Timur",
    deskripsi:
      "Jelajahi hamparan lautan pasir yang mengelilingi Gunung Bromo. Nikmati lanskap vulkanik yang unik dan temukan keindahan alam Indonesia.",
  },
  {
    foto: "assets/images/gallery-03.jpg",
    judul: "Surga di Atas Samudra",
    destinasi: "Raja Ampat",
    kategori: "Raja Ampat · Alam",
    lokasi: "Kepulauan Wayag, Papua Barat Daya",
    deskripsi:
      "Temukan pulau-pulau Raja Ampat yang spektakuler, tempat air sejernih kristal bertemu formasi batu kapur yang megah. Surga bagi pencinta alam dan penjelajah lautan.",
  },
  {
    foto: "assets/images/gallery-04.jpg",
    judul: "Di Bawah Birunya Laut",
    destinasi: "Raja Ampat",
    kategori: "Raja Ampat · Bawah Laut",
    lokasi: "Raja Ampat, Papua Barat Daya",
    deskripsi:
      "Rasakan keindahan bawah laut Raja Ampat. Jelajahi terumbu karang warna-warni dan temukan kehidupan laut luar biasa yang tersembunyi di bawah permukaan.",
  },
  {
    foto: "assets/images/gallery-05.jpg",
    judul: "Pemandangan yang Layak Ditempuh",
    destinasi: "Labuan Bajo",
    kategori: "Labuan Bajo · Eksplorasi",
    lokasi: "Pulau Padar, Nusa Tenggara Timur",
    deskripsi:
      "Capai titik pandang terkenal di Pulau Padar dan kagumi perbukitannya yang spektakuler serta pantai tiga warnanya. Destinasi luar biasa untuk petualangan dan fotografi.",
  },
  {
    foto: "assets/images/gallery-06.jpg",
    judul: "Momen Emas di Bali",
    destinasi: "Bali",
    kategori: "Bali · Bersantai",
    lokasi: "Uluwatu, Bali",
    deskripsi:
      "Akhiri perjalanan Anda di Bali dengan matahari terbenam yang indah di sepanjang pantai. Nikmati suasana yang tenang, pemandangan laut yang memukau, dan panorama tropis yang tak terlupakan.",
  },
];

var modalGaleriEl = document.getElementById("modalGaleri");
var modalGaleri = new bootstrap.Modal(modalGaleriEl);
var itemGaleri = document.getElementsByClassName("gallery-item");
var galeriAktif = 0; // nomor foto yang sedang tampil (mulai dari 0)
var pindahKeDestinasi = false; // penanda: setelah modal tertutup, scroll ke Destinations

// Menampilkan satu foto beserta teksnya ke dalam modal
function tampilkanGaleri(nomor) {
  var total = dataGaleri.length;

  // kalau lewat batas, kembali ke awal / akhir
  if (nomor < 0) {
    nomor = total - 1;
  }
  if (nomor >= total) {
    nomor = 0;
  }
  galeriAktif = nomor;

  var data = dataGaleri[nomor];
  document.getElementById("galeriFoto").src = data.foto;
  document.getElementById("galeriFoto").alt = data.judul + " - " + data.lokasi;
  document.getElementById("galeriPill").textContent = data.destinasi;
  document.getElementById("galeriNomor").textContent =
    ("0" + (nomor + 1)).slice(-2) + " / " + ("0" + total).slice(-2);
  document.getElementById("galeriJudul").textContent = data.judul;
  document.getElementById("galeriKategori").textContent = data.kategori;
  document.getElementById("galeriDeskripsi").textContent = data.deskripsi;
  document.getElementById("galeriLokasi").textContent = data.lokasi;
}

// Klik foto di galeri -> buka modal
for (var k = 0; k < itemGaleri.length; k++) {
  itemGaleri[k].addEventListener("click", function () {
    tampilkanGaleri(parseInt(this.getAttribute("data-index"), 10));
    modalGaleri.show();
  });
}

// Tombol panah kiri dan kanan
document.getElementById("galeriPrev").addEventListener("click", function () {
  tampilkanGaleri(galeriAktif - 1);
});
document.getElementById("galeriNext").addEventListener("click", function () {
  tampilkanGaleri(galeriAktif + 1);
});

// Keyboard: panah kiri / kanan saat modal terbuka
modalGaleriEl.addEventListener("keydown", function (event) {
  if (event.key === "ArrowLeft") {
    tampilkanGaleri(galeriAktif - 1);
  } else if (event.key === "ArrowRight") {
    tampilkanGaleri(galeriAktif + 1);
  }
});

// Tombol "Jelajahi Indonesia": tutup modal lalu scroll ke Destinations
document.getElementById("galeriJelajah").addEventListener("click", function () {
  pindahKeDestinasi = true;
  modalGaleri.hide();
});

modalGaleriEl.addEventListener("hidden.bs.modal", function () {
  if (pindahKeDestinasi) {
    pindahKeDestinasi = false;
    document
      .getElementById("destinations")
      .scrollIntoView({ behavior: "smooth" });
  }
});

/* ---------- 8. Carousel ulasan ---------- */
var reviewSwiperEl = document.querySelector(".review-swiper");

if (reviewSwiperEl && typeof Swiper !== "undefined") {
  new Swiper(reviewSwiperEl, {
    slidesPerView: 1,
    spaceBetween: 16,
    grabCursor: true,
    watchOverflow: true,
    keyboard: {
      enabled: true,
      onlyInViewport: true,
    },
    navigation: {
      nextEl: ".review-next",
      prevEl: ".review-prev",
    },
    pagination: {
      el: ".review-pagination",
      type: "fraction",
    },
    a11y: {
      enabled: true,
      prevSlideMessage: "Ulasan sebelumnya",
      nextSlideMessage: "Ulasan berikutnya",
      firstSlideMessage: "Ini ulasan pertama",
      lastSlideMessage: "Ini ulasan terakhir",
    },
    breakpoints: {
      576: { slidesPerView: 2, spaceBetween: 20 },
      992: { slidesPerView: 3, spaceBetween: 24 },
    },
  });
  reviewSwiperEl.classList.add("is-ready");
}

/* ---------- 9. Destinasi populer (rating + modal detail) ---------- */

// Data tiap destinasi. Kunci (bali, rajaampat, ...) sama dengan atribut data-destinasi
// di HTML dan sama dengan kunci dataPaket, jadi tombol "Lihat Paket Wisata"
// tahu paket mana yang harus dibuka.
// Catatan: nilai rating di bawah adalah contoh untuk keperluan demo.
var dataDestinasi = {
  bali: {
    nama: "Uluwatu Temple",
    daerah: "Bali",
    lokasi: "Uluwatu, Bali",
    foto: "assets/images/bali.jpg",
    rating: 4.8,
    paket: "bali",
    deskripsi:
      "Pura megah di atas tebing curam dengan panorama laut lepas dan budaya Bali yang kental. Sore hari adalah waktu favorit pengunjung untuk menikmati matahari terbenam dari tepi tebing.",
    waktuTerbaik:
      "Musim kemarau (sekitar April sampai Oktober), dan datang di sore hari untuk menikmati sunset.",
    aktivitas: [
      "Menikmati matahari terbenam di tepi tebing",
      "Menonton pertunjukan tari Kecak",
      "Berfoto dengan panorama laut lepas",
      "Mengenal budaya dan arsitektur pura Bali",
    ],
  },
  rajaampat: {
    nama: "Raja Ampat",
    daerah: "Papua Barat Daya",
    lokasi: "Raja Ampat, Papua Barat Daya",
    foto: "assets/images/raja-ampat.jpg",
    rating: 4.9,
    paket: "rajaampat",
    deskripsi:
      "Kepulauan dengan keindahan laut dan terumbu karang yang memukau. Air jernih dan gugusan pulau karst membuatnya menjadi surga bagi pencinta alam dan penjelajah lautan.",
    waktuTerbaik:
      "Umumnya sekitar Oktober sampai April, saat laut cenderung lebih tenang.",
    aktivitas: [
      "Island hopping antar pulau",
      "Snorkeling di terumbu karang",
      "Menikmati pemandangan gugusan pulau karst",
      "Menginap di homestay warga",
    ],
  },
  bromo: {
    nama: "Bromo",
    daerah: "Jawa Timur",
    lokasi: "Gunung Bromo, Jawa Timur",
    foto: "assets/images/bromo.jpg",
    rating: 4.7,
    paket: "bromo",
    deskripsi:
      "Pegunungan dengan panorama matahari terbit yang terkenal. Lautan pasir dan kawah yang masih aktif membuat lanskapnya terasa unik dan berbeda dari tempat wisata lain.",
    waktuTerbaik:
      "Musim kemarau (sekitar Mei sampai September) saat langit cerah, dan berangkat dini hari untuk mengejar sunrise.",
    aktivitas: [
      "Menyaksikan sunrise dari Penanjakan",
      "Naik jip menyusuri lautan pasir",
      "Berjalan ke kawah Gunung Bromo",
      "Menikmati udara pegunungan yang sejuk",
    ],
  },
  labuanbajo: {
    nama: "Labuan Bajo",
    daerah: "Nusa Tenggara Timur",
    lokasi: "Labuan Bajo, Nusa Tenggara Timur",
    foto: "assets/images/labuan-bajo.jpg",
    rating: 4.8,
    paket: "labuanbajo",
    deskripsi:
      "Gerbang menuju Pulau Komodo dan gugusan pulau eksotis. Perpaduan perbukitan, laut biru, dan satwa langka menjadikannya salah satu tujuan favorit wisata bahari.",
    waktuTerbaik:
      "Musim kering (sekitar April sampai Desember) saat cuaca lebih bersahabat untuk berlayar.",
    aktivitas: [
      "Berlayar antar pulau dengan kapal",
      "Melihat komodo di Pulau Komodo",
      "Trekking ke puncak Pulau Padar",
      "Menikmati matahari terbenam dari atas kapal",
    ],
  },
};

// Membuat deretan ikon bintang dari angka rating (maksimal 5)
function buatBintang(rating) {
  var bulat = Math.round(rating * 2) / 2; // dibulatkan ke kelipatan 0.5 terdekat
  var html = "";

  for (var i = 1; i <= 5; i++) {
    if (bulat >= i) {
      html += '<i class="bi bi-star-fill" aria-hidden="true"></i>';
    } else if (bulat >= i - 0.5) {
      html += '<i class="bi bi-star-half" aria-hidden="true"></i>';
    } else {
      html += '<i class="bi bi-star" aria-hidden="true"></i>';
    }
  }
  return html;
}

// Mengubah 4.8 menjadi "4,8" (format Indonesia)
function formatRating(rating) {
  return rating.toFixed(1).replace(".", ",");
}

// Gabungan bintang + angka, dipakai di kartu dan di modal
function buatTeksRating(rating) {
  return (
    '<span class="rating-stars">' +
    buatBintang(rating) +
    "</span> <strong>" +
    formatRating(rating) +
    "</strong>"
  );
}

// Mengisi rating pada setiap kartu destinasi
var kartuDestinasi = document.getElementsByClassName("dest-card");

for (var d = 0; d < kartuDestinasi.length; d++) {
  var idKartu = kartuDestinasi[d].getAttribute("data-destinasi");
  var nilaiRating = dataDestinasi[idKartu].rating;
  var tempatRating = kartuDestinasi[d].querySelector(".dest-rating");

  tempatRating.innerHTML = buatTeksRating(nilaiRating);
  tempatRating.setAttribute("role", "img");
  tempatRating.setAttribute("aria-label", "Rating " + formatRating(nilaiRating) + " dari 5");
}

// Modal detail destinasi
var modalDestinasiEl = document.getElementById("modalDetailDestinasi");
var modalDestinasi = new bootstrap.Modal(modalDestinasiEl);
var idDestinasiAktif = ""; // destinasi yang sedang dibuka
var lihatPaketDariDestinasi = false; // penanda: setelah modal tertutup, buka detail paket

function bukaDetailDestinasi(idDestinasi) {
  var data = dataDestinasi[idDestinasi];
  idDestinasiAktif = idDestinasi;

  document.getElementById("destFoto").src = data.foto;
  document.getElementById("destFoto").alt = data.nama + " - " + data.lokasi;
  document.getElementById("destPill").textContent = data.daerah;
  document.getElementById("destRating").innerHTML = buatTeksRating(data.rating);
  document.getElementById("destJudul").textContent = data.nama;
  document.getElementById("destDeskripsi").textContent = data.deskripsi;
  document.getElementById("destWaktu").textContent = data.waktuTerbaik;
  document.getElementById("destLokasi").textContent = data.lokasi;

  // isi daftar aktivitas
  var daftar = document.getElementById("destAktivitas");
  daftar.innerHTML = "";
  for (var i = 0; i < data.aktivitas.length; i++) {
    var item = document.createElement("li");
    item.textContent = data.aktivitas[i];
    daftar.appendChild(item);
  }

  modalDestinasi.show();
}

// Klik di mana saja pada kartu (termasuk tombol Lihat Detail) -> buka modal
for (var e = 0; e < kartuDestinasi.length; e++) {
  kartuDestinasi[e].addEventListener("click", function () {
    bukaDetailDestinasi(this.getAttribute("data-destinasi"));
  });
}

// Tombol "Lihat Paket Wisata": tutup modal ini, lalu buka detail paket yang terkait
document.getElementById("destLihatPaket").addEventListener("click", function () {
  lihatPaketDariDestinasi = true;
  modalDestinasi.hide();
});

modalDestinasiEl.addEventListener("hidden.bs.modal", function () {
  if (lihatPaketDariDestinasi) {
    lihatPaketDariDestinasi = false;
    bukaDetailPaket(dataDestinasi[idDestinasiAktif].paket);
  }
});
