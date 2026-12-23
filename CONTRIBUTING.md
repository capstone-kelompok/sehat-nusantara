# Panduan Kontribusi — Sehat Nusantara

Dokumen ini mengatur alur kerja kolaborasi Git untuk tim **Sehat Nusantara** (5 orang) agar perubahan kode tetap rapi dan meminimalkan konflik (*merge conflict*).

---

## 1. Daftar Branch per PIC

Jangan pernah melakukan `push` langsung ke branch `main`. Setiap anggota bekerja pada branch masing-masing:

| PIC | File Utama | Branch |
| :--- | :--- | :--- |
| Rizky (`@mochamadrizkyalfauzi-ops`) | `index.html` | `feat/home` |
| Divia | `layanan.html` | `feat/layanan` |
| Afif | `dokter.html` | `feat/dokter` |
| Raffi (`@RaffiRamadhan02`) | `pendaftaran.html` | `feat/pendaftaran` |
| Beta | `antrean.html` | `feat/antrean-satusehat` |

---

## 2. Sinkronisasi Branch `main`

Setiap kali sebelum mulai bekerja atau sebelum membuat Pull Request, pastikan branch Anda selalu sinkron dengan `main` terbaru:

```bash
# 1. Pindah ke branch main dan ambil pembaruan terbaru
git checkout main
git pull origin main

# 2. Pindah ke branch tugas Anda (tambahkan -b jika branch belum ada secara lokal)
git checkout feat/nama-branch

# 3. Gabungkan perubahan terbaru dari main ke branch Anda
git merge main
```

Jika terjadi konflik (*merge conflict*), selesaikan terlebih dahulu di editor, lalu simpan dengan:

```bash
git add .
git commit -m "chore: selesaikan konflik merge dengan main"
```

---

## 3. Aturan Edit Bersama: `css/style.css` dan `js/script.js`

Karena `css/style.css` dan `js/script.js` dipakai bersama oleh semua halaman:

1. **Jangan mengubah atau menghapus** kode dasar/milik halaman lain tanpa koordinasi dengan tim.
2. **Tambahkan kode baru hanya di bagian paling bawah file** dengan komentar penanda halaman dan PIC.
3. Di `js/script.js`, selalu bungkus logika halaman dengan pengecekan elemen (mis. `if (elemen) { ... }`) agar tidak menimbulkan error di halaman lain.

### Contoh Penanda di `css/style.css`

```css
/* ===== Halaman: Antrean (PIC: Beta) ===== */
.kartu-antrean {
  /* gaya khusus halaman antrean */
}
/* ===== Akhir Halaman: Antrean ===== */
```

### Contoh Penanda di `js/script.js`

```javascript
// ===== Halaman: Antrean (PIC: Beta) =====
const wadahAntrean = document.getElementById("daftar-antrean");
if (wadahAntrean) {
  // logika khusus halaman antrean
}
// ===== Akhir Halaman: Antrean =====
```

---

## 4. Format Pesan Commit

Gunakan format **Conventional Commits** singkat dan jelas:

```text
<tipe>: <deskripsi singkat dalam bahasa Indonesia>
```

| Tipe | Kegunaan | Contoh |
| :--- | :--- | :--- |
| `feat` | Menambahkan fitur atau bagian halaman baru | `feat: tambah preview JSON Encounter SATUSEHAT` |
| `fix` | Memperbaiki bug atau kesalahan tampilan/logika | `fix: perbaiki validasi NIK 16 digit` |
| `style` | Perubahan tampilan/CSS tanpa mengubah logika | `style: rapikan jarak kartu layanan di mobile` |
| `docs` | Pembaruan dokumentasi (`README.md`, dll.) | `docs: perbarui daftar branch di README` |
| `chore` | Tugas pemeliharaan, konfigurasi, atau merge | `chore: tambah template PR dan gitignore` |

---

## 5. Alur Pull Request (PR)

1. Pastikan kode sudah diuji di browser (mode terang & gelap, tampilan desktop & mobile, tidak ada error di Console).
2. Commit perubahan sesuai format dan push ke branch Anda:
   ```bash
   git push -u origin feat/nama-branch
   ```
3. Buka repositori di GitHub lalu buat **Pull Request** dari branch Anda ke `main`.
4. Isi template PR (otomatis muncul dari `.github/PULL_REQUEST_TEMPLATE.md`) dengan lengkap: PIC, deskripsi perubahan, dan centang checklist.
5. Minta minimal **1 anggota tim** lain untuk meninjau (*review*) sebelum PR di-merge ke `main`.
6. Setelah di-merge, informasikan di grup tim agar anggota lain dapat menjalankan `git pull origin main`.
