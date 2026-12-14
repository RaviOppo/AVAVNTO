"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Globe, AlertCircle, CheckCircle } from "lucide-react";

const points = [
  {
    no: 1,
    title: "Wajib Konfirmasi dulu dengan PIC Avanto yang ganteng",
    desc: "Sebelum memulai transaksi online, HARUS mengonfirmasi terlebih dahulu dengan PIC Avanto. Ini memastikan proses berjalan lancar, data valid, dan menghindari kendala di tengah jalan. PIC akan membimbing step-by-step hingga transaksi selesai.",
    icon: AlertCircle,
    color: "bg-amber-500",
    borderColor: "border-amber-200 dark:border-amber-800",
    bgColor: "bg-amber-50 dark:bg-amber-900/20",
    textColor: "text-amber-900 dark:text-amber-100",
  },
  {
    no: 2,
    title: "Pastikan User mudah untuk di arahkan saat Transaksi Online",
    desc: "User harus siap dibimbing secara remote (via telepon/WA/video call). Siapkan: KTP asli, HP dengan kamera berfungsi, koneksi internet stabil, dan kesediaan mengikuti instruksi verifikasi wajah (liveness) serta tanda tangan digital. User yang kooperatif = proses cepat & approve cepat.",
    icon: CheckCircle,
    color: "bg-emerald-500",
    borderColor: "border-emerald-200 dark:border-emerald-800",
    bgColor: "bg-emerald-50 dark:bg-emerald-900/20",
    textColor: "text-emerald-900 dark:text-emerald-100",
  },
];

export default function TransaksiOnlinePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-950 py-6 px-4 sm:py-8 sm:px-6">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Header */}
        <header className="mb-4">
          <Link href="/avanto" className="inline-flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-50 mb-6">
            <ArrowLeft className="w-4 h-4" /> Kembali
          </Link>
          <div className="text-center">
            <div className="mx-auto mb-4 p-3 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-2xl inline-block">
              <Globe className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50 tracking-tight mb-2">
              Transaksi Online Tanpa ke Toko
            </h1>
            <p className="text-slate-600 dark:text-slate-400">Poin Penting Sebelum Memulai</p>
          </div>
        </header>

        {/* Points */}
        {points.map((point) => (
          <Card key={point.no} className={`${point.borderColor} ${point.bgColor}`}>
            <CardContent className="p-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 text-white flex items-center justify-center shadow-lg">
                  <span className="font-bold text-xl">{point.no}</span>
                </div>
                <div className="flex-1 min-w-0 pt-1">
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`w-10 h-10 rounded-lg ${point.color} text-white flex items-center justify-center`}>
                      <point.icon className="w-5 h-5" />
                    </div>
                    <h3 className={`font-semibold text-lg ${point.textColor}`}>{point.title}</h3>
                  </div>
                  <p className={`${point.textColor} text-base leading-relaxed whitespace-pre-line`}>{point.desc}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {/* Note */}
        <Card className="bg-slate-50 dark:bg-slate-700/50 border-slate-200 dark:border-slate-600">
          <CardContent className="p-4 space-y-2">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Globe className="w-4 h-4 text-teal-600" />
              Catatan
            </h3>
            <ul className="text-xs text-slate-600 dark:text-slate-400 space-y-1 pl-4 list-disc">
              <li>Transaksi online tetap memerlukan aplikasi Avanto & verifikasi identitas (e-KYC)</li>
              <li>HP dikirim via kurir ke alamat user (area Jabodetabek & kota besar)</li>
              <li>CS Yesskredit siap bantu remote via telepon/WA/video call</li>
              <li>* Syarat & ketentuan berlaku sesuai kebijakan financing partner</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}