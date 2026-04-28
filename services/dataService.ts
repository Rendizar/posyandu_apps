import { Patient, Activity, ScreeningResult, Report } from "@/types";

const PATIENTS_KEY = "posyandu_patients";
const ACTIVITIES_KEY = "posyandu_activities";
const SCREENING_KEY = "posyandu_screening";
const REPORTS_KEY = "posyandu_reports";

const generateId = (prefix: string): string => {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return `${prefix}-${crypto.randomUUID()}`;
  }

  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
};

// ========== PATIENT SERVICE ==========
export const PatientService = {
  // Ambil semua pasien
  getAll: (): Patient[] => {
    if (typeof window === "undefined") return [];
    const data = localStorage.getItem(PATIENTS_KEY);
    return data ? JSON.parse(data) : [];
  },

  // Ambil pasien berdasarkan ID
  getById: (id: string): Patient | null => {
    const patients = PatientService.getAll();
    return patients.find((p) => p.id === id) || null;
  },

  // Tambah pasien baru
  create: (patient: Omit<Patient, "id">): Patient => {
    const patients = PatientService.getAll();
    const newPatient: Patient = {
      ...patient,
      id: generateId("PAT"),
    };
    patients.push(newPatient);
    localStorage.setItem(PATIENTS_KEY, JSON.stringify(patients));
    return newPatient;
  },

  // Update pasien
  update: (id: string, data: Partial<Patient>): Patient | null => {
    const patients = PatientService.getAll();
    const index = patients.findIndex((p) => p.id === id);
    if (index === -1) return null;
    patients[index] = { ...patients[index], ...data };
    localStorage.setItem(PATIENTS_KEY, JSON.stringify(patients));
    return patients[index];
  },

  // Hapus pasien
  delete: (id: string): boolean => {
    const patients = PatientService.getAll();
    const filtered = patients.filter((p) => p.id !== id);
    localStorage.setItem(PATIENTS_KEY, JSON.stringify(filtered));
    return filtered.length < patients.length;
  },

  // Statistik pasien
  getStats: () => {
    const patients = PatientService.getAll();
    return {
      total: patients.length,
      bayi: patients.filter((p) => p.kategori === "bayi").length,
      balita: patients.filter((p) => p.kategori === "balita").length,
      bumil: patients.filter((p) => p.kategori === "bumil").length,
      lansia: patients.filter((p) => p.kategori === "lansia").length,
      sehat: patients.filter((p) => p.statusKesehatan === "sehat").length,
      berisiko: patients.filter((p) => p.statusKesehatan === "berisiko").length,
      sakit: patients.filter((p) => p.statusKesehatan === "sakit").length,
    };
  },
};

// ========== ACTIVITY SERVICE ==========
export const ActivityService = {
  getAll: (): Activity[] => {
    if (typeof window === "undefined") return [];
    const data = localStorage.getItem(ACTIVITIES_KEY);
    const activities: Activity[] = data ? JSON.parse(data) : [];

    const usedIds = new Set<string>();
    let hasDuplicate = false;

    const normalizedActivities = activities.map((activity) => {
      if (!usedIds.has(activity.id)) {
        usedIds.add(activity.id);
        return activity;
      }

      hasDuplicate = true;
      const newId = generateId("ACT");
      usedIds.add(newId);
      return { ...activity, id: newId };
    });

    if (hasDuplicate) {
      localStorage.setItem(ACTIVITIES_KEY, JSON.stringify(normalizedActivities));
    }

    return normalizedActivities;
  },

  create: (activity: Omit<Activity, "id">): Activity => {
    const activities = ActivityService.getAll();
    const newActivity: Activity = {
      ...activity,
      id: generateId("ACT"),
    };
    activities.unshift(newActivity); // tambah di awal
    localStorage.setItem(ACTIVITIES_KEY, JSON.stringify(activities));
    return newActivity;
  },

  getByPatientId: (patientId: string): Activity[] => {
    const activities = ActivityService.getAll();
    return activities.filter((a) => a.patientId === patientId);
  },

  getRecent: (limit: number = 5): Activity[] => {
    const activities = ActivityService.getAll();
    return activities.slice(0, limit);
  },

  delete: (id: string): boolean => {
    const activities = ActivityService.getAll();
    const filtered = activities.filter((a) => a.id !== id);
    localStorage.setItem(ACTIVITIES_KEY, JSON.stringify(filtered));
    return filtered.length < activities.length;
  },
};

// ========== SCREENING SERVICE ==========
export const ScreeningService = {
  getAll: (): ScreeningResult[] => {
    if (typeof window === "undefined") return [];
    const data = localStorage.getItem(SCREENING_KEY);
    return data ? JSON.parse(data) : [];
  },

  create: (screening: Omit<ScreeningResult, "id">): ScreeningResult => {
    const screenings = ScreeningService.getAll();
    const newScreening: ScreeningResult = {
      ...screening,
      id: generateId("SCREN"),
    };
    screenings.push(newScreening);
    localStorage.setItem(SCREENING_KEY, JSON.stringify(screenings));
    return newScreening;
  },

  getByPatientId: (patientId: string): ScreeningResult[] => {
    const screenings = ScreeningService.getAll();
    return screenings.filter((s) => s.patientId === patientId);
  },

  getStats: () => {
    const screenings = ScreeningService.getAll();
    return {
      total: screenings.length,
      normal: screenings.filter((s) => s.hasilRisiko === "normal").length,
      berisiko: screenings.filter((s) => s.hasilRisiko === "berisiko").length,
      tinggi: screenings.filter((s) => s.hasilRisiko === "tinggi").length,
    };
  },

  delete: (id: string): boolean => {
    const screenings = ScreeningService.getAll();
    const filtered = screenings.filter((s) => s.id !== id);
    localStorage.setItem(SCREENING_KEY, JSON.stringify(filtered));
    return filtered.length < screenings.length;
  },
};

// ========== REPORT SERVICE ==========
export const ReportService = {
  getAll: (): Report[] => {
    if (typeof window === "undefined") return [];
    const data = localStorage.getItem(REPORTS_KEY);
    return data ? JSON.parse(data) : [];
  },

  generateMonthlyReport: (bulan: number, tahun: number): Report => {
    const patients = PatientService.getAll();
    const activities = ActivityService.getAll();
    const screenings = ScreeningService.getAll();

    const newReport: Report = {
      id: generateId("RPT"),
      bulan,
      tahun,
      totalPasien: patients.length,
      totalKunjungan: activities.filter((a) => {
        const date = new Date(a.tanggal);
        return date.getMonth() === bulan - 1 && date.getFullYear() === tahun;
      }).length,
      totalScreening: screenings.filter((s) => {
        const date = new Date(s.tanggal);
        return date.getMonth() === bulan - 1 && date.getFullYear() === tahun;
      }).length,
      pasienBerisiko: patients.filter((p) => p.statusKesehatan === "berisiko").length,
      kategoriBayi: patients.filter((p) => p.kategori === "bayi").length,
      kategoriBalita: patients.filter((p) => p.kategori === "balita").length,
      kategoriIbuMenyusui: patients.filter((p) => p.kategori === "ibu_menyusui").length,
      kategoriBumil: patients.filter((p) => p.kategori === "bumil").length,
      kategoriLansia: patients.filter((p) => p.kategori === "lansia").length,
    };

    const reports2 = ReportService.getAll();
    const index = reports2.findIndex((r) => r.bulan === bulan && r.tahun === tahun);
    if (index !== -1) {
      reports2[index] = newReport;
    } else {
      reports2.push(newReport);
    }
    localStorage.setItem(REPORTS_KEY, JSON.stringify(reports2));

    return newReport;
  },

  getByMonth: (bulan: number, tahun: number): Report | null => {
    const reports = ReportService.getAll();
    return reports.find((r) => r.bulan === bulan && r.tahun === tahun) || null;
  },
};

// ========== INIT DATA ==========
export const initializeData = () => {
  if (typeof window === "undefined") return;

  const patients = PatientService.getAll();
  if (patients.length === 0) {
    // Tambah sample data
    const samplePatients: Omit<Patient, "id">[] = [
      {
        nama: "Siti Aminah",
        umur: 28,
        nomorIdentitas: "1234567890123456",
        tanggalLahir: "1998-01-15",
        alamat: "Jl. Merdeka No. 123, Jakarta",
        noHp: "081234567890",
        kategori: "bumil",
        statusKesehatan: "sehat",
        tanggalDaftar: "2024-01-20",
      },
      {
        nama: "Budi Santoso",
        umur: 2,
        nomorIdentitas: "9876543210987654",
        tanggalLahir: "2024-03-10",
        alamat: "Jl. Sudirman No. 456, Jakarta",
        noHp: "082345678901",
        kategori: "bayi",
        statusKesehatan: "sehat",
        tanggalDaftar: "2024-03-15",
      },
      {
        nama: "Ani Wijaya",
        umur: 4,
        nomorIdentitas: "5555555555555555",
        tanggalLahir: "2022-06-20",
        alamat: "Jl. Ahmad Yani No. 789, Jakarta",
        noHp: "083456789012",
        kategori: "balita",
        statusKesehatan: "berisiko",
        tanggalDaftar: "2024-02-10",
      },
      {
        nama: "Nyoman Suryanto",
        umur: 72,
        nomorIdentitas: "7777777777777777",
        tanggalLahir: "1952-11-05",
        alamat: "Jl. Gatot Subroto No. 321, Jakarta",
        noHp: "084567890123",
        kategori: "lansia",
        statusKesehatan: "berisiko",
        tanggalDaftar: "2024-01-25",
      },
      {
        nama: "Eka Putri Sari",
        umur: 35,
        nomorIdentitas: "2222222222222222",
        tanggalLahir: "1989-07-22",
        alamat: "Jl. Diponegoro No. 654, Jakarta",
        noHp: "085678901234",
        kategori: "bumil",
        statusKesehatan: "sehat",
        tanggalDaftar: "2024-03-05",
      },
      {
        nama: "Maya Lestari",
        umur: 31,
        nomorIdentitas: "1212121212121212",
        tanggalLahir: "1995-02-11",
        alamat: "Jl. Melati No. 45, Jakarta",
        noHp: "089112233445",
        kategori: "ibu_menyusui",
        statusKesehatan: "sehat",
        tanggalDaftar: "2024-03-12",
      },
      {
        nama: "Rinto Harahap",
        umur: 1,
        nomorIdentitas: "3333333333333333",
        tanggalLahir: "2025-02-01",
        alamat: "Jl. Imam Bonjol No. 987, Jakarta",
        noHp: "086789012345",
        kategori: "bayi",
        statusKesehatan: "sehat",
        tanggalDaftar: "2025-02-05",
      },
      {
        nama: "Dwi Kartini",
        umur: 68,
        nomorIdentitas: "4444444444444444",
        tanggalLahir: "1958-03-14",
        alamat: "Jl. KH Mas Mansyur No. 111, Jakarta",
        noHp: "087890123456",
        kategori: "lansia",
        statusKesehatan: "sehat",
        tanggalDaftar: "2024-01-30",
      },
      {
        nama: "Muhammad Rizki",
        umur: 3,
        nomorIdentitas: "8888888888888888",
        tanggalLahir: "2023-04-17",
        alamat: "Jl. Cikini Raya No. 222, Jakarta",
        noHp: "088901234567",
        kategori: "balita",
        statusKesehatan: "sehat",
        tanggalDaftar: "2024-02-20",
      },
    ];

    samplePatients.forEach((p) => PatientService.create(p));

    // Tambah sample activities
    const allPatients = PatientService.getAll();
    const sampleActivities = [
      { patientId: allPatients[0]?.id, type: "pemeriksaan", name: allPatients[0]?.nama, date: "2026-04-25" },
      { patientId: allPatients[1]?.id, type: "vaksinasi", name: allPatients[1]?.nama, date: "2026-04-24" },
      { patientId: allPatients[2]?.id, type: "konsultasi", name: allPatients[2]?.nama, date: "2026-04-23" },
      { patientId: allPatients[3]?.id, type: "kunjungan_rumah", name: allPatients[3]?.nama, date: "2026-04-22" },
      { patientId: allPatients[4]?.id, type: "pemeriksaan", name: allPatients[4]?.nama, date: "2026-04-20" },
    ];

    sampleActivities.forEach((a) => {
      if (a.patientId) {
        const activityType: Activity["tipe"] =
          a.type === "pemeriksaan" || a.type === "vaksinasi" || a.type === "konsultasi" || a.type === "kunjungan_rumah"
            ? a.type
            : "pemeriksaan";

        ActivityService.create({
          patientId: a.patientId,
          patientName: a.name,
          kategori: "kesehatan",
          tanggal: a.date,
          tipe: activityType,
        });
      }
    });
  }
};
