"use client";

import { useState } from "react";
import { Users, TrendingUp, AlertTriangle, FileText } from "lucide-react";
import CardStat from "../ui/CardStat";
import { initializeData, PatientService, ScreeningService, ActivityService } from "@/services/dataService";

export default function StatsSection() {
  const [stats] = useState(() => {
    initializeData();
    const patients = PatientService.getAll();
    const activities = ActivityService.getAll();
    const screenings = ScreeningService.getAll();
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();

    return {
      totalPatients: patients.length,
      totalActivities: activities.length,
      totalRisk: screenings.filter((item) => item.hasilRisiko !== "normal").length,
      monthlyPatients: patients.filter((item) => {
        const date = new Date(item.tanggalDaftar);
        return date.getMonth() === currentMonth && date.getFullYear() === currentYear;
      }).length,
    };
  });

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4 mb-8">
      <CardStat
        title="Total"
        value={stats.totalPatients}
        subtitle="Pasien Terdaftar"
        color="bg-gradient-to-br from-sky-500 to-blue-600"
        icon={<Users />}
      />
      <CardStat
        title="Aktivitas"
        value={stats.totalActivities}
        subtitle="Total Kunjungan"
        color="bg-gradient-to-br from-emerald-500 to-green-600"
        icon={<TrendingUp />}
      />
      <CardStat
        title="Perhatian"
        value={stats.totalRisk}
        subtitle="Pasien Berisiko"
        color="bg-gradient-to-br from-orange-500 to-amber-600"
        icon={<AlertTriangle />}
      />
      <CardStat
        title="Bulan Ini"
        value={stats.monthlyPatients}
        subtitle="Pasien Terdaftar"
        color="bg-gradient-to-br from-violet-500 to-fuchsia-600"
        icon={<FileText />}
      />
    </div>
  );
}