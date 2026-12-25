# Sehat Nusantara — Web Klinik Pratama / SIMRS

Aplikasi web **Klinik Pratama Sehat Nusantara** (Kota Kediri) berbasis frontend statis sebagai prototipe Sistem Informasi Manajemen Rumah Sakit/Klinik (SIMRS) dengan standar interoperabilitas **SATUSEHAT (HL7 FHIR R4)**.

> **Catatan:** Seluruh data pasien, dokter, antrean, dan payload JSON FHIR bersifat **SIMULASI** (client-side, tidak terhubung ke API produksi SATUSEHAT maupun database permanen).

---

## Teknologi yang Digunakan

- **HTML5, CSS3, JavaScript (Vanilla / murni)**
- **Bootstrap 5.3.3** & **Bootstrap Icons 1.11.3** (via CDN)
- **Google Fonts** (`Inter` & `Nunito`)
- Dukungan **mode terang/gelap** (`data-bs-theme`) yang disimpan di `localStorage`

---

## Navigasi & Fitur Utama

Urutan menu navigasi utama di seluruh halaman:

**Beranda** → **Layanan** → **Dokter** → **Pendaftaran** → **Skrining** → **Antrean**

- **Beranda (`index.html`)** — Sapaan dinamis, akses cepat daftar/antrean, ringkasan 4 poliklinik, 4 kartu pintasan Skrining Mandiri, alur 3 langkah berobat, dan jadwal dokter praktik hari ini secara real-time.
- **Layanan (`layanan.html`)** — Pencarian dan filter poliklinik, detail ruangan/unit layanan (`Location` FHIR R4), dan jam operasional.
- **Dokter (`dokter.html`)** — Direktori tenaga medis (`Practitioner` FHIR R4), filter berdasarkan poliklinik, serta detail jadwal praktik.
- **Pendaftaran (`pendaftaran.html`)** — Formulir pendaftaran pasien online (`Patient` FHIR R4) dengan validasi NIK 16 digit, nomor HP, tanggal kunjungan, ringkasan nomor antrean, dan fitur cetak.
- **Skrining Mandiri (`skrining.html` & `js/skrining.js`)** — Cek Kesehatan Mandiri dengan 4 pengecekan (**IMT/BMI**, **Tekanan Darah**, **Gula Darah Sewaktu**, dan **Kolesterol Total**) menggunakan **gauge meter setengah lingkaran** (SVG/CSS murni), saran singkat, serta rekomendasi pendaftaran ke poli yang sesuai.
- **Antrean (`antrean.html`)** — Monitoring nomor antrean panggilan aktif dan status kunjungan pasien (`Encounter` FHIR R4).

---

## Pembagian Tugas (PIC & Branch)

| No | PIC | GitHub | File Tanggung Jawab | Fokus Fitur & Resource FHIR | Branch |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 1 | Rizky | `@mochamadrizkyalfauzi-ops` | `index.html` | Home / Beranda & navigasi global | `feat/home` |
| 2 | Divia | `@civiliath` | `layanan.html` | Layanan Klinik & `Location` | `feat/layanan` |
| 3 | Afif | `@adiwangsae` | `dokter.html` | Dokter, `Practitioner` & jadwal praktik | `feat/dokter` |
| 4 | Raffi | `@RaffiRamadhan02` | `pendaftaran.html` | Pendaftaran, `Patient`, validasi NIK 16 digit & IHS Number | `feat/pendaftaran` |
| 5 | Beta | `@bees55` | `antrean.html` | Halaman antrean poli & monitoring status kunjungan pasien (`Encounter`) | `feat/antrean` |
| Tambahan | Tim | — | `skrining.html`, `js/skrining.js` | Skrining Kesehatan Mandiri (IMT/BMI, Tekanan Darah, Gula Darah, Kolesterol) | `feat/skrining` |

---

## Struktur Folder

```text
sehat-nusantara/
├── .github/
│   └── PULL_REQUEST_TEMPLATE.md   # Template Pull Request GitHub
├── css/
│   └── style.css                  # Stylesheet bersama (tema terang/gelap & komponen)
├── img/
│   └── logo.svg                   # Logo & favicon Klinik Sehat Nusantara
├── js/
│   ├── script.js                  # JavaScript bersama (data simulasi, logika form, dll.)
│   └── skrining.js                # Logika khusus halaman Skrining Mandiri & gauge meter SVG
├── .gitignore                     # Mengecualikan file internal (AGENTS.md, PRD.md)
├── index.html                     # Beranda & navigasi global (PIC: Rizky)
├── layanan.html                   # Layanan Klinik & Location (PIC: Divia)
├── dokter.html                    # Dokter, Practitioner & jadwal (PIC: Afif)
├── pendaftaran.html               # Pendaftaran, Patient, NIK & IHS (PIC: Raffi)
├── skrining.html                  # Skrining Kesehatan Mandiri (gauge meter setengah lingkaran)
├── antrean.html                   # Antrean poli & monitoring kunjungan Encounter (PIC: Beta)
├── CONTRIBUTING.md                # Panduan alur Git, branch, commit & PR
└── README.md                      # Dokumentasi utama proyek
```

---

## Cara Menjalankan

Proyek ini tidak memerlukan build tool atau instalasi package. Pilih salah satu cara berikut:

1. **Buka langsung di browser**
   - Clone repositori:
     ```bash
     git clone https://github.com/capstone-kelompok/sehat-nusantara.git
     cd sehat-nusantara
     ```
   - Klik dua kali `index.html` atau buka lewat browser (Chrome, Edge, Firefox).

2. **Menggunakan Live Server (direkomendasikan)**
   - Buka folder proyek di **VS Code**.
   - Pasang ekstensi **Live Server**, klik kanan `index.html`, lalu pilih **Open with Live Server**.

3. **Menggunakan server lokal Python (opsional)**
   ```bash
   python -m http.server 8000
   ```
   Lalu buka `http://localhost:8000` di browser.

---

## Panduan Kontribusi

Sebelum mulai mengerjakan fitur atau membuat Pull Request, **wajib membaca [CONTRIBUTING.md](CONTRIBUTING.md)** untuk aturan sinkronisasi branch `main`, format pesan commit, aturan edit bersama pada `css/style.css` dan `js/script.js`, serta alur Pull Request.
