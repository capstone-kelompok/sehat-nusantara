/* ============================================================
   js/skrining.js - Logika khusus halaman skrining.html
   Dipisahkan agar tidak mengganggu js/script.js (data & jadwal dokter).
   Seluruh perhitungan bersifat SIMULASI skrining awal mandiri.
   ============================================================ */
(function () {
  const formSkrining = document.getElementById("formSkrining");
  if (!formSkrining) return;

  const wadahInput = document.getElementById("wadahInputSkrining");
  const pesanError = document.getElementById("pesanErrorSkrining");
  const judulPanel = document.getElementById("judulPanelSkrining");
  const badgeSatuan = document.getElementById("badgeSatuan");
  const gaugeSegmen = document.getElementById("gaugeSegmen");
  const gaugeLabelGrup = document.getElementById("gaugeLabelGrup");
  const gaugeJarum = document.getElementById("gaugeJarum");
  const legendaGauge = document.getElementById("legendaGauge");
  const badgeStatus = document.getElementById("badgeStatusHasil");
  const teksNilai = document.getElementById("teksNilaiHasil");
  const teksSaran = document.getElementById("teksSaranHasil");
  const tombolRekomendasi = document.getElementById("tombolRekomendasiPoli");
  const tombolReset = document.getElementById("tombolResetSkrining");
  const kartuSemua = document.querySelectorAll(".kartu-skrining");
  const panelSkrining = document.getElementById("panelSkrining");

  const SVG_NS = "http://www.w3.org/2000/svg";
  const CX = 210;
  const CY = 195;
  const R_LUAR = 128;
  const R_DALAM = 80;

  // Konversi nilai ke sudut 0..1 pada rentang [min, max]
  function clamp(val, min, max) {
    return Math.min(Math.max(val, min), max);
  }

  function mapLin(val, inMin, inMax, outMin, outMax) {
    const t = clamp((val - inMin) / (inMax - inMin), 0, 1);
    return outMin + t * (outMax - outMin);
  }

  // Konfigurasi 4 jenis skrining mandiri
  const konfigurasi = {
    bmi: {
      judul: "Hasil Pengukuran: Indeks Massa Tubuh (IMT / BMI)",
      satuan: "Satuan: kg/m²",
      poliHref: "pendaftaran.html?poli=GIZI",
      poliLabel: "Daftar ke Poli Gizi",
      inputs: [
        { id: "inputTinggi", label: "Tinggi Badan (cm)", placeholder: "Contoh: 165", step: "0.1" },
        { id: "inputBerat", label: "Berat Badan (kg)", placeholder: "Contoh: 60", step: "0.1" }
      ],
      segmen: [
        { label: "Kurus", sub: "(<18,5)", warna: "#4FA3E3" },
        { label: "Normal", sub: "(18,5–24,9)", warna: "#2FB36D" },
        { label: "Berlebih", sub: "(25,0–29,9)", warna: "#F4C430" },
        { label: "Obesitas", sub: "(30,0–39,9)", warna: "#F28C28" },
        { label: "Obes. Berat", sub: "(≥40,0)", warna: "#E04F4F" }
      ],
      hitung: function () {
        const tinggi = parseFloat(document.getElementById("inputTinggi").value);
        const berat = parseFloat(document.getElementById("inputBerat").value);
        if (isNaN(tinggi) || isNaN(berat)) return { error: "Mohon isi tinggi badan dan berat badan dengan angka." };
        if (tinggi <= 0 || berat <= 0) return { error: "Tinggi badan dan berat badan harus lebih besar dari 0." };
        if (tinggi < 50 || tinggi > 250) return { error: "Masukkan tinggi badan yang wajar (50–250 cm)." };
        if (berat < 10 || berat > 300) return { error: "Masukkan berat badan yang wajar (10–300 kg)." };

        const tinggiM = tinggi / 100;
        const bmi = berat / (tinggiM * tinggiM);
        const nilaiTeks = bmi.toFixed(1).replace(".", ",") + " kg/m²";

        if (bmi < 18.5) {
          return {
            nilai: "IMT: " + nilaiTeks,
            status: "Kurus (Berat Badan Kurang)",
            kelas: "status-skrining-biru",
            posisi: mapLin(bmi, 12, 18.5, 0.02, 0.19),
            saran: "Berat badan Anda berada di bawah rentang ideal. Pertimbangkan pola makan bergizi seimbang tinggi protein dan konsultasi di Poliklinik Gizi."
          };
        }
        if (bmi < 25.0) {
          return {
            nilai: "IMT: " + nilaiTeks,
            status: "Normal (Berat Badan Ideal)",
            kelas: "status-skrining-hijau",
            posisi: mapLin(bmi, 18.5, 25.0, 0.21, 0.39),
            saran: "Berat badan Anda berada di rentang ideal. Pertahankan pola makan seimbang, istirahat cukup, dan aktivitas fisik rutin."
          };
        }
        if (bmi < 30.0) {
          return {
            nilai: "IMT: " + nilaiTeks,
            status: "Berlebih (Overweight)",
            kelas: "status-skrining-kuning",
            posisi: mapLin(bmi, 25.0, 30.0, 0.41, 0.59),
            saran: "Berat badan Anda sedikit di atas rentang ideal. Kurangi makanan tinggi gula/lemak dan tingkatkan olahraga ringan secara teratur."
          };
        }
        if (bmi < 40.0) {
          return {
            nilai: "IMT: " + nilaiTeks,
            status: "Obesitas",
            kelas: "status-skrining-oranye",
            posisi: mapLin(bmi, 30.0, 40.0, 0.61, 0.79),
            saran: "Nilai IMT menunjukkan kategori obesitas. Disarankan berkonsultasi dengan ahli gizi atau dokter untuk menyusun rencana pola makan yang aman."
          };
        }
        return {
          nilai: "IMT: " + nilaiTeks,
          status: "Obesitas Berat",
          kelas: "status-skrining-merah",
          posisi: mapLin(bmi, 40.0, 50.0, 0.81, 0.98),
          saran: "Nilai IMT berada pada kategori obesitas berat. Segera jadwalkan konsultasi dengan tenaga medis untuk pendampingan kesehatan menyeluruh."
        };
      }
    },

    tensi: {
      judul: "Hasil Pengukuran: Tekanan Darah",
      satuan: "Satuan: mmHg",
      poliHref: "pendaftaran.html?poli=UMUM",
      poliLabel: "Daftar ke Poli Umum",
      inputs: [
        { id: "inputSistolik", label: "Sistolik — Angka Atas (mmHg)", placeholder: "Contoh: 120", step: "1" },
        { id: "inputDiastolik", label: "Diastolik — Angka Bawah (mmHg)", placeholder: "Contoh: 80", step: "1" }
      ],
      segmen: [
        { label: "Rendah", sub: "(<90/60)", warna: "#4FA3E3" },
        { label: "Normal", sub: "(<120/80)", warna: "#2FB36D" },
        { label: "Waspada", sub: "(120–139)", warna: "#F4C430" },
        { label: "Tinggi", sub: "(≥140/90)", warna: "#E04F4F" }
      ],
      hitung: function () {
        const sys = parseFloat(document.getElementById("inputSistolik").value);
        const dia = parseFloat(document.getElementById("inputDiastolik").value);
        if (isNaN(sys) || isNaN(dia)) return { error: "Mohon isi tekanan sistolik dan diastolik dengan angka." };
        if (sys <= 0 || dia <= 0) return { error: "Nilai tekanan darah harus lebih besar dari 0." };
        if (dia >= sys) return { error: "Nilai diastolik (angka bawah) harus lebih kecil dari sistolik (angka atas)." };
        if (sys < 50 || sys > 260 || dia < 30 || dia > 160) return { error: "Periksa kembali angka yang dimasukkan (sistolik 50–260, diastolik 30–160)." };

        const nilaiTeks = Math.round(sys) + "/" + Math.round(dia) + " mmHg";

        if (sys >= 140 || dia >= 90) {
          return {
            nilai: "Tekanan Darah: " + nilaiTeks,
            status: "Tinggi (Indikasi Hipertensi)",
            kelas: "status-skrining-merah",
            posisi: mapLin(Math.max(sys, dia + 40), 140, 190, 0.77, 0.98),
            saran: "Tekanan darah Anda tergolong tinggi. Batasi asupan garam, kelola stres, dan segera periksakan diri ke Poliklinik Umum."
          };
        }
        if ((sys >= 120 && sys < 140) || (dia >= 80 && dia < 90)) {
          return {
            nilai: "Tekanan Darah: " + nilaiTeks,
            status: "Waspada (Pra-Hipertensi)",
            kelas: "status-skrining-kuning",
            posisi: mapLin(sys, 120, 140, 0.52, 0.73),
            saran: "Tekanan darah Anda berada di batas atas. Mulai kurangi konsumsi garam berlebih, rutin berolahraga, dan pantau ulang secara berkala."
          };
        }
        if (sys < 90 || dia < 60) {
          return {
            nilai: "Tekanan Darah: " + nilaiTeks,
            status: "Rendah (Hipotensi)",
            kelas: "status-skrining-biru",
            posisi: mapLin(sys, 60, 90, 0.03, 0.23),
            saran: "Tekanan darah Anda di bawah normal. Cukupi cairan tubuh dan istirahat; periksakan ke dokter jika disertai pusing atau lemas."
          };
        }
        return {
          nilai: "Tekanan Darah: " + nilaiTeks,
          status: "Normal",
          kelas: "status-skrining-hijau",
          posisi: mapLin(sys, 90, 120, 0.27, 0.48),
          saran: "Tekanan darah Anda dalam kategori normal. Pertahankan gaya hidup sehat, tidur cukup, dan cek rutin setiap beberapa bulan."
        };
      }
    },

    gula: {
      judul: "Hasil Pengukuran: Gula Darah Sewaktu",
      satuan: "Satuan: mg/dL",
      poliHref: "pendaftaran.html?poli=UMUM",
      poliLabel: "Daftar ke Poli Umum",
      inputs: [
        { id: "inputGula", label: "Kadar Gula Darah Sewaktu (mg/dL)", placeholder: "Contoh: 110", step: "1" }
      ],
      segmen: [
        { label: "Rendah", sub: "(<70)", warna: "#4FA3E3" },
        { label: "Normal", sub: "(70–139)", warna: "#2FB36D" },
        { label: "Waspada", sub: "(140–199)", warna: "#F4C430" },
        { label: "Tinggi", sub: "(≥200)", warna: "#E04F4F" }
      ],
      hitung: function () {
        const gula = parseFloat(document.getElementById("inputGula").value);
        if (isNaN(gula)) return { error: "Mohon isi kadar gula darah sewaktu dengan angka." };
        if (gula <= 0) return { error: "Kadar gula darah harus lebih besar dari 0." };
        if (gula > 700) return { error: "Masukkan nilai gula darah yang wajar (1–700 mg/dL)." };

        const nilaiTeks = Math.round(gula) + " mg/dL";

        if (gula < 70) {
          return {
            nilai: "Gula Darah: " + nilaiTeks,
            status: "Rendah (Hipoglikemia)",
            kelas: "status-skrining-biru",
            posisi: mapLin(gula, 30, 70, 0.03, 0.23),
            saran: "Kadar gula darah Anda terlalu rendah. Jika muncul gejala gemetar, keringat dingin, atau lemas, segera konsumsi makanan/minuman manis dan hubungi tenaga medis."
          };
        }
        if (gula < 140) {
          return {
            nilai: "Gula Darah: " + nilaiTeks,
            status: "Normal",
            kelas: "status-skrining-hijau",
            posisi: mapLin(gula, 70, 140, 0.27, 0.48),
            saran: "Kadar gula darah sewaktu Anda berada dalam rentang normal. Pertahankan pola makan seimbang dan batasi minuman manis."
          };
        }
        if (gula < 200) {
          return {
            nilai: "Gula Darah: " + nilaiTeks,
            status: "Waspada (Perbatasan)",
            kelas: "status-skrining-kuning",
            posisi: mapLin(gula, 140, 200, 0.52, 0.73),
            saran: "Kadar gula darah berada di rentang waspada. Pertimbangkan pemeriksaan gula darah puasa atau konsultasi ke Poliklinik Umum."
          };
        }
        return {
          nilai: "Gula Darah: " + nilaiTeks,
          status: "Tinggi",
          kelas: "status-skrining-merah",
          posisi: mapLin(gula, 200, 350, 0.77, 0.98),
          saran: "Kadar gula darah sewaktu Anda tergolong tinggi. Disarankan segera melakukan pemeriksaan lanjutan bersama dokter di Poliklinik Umum."
        };
      }
    },

    kolesterol: {
      judul: "Hasil Pengukuran: Kolesterol Total",
      satuan: "Satuan: mg/dL",
      poliHref: "pendaftaran.html?poli=UMUM",
      poliLabel: "Daftar ke Poli Umum",
      inputs: [
        { id: "inputKolesterol", label: "Kolesterol Total (mg/dL)", placeholder: "Contoh: 180", step: "1" }
      ],
      segmen: [
        { label: "Normal", sub: "(<200)", warna: "#2FB36D" },
        { label: "Perbatasan", sub: "(200–239)", warna: "#F4C430" },
        { label: "Tinggi", sub: "(≥240)", warna: "#E04F4F" }
      ],
      hitung: function () {
        const kol = parseFloat(document.getElementById("inputKolesterol").value);
        if (isNaN(kol)) return { error: "Mohon isi kadar kolesterol total dengan angka." };
        if (kol <= 0) return { error: "Kadar kolesterol harus lebih besar dari 0." };
        if (kol > 600) return { error: "Masukkan nilai kolesterol yang wajar (1–600 mg/dL)." };

        const nilaiTeks = Math.round(kol) + " mg/dL";

        if (kol < 200) {
          return {
            nilai: "Kolesterol Total: " + nilaiTeks,
            status: "Normal (Diinginkan)",
            kelas: "status-skrining-hijau",
            posisi: mapLin(kol, 100, 200, 0.05, 0.31),
            saran: "Kadar kolesterol total Anda berada dalam rentang normal. Pertahankan konsumsi sayur, buah, serat, dan olahraga teratur."
          };
        }
        if (kol < 240) {
          return {
            nilai: "Kolesterol Total: " + nilaiTeks,
            status: "Perbatasan (Waspada)",
            kelas: "status-skrining-kuning",
            posisi: mapLin(kol, 200, 240, 0.36, 0.64),
            saran: "Kolesterol total Anda berada di batas atas. Kurangi gorengan dan lemak jenuh, lalu evaluasi ulang bersama dokter."
          };
        }
        return {
          nilai: "Kolesterol Total: " + nilaiTeks,
          status: "Tinggi",
          kelas: "status-skrining-merah",
          posisi: mapLin(kol, 240, 340, 0.69, 0.96),
          saran: "Kolesterol total Anda tergolong tinggi. Disarankan segera berkonsultasi di Poliklinik Umum untuk pemeriksaan profil lipid lengkap."
        };
      }
    }
  };

  let jenisAktif = "bmi";

  // Helper membuat titik polar (0 derajat = kiri/9 o'clock, 180 derajat = kanan/3 o'clock)
  function titikPolar(r, sudutDerajat) {
    const rad = ((180 + sudutDerajat) * Math.PI) / 180;
    return {
      x: CX + r * Math.cos(rad),
      y: CY + r * Math.sin(rad)
    };
  }

  function buatElSvg(tag, attrs) {
    const el = document.createElementNS(SVG_NS, tag);
    Object.keys(attrs).forEach(function (k) {
      el.setAttribute(k, attrs[k]);
    });
    return el;
  }

  // Gambar ulang segmen warna setengah lingkaran dan label bahasa Indonesia
  function gambarGauge(segmenList) {
    gaugeSegmen.innerHTML = "";
    gaugeLabelGrup.innerHTML = "";
    legendaGauge.innerHTML = "";

    const total = segmenList.length;
    const lebarSudut = 180 / total;
    const celah = 1.2; // celah kecil antar segmen warna agar jelas

    segmenList.forEach(function (seg, i) {
      const a1 = i * lebarSudut + celah / 2;
      const a2 = (i + 1) * lebarSudut - celah / 2;

      const p1 = titikPolar(R_LUAR, a1);
      const p2 = titikPolar(R_LUAR, a2);
      const p3 = titikPolar(R_DALAM, a2);
      const p4 = titikPolar(R_DALAM, a1);

      const d = [
        "M", p1.x.toFixed(2), p1.y.toFixed(2),
        "A", R_LUAR, R_LUAR, 0, 0, 1, p2.x.toFixed(2), p2.y.toFixed(2),
        "L", p3.x.toFixed(2), p3.y.toFixed(2),
        "A", R_DALAM, R_DALAM, 0, 0, 0, p4.x.toFixed(2), p4.y.toFixed(2),
        "Z"
      ].join(" ");

      gaugeSegmen.appendChild(buatElSvg("path", {
        d: d,
        fill: seg.warna,
        stroke: "var(--permukaan)",
        "stroke-width": "1.5"
      }));

      // Posisi label di luar busur
      const tengah = (i + 0.5) * lebarSudut;
      const pLabel = titikPolar(R_LUAR + 24, tengah);
      let anchor = "middle";
      if (tengah < 60) anchor = "end";
      else if (tengah > 120) anchor = "start";

      const txt = buatElSvg("text", {
        x: pLabel.x.toFixed(2),
        y: (pLabel.y - 2).toFixed(2),
        "text-anchor": anchor,
        "class": "gauge-label"
      });
      txt.textContent = seg.label;
      gaugeLabelGrup.appendChild(txt);

      const sub = buatElSvg("text", {
        x: pLabel.x.toFixed(2),
        y: (pLabel.y + 11).toFixed(2),
        "text-anchor": anchor,
        "class": "gauge-sublabel"
      });
      sub.textContent = seg.sub;
      gaugeLabelGrup.appendChild(sub);

      // Legenda ringkas di bawah SVG (membantu keterbacaan di HP)
      const item = document.createElement("span");
      item.className = "legenda-item";
      const titik = document.createElement("span");
      titik.className = "legenda-titik";
      titik.style.backgroundColor = seg.warna;
      const nama = document.createElement("span");
      nama.textContent = seg.label + " " + seg.sub;
      item.appendChild(titik);
      item.appendChild(nama);
      legendaGauge.appendChild(item);
    });
  }

  function aturJarum(posisi01) {
    const derajat = -90 + clamp(posisi01, 0, 1) * 180;
    gaugeJarum.style.transform = "rotate(" + derajat.toFixed(1) + "deg)";
  }

  function resetTampilanHasil() {
    pesanError.textContent = "";
    badgeStatus.className = "hasil-badge-skrining badge-poli";
    badgeStatus.textContent = "Belum ada hasil";
    teksNilai.textContent = "—";
    teksSaran.innerHTML = "Masukkan data pada formulir lalu tekan tombol <strong>Hitung Hasil</strong> untuk melihat posisi jarum dan saran awal.";
    aturJarum(0.5);
  }

  function aktifkanJenis(jenis, gulirKePanel) {
    if (!konfigurasi[jenis]) jenis = "bmi";
    jenisAktif = jenis;
    const cfg = konfigurasi[jenis];

    // Sorot kartu aktif
    kartuSemua.forEach(function (k) {
      const cocok = k.getAttribute("data-jenis") === jenis;
      k.classList.toggle("aktif", cocok);
      k.setAttribute("aria-selected", cocok ? "true" : "false");
    });

    // Judul, satuan & tombol rekomendasi poli
    judulPanel.textContent = cfg.judul;
    badgeSatuan.textContent = cfg.satuan;
    tombolRekomendasi.href = cfg.poliHref;
    tombolRekomendasi.textContent = cfg.poliLabel;

    // Render ulang form input
    wadahInput.innerHTML = "";
    cfg.inputs.forEach(function (inp) {
      const grup = document.createElement("div");
      grup.className = "mb-3";
      const label = document.createElement("label");
      label.className = "form-label";
      label.setAttribute("for", inp.id);
      label.textContent = inp.label;
      const input = document.createElement("input");
      input.type = "number";
      input.id = inp.id;
      input.className = "form-control";
      input.placeholder = inp.placeholder;
      input.step = inp.step || "1";
      input.min = "0";
      input.inputMode = "decimal";
      grup.appendChild(label);
      grup.appendChild(input);
      wadahInput.appendChild(grup);
    });

    gambarGauge(cfg.segmen);
    resetTampilanHasil();

    if (gulirKePanel && panelSkrining) {
      panelSkrining.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  // Event klik & keyboard pada 4 kartu pilihan
  kartuSemua.forEach(function (kartu) {
    kartu.addEventListener("click", function () {
      const jenis = kartu.getAttribute("data-jenis");
      if (jenis) {
        aktifkanJenis(jenis, true);
        if (history.replaceState) history.replaceState(null, "", "#" + jenis);
      }
    });
    kartu.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        kartu.click();
      }
    });
  });

  // Submit form hitung hasil
  formSkrining.addEventListener("submit", function (e) {
    e.preventDefault();
    const hasil = konfigurasi[jenisAktif].hitung();
    if (hasil.error) {
      pesanError.textContent = hasil.error;
      return;
    }
    pesanError.textContent = "";
    badgeStatus.className = "hasil-badge-skrining " + hasil.kelas;
    badgeStatus.textContent = hasil.status;
    teksNilai.textContent = hasil.nilai;
    teksSaran.textContent = hasil.saran;
    aturJarum(hasil.posisi);
  });

  // Tombol Reset
  tombolReset.addEventListener("click", function () {
    formSkrining.reset();
    resetTampilanHasil();
  });

  // Baca hash URL saat pertama kali dibuka atau berubah
  function cekHash(gulir) {
    const h = (window.location.hash || "").replace("#", "").toLowerCase();
    if (konfigurasi[h]) {
      aktifkanJenis(h, gulir);
    } else {
      aktifkanJenis("bmi", false);
    }
  }

  window.addEventListener("hashchange", function () {
    cekHash(true);
  });

  cekHash(Boolean(window.location.hash));
})();
