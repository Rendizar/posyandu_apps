// Tipe data untuk Pasien
export interface Patient {
  id: string;
  nama: string;
  umur: number;
  nomorIdentitas: string;
  tanggalLahir: string;
  alamat: string;
  noHp: string;
  kategori: "bayi" | "balita" | "ibu_menyusui" | "bumil" | "lansia";
  statusKesehatan: "sehat" | "berisiko" | "sakit";
  tanggalDaftar: string;
  catatan?: string;
}

// Tipe data untuk Aktivitas/Kunjungan
export interface Activity {
  id: string;
  patientId: string;
  patientName: string;
  kategori: string;
  tanggal: string;
  tipe: "pemeriksaan" | "konsultasi" | "vaksinasi" | "kunjungan_rumah";
  hasil?: string;
}

// Tipe data untuk Screening
export interface ScreeningResult {
  id: string;
  patientId: string;
  patientName: string;
  tanggal: string;
  statusGizi?: "baik" | "kurang" | "buruk";
  beratBadan?: number;
  tinggiBadan?: number;
  lingkarKepala?: number;
  tekananDarah?: string;
  riwayatImunisasi?: string;
  kondisiIbuMenyusui?: string;
  kondisiUmum?: string;
  hasilRisiko: "normal" | "berisiko" | "tinggi";
  rekomendasi: string;
  catatan?: string;
}

// Tipe data untuk Laporan
export interface Report {
  id: string;
  bulan: number;
  tahun: number;
  totalPasien: number;
  totalKunjungan: number;
  totalScreening: number;
  pasienBerisiko: number;
  kategoriBayi: number;
  kategoriBalita: number;
  kategoriIbuMenyusui: number;
  kategoriBumil: number;
  kategoriLansia: number;
}
