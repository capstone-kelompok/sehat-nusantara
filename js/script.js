/* ============================================================
   script.js - dipakai bersama oleh semua halaman.
   Setiap blok dicek dengan if (elemen) agar tidak error di halaman lain.
   Seluruh data bersifat SIMULASI dan tidak disimpan permanen.
   ============================================================ */

// ---------- Pertemuan 3: data (array of objects) ----------
const daftarPoli = [
  { kode: "UMUM", nama: "Poliklinik Umum" },
  { kode: "GIGI", nama: "Poliklinik Gigi" },
  { kode: "KIA", nama: "Poliklinik KIA" },
  { kode: "GIZI", nama: "Poliklinik Gizi" }
];

const daftarDokter = [
  { id: 1, nama: "dr. Andi Prasetyo", poli: "UMUM", spesialisasi: "Dokter Umum", hari: ["Senin", "Rabu", "Jumat"], jam: "08.00 - 12.00", maxQuota: 10, currentPatients: 0 },
  { id: 2, nama: "dr. Siti Rahmawati", poli: "UMUM", spesialisasi: "Dokter Umum", hari: ["Selasa", "Kamis", "Sabtu"], jam: "13.00 - 17.00", maxQuota: 10, currentPatients: 0 },
  { id: 3, nama: "drg. Budi Santoso", poli: "GIGI", spesialisasi: "Dokter Gigi Umum", hari: ["Senin", "Kamis"], jam: "09.00 - 13.00", maxQuota: 10, currentPatients: 0 },
  { id: 4, nama: "drg. Maya Anggraini", poli: "GIGI", spesialisasi: "Perawatan Gigi Anak", hari: ["Selasa", "Jumat"], jam: "14.00 - 18.00", maxQuota: 10, currentPatients: 0 },
  { id: 5, nama: "dr. Rina Wulandari", poli: "KIA", spesialisasi: "Kesehatan Ibu dan Kehamilan", hari: ["Senin", "Rabu", "Jumat"], jam: "08.00 - 11.00", maxQuota: 10, currentPatients: 0 },
  { id: 6, nama: "dr. Hendra Kusuma", poli: "KIA", spesialisasi: "Kesehatan Anak dan Imunisasi", hari: ["Selasa", "Kamis"], jam: "10.00 - 14.00", maxQuota: 10, currentPatients: 0 },
  { id: 7, nama: "Dewi Lestari, S.Gz", poli: "GIZI", spesialisasi: "Konsultasi Gizi Klinik", hari: ["Senin", "Selasa", "Kamis"], jam: "09.00 - 12.00", maxQuota: 10, currentPatients: 0 },
  { id: 8, nama: "Fajar Nugroho, S.Gz", poli: "GIZI", spesialisasi: "Gizi Anak dan Olahraga", hari: ["Rabu", "Sabtu"], jam: "09.00 - 13.00", maxQuota: 10, currentPatients: 0 }
];

const namaHari = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
// Penghitung nomor antrean simulasi per poliklinik (dimulai dari 6 agar nomor pertama 007)
const penghitungAntrean = { UMUM: 6, GIGI: 6, KIA: 6, GIZI: 6 };

// ---------- Pertemuan 3: fungsi-fungsi dasar ----------
function ambilNamaPoli(kode) {
  for (const poli of daftarPoli) {
    if (poli.kode === kode) return poli.nama;
  }
  return "";
}

// Fungsi sapaan sesuai waktu
function buatSapaan(jam) {
  if (jam < 11) return "Selamat pagi";
  else if (jam < 15) return "Selamat siang";
  else if (jam < 18) return "Selamat sore";
  return "Selamat malam";
}

// Fungsi menghitung usia dari tanggal lahir (memakai tanggal lokal)
function hitungUsia(tanggalLahir, hariIni) {
  let usia = hariIni.getFullYear() - tanggalLahir.getFullYear();
  const selisihBulan = hariIni.getMonth() - tanggalLahir.getMonth();
  if (selisihBulan < 0 || (selisihBulan === 0 && hariIni.getDate() < tanggalLahir.getDate())) {
    usia--; // belum ulang tahun tahun ini
  }
  return usia;
}

// Fungsi membuat nomor antrean simulasi, contoh: UMUM-007
function buatNomorAntrean(kodePoli) {
  penghitungAntrean[kodePoli]++;
  return kodePoli + "-" + String(penghitungAntrean[kodePoli]).padStart(3, "0");
}

// Mengubah objek Date menjadi teks "YYYY-MM-DD" (waktu lokal) untuk atribut min/max input date
function formatTanggalInput(tgl) {
  return tgl.getFullYear() + "-" + String(tgl.getMonth() + 1).padStart(2, "0") + "-" + String(tgl.getDate()).padStart(2, "0");
}

// Mengubah teks "YYYY-MM-DD" menjadi Date lokal (jam 00:00)
function bacaTanggal(teks) {
  const bagian = teks.split("-");
  return new Date(Number(bagian[0]), Number(bagian[1]) - 1, Number(bagian[2]));
}

function formatTanggalIndonesia(tgl) {
  return tgl.toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
}

function amankanTeks(teks) {
  return teks.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// ---------- Pertemuan 4: render data dokter ke DOM ----------
function buatKartuDokter(d) {
  let barisJadwal = "";
  for (let i = 0; i < d.hari.length; i++) {
    barisJadwal += `<tr><td>${d.hari[i]}</td><td>${d.jam} WIB</td></tr>`;
  }
  return `<div class="col-md-6 col-lg-4">
    <article class="card">
      <div class="card-body">
        <div class="d-flex align-items-center gap-3">
          <i class="bi bi-person-circle avatar" aria-hidden="true"></i>
          <div><h3 class="card-title h5 mb-1">${d.nama}</h3><span class="badge badge-poli">${ambilNamaPoli(d.poli)}</span></div>
        </div>
        <p class="card-text bidang-dokter mb-2 mt-2"><strong>Bidang:</strong> ${d.spesialisasi}</p>
        <button type="button" class="btn btn-garis btn-sm w-100" data-jadwal="${d.id}">Lihat jadwal</button>
        <div class="jadwal d-none" id="jadwal-${d.id}">
          <table class="table table-sm tabel-jadwal mb-0">
            <thead><tr><th scope="col">Hari praktik</th><th scope="col">Jam praktik</th></tr></thead>
            <tbody>${barisJadwal}</tbody>
          </table>
        </div>
      </div>
    </article>
  </div>`;
}

function tampilkanDokter(data) {
  const wadah = document.getElementById("daftarDokter");
  let html = "";
  for (let i = 0; i < data.length; i++) {
    html += buatKartuDokter(data[i]);
  }
  wadah.innerHTML = html || '<p class="text-center">Belum ada dokter pada poliklinik ini.</p>';
}

function filterDokter(kodePoli) {
  if (kodePoli === "SEMUA") return daftarDokter;
  const hasil = [];
  for (const d of daftarDokter) {
    if (d.poli === kodePoli) hasil.push(d);
  }
  return hasil;
}

// Sisa kuota dokter (maxQuota - currentPatients)
function sisaKuota(d) {
  return d.maxQuota - d.currentPatients;
}

// Dropdown dokter pada formulir mengikuti poliklinik (data diambil dari array yang sama)
function isiPilihanDokter(kodePoli) {
  const pilihan = document.getElementById("dokter");
  if (kodePoli === "") {
    pilihan.innerHTML = '<option value="">Pilih poliklinik terlebih dahulu</option>';
    return;
  }
  let html = '<option value="">-- Pilih dokter --</option>';
  for (const d of filterDokter(kodePoli)) {
    const sisa = sisaKuota(d);
    const infoKuota = sisa > 0 ? "sisa kuota " + sisa + "/" + d.maxQuota : "KUOTA PENUH";
    html += `<option value="${d.id}">${d.nama} (${d.hari.join(", ")}, ${d.jam}) - ${infoKuota}</option>`;
  }
  pilihan.innerHTML = html;
}

function isiPilihanPoli(idElemen, denganSemua) {
  let html = denganSemua ? '<option value="SEMUA">Semua poliklinik</option>' : '<option value="">-- Pilih poliklinik --</option>';
  for (const p of daftarPoli) {
    html += `<option value="${p.kode}">${p.nama}</option>`;
  }
  document.getElementById(idElemen).innerHTML = html;
}

// ---------- Bonus: mode gelap ----------
// Tema awal sudah dipasang oleh skrip kecil di <head>; bagian ini menyinkronkan tombol dan menangani klik.
const tombolTema = document.getElementById("tombolTema");
if (tombolTema) {
  const akar = document.documentElement;

  function terapkanTema(tema) {
    const gelap = tema === "dark";
    akar.setAttribute("data-bs-theme", tema);
    tombolTema.setAttribute("aria-pressed", String(gelap));
    tombolTema.querySelector("i").className = gelap ? "bi bi-sun-fill" : "bi bi-moon-stars-fill";
  }

  terapkanTema(akar.getAttribute("data-bs-theme") === "dark" ? "dark" : "light");

  // Event click: pilihan tema disimpan agar tetap sama di halaman lain
  tombolTema.addEventListener("click", function () {
    const temaBaru = akar.getAttribute("data-bs-theme") === "dark" ? "light" : "dark";
    terapkanTema(temaBaru);
    try { localStorage.setItem("tema", temaBaru); } catch (e) { /* penyimpanan diblokir: tema berlaku sementara */ }
  });
}

// ---------- Beranda ----------
const elemenSapaan = document.getElementById("sapaan");
if (elemenSapaan) {
  elemenSapaan.textContent = buatSapaan(new Date().getHours()) + "! Selamat datang di Klinik Sehat Nusantara.";
}

const elemenHariIni = document.getElementById("dokterHariIni");
if (elemenHariIni) {
  const hariIni = namaHari[new Date().getDay()];
  let html = "";
  for (const d of daftarDokter) {
    if (d.hari.includes(hariIni)) {
      html += `<li class="list-group-item d-flex justify-content-between flex-wrap"><span><strong>${d.nama}</strong> - ${ambilNamaPoli(d.poli)}</span><span>${d.jam} WIB</span></li>`;
    }
  }
  document.getElementById("labelHari").textContent = hariIni;
  elemenHariIni.innerHTML = html || '<li class="list-group-item">Tidak ada jadwal praktik hari ini.</li>';
}

// ---------- Halaman Dokter ----------
if (document.getElementById("daftarDokter")) {
  isiPilihanPoli("filterPoli", true);
  tampilkanDokter(daftarDokter);

  // Event change: filter dokter
  document.getElementById("filterPoli").addEventListener("change", function () {
    tampilkanDokter(filterDokter(this.value));
  });

  // Event click: tampil/sembunyikan jadwal (event delegation pada wadah kartu)
  document.getElementById("daftarDokter").addEventListener("click", function (e) {
    const tombol = e.target.closest("[data-jadwal]");
    if (!tombol) return;
    const kotak = document.getElementById("jadwal-" + tombol.dataset.jadwal);
    kotak.classList.toggle("d-none");
    tombol.textContent = kotak.classList.contains("d-none") ? "Lihat jadwal" : "Sembunyikan jadwal";
  });
}

// ---------- Halaman Pendaftaran (Pertemuan 8: validasi) ----------
const formDaftar = document.getElementById("formPendaftaran");
if (formDaftar) {
  const $ = (id) => document.getElementById(id);
  const hariIni = new Date();
  hariIni.setHours(0, 0, 0, 0);
  const batasKunjungan = new Date(hariIni);
  batasKunjungan.setDate(batasKunjungan.getDate() + 14);

  $("tglLahir").max = formatTanggalInput(hariIni);
  const batasLahir = new Date(hariIni);
  batasLahir.setFullYear(batasLahir.getFullYear() - 120);   // paling lama 120 tahun yang lalu
  $("tglLahir").min = formatTanggalInput(batasLahir);
  $("tglKunjungan").min = formatTanggalInput(hariIni);
  $("tglKunjungan").max = formatTanggalInput(batasKunjungan);
  isiPilihanPoli("poli", false);
  isiPilihanDokter("");

  // Pilih poli otomatis jika datang dari tombol "Daftar" (pendaftaran.html?poli=GIGI)
  const poliDariTautan = new URLSearchParams(window.location.search).get("poli");
  if (poliDariTautan && ambilNamaPoli(poliDariTautan) !== "") {
    $("poli").value = poliDariTautan;
    isiPilihanDokter(poliDariTautan);
  }

  // Aturan validasi: tiap fungsi mengembalikan pesan error ("" jika valid)
  function cekNama() {
    const v = $("nama").value.trim();
    if (v === "") return "Nama lengkap wajib diisi.";
    if (!/^[A-Za-z\s]+$/.test(v)) return "Nama hanya boleh berisi huruf dan spasi.";
    if (v.length < 3) return "Nama minimal 3 karakter.";
    return "";
  }
  function cekNik() {
    const v = $("nik").value.trim();
    if (v === "") return "NIK wajib diisi.";
    if (!/^\d+$/.test(v)) return "NIK hanya boleh berisi angka (tanpa huruf, spasi, atau simbol).";
    if (!/^\d{16}$/.test(v)) return "NIK harus 16 digit (saat ini " + v.length + " digit).";
    return "";
  }
  function cekTglLahir() {
    const v = $("tglLahir").value;
    if (v === "") return "Tanggal lahir wajib diisi.";
    if (bacaTanggal(v) > hariIni) return "Tanggal lahir tidak boleh di masa depan.";
    if (bacaTanggal(v) < batasLahir) return "Tanggal lahir tidak valid (maksimal 120 tahun yang lalu).";
    return "";
  }
  function cekJenisKelamin() {
    return document.querySelector('input[name="jk"]:checked') ? "" : "Pilih salah satu jenis kelamin.";
  }
  function cekHp() {
    const v = $("hp").value.trim();
    if (v === "") return "Nomor HP wajib diisi.";
    if (!/^\d+$/.test(v)) return "Nomor HP hanya boleh berisi angka.";
    if (!/^(08|62)/.test(v)) return "Nomor HP harus diawali 08 atau 62.";
    if (v.length < 10 || v.length > 14) return "Nomor HP harus 10-14 digit (saat ini " + v.length + " digit).";
    return "";
  }
  function cekEmail() {
    const v = $("email").value.trim();
    if (v === "") return ""; // opsional
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : "Format email tidak benar, contoh: nama@email.com.";
  }
  function cekPoli() {
    return $("poli").value === "" ? "Pilih poliklinik tujuan." : "";
  }
  function cekDokter() {
    if ($("dokter").value === "") return "Pilih dokter sesuai poliklinik.";
    const d = daftarDokter.find((x) => x.id === Number($("dokter").value));
    if (d && d.currentPatients >= d.maxQuota) return "Kuota " + d.nama + " sudah penuh (" + d.maxQuota + "/" + d.maxQuota + "). Pilih dokter lain.";
    return "";
  }
  function cekTglKunjungan() {
    const v = $("tglKunjungan").value;
    if (v === "") return "Tanggal kunjungan wajib diisi.";
    const tgl = bacaTanggal(v);
    if (tgl < hariIni) return "Tanggal kunjungan tidak boleh sebelum hari ini.";
    if (tgl > batasKunjungan) return "Tanggal kunjungan maksimal 14 hari dari hari ini.";
    // Hari kunjungan harus termasuk hari praktik dokter yang dipilih (jika dokter sudah dipilih)
    const dokterDipilih = daftarDokter.find((x) => x.id === Number($("dokter").value));
    const hariKunjungan = namaHari[tgl.getDay()];
    if (dokterDipilih && !dokterDipilih.hari.includes(hariKunjungan)) {
      return dokterDipilih.nama + " tidak praktik pada hari " + hariKunjungan + ". Hari praktik: " + dokterDipilih.hari.join(", ") + ".";
    }
    return "";
  }
  function cekKeluhan() {
    const panjang = $("keluhan").value.trim().length;
    if (panjang === 0) return "Keluhan wajib diisi.";
    if (panjang < 10) return "Keluhan minimal 10 karakter (saat ini " + panjang + ").";
    if (panjang > 200) return "Keluhan maksimal 200 karakter (saat ini " + panjang + ").";
    return "";
  }
  function cekSetuju() {
    return $("setuju").checked ? "" : "Anda harus menyetujui penggunaan data untuk melanjutkan.";
  }

  const daftarKolom = [
    { id: "nama", cek: cekNama }, { id: "nik", cek: cekNik }, { id: "tglLahir", cek: cekTglLahir },
    { id: "jk", cek: cekJenisKelamin }, { id: "hp", cek: cekHp }, { id: "email", cek: cekEmail },
    { id: "poli", cek: cekPoli }, { id: "dokter", cek: cekDokter }, { id: "tglKunjungan", cek: cekTglKunjungan },
    { id: "keluhan", cek: cekKeluhan }, { id: "setuju", cek: cekSetuju }
  ];

  // Aksesibilitas: hubungkan tiap kolom dengan pesan error-nya agar dibacakan pembaca layar
  for (const kolom of daftarKolom) {
    const input = $(kolom.id);
    if (!input) continue;   // kelompok radio "jk" tidak punya satu elemen ber-id ini
    input.setAttribute("aria-describedby", ((input.getAttribute("aria-describedby") || "") + " err-" + kolom.id).trim());
  }

  // Menampilkan/menghapus pesan error di bawah kolom; mengembalikan true jika valid
  function validasiKolom(kolom) {
    const pesan = kolom.cek();
    $("err-" + kolom.id).textContent = pesan;
    const input = $(kolom.id);
    if (input) {
      input.classList.toggle("is-invalid", pesan !== "");
      input.setAttribute("aria-invalid", String(pesan !== ""));
    }
    return pesan === "";
  }

  // Kuota: nonaktifkan tombol kirim jika dokter terpilih sudah penuh
  function perbaruiTombolKirim() {
    const d = daftarDokter.find((x) => x.id === Number($("dokter").value));
    $("tombolKirim").disabled = d !== undefined && d.currentPatients >= d.maxQuota;
  }

  // Event change: validasi tiap kolom setelah diisi
  for (const kolom of daftarKolom) {
    const target = kolom.id === "jk" ? document.querySelectorAll('input[name="jk"]') : [$(kolom.id)];
    for (const t of target) {
      t.addEventListener("change", function () { validasiKolom(kolom); });

      // TAMBAHAN: cek kolom kosong saat kehilangan fokus (blur)
      if (kolom.id !== "jk" && kolom.id !== "setuju") {
        t.addEventListener("blur", function () { validasiKolom(kolom); });
      }
    }
  }

  // Event input: validasi NIK real-time (hanya angka, maks. 16, warna border)
  $("nik").addEventListener("input", function () {
    this.value = this.value.replace(/\D/g, "").slice(0, 16); // buang non-angka, batasi 16
    const panjang = this.value.length;

    this.classList.remove("is-invalid", "is-valid");
    this.setAttribute("aria-invalid", String(panjang > 0 && panjang < 16));
    if (panjang === 0) {
      $("err-nik").textContent = "";                  // kosong: tampilan normal
    } else if (panjang < 16) {
      this.classList.add("is-invalid");               // merah
      $("err-nik").textContent = "NIK harus 16 digit (saat ini " + panjang + " digit).";
    } else {
      this.classList.add("is-valid");                 // hijau
      $("err-nik").textContent = "";
    }
  });

  // Event change: poliklinik -> dokter berubah otomatis
  $("poli").addEventListener("change", function () {
    isiPilihanDokter(this.value);
    $("err-dokter").textContent = "";                 // TAMBAHAN: hapus pesan kuota lama
    $("dokter").classList.remove("is-invalid");       // TAMBAHAN
    perbaruiTombolKirim();                            // TAMBAHAN: dokter di-reset, tombol aktif lagi
  });

  // TAMBAHAN: pilih dokter -> cek kuota, atur tombol kirim
  $("dokter").addEventListener("change", function () {
    perbaruiTombolKirim();
    // Hari praktik bergantung pada dokter: periksa ulang tanggal kunjungan jika sudah diisi
    if ($("tglKunjungan").value !== "") validasiKolom(daftarKolom.find((k) => k.id === "tglKunjungan"));
  });

  // Event change: usia dihitung otomatis
  $("tglLahir").addEventListener("change", function () {
    if (this.value !== "" && bacaTanggal(this.value) <= hariIni) {
      $("usia").textContent = "Usia: " + hitungUsia(bacaTanggal(this.value), new Date()) + " tahun";
    } else {
      $("usia").textContent = "";
    }
  });

  // Event input: penghitung karakter keluhan secara langsung
  $("keluhan").addEventListener("input", function () {
    const panjang = this.value.length;
    $("hitungKeluhan").textContent = panjang + " / 200 karakter";
    $("hitungKeluhan").classList.toggle("melebihi", panjang > 200);
  });

  // Event submit: validasi seluruh kolom, tampilkan modal jika valid
  formDaftar.addEventListener("submit", function (e) {
    e.preventDefault();
    let semuaValid = true;
    let kolomPertamaSalah = null;
    for (const kolom of daftarKolom) {
      if (!validasiKolom(kolom)) {
        semuaValid = false;
        if (!kolomPertamaSalah) kolomPertamaSalah = kolom.id;
      }
    }
    if (!semuaValid) {
      const fokus = kolomPertamaSalah === "jk" ? document.querySelector('input[name="jk"]') : $(kolomPertamaSalah);
      fokus.focus();
      return;
    }
    tampilkanRingkasan();
  });

  function tampilkanRingkasan() {
    const dokter = daftarDokter.find((d) => d.id === Number($("dokter").value));
    const lahir = bacaTanggal($("tglLahir").value);
    const email = $("email").value.trim();
    const baris = [
      ["Nama pasien", $("nama").value.trim()],
      ["NIK", $("nik").value.trim()],
      ["Tanggal lahir & usia", formatTanggalIndonesia(lahir) + " (" + hitungUsia(lahir, new Date()) + " tahun)"],
      ["Jenis kelamin", document.querySelector('input[name="jk"]:checked').value],
      ["Nomor HP", $("hp").value.trim()],
      ["Poliklinik", ambilNamaPoli($("poli").value)],
      ["Dokter", dokter.nama],
      ["Tanggal kunjungan", formatTanggalIndonesia(bacaTanggal($("tglKunjungan").value))],
      ["Keluhan", $("keluhan").value.trim()]
    ];
    if (email !== "") baris.splice(5, 0, ["Email", email]);

    let html = "";
    for (const [label, nilai] of baris) {
      html += `<tr><th scope="row" class="w-40">${label}</th><td>${amankanTeks(nilai)}</td></tr>`;
    }
    $("isiRingkasan").innerHTML = html;
    const nomor = buatNomorAntrean($("poli").value);
    $("nomorAntrean").textContent = nomor;
    dokter.currentPatients++;   // kuota dokter berkurang 1

    // Bootstrap dimuat dari CDN. Jika gagal dimuat (mis. tanpa internet), ringkasan tetap sampai ke pengguna lewat alert.
    if (typeof bootstrap === "undefined") {
      let teks = "Pendaftaran berhasil.\nNomor antrean: " + nomor + "\n";
      for (const [label, nilai] of baris) {
        teks += "\n" + label + ": " + nilai;
      }
      alert(teks);
      resetFormulir();
      return;
    }
    bootstrap.Modal.getOrCreateInstance($("modalRingkasan")).show();
  }

  // Mengosongkan formulir ke keadaan awal
  function resetFormulir() {
    formDaftar.reset();
    formDaftar.querySelectorAll("[aria-invalid]").forEach((el) => el.removeAttribute("aria-invalid"));
    isiPilihanDokter("");
    $("usia").textContent = "";
    $("hitungKeluhan").textContent = "0 / 200 karakter";
    $("nik").classList.remove("is-invalid", "is-valid");   // <-- tambahan
    $("err-nik").textContent = "";                         // <-- tambahan
    $("tombolKirim").disabled = false;   // aktifkan lagi setelah form dikosongkan
    $("err-dokter").textContent = "";
  }

  // Event click: cetak ringkasan (aturan @media print di style.css hanya mencetak isi modal)
  $("tombolCetak").addEventListener("click", function () {
    window.print();
  });

  // Setelah modal ditutup, formulir dikosongkan kembali
  $("modalRingkasan").addEventListener("hidden.bs.modal", resetFormulir);
}

// ===== Halaman: Layanan (PIC: Divia) =====
const wadahLayanan = document.getElementById("daftarLayanan");
if (wadahLayanan) {
  const dataUnitLayanan = [
    {
      anchorId: "poli-umum",
      id: "loc-poli-umum-001",
      kodeUnit: "POLI-UMUM-01",
      kodePoli: "UMUM",
      nama: "Poliklinik Umum",
      ikon: "bi-heart-pulse",
      kategori: "Kuratif Dasar",
      deskripsi: "Pemeriksaan keluhan kesehatan sehari-hari untuk semua usia.",
      lokasiRingkas: "Gedung Utama, Lantai 1 — Ruang 101",
      jamRingkas: "Senin - Sabtu, 08.00 - 18.00 WIB",
      layanan: [
        "Pemeriksaan kesehatan umum",
        "Penanganan demam, batuk, dan flu",
        "Surat keterangan sehat"
      ],
      prosedur: [
        "Siapkan identitas KTP/NIK 16 digit saat pendaftaran.",
        "Datang 15 menit sebelum jadwal pemeriksaan.",
        "Cocok sebagai pintu pertama jika belum yakin memilih poli."
      ]
    },
    {
      anchorId: "poli-gigi",
      id: "loc-poli-gigi-002",
      kodeUnit: "POLI-GIGI-02",
      kodePoli: "GIGI",
      nama: "Poliklinik Gigi",
      ikon: "bi-emoji-smile",
      kategori: "Gigi & Mulut",
      deskripsi: "Perawatan kesehatan gigi dan mulut untuk anak hingga dewasa.",
      lokasiRingkas: "Gedung Utama, Lantai 1 — Ruang 102",
      jamRingkas: "Senin - Jumat, 09.00 - 18.00 WIB",
      layanan: [
        "Pemeriksaan dan pembersihan karang gigi",
        "Tambal gigi",
        "Konsultasi gigi anak"
      ],
      prosedur: [
        "Lakukan pendaftaran dengan memilih Poli Gigi.",
        "Informasikan riwayat alergi obat bila ada.",
        "Disarankan pemeriksaan gigi rutin setiap 6 bulan."
      ]
    },
    {
      anchorId: "poli-kia",
      id: "loc-poli-kia-003",
      kodeUnit: "POLI-KIA-03",
      kodePoli: "KIA",
      nama: "Poliklinik KIA",
      ikon: "bi-people",
      kategori: "Ibu & Anak",
      deskripsi: "Pelayanan kesehatan ibu hamil, ibu menyusui, bayi, dan anak.",
      lokasiRingkas: "Gedung Utama, Lantai 2 — Ruang 201",
      jamRingkas: "Senin - Jumat, 08.00 - 14.00 WIB",
      layanan: [
        "Pemeriksaan kehamilan",
        "Imunisasi dasar anak",
        "Pemantauan tumbuh kembang"
      ],
      prosedur: [
        "Bawa Buku KIA jika sudah memilikinya.",
        "Catat riwayat imunisasi atau kontrol sebelumnya.",
        "Pastikan anak dalam kondisi sehat sebelum jadwal imunisasi."
      ]
    },
    {
      anchorId: "poli-gizi",
      id: "loc-poli-gizi-004",
      kodeUnit: "POLI-GIZI-04",
      kodePoli: "GIZI",
      nama: "Poliklinik Gizi",
      ikon: "bi-egg-fried",
      kategori: "Gizi Klinik",
      deskripsi: "Konsultasi pola makan dan status gizi sesuai kebutuhan Anda.",
      lokasiRingkas: "Gedung Utama, Lantai 2 — Ruang 202",
      jamRingkas: "Senin - Kamis, 09.00 - 13.00 WIB",
      layanan: [
        "Konsultasi gizi dan diet",
        "Penilaian status gizi",
        "Edukasi gizi anak"
      ],
      prosedur: [
        "Catat makanan yang dikonsumsi 2-3 hari sebelum konsultasi.",
        "Bawa hasil pemeriksaan laboratorium terbaru jika ada."
      ]
    }
  ];

  const inputCari = document.getElementById("cariLayanan");
  const selectKategori = document.getElementById("filterKategori");
  const infoHasil = document.getElementById("infoHasilLayanan");
  const emptyState = document.getElementById("emptyStateLayanan");
  const tombolReset = document.getElementById("resetFilterLayanan");
  const tombolResetEmpty = document.getElementById("resetDariEmpty");
  const formFilter = document.getElementById("formFilterLayanan");
  const modalEl = document.getElementById("modalDetailLokasi");

  function amankanHtmlLayanan(teks) {
    return String(teks)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function buatKartuLayanan(item) {
    return `
      <div class="col-md-6">
        <article class="card" id="${amankanHtmlLayanan(item.anchorId)}">
          <div class="card-body d-flex flex-column p-4">
            <div class="d-flex align-items-center gap-3 mb-2">
              <div class="ikon-poli flex-shrink-0"><i class="bi ${amankanHtmlLayanan(item.ikon)}" aria-hidden="true"></i></div>
              <div>
                <h2 class="card-title h4 mb-1">${amankanHtmlLayanan(item.nama)}</h2>
                <span class="kode-simulasi">${amankanHtmlLayanan(item.kodeUnit)}</span>
              </div>
            </div>
            <div class="mb-2"><span class="badge badge-poli">${amankanHtmlLayanan(item.kategori)}</span></div>
            <p class="card-text">${amankanHtmlLayanan(item.deskripsi)}</p>
            <ul class="list-unstyled meta-lokasi mb-3">
              <li><i class="bi bi-geo-alt" aria-hidden="true"></i><span>${amankanHtmlLayanan(item.lokasiRingkas)}</span></li>
              <li><i class="bi bi-clock" aria-hidden="true"></i><span>${amankanHtmlLayanan(item.jamRingkas)}</span></li>
            </ul>
            <div class="baris-tombol mt-auto">
              <a href="pendaftaran.html?poli=${encodeURIComponent(item.kodePoli)}" class="btn btn-aksen flex-grow-1">Daftar</a>
              <button type="button" class="btn btn-garis" data-detail-lokasi="${amankanHtmlLayanan(item.id)}">Detail</button>
              <a href="antrean.html" class="btn btn-antrean w-100" data-cek-antrean="${amankanHtmlLayanan(item.kodePoli)}"><i class="bi bi-hourglass-split" aria-hidden="true"></i><span>Cek Antrean</span></a>
            </div>
          </div>
        </article>
      </div>`;
  }

  function terapkanFilterLayanan() {
    if (!inputCari || !selectKategori || !infoHasil || !emptyState) return;
    const kata = inputCari.value.trim().toLowerCase();
    const kategori = selectKategori.value;

    const hasil = dataUnitLayanan.filter((item) => {
      const cocokKategori = kategori === "SEMUA" || item.kategori === kategori;
      const gabunganTeks = [
        item.nama,
        item.kodeUnit,
        item.deskripsi,
        item.kategori,
        item.lokasiRingkas,
        item.jamRingkas,
        item.layanan.join(" ")
      ].join(" ").toLowerCase();
      const cocokKata = kata === "" || gabunganTeks.includes(kata);
      return cocokKategori && cocokKata;
    });

    infoHasil.textContent = "Menampilkan " + hasil.length + " dari " + dataUnitLayanan.length + " unit layanan.";

    if (hasil.length === 0) {
      wadahLayanan.innerHTML = "";
      wadahLayanan.classList.add("d-none");
      emptyState.classList.remove("d-none");
    } else {
      emptyState.classList.add("d-none");
      wadahLayanan.classList.remove("d-none");
      wadahLayanan.innerHTML = hasil.map(buatKartuLayanan).join("");
    }
  }

  function resetFilterLayanan() {
    if (!inputCari || !selectKategori) return;
    inputCari.value = "";
    selectKategori.value = "SEMUA";
    terapkanFilterLayanan();
    inputCari.focus();
  }

  function bukaModalDetailLayanan(idLokasi) {
    const item = dataUnitLayanan.find((p) => p.id === idLokasi);
    if (!item || !modalEl) return;

    const elJudul = document.getElementById("modalDetailLokasiLabel");
    const elKode = document.getElementById("detailKode");
    const elDeskripsi = document.getElementById("detailDeskripsi");
    const elJenis = document.getElementById("detailJenisLayanan");
    const elProsedur = document.getElementById("detailProsedur");
    const elDaftar = document.getElementById("detailTautanDaftar");
    const elAntrean = document.getElementById("detailTautanAntrean");

    if (elJudul) elJudul.textContent = item.nama;
    if (elKode) elKode.textContent = item.kodeUnit;
    if (elDeskripsi) elDeskripsi.textContent = item.deskripsi;
    if (elJenis) elJenis.innerHTML = item.layanan.map((l) => "<li>" + amankanHtmlLayanan(l) + "</li>").join("");
    if (elProsedur) elProsedur.innerHTML = item.prosedur.map((p) => "<li>" + amankanHtmlLayanan(p) + "</li>").join("");
    if (elDaftar) elDaftar.href = "pendaftaran.html?poli=" + encodeURIComponent(item.kodePoli);
    if (elAntrean) {
      elAntrean.href = "antrean.html";
      elAntrean.dataset.cekAntrean = item.kodePoli;
    }

    if (typeof bootstrap !== "undefined") {
      bootstrap.Modal.getOrCreateInstance(modalEl).show();
    }
  }

  if (inputCari) inputCari.addEventListener("input", terapkanFilterLayanan);
  if (selectKategori) selectKategori.addEventListener("change", terapkanFilterLayanan);
  if (tombolReset) tombolReset.addEventListener("click", resetFilterLayanan);
  if (tombolResetEmpty) tombolResetEmpty.addEventListener("click", resetFilterLayanan);

  if (formFilter) {
    formFilter.addEventListener("submit", function (e) {
      e.preventDefault();
      terapkanFilterLayanan();
    });
  }

  wadahLayanan.addEventListener("click", function (e) {
    const tombol = e.target.closest("[data-detail-lokasi]");
    if (!tombol) return;
    bukaModalDetailLayanan(tombol.dataset.detailLokasi);
  });
}
// ===== Akhir Halaman: Layanan =====

// ===== Halaman: Dokter / Direktori Tenaga Medis (PIC: Afif) =====
(function () {
  const wadahDirektori = document.getElementById("direktoriTenagaMedis");
  if (!wadahDirektori) return;

  const inputCari = document.getElementById("cariTenagaMedis");
  const selectPoli = document.getElementById("filterPoli");
  const selectStatus = document.getElementById("filterStatus");
  const tombolReset = document.getElementById("resetFilter");
  const infoHasil = document.getElementById("infoJumlahHasil");

  const elStatTotal = document.getElementById("statTotalTenaga");
  const elStatAktif = document.getElementById("statTenagaAktif");
  const elStatPoli = document.getElementById("statTotalPoli");
  const elStatJadwal = document.getElementById("statTotalJadwal");

  const modalEl = document.getElementById("modalDetailTenagaMedis");
  const judulModalEl = document.getElementById("judulModalDetail");
  const subjudulModalEl = document.getElementById("subjudulModalDetail");
  const tbodyIdentitas = document.getElementById("detailIdentitas");
  const tbodyProfesional = document.getElementById("detailProfesional");
  const tbodyPenempatan = document.getElementById("detailPenempatan");
  const tbodyJadwal = document.getElementById("detailJadwal");
  const btnDaftarModal = document.getElementById("btnDaftarDariModal");

  const ORGANISASI_KLINIK = "Klinik Pratama Sehat Nusantara";
  const PLACEHOLDER_KOSONG = "Belum tersedia";

  // Metadata tambahan dummy per ID tenaga medis (tidak mengubah struktur daftarDokter global)
  const profilTambahanMap = {
    1: {
      profesi: "Dokter Umum",
      gelar: "dr.",
      prefix: ["dr."],
      namaTanpaGelar: "Andi Prasetyo",
      gender: "male",
      tanggalLahir: "14-05-1988",
      nik: "9901011405880001",
      ihsNumber: "IHS-NKS-0001",
      kualifikasi: "Dokter Umum (dr.)",
      kualifikasiPendidikan: "Profesi Dokter, Universitas Airlangga (2013)",
      active: true,
      unitLokasi: "Ruang Poli Umum 1"
    },
    2: {
      profesi: "Dokter Umum",
      gelar: "dr.",
      prefix: ["dr."],
      namaTanpaGelar: "Siti Rahmawati",
      gender: "female",
      tanggalLahir: "22-11-1990",
      nik: "9901012211900002",
      ihsNumber: "IHS-NKS-0002",
      kualifikasi: "Dokter Umum (dr.)",
      kualifikasiPendidikan: "Profesi Dokter, Universitas Brawijaya (2015)",
      active: true,
      unitLokasi: "Ruang Poli Umum 2"
    },
    3: {
      profesi: "Dokter Gigi",
      gelar: "drg.",
      prefix: ["drg."],
      namaTanpaGelar: "Budi Santoso",
      gender: "male",
      tanggalLahir: "08-03-1985",
      nik: "9901010803850003",
      ihsNumber: "IHS-NKS-0003",
      kualifikasi: "Dokter Gigi (drg.)",
      kualifikasiPendidikan: "Profesi Dokter Gigi, Universitas Gadjah Mada (2010)",
      active: true,
      unitLokasi: "Ruang Poli Gigi 1"
    },
    4: {
      profesi: "Dokter Gigi",
      gelar: "drg.",
      prefix: ["drg."],
      namaTanpaGelar: "Maya Anggraini",
      gender: "female",
      tanggalLahir: "19-07-1992",
      nik: "9901011907920004",
      ihsNumber: "IHS-NKS-0004",
      kualifikasi: "Dokter Gigi (drg.)",
      kualifikasiPendidikan: "Profesi Dokter Gigi, Universitas Padjadjaran (2017)",
      active: true,
      unitLokasi: "Ruang Poli Gigi 2"
    },
    5: {
      profesi: "Dokter Umum",
      gelar: "dr.",
      prefix: ["dr."],
      namaTanpaGelar: "Rina Wulandari",
      gender: "female",
      tanggalLahir: "03-09-1987",
      nik: "9901010309870005",
      ihsNumber: "IHS-NKS-0005",
      kualifikasi: "Dokter Umum (dr.)",
      kualifikasiPendidikan: "Profesi Dokter, Universitas Diponegoro (2012)",
      active: true,
      unitLokasi: "Ruang Poli KIA 1"
    },
    6: {
      profesi: "Dokter Umum",
      gelar: "dr.",
      prefix: ["dr."],
      namaTanpaGelar: "Hendra Kusuma",
      gender: "male",
      tanggalLahir: "27-01-1984",
      nik: "9901012701840006",
      ihsNumber: "IHS-NKS-0006",
      kualifikasi: "Dokter Umum (dr.)",
      kualifikasiPendidikan: "Profesi Dokter, Universitas Sebelas Maret (2009)",
      active: true,
      unitLokasi: "Ruang Poli KIA 2"
    },
    7: {
      profesi: "Ahli Gizi (Nutrisionis)",
      gelar: "S.Gz",
      suffix: ["S.Gz"],
      namaTanpaGelar: "Dewi Lestari",
      gender: "female",
      tanggalLahir: "11-06-1994",
      nik: "9901011106940007",
      ihsNumber: "IHS-NKS-0007",
      kualifikasi: "Ahli Gizi / Nutrisionis (S.Gz)",
      kualifikasiPendidikan: "Sarjana Gizi (S.Gz), Institut Pertanian Bogor (2016)",
      active: true,
      unitLokasi: "Ruang Konsultasi Gizi"
    },
    8: {
      profesi: "Ahli Gizi (Nutrisionis)",
      gelar: "S.Gz",
      suffix: ["S.Gz"],
      namaTanpaGelar: "Fajar Nugroho",
      gender: "male",
      tanggalLahir: "29-10-1993",
      nik: "9901012910930008",
      ihsNumber: "IHS-NKS-0008",
      kualifikasi: "Ahli Gizi / Nutrisionis (S.Gz)",
      kualifikasiPendidikan: "Sarjana Gizi (S.Gz), Universitas Negeri Malang (2016)",
      active: true,
      unitLokasi: "Ruang Konsultasi Gizi"
    }
  };

  function gabungProfilTenaga(d) {
    const ekstra = profilTambahanMap[d.id] || {};
    return {
      id: d.id,
      nama: d.nama || PLACEHOLDER_KOSONG,
      profesi: ekstra.profesi || "Tenaga Kesehatan",
      kualifikasi: ekstra.kualifikasi || PLACEHOLDER_KOSONG,
      kualifikasiPendidikan: ekstra.kualifikasiPendidikan || PLACEHOLDER_KOSONG,
      gelar: ekstra.gelar || "-",
      gender: ekstra.gender || "",
      tanggalLahir: ekstra.tanggalLahir || PLACEHOLDER_KOSONG,
      nik: ekstra.nik || PLACEHOLDER_KOSONG,
      ihsNumber: ekstra.ihsNumber || PLACEHOLDER_KOSONG,
      active: typeof ekstra.active === "boolean" ? ekstra.active : true,
      poli: d.poli || "",
      spesialisasi: d.spesialisasi || PLACEHOLDER_KOSONG,
      unitLokasi: ekstra.unitLokasi || "",
      hari: Array.isArray(d.hari) ? d.hari : [],
      jam: d.jam || "",
      maxQuota: typeof d.maxQuota === "number" ? d.maxQuota : 0,
      currentPatients: typeof d.currentPatients === "number" ? d.currentPatients : 0
    };
  }

  const dataTenagaMedis = daftarDokter.map(gabungProfilTenaga);

  function buatInisial(nama) {
    const bersih = nama.replace(/^(drg\.|dr\.)\s*/i, "").replace(/,\s*.*$/, "").trim();
    const kata = bersih.split(/\s+/).filter(Boolean);
    if (kata.length === 0) return "TM";
    if (kata.length === 1) return kata[0].slice(0, 2).toUpperCase();
    return (kata[0][0] + kata[kata.length - 1][0]).toUpperCase();
  }

  function formatGenderIndonesia(gender) {
    if (gender === "male") return "Laki-laki";
    if (gender === "female") return "Perempuan";
    return PLACEHOLDER_KOSONG;
  }

  function parseRentangJam(jamTeks) {
    const cocok = String(jamTeks || "").match(/(\d{2})[.:](\d{2})\s*-\s*(\d{2})[.:](\d{2})/);
    if (!cocok) return null;
    return {
      mulaiLabel: cocok[1] + "." + cocok[2] + " WIB",
      selesaiLabel: cocok[3] + "." + cocok[4] + " WIB"
    };
  }

  function perbaruiRingkasan() {
    const total = dataTenagaMedis.length;
    const aktif = dataTenagaMedis.filter((t) => t.active).length;
    const totalJadwal = dataTenagaMedis.reduce((acc, t) => acc + t.hari.length, 0);

    if (elStatTotal) elStatTotal.textContent = String(total);
    if (elStatAktif) elStatAktif.textContent = String(aktif);
    if (elStatPoli) elStatPoli.textContent = String(daftarPoli.length);
    if (elStatJadwal) elStatJadwal.textContent = String(totalJadwal);
  }

  function buatElemen(tag, className, teks) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (teks !== undefined) el.textContent = teks;
    return el;
  }

  function buatKartuTenagaMedis(t) {
    const col = buatElemen("div", "col-md-6 col-lg-4");
    const card = buatElemen("article", "card kartu-tenaga-medis h-100");
    const body = buatElemen("div", "card-body d-flex flex-column");

    // Header kartu: avatar inisial + nama + badge poli & status
    const header = buatElemen("div", "d-flex align-items-start gap-3 mb-3");
    const avatar = buatElemen("div", "avatar-inisial", buatInisial(t.nama));
    avatar.setAttribute("aria-hidden", "true");

    const infoUtama = buatElemen("div", "flex-grow-1 min-w-0");
    const judul = buatElemen("h2", "card-title h5 mb-1", t.nama);
    const profesiEl = buatElemen("p", "small text-body-secondary mb-2", t.profesi);

    const barisBadge = buatElemen("div", "d-flex flex-wrap gap-1");
    const badgePoli = buatElemen("span", "badge badge-poli", ambilNamaPoli(t.poli) || t.poli);
    const badgeStatus = buatElemen("span", t.active ? "badge badge-status-aktif" : "badge badge-status-nonaktif");
    const ikonStatus = buatElemen("i", t.active ? "bi bi-check-circle-fill me-1" : "bi bi-x-circle-fill me-1");
    ikonStatus.setAttribute("aria-hidden", "true");
    badgeStatus.appendChild(ikonStatus);
    badgeStatus.appendChild(document.createTextNode(t.active ? "Aktif" : "Tidak aktif"));

    barisBadge.appendChild(badgePoli);
    barisBadge.appendChild(badgeStatus);
    infoUtama.appendChild(judul);
    infoUtama.appendChild(profesiEl);
    infoUtama.appendChild(barisBadge);

    header.appendChild(avatar);
    header.appendChild(infoUtama);

    // Spesialisasi
    const spesEl = buatElemen("p", "card-text bidang-dokter mb-2");
    const spesLabel = buatElemen("strong", "", "Spesialisasi: ");
    spesEl.appendChild(spesLabel);
    spesEl.appendChild(document.createTextNode(t.spesialisasi));

    // Ringkasan jadwal & kuota
    const jadwalBox = buatElemen("div", "info-jadwal-kartu mb-3");
    const barisHari = buatElemen("div", "mb-1");
    const ikonCal = buatElemen("i", "bi bi-calendar3 me-1");
    ikonCal.setAttribute("aria-hidden", "true");
    barisHari.appendChild(ikonCal);
    barisHari.appendChild(document.createTextNode(t.hari.length > 0 ? t.hari.join(", ") : PLACEHOLDER_KOSONG));

    const barisJam = buatElemen("div", "d-flex justify-content-between flex-wrap gap-1");
    const spanJam = buatElemen("span", "");
    const ikonJam = buatElemen("i", "bi bi-clock me-1");
    ikonJam.setAttribute("aria-hidden", "true");
    spanJam.appendChild(ikonJam);
    spanJam.appendChild(document.createTextNode(t.jam ? t.jam + " WIB" : PLACEHOLDER_KOSONG));

    const sisa = Math.max(0, t.maxQuota - t.currentPatients);
    const spanKuota = buatElemen("span", "fw-semibold", "Kuota: " + sisa + "/" + t.maxQuota);

    barisJam.appendChild(spanJam);
    barisJam.appendChild(spanKuota);
    jadwalBox.appendChild(barisHari);
    jadwalBox.appendChild(barisJam);

    // Tombol aksi
    const aksiBox = buatElemen("div", "d-grid gap-2 mt-auto");
    const btnDetail = buatElemen("button", "btn btn-garis btn-sm");
    btnDetail.type = "button";
    btnDetail.dataset.detailId = String(t.id);
    const ikonDetail = buatElemen("i", "bi bi-person-vcard me-1");
    ikonDetail.setAttribute("aria-hidden", "true");
    btnDetail.appendChild(ikonDetail);
    btnDetail.appendChild(document.createTextNode("Lihat Profil"));

    const linkDaftar = buatElemen("a", "btn btn-aksen btn-sm");
    linkDaftar.href = "pendaftaran.html?poli=" + encodeURIComponent(t.poli);
    const ikonDaftar = buatElemen("i", "bi bi-calendar-plus me-1");
    ikonDaftar.setAttribute("aria-hidden", "true");
    linkDaftar.appendChild(ikonDaftar);
    linkDaftar.appendChild(document.createTextNode("Daftar Poliklinik"));

    aksiBox.appendChild(btnDetail);
    aksiBox.appendChild(linkDaftar);

    body.appendChild(header);
    body.appendChild(spesEl);
    body.appendChild(jadwalBox);
    body.appendChild(aksiBox);
    card.appendChild(body);
    col.appendChild(card);
    return col;
  }

  function renderEmptyState() {
    const col = buatElemen("div", "col-12");
    const box = buatElemen("div", "empty-state-direktori");
    const ikon = buatElemen("i", "bi bi-search d-block mb-2");
    ikon.setAttribute("aria-hidden", "true");
    const judul = buatElemen("h2", "h5 mb-1", "Tenaga medis tidak ditemukan");
    const ket = buatElemen("p", "text-body-secondary mb-3", "Tidak ada data yang cocok dengan kata kunci atau filter yang dipilih.");
    const btn = buatElemen("button", "btn btn-garis btn-sm", "Reset semua filter");
    btn.type = "button";
    btn.addEventListener("click", resetSemuaFilter);

    box.appendChild(ikon);
    box.appendChild(judul);
    box.appendChild(ket);
    box.appendChild(btn);
    col.appendChild(box);
    wadahDirektori.appendChild(col);
  }

  function renderDaftar(daftar) {
    wadahDirektori.textContent = "";
    if (infoHasil) {
      infoHasil.textContent = "Menampilkan " + daftar.length + " dari " + dataTenagaMedis.length + " tenaga medis.";
    }
    if (daftar.length === 0) {
      renderEmptyState();
      return;
    }
    const frag = document.createDocumentFragment();
    for (const t of daftar) {
      frag.appendChild(buatKartuTenagaMedis(t));
    }
    wadahDirektori.appendChild(frag);
  }

  function terapkanFilter() {
    const kata = inputCari ? inputCari.value.trim().toLowerCase() : "";
    const poli = selectPoli ? selectPoli.value : "SEMUA";
    const status = selectStatus ? selectStatus.value : "SEMUA";

    const hasil = dataTenagaMedis.filter((t) => {
      if (poli !== "SEMUA" && t.poli !== poli) return false;
      if (status === "AKTIF" && !t.active) return false;
      if (status === "TIDAK_AKTIF" && t.active) return false;
      if (kata !== "") {
        const teksCari = (t.nama + " " + t.profesi + " " + t.spesialisasi + " " + ambilNamaPoli(t.poli)).toLowerCase();
        if (!teksCari.includes(kata)) return false;
      }
      return true;
    });

    renderDaftar(hasil);
  }

  function resetSemuaFilter() {
    if (inputCari) inputCari.value = "";
    if (selectPoli) selectPoli.value = "SEMUA";
    if (selectStatus) selectStatus.value = "SEMUA";
    terapkanFilter();
  }

  function isiBarisTabel(tbody, barisData) {
    tbody.textContent = "";
    for (const [label, nilai] of barisData) {
      const tr = document.createElement("tr");
      const th = buatElemen("th", "", label);
      th.scope = "row";
      const td = buatElemen("td", "", nilai);
      tr.appendChild(th);
      tr.appendChild(td);
      tbody.appendChild(tr);
    }
  }

  function bukaModalDetail(idTenaga) {
    const t = dataTenagaMedis.find((item) => item.id === Number(idTenaga));
    if (!t || !modalEl) return;

    if (judulModalEl) judulModalEl.textContent = t.nama;
    if (subjudulModalEl) subjudulModalEl.textContent = t.profesi + ", " + (ambilNamaPoli(t.poli) || t.poli);

    // A. Identitas
    isiBarisTabel(tbodyIdentitas, [
      ["Nama lengkap", t.nama],
      ["ID internal", String(t.id)],
      ["Jenis kelamin", formatGenderIndonesia(t.gender)],
      ["Tanggal lahir", t.tanggalLahir],
      ["NIK", t.nik],
      ["IHS Number", t.ihsNumber]
    ]);

    // B. Kualifikasi
    isiBarisTabel(tbodyProfesional, [
      ["Profesi", t.profesi],
      ["Spesialisasi", t.spesialisasi],
      ["Kualifikasi", t.kualifikasi],
      ["Gelar", t.gelar],
      ["Status praktik", t.active ? "Aktif" : "Tidak aktif"]
    ]);

    // C. Kualifikasi Pendidikan & Penempatan
    isiBarisTabel(tbodyPenempatan, [
      ["Kualifikasi pendidikan", t.kualifikasiPendidikan],
      ["Poliklinik", (ambilNamaPoli(t.poli) || t.poli) + " (" + t.poli + ")"],
      ["Organisasi", ORGANISASI_KLINIK],
      ["Lokasi / Unit pelayanan", t.unitLokasi || PLACEHOLDER_KOSONG]
    ]);

    // D. Jadwal Praktik
    tbodyJadwal.textContent = "";
    const jamInfo = parseRentangJam(t.jam);
    const sisa = Math.max(0, t.maxQuota - t.currentPatients);
    if (t.hari.length === 0) {
      const tr = document.createElement("tr");
      const td = buatElemen("td", "text-center", PLACEHOLDER_KOSONG);
      td.colSpan = 4;
      tr.appendChild(td);
      tbodyJadwal.appendChild(tr);
    } else {
      for (const hari of t.hari) {
        const tr = document.createElement("tr");
        tr.appendChild(buatElemen("td", "", hari));
        tr.appendChild(buatElemen("td", "", jamInfo ? jamInfo.mulaiLabel : PLACEHOLDER_KOSONG));
        tr.appendChild(buatElemen("td", "", jamInfo ? jamInfo.selesaiLabel : PLACEHOLDER_KOSONG));
        tr.appendChild(buatElemen("td", "", sisa + " / " + t.maxQuota + " pasien"));
        tbodyJadwal.appendChild(tr);
      }
    }

    if (btnDaftarModal) {
      btnDaftarModal.href = "pendaftaran.html?poli=" + encodeURIComponent(t.poli);
    }

    if (typeof bootstrap !== "undefined") {
      bootstrap.Modal.getOrCreateInstance(modalEl).show();
    }
  }

  // Inisialisasi filter & parameter URL (?poli=GIGI)
  isiPilihanPoli("filterPoli", true);
  const paramPoli = new URLSearchParams(window.location.search).get("poli");
  if (paramPoli && selectPoli) {
    const kodeNormal = paramPoli.trim().toUpperCase();
    if (ambilNamaPoli(kodeNormal) !== "") {
      selectPoli.value = kodeNormal;
    }
  }

  perbaruiRingkasan();
  terapkanFilter();

  if (inputCari) inputCari.addEventListener("input", terapkanFilter);
  if (selectPoli) selectPoli.addEventListener("change", terapkanFilter);
  if (selectStatus) selectStatus.addEventListener("change", terapkanFilter);
  if (tombolReset) tombolReset.addEventListener("click", resetSemuaFilter);

  wadahDirektori.addEventListener("click", function (e) {
    const btn = e.target.closest("[data-detail-id]");
    if (!btn) return;
    bukaModalDetail(btn.dataset.detailId);
  });
})();
// ===== Akhir Halaman: Dokter / Direktori Tenaga Medis =====

// ===== Halaman: Antrean (PIC: Beta) =====
const KUNCI_ANTREAN_KLINIK = "antreanKlinik";

function bacaDaftarAntreanStorage() {
  try {
    const mentah = localStorage.getItem(KUNCI_ANTREAN_KLINIK);
    if (!mentah) return [];
    const hasil = JSON.parse(mentah);
    return Array.isArray(hasil) ? hasil : [];
  } catch (e) {
    return [];
  }
}

function simpanDaftarAntreanStorage(daftar) {
  try {
    localStorage.setItem(KUNCI_ANTREAN_KLINIK, JSON.stringify(daftar));
  } catch (e) {
    /* penyimpanan diblokir atau penuh: abaikan tanpa mengganggu pengguna */
  }
}

// Alur otomatis dari halaman pendaftaran.html ke localStorage("antreanKlinik")
const formDaftarAntrean = document.getElementById("formPendaftaran");
if (formDaftarAntrean) {
  // Sinkronisasi penghitung nomor antrean agar tidak duplikat setelah refresh/pindah halaman
  const dataTersimpanAwal = bacaDaftarAntreanStorage();
  if (typeof penghitungAntrean !== "undefined") {
    for (const item of dataTersimpanAwal) {
      if (!item || typeof item.nomor !== "string") continue;
      const cocok = item.nomor.trim().match(/^([A-Z]+)-(\d+)$/);
      if (!cocok) continue;
      const kode = cocok[1];
      const angka = Number(cocok[2]);
      if (Object.prototype.hasOwnProperty.call(penghitungAntrean, kode) && angka > penghitungAntrean[kode]) {
        penghitungAntrean[kode] = angka;
      }
    }
  }

  function ambilNilaiRingkasan(labelDicari) {
    const barisRingkasan = document.querySelectorAll("#isiRingkasan tr");
    for (const tr of barisRingkasan) {
      const th = tr.querySelector("th");
      const td = tr.querySelector("td");
      if (th && td && th.textContent.trim().toLowerCase() === labelDicari.toLowerCase()) {
        return td.textContent.trim();
      }
    }
    return "";
  }

  function cariKodePoliDariNama(namaPoli) {
    const target = namaPoli.trim().toLowerCase();
    for (const p of daftarPoli) {
      if (p.nama.toLowerCase() === target || p.kode.toLowerCase() === target) {
        return p.kode;
      }
    }
    return "";
  }

  function cariDokterDariNama(namaDokter) {
    const target = namaDokter.trim().toLowerCase();
    for (const d of daftarDokter) {
      if (d.nama.toLowerCase() === target) return d;
    }
    return null;
  }

  let nomorSebelumSubmit = "";

  // Fase capture: catat nomor antrean sebelum handler validasi utama berjalan
  formDaftarAntrean.addEventListener("submit", function () {
    const elNomor = document.getElementById("nomorAntrean");
    nomorSebelumSubmit = elNomor ? elNomor.textContent.trim() : "";
  }, true);

  // Fase bubble: berjalan setelah handler utama pendaftaran selesai memanggil tampilkanRingkasan()
  formDaftarAntrean.addEventListener("submit", function () {
    const elNomor = document.getElementById("nomorAntrean");
    const nomorSekarang = elNomor ? elNomor.textContent.trim() : "";
    if (nomorSekarang === "" || nomorSekarang === nomorSebelumSubmit) return;

    const elNama = document.getElementById("nama");
    const elPoli = document.getElementById("poli");
    const elDokter = document.getElementById("dokter");
    const elTglKunjungan = document.getElementById("tglKunjungan");

    // Baca dari #isiRingkasan (aman saat fallback alert offline sudah me-reset form), dengan fallback ke input
    const namaPasien = ambilNilaiRingkasan("Nama pasien") || (elNama ? elNama.value.trim() : "");
    const namaPoliRingkasan = ambilNilaiRingkasan("Poliklinik");
    const kodePoli = cariKodePoliDariNama(namaPoliRingkasan) || (elPoli ? elPoli.value : "");
    const namaDokterRingkasan = ambilNilaiRingkasan("Dokter");
    const dokterCocok = cariDokterDariNama(namaDokterRingkasan) ||
      daftarDokter.find((d) => elDokter && d.id === Number(elDokter.value));
    const tglKunjungan = ambilNilaiRingkasan("Tanggal kunjungan") || (elTglKunjungan ? elTglKunjungan.value : "");

    if (!namaPasien || !kodePoli) return;

    const daftarSaatIni = bacaDaftarAntreanStorage();
    const sudahAda = daftarSaatIni.some((x) => x && x.nomor === nomorSekarang);
    if (sudahAda) return;

    // Jaga privasi: tidak menyimpan NIK atau keluhan ke daftar antrean publik
    daftarSaatIni.push({
      nomor: nomorSekarang,
      nama: namaPasien,
      poli: kodePoli,
      dokterId: dokterCocok ? dokterCocok.id : 0,
      dokterNama: dokterCocok ? dokterCocok.nama : namaDokterRingkasan,
      tglKunjungan: tglKunjungan,
      dibuatPada: new Date().toISOString(),
      status: "arrived",
      urutanPanggilan: 0
    });
    simpanDaftarAntreanStorage(daftarSaatIni);

    // Pastikan penghitung lokal selalu mengikuti nomor terbaru
    const cocokNomor = nomorSekarang.match(/^([A-Z]+)-(\d+)$/);
    if (cocokNomor && typeof penghitungAntrean !== "undefined") {
      const kode = cocokNomor[1];
      const angka = Number(cocokNomor[2]);
      if (Object.prototype.hasOwnProperty.call(penghitungAntrean, kode) && angka > penghitungAntrean[kode]) {
        penghitungAntrean[kode] = angka;
      }
    }
  }, false);
}

const wadahAntrean = document.getElementById("daftar-antrean");
if (wadahAntrean) {
  const $a = (id) => document.getElementById(id);

  // Pemetaan kode status internal (standar kunjungan SATUSEHAT) ke label bahasa Indonesia
  const labelStatusKunjungan = {
    arrived: "Menunggu",
    triaged: "Dipanggil",
    "in-progress": "Sedang dilayani",
    finished: "Selesai",
    cancelled: "Dibatalkan"
  };

  // Data awal kunjungan harian poliklinik
  const dataAwalAntrean = [
    { nomor: "UMUM-004", nama: "Bambang Wijaya", poli: "UMUM", dokterId: 1, status: "finished", urutanPanggilan: 1 },
    { nomor: "UMUM-005", nama: "Sari Wulandari", poli: "UMUM", dokterId: 2, status: "in-progress", urutanPanggilan: 2 },
    { nomor: "UMUM-006", nama: "Dimas Saputra", poli: "UMUM", dokterId: 1, status: "arrived", urutanPanggilan: 0 },
    { nomor: "GIGI-006", nama: "Nadia Kusuma", poli: "GIGI", dokterId: 3, status: "triaged", urutanPanggilan: 3 },
    { nomor: "KIA-006", nama: "Ratna Dewi", poli: "KIA", dokterId: 5, status: "arrived", urutanPanggilan: 0 },
    { nomor: "GIZI-006", nama: "Arif Hidayat", poli: "GIZI", dokterId: 7, status: "arrived", urutanPanggilan: 0 }
  ];

  // Baca data tambahan secara read-only dari localStorage("antreanKlinik") jika tersedia
  function bacaAntreanTersimpan() {
    const hasil = bacaDaftarAntreanStorage();
    return hasil.filter((item) => {
      if (!item || typeof item !== "object") return false;
      const nomorValid = typeof item.nomor === "string" && item.nomor.trim() !== "";
      const namaValid = typeof item.nama === "string" && item.nama.trim() !== "";
      const poliValid = typeof item.poli === "string" && ambilNamaPoli(item.poli) !== "";
      return nomorValid && namaValid && poliValid;
    }).map((item) => ({
      nomor: item.nomor.trim(),
      nama: item.nama.trim(),
      poli: item.poli,
      dokterId: Number(item.dokterId) || 0,
      dokterNama: typeof item.dokterNama === "string"
        ? item.dokterNama.trim()
        : (typeof item.namaDokter === "string" ? item.namaDokter.trim() : ""),
      tglKunjungan: typeof item.tglKunjungan === "string" ? item.tglKunjungan.trim() : "",
      status: Object.prototype.hasOwnProperty.call(labelStatusKunjungan, item.status) ? item.status : "arrived",
      urutanPanggilan: Number(item.urutanPanggilan) || 0
    }));
  }

  function gabungDataAntrean() {
    const gabungan = dataAwalAntrean.slice();
    const tersimpan = bacaAntreanTersimpan();
    const nomorAda = new Set(gabungan.map((x) => x.nomor));
    for (const item of tersimpan) {
      if (!nomorAda.has(item.nomor)) {
        gabungan.push(item);
        nomorAda.add(item.nomor);
      }
    }
    return gabungan;
  }

  let dataAntrean = gabungDataAntrean();

  // Isi pilihan filter poliklinik dari fungsi bersama
  isiPilihanPoli("filterPoliAntrean", true);

  function cariNamaDokter(item) {
    const dokter = daftarDokter.find((d) => d.id === Number(item.dokterId));
    if (dokter) return dokter.nama;
    if (item.dokterNama) return item.dokterNama;
    return "-";
  }

  function perbaruiStatistik() {
    let menunggu = 0;
    let aktif = 0;
    let selesai = 0;
    for (const item of dataAntrean) {
      if (item.status === "arrived") menunggu++;
      else if (item.status === "triaged" || item.status === "in-progress") aktif++;
      else if (item.status === "finished") selesai++;
    }
    $a("statTotal").textContent = String(dataAntrean.length);
    $a("statMenunggu").textContent = String(menunggu);
    $a("statAktif").textContent = String(aktif);
    $a("statSelesai").textContent = String(selesai);
  }

  function perbaruiLayarPanggilan() {
    const kandidat = dataAntrean.filter((item) => item.status === "triaged" || item.status === "in-progress");
    const badgeEl = $a("panggilanStatus");

    if (kandidat.length === 0) {
      $a("panggilanNomor").textContent = "-";
      $a("panggilanNama").textContent = "Belum ada pasien dipanggil";
      badgeEl.textContent = "Siap";
      badgeEl.className = "badge badge-status-antrean status-triaged";
      $a("panggilanDetail").textContent = "Informasi poliklinik dan dokter akan tampil saat antrean dipanggil.";
      return;
    }

    kandidat.sort((a, b) => b.urutanPanggilan - a.urutanPanggilan);
    const aktif = kandidat[0];

    $a("panggilanNomor").textContent = aktif.nomor;
    $a("panggilanNama").textContent = aktif.nama;
    badgeEl.textContent = labelStatusKunjungan[aktif.status];
    badgeEl.className = "badge badge-status-antrean status-" + aktif.status;
    $a("panggilanDetail").textContent = ambilNamaPoli(aktif.poli) + " \u2022 " + cariNamaDokter(aktif);
  }

  function renderTabelAntrean() {
    const poliFilter = $a("filterPoliAntrean").value;
    const statusFilter = $a("filterStatusAntrean").value;
    const kataKunci = $a("cariAntrean").value.trim().toLowerCase();

    const hasil = dataAntrean.filter((item) => {
      if (poliFilter !== "SEMUA" && item.poli !== poliFilter) return false;
      if (statusFilter !== "SEMUA" && item.status !== statusFilter) return false;
      if (kataKunci !== "") {
        const namaDokter = cariNamaDokter(item).toLowerCase();
        const cocok =
          item.nomor.toLowerCase().includes(kataKunci) ||
          item.nama.toLowerCase().includes(kataKunci) ||
          namaDokter.includes(kataKunci);
        if (!cocok) return false;
      }
      return true;
    });

    if (hasil.length === 0) {
      wadahAntrean.innerHTML = '<tr><td colspan="5" class="text-center py-4">Tidak ada antrean yang sesuai dengan filter atau pencarian.</td></tr>';
    } else {
      let html = "";
      for (const item of hasil) {
        const teksStatus = labelStatusKunjungan[item.status] || "Menunggu";
        html += `<tr>
          <td><span class="nomor-antrean-sel">${amankanTeks(item.nomor)}</span></td>
          <td class="fw-semibold">${amankanTeks(item.nama)}</td>
          <td><span class="badge badge-poli">${amankanTeks(ambilNamaPoli(item.poli))}</span></td>
          <td>${amankanTeks(cariNamaDokter(item))}</td>
          <td><span class="badge badge-status-antrean status-${amankanTeks(item.status)}">${amankanTeks(teksStatus)}</span></td>
        </tr>`;
      }
      wadahAntrean.innerHTML = html;
    }

    perbaruiStatistik();
    perbaruiLayarPanggilan();
  }

  $a("filterPoliAntrean").addEventListener("change", renderTabelAntrean);
  $a("filterStatusAntrean").addEventListener("change", renderTabelAntrean);
  $a("cariAntrean").addEventListener("input", renderTabelAntrean);

  // Sinkronisasi otomatis lintas tab ketika pendaftaran baru tersimpan dari tab lain
  window.addEventListener("storage", function (e) {
    if (e.key === KUNCI_ANTREAN_KLINIK || e.key === null) {
      dataAntrean = gabungDataAntrean();
      renderTabelAntrean();
    }
  });

  // Render awal saat halaman dibuka
  renderTabelAntrean();
}
// ===== Akhir Halaman: Antrean =====

// ===== Halaman: Pendaftaran (PIC: Raffi) =====
const formPendaftaranRaffi = document.getElementById("formPendaftaran");
if (formPendaftaranRaffi) {
  const elNikRaffi = document.getElementById("nik");
  const elIsiRingkasanRaffi = document.getElementById("isiRingkasan");
  const elModalRingkasanRaffi = document.getElementById("modalRingkasan");

  const petaIhsSimulasiRaffi = new Map();

  // Membuat IHS Number simulasi deterministik berawalan SIM- berdasarkan NIK
  function buatIhsSimulasiRaffi(nik) {
    if (!/^\d{16}$/.test(nik)) return "";
    if (petaIhsSimulasiRaffi.has(nik)) return petaIhsSimulasiRaffi.get(nik);

    let hash = 5381;
    for (let i = 0; i < nik.length; i++) {
      hash = ((hash * 33) ^ nik.charCodeAt(i)) >>> 0;
    }
    const kode = String(hash % 10000000000).padStart(10, "0");
    const ihs = "SIM-P" + kode;
    petaIhsSimulasiRaffi.set(nik, ihs);
    return ihs;
  }

  // Menyamarkan sebagian digit NIK pada ringkasan dan hasil cetak (contoh: 3571********0001)
  function samarkanNikRaffi(nik) {
    const bersih = String(nik || "").trim();
    if (!/^\d{16}$/.test(bersih)) return bersih;
    return bersih.slice(0, 4) + "********" + bersih.slice(-4);
  }

  // Samarkan NIK dan sisipkan IHS Number (Simulasi) pada ringkasan dan hasil cetak
  // Nilai input #nik tidak diubah sehingga validasi dan kebutuhan data internal tetap terjaga
  function terapkanPrivasiRingkasanRaffi() {
    if (!elIsiRingkasanRaffi) return;
    const barisNik = Array.from(elIsiRingkasanRaffi.querySelectorAll("tr")).find((tr) => {
      const th = tr.querySelector("th");
      return th && th.textContent.trim() === "NIK";
    });
    if (!barisNik) return;

    const selNik = barisNik.querySelector("td");
    const nikAsli = selNik ? selNik.textContent.trim() : "";
    if (selNik && /^\d{16}$/.test(nikAsli)) {
      selNik.textContent = samarkanNikRaffi(nikAsli);
    }

    const sudahAdaIhs = Array.from(elIsiRingkasanRaffi.querySelectorAll("tr")).some((tr) => {
      const th = tr.querySelector("th");
      return th && th.textContent.trim() === "IHS Number (Simulasi)";
    });
    if (!sudahAdaIhs) {
      const ihs = buatIhsSimulasiRaffi(nikAsli || (elNikRaffi ? elNikRaffi.value.trim() : ""));
      if (ihs !== "") {
        const trIhs = document.createElement("tr");
        const thIhs = document.createElement("th");
        thIhs.scope = "row";
        thIhs.className = "w-40";
        thIhs.textContent = "IHS Number (Simulasi)";
        const tdIhs = document.createElement("td");
        tdIhs.textContent = ihs + " (bukan resmi SATUSEHAT)";
        trIhs.appendChild(thIhs);
        trIhs.appendChild(tdIhs);
        barisNik.insertAdjacentElement("afterend", trIhs);
      }
    }
  }

  if (elIsiRingkasanRaffi && typeof MutationObserver !== "undefined") {
    const pengamatRingkasanRaffi = new MutationObserver(function () {
      pengamatRingkasanRaffi.disconnect();
      terapkanPrivasiRingkasanRaffi();
      pengamatRingkasanRaffi.observe(elIsiRingkasanRaffi, { childList: true });
    });
    pengamatRingkasanRaffi.observe(elIsiRingkasanRaffi, { childList: true });
  }

  if (elModalRingkasanRaffi) {
    elModalRingkasanRaffi.addEventListener("show.bs.modal", terapkanPrivasiRingkasanRaffi);
  }
}
// ===== Akhir Halaman: Pendaftaran =====
