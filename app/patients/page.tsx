"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Patient } from "@/types";
import { PatientService, initializeData } from "@/services/dataService";
import Table from "@/components/ui/Table";
import Modal from "@/components/ui/Modal";
import FormInput from "@/components/ui/FormInput";
import Alert from "@/components/ui/Alert";
import Button from "@/components/ui/Button";

type PatientForm = {
  nama: string;
  umur: number;
  nomorIdentitas: string;
  tanggalLahir: string;
  alamat: string;
  noHp: string;
  kategori: Patient["kategori"];
  statusKesehatan: Patient["statusKesehatan"];
  catatan: string;
};

const emptyForm: PatientForm = {
  nama: "",
  umur: 0,
  nomorIdentitas: "",
  tanggalLahir: "",
  alamat: "",
  noHp: "",
  kategori: "bayi",
  statusKesehatan: "sehat",
  catatan: "",
};

export default function PatientsPage() {
  const [patients, setPatients] = useState<Patient[]>(() => {
    initializeData();
    return PatientService.getAll();
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [viewingId, setViewingId] = useState<string | null>(null);
  const [alert, setAlert] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const [formData, setFormData] = useState<PatientForm>(emptyForm);

  function loadPatients() {
    const data = PatientService.getAll();
    setPatients(data);
  }

  const handleOpenModal = (patient?: Patient) => {
    if (patient) {
      setEditingId(patient.id);
      setFormData({
        nama: patient.nama,
        umur: patient.umur,
        nomorIdentitas: patient.nomorIdentitas,
        tanggalLahir: patient.tanggalLahir,
        alamat: patient.alamat,
        noHp: patient.noHp,
        kategori: patient.kategori,
        statusKesehatan: patient.statusKesehatan,
        catatan: patient.catatan || "",
      });
    } else {
      setEditingId(null);
      setFormData(emptyForm);
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.nama || !formData.nomorIdentitas) {
      setAlert({ type: "error", message: "Nama dan Nomor Identitas harus diisi" });
      return;
    }

    try {
      if (editingId) {
        PatientService.update(editingId, {
          ...formData,
          tanggalDaftar:
            PatientService.getById(editingId)?.tanggalDaftar ||
            new Date().toISOString().split("T")[0],
        });
        setAlert({ type: "success", message: "Data pasien berhasil diupdate" });
      } else {
        PatientService.create({
          ...formData,
          tanggalDaftar: new Date().toISOString().split("T")[0],
        });
        setAlert({ type: "success", message: "Data pasien berhasil ditambahkan" });
      }

      loadPatients();
      setIsModalOpen(false);
    } catch {
      setAlert({ type: "error", message: "Terjadi kesalahan" });
    }
  };

  const handleDelete = (id: string) => {
    if (window.confirm("Yakin ingin menghapus data ini?")) {
      try {
        PatientService.delete(id);
        setAlert({ type: "success", message: "Data pasien berhasil dihapus" });
        loadPatients();
      } catch {
        setAlert({ type: "error", message: "Terjadi kesalahan" });
      }
    }
  };

  const viewing = patients.find((p) => p.id === viewingId);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Data Pasien</h1>
        <Button onClick={() => handleOpenModal()} variant="primary">
          <Plus size={18} className="mr-2 inline" /> Tambah Pasien
        </Button>
      </div>

      {alert && (
        <Alert
          type={alert.type}
          message={alert.message}
          onClose={() => setAlert(null)}
        />
      )}

      <Table
        columns={[
          { key: "nama", label: "Nama" },
          { key: "kategori", label: "Kategori" },
          { key: "umur", label: "Umur (tahun)" },
          {
            key: "statusKesehatan",
            label: "Status",
            render: (value) => (
              <span
                className={`px-2 py-1 rounded text-xs font-medium ${
                  value === "sehat"
                    ? "bg-green-100 text-green-700"
                    : value === "berisiko"
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {String(value)}
              </span>
            ),
          },
        ]}
        data={patients}
        actions={[
          {
            label: "Lihat",
            onClick: (row) => setViewingId(String((row as { id: string }).id)),
            variant: "primary",
          },
          {
            label: "Edit",
            onClick: (row) => handleOpenModal(row as Patient),
            variant: "secondary",
          },
          {
            label: "Hapus",
            onClick: (row) => handleDelete(String((row as { id: string }).id)),
            variant: "danger",
          },
        ]}
      />

      {/* Modal Tambah/Edit */}
      <Modal
        isOpen={isModalOpen && !viewingId}
        title={editingId ? "Edit Pasien" : "Tambah Pasien Baru"}
        onClose={() => setIsModalOpen(false)}
        size="lg"
      >
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-2 gap-4">
            <FormInput
              label="Nama Lengkap"
              name="nama"
              value={formData.nama}
              onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
              placeholder="Contoh: Siti Aminah"
              required
            />
            <FormInput
              label="Nomor Identitas"
              name="nomorIdentitas"
              value={formData.nomorIdentitas}
              onChange={(e) => setFormData({ ...formData, nomorIdentitas: e.target.value })}
              placeholder="KTP/KK"
              required
            />
            <FormInput
              label="Tanggal Lahir"
              name="tanggalLahir"
              type="date"
              value={formData.tanggalLahir}
              onChange={(e) => setFormData({ ...formData, tanggalLahir: e.target.value })}
            />
            <FormInput
              label="Umur (tahun)"
              name="umur"
              type="number"
              value={formData.umur}
              onChange={(e) => setFormData({ ...formData, umur: parseInt(e.target.value) })}
            />
            <FormInput
              label="Kategori"
              name="kategori"
              type="select"
              value={formData.kategori}
              onChange={(e) => setFormData({ ...formData, kategori: e.target.value as Patient["kategori"] })}
              options={[
                { value: "bayi", label: "Bayi (0-1 tahun)" },
                { value: "balita", label: "Balita (1-5 tahun)" },
                { value: "ibu_menyusui", label: "Ibu Menyusui" },
                { value: "bumil", label: "Ibu Hamil" },
                { value: "lansia", label: "Lansia (60+ tahun)" },
              ]}
            />
            <FormInput
              label="Status Kesehatan"
              name="statusKesehatan"
              type="select"
              value={formData.statusKesehatan}
              onChange={(e) => setFormData({ ...formData, statusKesehatan: e.target.value as Patient["statusKesehatan"] })}
              options={[
                { value: "sehat", label: "Sehat" },
                { value: "berisiko", label: "Berisiko" },
                { value: "sakit", label: "Sakit" },
              ]}
            />
          </div>
          <FormInput
            label="Nomor Telepon"
            name="noHp"
            value={formData.noHp}
            onChange={(e) => setFormData({ ...formData, noHp: e.target.value })}
            placeholder="08xxxxxxxxxx"
          />
          <FormInput
            label="Alamat"
            name="alamat"
            type="textarea"
            value={formData.alamat}
            onChange={(e) => setFormData({ ...formData, alamat: e.target.value })}
            placeholder="Masukkan alamat lengkap"
          />
          <FormInput
            label="Catatan"
            name="catatan"
            type="textarea"
            value={formData.catatan}
            onChange={(e) => setFormData({ ...formData, catatan: e.target.value })}
            placeholder="Catatan tambahan (opsional)"
          />

          <div className="flex gap-3 mt-6">
            <Button type="submit" variant="primary">
              {editingId ? "Update" : "Simpan"}
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={() => setIsModalOpen(false)}
            >
              Batal
            </Button>
          </div>
        </form>
      </Modal>

      {/* Modal Detail Pasien */}
      <Modal
        isOpen={!!viewingId}
        title="Detail Pasien"
        onClose={() => setViewingId(null)}
      >
        {viewing && (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="text-sm text-gray-600">Nama</p>
                <p className="font-semibold">{viewing.nama}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Umur</p>
                <p className="font-semibold">{viewing.umur} tahun</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Kategori</p>
                <p className="font-semibold">{viewing.kategori}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Status Kesehatan</p>
                <p className="font-semibold">{viewing.statusKesehatan}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">No. Identitas</p>
                <p className="font-semibold">{viewing.nomorIdentitas}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">No. Telepon</p>
                <p className="font-semibold">{viewing.noHp}</p>
              </div>
            </div>
            <div>
              <p className="text-sm text-gray-600">Alamat</p>
              <p className="font-semibold">{viewing.alamat}</p>
            </div>
            {viewing.catatan && (
              <div>
                <p className="text-sm text-gray-600">Catatan</p>
                <p>{viewing.catatan}</p>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}