"use client";

import { useRef, useState } from "react";
import { Plus } from "lucide-react";
import { Patient, ScreeningResult } from "@/types";
import { initializeData, PatientService, ScreeningService } from "@/services/dataService";
import Table from "@/components/ui/Table";
import Modal from "@/components/ui/Modal";
import FormInput from "@/components/ui/FormInput";
import Alert from "@/components/ui/Alert";
import Button from "@/components/ui/Button";

export default function ScreeningPage() {
  const formSectionRef = useRef<HTMLDivElement | null>(null);
  const [screenings, setScreenings] = useState<ScreeningResult[]>(() => {
    initializeData();
    return ScreeningService.getAll();
  });
  const [patients, setPatients] = useState<Patient[]>(() => PatientService.getAll());
  const [selectedScreening, setSelectedScreening] = useState<ScreeningResult | null>(null);
  const [alert, setAlert] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const [formData, setFormData] = useState({
    patientId: "",
    statusGizi: "baik" as "baik" | "kurang" | "buruk",
    beratBadan: "",
    tinggiBadan: "",
    lingkarKepala: "",
    tekananDarah: "",
    riwayatImunisasi: "",
    kondisiIbuMenyusui: "",
    kondisiUmum: "",
    hasilRisiko: "normal" as ScreeningResult["hasilRisiko"],
    rekomendasi: "",
    catatan: "",
  });

  function refreshData() {
    setPatients(PatientService.getAll());
    setScreenings(ScreeningService.getAll());
  }

  function resetForm() {
    setFormData({
      patientId: "",
      statusGizi: "baik",
      beratBadan: "",
      tinggiBadan: "",
      lingkarKepala: "",
      tekananDarah: "",
      riwayatImunisasi: "",
      kondisiIbuMenyusui: "",
      kondisiUmum: "",
      hasilRisiko: "normal",
      rekomendasi: "",
      catatan: "",
    });
  }

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    const patient = PatientService.getById(formData.patientId);
    if (!patient) {
      setAlert({ type: "error", message: "Pasien belum dipilih." });
      return;
    }

    const result = ScreeningService.create({
      patientId: patient.id,
      patientName: patient.nama,
      tanggal: new Date().toISOString().slice(0, 10),
      statusGizi: formData.statusGizi,
      beratBadan: formData.beratBadan ? Number(formData.beratBadan) : undefined,
      tinggiBadan: formData.tinggiBadan ? Number(formData.tinggiBadan) : undefined,
      lingkarKepala: formData.lingkarKepala ? Number(formData.lingkarKepala) : undefined,
      tekananDarah: formData.tekananDarah,
      riwayatImunisasi: formData.riwayatImunisasi,
      kondisiIbuMenyusui: formData.kondisiIbuMenyusui,
      kondisiUmum: formData.kondisiUmum,
      hasilRisiko: formData.hasilRisiko,
      rekomendasi: formData.rekomendasi,
      catatan: formData.catatan,
    });

    PatientService.update(patient.id, {
      statusKesehatan:
        result.hasilRisiko === "normal"
          ? "sehat"
          : result.hasilRisiko === "berisiko"
          ? "berisiko"
          : "sakit",
    });

    setAlert({ type: "success", message: "Screening berhasil disimpan." });
    resetForm();
    refreshData();
  };

  const handleDelete = (id: string) => {
    if (!window.confirm("Hapus hasil screening ini?")) return;
    ScreeningService.delete(id);
    setAlert({ type: "success", message: "Screening berhasil dihapus." });
    refreshData();
  };

  const stats = ScreeningService.getStats();

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Screening</h1>
          <p className="text-sm text-slate-500">Pantau risiko kesehatan dengan data lokal.</p>
        </div>
        <Button
          onClick={() => formSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })}
          variant="primary"
        >
          <Plus size={18} className="mr-2 inline" /> Tambah Screening
        </Button>
      </div>

      {alert && <Alert type={alert.type} message={alert.message} onClose={() => setAlert(null)} />}

      <div className="mb-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl bg-sky-600 p-5 text-white"><p className="text-sm text-white/80">Total Screening</p><p className="text-3xl font-bold">{stats.total}</p></div>
        <div className="rounded-2xl bg-emerald-600 p-5 text-white"><p className="text-sm text-white/80">Normal</p><p className="text-3xl font-bold">{stats.normal}</p></div>
        <div className="rounded-2xl bg-amber-500 p-5 text-white"><p className="text-sm text-white/80">Berisiko</p><p className="text-3xl font-bold">{stats.berisiko}</p></div>
        <div className="rounded-2xl bg-rose-600 p-5 text-white"><p className="text-sm text-white/80">Risiko Tinggi</p><p className="text-3xl font-bold">{stats.tinggi}</p></div>
      </div>

      <div ref={formSectionRef} className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Form Screening</h2>
            <p className="text-sm text-slate-500">Isi indikator pertumbuhan, gizi, imunisasi, dan deteksi dini langsung di halaman ini.</p>
          </div>
          <Button type="button" variant="secondary" onClick={resetForm}>
            Reset Form
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <FormInput
            label="Pilih Pasien"
            name="patientId"
            type="select"
            value={formData.patientId}
            onChange={(e) => setFormData({ ...formData, patientId: e.target.value })}
            options={patients.map((patient) => ({ value: patient.id, label: patient.nama }))}
            required
          />

          <FormInput
            label="Status Gizi"
            name="statusGizi"
            type="select"
            value={formData.statusGizi}
            onChange={(e) => setFormData({ ...formData, statusGizi: e.target.value as "baik" | "kurang" | "buruk" })}
            options={[
              { value: "baik", label: "Baik" },
              { value: "kurang", label: "Kurang" },
              { value: "buruk", label: "Buruk" },
            ]}
          />

          <div className="grid gap-4 md:grid-cols-2">
            <FormInput label="Berat Badan" name="beratBadan" type="number" value={formData.beratBadan} onChange={(e) => setFormData({ ...formData, beratBadan: e.target.value })} />
            <FormInput label="Tinggi Badan" name="tinggiBadan" type="number" value={formData.tinggiBadan} onChange={(e) => setFormData({ ...formData, tinggiBadan: e.target.value })} />
          </div>

          <FormInput label="Lingkar Kepala" name="lingkarKepala" type="number" value={formData.lingkarKepala} onChange={(e) => setFormData({ ...formData, lingkarKepala: e.target.value })} />

          <FormInput label="Tekanan Darah" name="tekananDarah" value={formData.tekananDarah} onChange={(e) => setFormData({ ...formData, tekananDarah: e.target.value })} />
          <FormInput label="Riwayat Imunisasi" name="riwayatImunisasi" type="textarea" value={formData.riwayatImunisasi} onChange={(e) => setFormData({ ...formData, riwayatImunisasi: e.target.value })} />
          <FormInput label="Kondisi Ibu Menyusui" name="kondisiIbuMenyusui" type="textarea" value={formData.kondisiIbuMenyusui} onChange={(e) => setFormData({ ...formData, kondisiIbuMenyusui: e.target.value })} />
          <FormInput label="Kondisi Umum" name="kondisiUmum" type="textarea" value={formData.kondisiUmum} onChange={(e) => setFormData({ ...formData, kondisiUmum: e.target.value })} />
          <FormInput label="Hasil Risiko" name="hasilRisiko" type="select" value={formData.hasilRisiko} onChange={(e) => setFormData({ ...formData, hasilRisiko: e.target.value as ScreeningResult["hasilRisiko"] })} options={[{ value: "normal", label: "Normal" }, { value: "berisiko", label: "Berisiko" }, { value: "tinggi", label: "Tinggi" }]} />
          <FormInput label="Rekomendasi" name="rekomendasi" type="textarea" value={formData.rekomendasi} onChange={(e) => setFormData({ ...formData, rekomendasi: e.target.value })} />
          <FormInput label="Catatan" name="catatan" type="textarea" value={formData.catatan} onChange={(e) => setFormData({ ...formData, catatan: e.target.value })} />

          <div className="flex gap-3 pt-2">
            <Button type="submit" variant="success">Simpan Screening</Button>
            <Button type="button" variant="secondary" onClick={resetForm}>Batal</Button>
          </div>
        </form>
      </div>

      <Table
        columns={[
          { key: "patientName", label: "Pasien" },
          { key: "tanggal", label: "Tanggal" },
          { key: "hasilRisiko", label: "Hasil" },
        ]}
        data={screenings}
        actions={[
          { label: "Lihat", onClick: (row) => setSelectedScreening(row as ScreeningResult), variant: "primary" },
          { label: "Hapus", onClick: (row) => handleDelete(String((row as { id: string }).id)), variant: "danger" },
        ]}
      />

      <Modal
        isOpen={!!selectedScreening}
        title="Detail Screening"
        onClose={() => setSelectedScreening(null)}
      >
        {selectedScreening && (
          <div className="space-y-3 text-sm">
            <p><span className="font-semibold">Pasien:</span> {selectedScreening.patientName}</p>
            <p><span className="font-semibold">Tanggal:</span> {selectedScreening.tanggal}</p>
            <p><span className="font-semibold">Status Gizi:</span> {selectedScreening.statusGizi ?? "-"}</p>
            <p><span className="font-semibold">Berat Badan:</span> {selectedScreening.beratBadan ?? "-"}</p>
            <p><span className="font-semibold">Tinggi Badan:</span> {selectedScreening.tinggiBadan ?? "-"}</p>
            <p><span className="font-semibold">Lingkar Kepala:</span> {selectedScreening.lingkarKepala ?? "-"}</p>
            <p><span className="font-semibold">Tekanan Darah:</span> {selectedScreening.tekananDarah ?? "-"}</p>
            <p><span className="font-semibold">Riwayat Imunisasi:</span> {selectedScreening.riwayatImunisasi ?? "-"}</p>
            <p><span className="font-semibold">Kondisi Ibu Menyusui:</span> {selectedScreening.kondisiIbuMenyusui ?? "-"}</p>
            <p><span className="font-semibold">Kondisi Umum:</span> {selectedScreening.kondisiUmum ?? "-"}</p>
            <p><span className="font-semibold">Hasil:</span> {selectedScreening.hasilRisiko}</p>
            <p><span className="font-semibold">Rekomendasi:</span> {selectedScreening.rekomendasi}</p>
          </div>
        )}
      </Modal>
    </div>
  );
}