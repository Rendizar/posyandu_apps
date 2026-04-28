import { Info } from "lucide-react";

export default function InfoBox() {
  return (
    <div className="mt-6 flex gap-4 rounded-2xl border border-sky-200 bg-sky-50 p-5">
      <div className="h-fit rounded-full bg-sky-100 p-2">
        <Info className="text-blue-500" />
      </div>

      <div>
        <h3 className="mb-1 font-semibold text-sky-700">
          Informasi Sistem
        </h3>
        <p className="text-sm leading-relaxed text-sky-700">
          Sistem ini menggunakan data demo lokal. Data tidak akan tersimpan secara permanen.
          Untuk menyimpan data secara permanen dan mendukung akses multi-user,
          hubungkan sistem dengan database Supabase.
        </p>
      </div>
    </div>
  );
}