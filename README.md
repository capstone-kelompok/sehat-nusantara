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

## Pembagian Tugas (PIC & Branch)

| No | PIC | GitHub | File Tanggung Jawab | Fokus Fitur & Resource FHIR | Branch |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 1 | Rizky | `@mochamadrizkyalfauzi-ops` | `index.html` | Home / Beranda & navigasi global | `feat/home` |
| 2 | Divia | `@civiliath` | `layanan.html` | Layanan Klinik & `Location` | `feat/layanan` |
| 3 | Afif | `@adiwangsae` | `dokter.html` | Dokter, `Practitioner` & jadwal praktik | `feat/dokter` |
| 4 | Raffi | `@RaffiRamadhan02` | `pendaftaran.html` | Pendaftaran, `Patient`, validasi NIK 16 digit & IHS Number | `feat/pendaftaran` |
| 5 | Beta | `@bees55` | `antrean.html` | Halaman tambahan Antrean poli, `Encounter` & preview JSON FHIR SATUSEHAT | `feat/antrean-satusehat` |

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
│   └── script.js                  # JavaScript bersama (data simulasi, logika form, dll.)
├── .gitignore                     # Mengecualikan file internal (AGENTS.md, PRD.md)
├── index.html                     # Beranda & navigasi global (PIC: Rizky)
├── layanan.html                   # Layanan Klinik & Location (PIC: Divia)
├── dokter.html                    # Dokter, Practitioner & jadwal (PIC: Afif)
├── pendaftaran.html               # Pendaftaran, Patient, NIK & IHS (PIC: Raffi)
├── antrean.html                   # Antrean poli, Encounter & preview JSON FHIR (PIC: Beta — direncanakan)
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
