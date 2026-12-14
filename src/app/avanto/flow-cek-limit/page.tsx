"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, GitBranch, CheckCircle, FileText } from "lucide-react";

const steps = [
  { no: 1, title: "Download Aplikasi Avanto", desc: "Download aplikasi Avanto melalui Barcode/Link atau bisa juga dengan mengirimkan aplikasi melalui WhatsApp (WA)." },
  { no: 2, title: "Masukkan Nomor Telepon User", desc: "Masukkan nomor telepon user dengan memastikan bahwa nomor tersebut bisa menerima telepon dan SMS biasa." },
  { no: 3, title: "Scan Barcode Promotor", desc: "Scan barcode dari aplikasi promotor yang tersedia di bagian atas kanan, berbentuk barcode kecil." },
  { no: 4, title: "Pilih Toko dan Rekomendasi", desc: "Saat membuat barcode untuk user, pilih TOKO yang ingin ditransaksikan. Pilih YA atau TIDAK apabila user sudah pernah kredit, dan pilih REKOMENDASI saat memilih sumber pelanggan." },
  { no: 5, title: "Scan Barcode dan Verifikasi Identitas", desc: "Setelah user melakukan scan barcode, lanjutkan dengan mengisi FOTO KTP dan melakukan verifikasi wajah." },
  { no: 6, title: "Isi Data Diri User", desc: "Lanjutkan dengan mengisi DATA DIRI user sesuai informasi yang diminta." },
  { no: 7, title: "Tunggu Limit Keluar", desc: "Setelah selesai mengisi DATA DIRI, tinggal menunggu LIMIT KELUAR." },
  { no: 8, title: "Klik Order Baru", desc: "Setelah limit keluar, klik menu ORDER BARU di aplikasi promotor." },
  { no: 9, title: "Pilih HP dan Masukkan IMEI", desc: "Pilih HP sesuai kebutuhan user, kemudian masukkan nomor IMEI untuk pilihan TAB. Silakan pilih WARNA MERAH." },
  { no: 10, title: "Pindai Barcode User", desc: "Selanjutnya, silakan PINDAI BARCODE USER." },
  { no: 11, title: "Pilih Tenor", desc: "Pilih TENOR atau jangka waktu cicilan sesuai dengan yang dikehendaki user." },
  { no: 12, title: "Konfirmasi Pesanan", desc: "Apabila semua data dan pilihan sudah sesuai, silakan lakukan KONFIRMASI PESANAN." },
  { no: 13, title: "Masukkan Kode OTP", desc: "Lanjutkan proses hingga tahap akhir dengan memasukkan KODE OTP SMS." },
  { no: 14, title: "Unboxing HP Baru dan Download Avanto", desc: "Setelah transaksi berhasil, lakukan unboxing HP baru. Selanjutnya, download aplikasi AVANTO di HP baru untuk memasukkan akun user ke HP tersebut." },
  { no: 15, title: "Upload Dokumen", desc: "Jangan lupa UNGGAH DOKUMEN di aplikasi promotor, meliputi:\n- 3 Foto.\n- Foto selfie bersama user.\n- Foto KTP.\n- Foto kartu garansi/HP dalam keadaan hidup.\n- Foto HP dengan IMEI dan kotak HP terlihat jelas." },
  { no: 16, title: "SELESAI", desc: "Proses pembiayaan Avanto OPPO selesai." },
];

export default function FlowCekLimitPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-950 py-6 px-4 sm:py-8 sm:px-6">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Header */}
        <header className="mb-4">
          <Link href="/avanto" className="inline-flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-50 mb-6">
            <ArrowLeft className="w-4 h-4" /> Kembali
          </Link>
          <div className="text-center">
            <div className="mx-auto mb-4 p-3 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl inline-block">
              <GitBranch className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50 tracking-tight mb-2">
              PROSEDUR PENGISIAN AVANTO
            </h1>
            <p className="text-slate-600 dark:text-slate-400">Pembiayaan Resmi OPPO</p>
          </div>
        </header>

        {/* Steps List */}
        <Card className="bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700">
          <CardHeader className="p-4 sm:p-6 pb-2">
            <CardTitle className="text-lg font-semibold text-slate-900 dark:text-slate-50 flex items-center gap-2">
              <FileText className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              Alur Lengkap (16 Langkah)
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 sm:p-6 pt-0">
            <div className="space-y-5">
              {steps.map((step) => (
                <div key={step.no} className="flex gap-4 pb-5 last:pb-0 border-b last:border-0 border-slate-200 dark:border-slate-700">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 text-white flex items-center justify-center font-bold text-sm shadow-md">
                    {step.no}
                  </div>
                  <div className="flex-1 min-w-0 pt-1">
                    <h3 className="font-semibold text-slate-900 dark:text-slate-100">{step.title}</h3>
                    <p className="text-slate-600 dark:text-slate-400 text-sm mt-1 whitespace-pre-line">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Checklist Summary */}
        <Card className="bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
          <CardHeader className="p-4 sm:p-6 pb-2">
            <CardTitle className="text-lg font-semibold text-green-900 dark:text-green-100 flex items-center gap-2">
              <CheckCircle className="w-5 h-5" />
              Ringkasan Cepat
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 sm:p-6 pt-0">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-green-800 dark:text-green-200">
              <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 flex-shrink-0" /> Download & login Avanto</div>
              <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 flex-shrink-0" /> Scan barcode promotor</div>
              <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 flex-shrink-0" /> Verifikasi KTP & wajah</div>
              <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 flex-shrink-0" /> Isi data diri → tunggu limit</div>
              <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 flex-shrink-0" /> Order baru → pilih HP & IMEI</div>
              <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 flex-shrink-0" /> Scan barcode user → pilih tenor</div>
              <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 flex-shrink-0" /> Konfirmasi → OTP SMS</div>
              <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 flex-shrink-0" /> Unboxing & upload dokumen</div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}