import { Users, AlertTriangle, BarChart, ArrowRight } from "lucide-react";
import Link from "next/link";
import ModuleCard from "../ui/ModuleCard";

export default function ModuleSection() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-bold text-slate-900">Modul Sistem</h2>
        <Link href="/patients" className="inline-flex items-center gap-1 text-sm font-medium text-sky-700 hover:text-sky-900">
          Kelola data <ArrowRight size={16} />
        </Link>
      </div>

      <div className="space-y-3">
        <ModuleCard
          title="Data & Rekam Pasien"
          desc="Pencatatan dan Pengelolaan data"
          icon={<Users />}
          color="bg-slate-50"
        />

        <ModuleCard
          title="Growth & Health Monitoring"
          desc="Pantau pertumbuhan anak, status gizi, dan indikator kesehatan dasar"
          icon={<AlertTriangle />}
          color="bg-orange-50"
        />

        <ModuleCard
          title="Screening & Early Detection"
          desc="Deteksi risiko stunting, gizi kurang, dan tekanan darah tinggi"
          icon={<BarChart />}
          color="bg-amber-50"
        />

        <ModuleCard
          title="Laporan & Statistik"
          desc="Reporting dan Administrasi"
          icon={<BarChart />}
          color="bg-emerald-50"
        />
      </div>
    </div>
  );
}