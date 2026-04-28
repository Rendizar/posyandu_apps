"use client";

import { useState } from "react";
import { Download, RefreshCcw } from "lucide-react";
import { Report } from "@/types";
import { initializeData, ReportService } from "@/services/dataService";
import Table from "@/components/ui/Table";
import Alert from "@/components/ui/Alert";
import Button from "@/components/ui/Button";

export default function ReportsPage() {
  const [reports, setReports] = useState<Report[]>(() => {
    initializeData();
    return ReportService.getAll();
  });
  const [alert, setAlert] = useState<{ type: "success" | "error"; message: string } | null>(null);

  function loadReports() {
    setReports(ReportService.getAll());
  }

  const generateCurrentReport = () => {
    const now = new Date();
    ReportService.generateMonthlyReport(now.getMonth() + 1, now.getFullYear());
    setAlert({ type: "success", message: "Laporan bulanan berhasil dibuat." });
    loadReports();
  };

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Laporan</h1>
          <p className="text-sm text-slate-500">Rekap data pasien, screening, dan kunjungan.</p>
        </div>
        <div className="flex gap-3">
          <Button onClick={generateCurrentReport} variant="primary">
            <Download size={18} className="mr-2 inline" /> Generate Laporan
          </Button>
          <Button onClick={loadReports} variant="secondary">
            <RefreshCcw size={18} className="mr-2 inline" /> Refresh
          </Button>
        </div>
      </div>

      {alert && <Alert type={alert.type} message={alert.message} onClose={() => setAlert(null)} />}

      <Table
        columns={[
          { key: "bulan", label: "Bulan" },
          { key: "tahun", label: "Tahun" },
          { key: "totalPasien", label: "Total Pasien" },
          { key: "totalKunjungan", label: "Kunjungan" },
          { key: "totalScreening", label: "Screening" },
          { key: "pasienBerisiko", label: "Berisiko" },
        ]}
        data={reports}
      />
    </div>
  );
}