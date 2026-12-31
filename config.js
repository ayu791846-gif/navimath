/* ============ PENGATURAN NAVIMATH ============
   File kecil ini boleh diedit langsung di GitHub (ikon pensil).
   Setelah disimpan, Vercel memperbarui situs otomatis.            */
window.NAVIMATH_CONFIG = {
  // URL Web App Google Apps Script untuk mengumpulkan nilai mahasiswa.
  // Kosongkan ("") bila belum dipakai; nilai tetap tersimpan di HP masing-masing.
  SHEET_URL: "",

  // Nama lembaga: tampil di halaman Tentang dan di sertifikat.
  ORG: "",

  // Nilai minimum posttest untuk mendapat sertifikat.
  PASS_SCORE: 70,

  // Tautan materi geogebra.org untuk AR di aplikasi GeoGebra 3D Calculator.
  // Isi setelah ketiga file .ggb diunggah ke geogebra.org. Biarkan "" bila belum.
  AR_LINKS: {
    1: "",   // SB-1-Eksplorasi
    2: "",   // SB-2-Aturan
    3: ""    // SB-3-Navigasi
  }
};
