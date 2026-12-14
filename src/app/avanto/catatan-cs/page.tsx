"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Phone, User, Building, Briefcase, Smartphone, Calendar, MapPin, DollarSign, CreditCard, UserCheck } from "lucide-react";

interface FormData {
  // Data Diri
  namaLengkap: string;
  tempatTanggalLahir: string;
  alamat: string;
  // Pekerjaan
  namaPerusahaan: string;
  alamatPekerjaan: string;
  lamaBekerja: string;
  pendapatan: string;
  // Type HP
  typeHp: string;
  tenor: string;
  dp: string;
  hpBuatSiapa: string;
  yangBayar: string;
}

const emptyForm: FormData = {
  namaLengkap: "",
  tempatTanggalLahir: "",
  alamat: "",
  namaPerusahaan: "",
  alamatPekerjaan: "",
  lamaBekerja: "",
  pendapatan: "",
  typeHp: "",
  tenor: "",
  dp: "",
  hpBuatSiapa: "Diri Sendiri",
  yangBayar: "Diri Sendiri",
};

export default function CatatanCsPage() {
  const [formData, setFormData] = useState<FormData>(emptyForm);

  const formatRupiah = (str: string) => {
    const num = parseInt(str.replace(/[^0-9]/g, "")) || 0;
    return new Intl.NumberFormat("id-ID").format(num);
  };

  const handleRupiahChange = (field: keyof FormData, value: string) => {
    const num = value.replace(/[^0-9]/g, "");
    setFormData({ ...formData, [field]: num });
  };

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const hasAnyInput = Object.values(formData).some(v => v.trim() !== "");

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-950 py-6 px-4 sm:py-8 sm:px-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <header className="mb-4">
          <Link
            href="/avanto"
            className="inline-flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-50 mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali
          </Link>

          <div className="text-center">
            <div className="mx-auto mb-4 p-3 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl inline-block">
              <Phone className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50 tracking-tight mb-2">
              Catatan Telpon CS
            </h1>
            <p className="text-slate-600 dark:text-slate-400">Yessskredit — Input & Output Langsung</p>
          </div>
        </header>

        {/* ===== INPUT FORM ===== */}
        <Card className="bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700">
          <CardHeader className="p-4 sm:p-6 pb-2">
            <CardTitle className="text-lg font-semibold text-slate-900 dark:text-slate-50 flex items-center gap-2">
              <Phone className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              Form Input Data
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 sm:p-6 pt-0 space-y-6">
            <form className="space-y-6">
              {/* ===== DATA USER ===== */}
              <section className="space-y-6">
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
                  <User className="w-5 h-5" />
                  DATA USER
                </h2>

                {/* Data Diri */}
                <div className="bg-slate-50 dark:bg-slate-700/50 rounded-xl p-5 border border-slate-200 dark:border-slate-600">
                  <h3 className="text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center gap-2 mb-4">
                    <User className="w-4 h-4" />
                    Data Diri
                  </h3>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-slate-700 dark:text-slate-300">Nama Lengkap</Label>
                      <Input
                        value={formData.namaLengkap}
                        onChange={(e) => handleChange("namaLengkap", e.target.value)}
                        placeholder="Contoh: Budi Santoso"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-slate-700 dark:text-slate-300">Tempat Tanggal Lahir</Label>
                      <Input
                        value={formData.tempatTanggalLahir}
                        onChange={(e) => handleChange("tempatTanggalLahir", e.target.value)}
                        placeholder="Contoh: Jakarta, 1 Januari 1990"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-slate-700 dark:text-slate-300">Alamat</Label>
                      <textarea
                        value={formData.alamat}
                        onChange={(e) => handleChange("alamat", e.target.value)}
                        placeholder="Alamat lengkap sesuai KTP"
                        className="w-full p-3 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none min-h-[80px]"
                      />
                    </div>
                  </div>
                </div>

                {/* Pekerjaan */}
                <div className="bg-slate-50 dark:bg-slate-700/50 rounded-xl p-5 border border-slate-200 dark:border-slate-600">
                  <h3 className="text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center gap-2 mb-4">
                    <Briefcase className="w-4 h-4" />
                    Pekerjaan
                  </h3>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-slate-700 dark:text-slate-300">Nama Perusahaan</Label>
                      <Input
                        value={formData.namaPerusahaan}
                        onChange={(e) => handleChange("namaPerusahaan", e.target.value)}
                        placeholder="Contoh: PT Maju Jaya"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-slate-700 dark:text-slate-300">Alamat Pekerjaan</Label>
                      <textarea
                        value={formData.alamatPekerjaan}
                        onChange={(e) => handleChange("alamatPekerjaan", e.target.value)}
                        placeholder="Alamat lengkap kantor"
                        className="w-full p-3 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none min-h-[80px]"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label className="text-sm font-medium text-slate-700 dark:text-slate-300">Lama Bekerja</Label>
                        <Input
                          value={formData.lamaBekerja}
                          onChange={(e) => handleChange("lamaBekerja", e.target.value)}
                          placeholder="Contoh: 2 tahun 6 bulan"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-sm font-medium text-slate-700 dark:text-slate-300">Pendapatan</Label>
                        <div className="relative">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-lg font-medium">Rp</span>
                          <Input
                            type="text"
                            value={formData.pendapatan ? formatRupiah(formData.pendapatan) : ""}
                            onChange={(e) => handleRupiahChange("pendapatan", e.target.value)}
                            inputMode="numeric"
                            placeholder="Contoh: 5000000"
                            className="pl-8 text-right font-mono"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* ===== TYPE HP ===== */}
              <section className="space-y-6 border-t border-slate-200 dark:border-slate-700 pt-6">
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                  <Smartphone className="w-5 h-5" />
                  TYPE HP
                </h2>

                <div className="bg-slate-50 dark:bg-slate-700/50 rounded-xl p-5 border border-slate-200 dark:border-slate-600">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-slate-700 dark:text-slate-300">Type HP</Label>
                      <Input
                        value={formData.typeHp}
                        onChange={(e) => handleChange("typeHp", e.target.value)}
                        placeholder="Contoh: OPPO Reno11 Pro 5G / OPPO A79 5G / OPPO Find N3 Flip"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label className="text-sm font-medium text-slate-700 dark:text-slate-300">Tenor</Label>
                        <Input
                          value={formData.tenor}
                          onChange={(e) => handleChange("tenor", e.target.value)}
                          placeholder="Contoh: 12 bulan"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-sm font-medium text-slate-700 dark:text-slate-300">DP / Tidak, Berapa</Label>
                        <div className="relative">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-lg font-medium">Rp</span>
                          <Input
                            type="text"
                            value={formData.dp ? formatRupiah(formData.dp) : ""}
                            onChange={(e) => handleRupiahChange("dp", e.target.value)}
                            inputMode="numeric"
                            placeholder="0 (kosong = tidak DP)"
                            className="pl-8 text-right font-mono"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label className="text-sm font-medium text-slate-700 dark:text-slate-300">HP Nya Buat Siapa</Label>
                        <Input
                          value={formData.hpBuatSiapa}
                          onChange={(e) => handleChange("hpBuatSiapa", e.target.value)}
                          placeholder="Contoh: Sendiri / Istri / Anak"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-sm font-medium text-slate-700 dark:text-slate-300">Yang Bayar Siapa</Label>
                        <Input
                          value={formData.yangBayar}
                          onChange={(e) => handleChange("yangBayar", e.target.value)}
                          placeholder="Contoh: Sendiri / Suami / Perusahaan"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </form>
          </CardContent>
        </Card>

        {/* ===== OUTPUT HASIL (Real-time) ===== */}
        {hasAnyInput && (
          <Card className="bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700">
            <CardHeader className="p-4 sm:p-6 pb-2">
              <CardTitle className="text-lg font-semibold text-slate-900 dark:text-slate-50 flex items-center gap-2">
                <Phone className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                Hasil Output (Real-time)
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 sm:p-6 pt-0 space-y-5">
              {/* Data Diri */}
              <div className="bg-white dark:bg-slate-800 rounded-lg p-4 border border-slate-200 dark:border-slate-700">
                <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2 mb-3 text-indigo-600 dark:text-indigo-400 pb-2 border-b border-slate-200 dark:border-slate-700">
                  <User className="w-4 h-4" />
                  DATA DIRI
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-slate-500 dark:text-slate-400">Nama Lengkap</p>
                    <p className="font-medium text-slate-900 dark:text-slate-100">{formData.namaLengkap || <span className="text-slate-400 dark:text-slate-500">—</span>}</p>
                  </div>
                  <div>
                    <p className="text-slate-500 dark:text-slate-400">Tempat Tanggal Lahir</p>
                    <p className="font-medium text-slate-900 dark:text-slate-100">{formData.tempatTanggalLahir || <span className="text-slate-400 dark:text-slate-500">—</span>}</p>
                  </div>
                  <div className="sm:col-span-2">
                    <p className="text-slate-500 dark:text-slate-400">Alamat</p>
                    <p className="font-medium text-slate-900 dark:text-slate-100 whitespace-pre-line">{formData.alamat || <span className="text-slate-400 dark:text-slate-500">—</span>}</p>
                  </div>
                </div>
              </div>

              {/* Pekerjaan */}
              <div className="bg-white dark:bg-slate-800 rounded-lg p-4 border border-slate-200 dark:border-slate-700">
                <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2 mb-3 text-indigo-600 dark:text-indigo-400 pb-2 border-b border-slate-200 dark:border-slate-700">
                  <Briefcase className="w-4 h-4" />
                  PEKERJAAN
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-slate-500 dark:text-slate-400">Nama Perusahaan</p>
                    <p className="font-medium text-slate-900 dark:text-slate-100">{formData.namaPerusahaan || <span className="text-slate-400 dark:text-slate-500">—</span>}</p>
                  </div>
                  <div>
                    <p className="text-slate-500 dark:text-slate-400">Lama Bekerja</p>
                    <p className="font-medium text-slate-900 dark:text-slate-100">{formData.lamaBekerja || <span className="text-slate-400 dark:text-slate-500">—</span>}</p>
                  </div>
                  <div className="sm:col-span-2">
                    <p className="text-slate-500 dark:text-slate-400">Alamat Pekerjaan</p>
                    <p className="font-medium text-slate-900 dark:text-slate-100 whitespace-pre-line">{formData.alamatPekerjaan || <span className="text-slate-400 dark:text-slate-500">—</span>}</p>
                  </div>
                  <div>
                    <p className="text-slate-500 dark:text-slate-400">Pendapatan</p>
                    <p className="font-medium text-slate-900 dark:text-slate-100">{formData.pendapatan ? "Rp " + formatRupiah(formData.pendapatan) : <span className="text-slate-400 dark:text-slate-500">—</span>}</p>
                  </div>
                </div>
              </div>

              {/* Type HP */}
              <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg p-4 text-white">
                <h4 className="text-sm font-semibold flex items-center gap-2 mb-3 pb-2 border-b border-white/20">
                  <Smartphone className="w-4 h-4" />
                  TYPE HP
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-emerald-100">Type HP</p>
                    <p className="font-medium">{formData.typeHp || <span className="text-emerald-200">—</span>}</p>
                  </div>
                  <div>
                    <p className="text-emerald-100">Tenor</p>
                    <p className="font-medium">{formData.tenor || <span className="text-emerald-200">—</span>}</p>
                  </div>
                  <div>
                    <p className="text-emerald-100">DP</p>
                    <p className="font-medium">{formData.dp ? "Rp " + formatRupiah(formData.dp) : "Tidak ada DP"}</p>
                  </div>
                  <div>
                    <p className="text-emerald-100">HP Buat Siapa</p>
                    <p className="font-medium">{formData.hpBuatSiapa || <span className="text-emerald-200">—</span>}</p>
                  </div>
                  <div className="sm:col-span-2">
                    <p className="text-emerald-100">Yang Bayar</p>
                    <p className="font-medium">{formData.yangBayar || <span className="text-emerald-200">—</span>}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Info */}
        <Card className="bg-indigo-50 dark:bg-indigo-900/20 border-indigo-200 dark:border-indigo-800">
          <CardContent className="p-4 space-y-2">
            <h3 className="text-sm font-semibold text-indigo-900 dark:text-indigo-100 flex items-center gap-2">
              <Phone className="w-4 h-4" />
              Info
            </h3>
            <ul className="text-xs text-indigo-700 dark:text-indigo-300 space-y-1 pl-4 list-disc">
              <li>Input form di atas, hasil output langsung muncul di bawah (real-time)</li>
              <li>Tidak ada penyimpanan — data hilang saat refresh halaman</li>
              <li>Gunakan untuk catatan cepat saat telepon calon pembeli Yessskredit</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}