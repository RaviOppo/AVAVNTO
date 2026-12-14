"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Barcode } from "lucide-react";

export default function BarcodePricelistPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-950">
      {/* Header */}
      <header className="w-full px-4 sm:px-6 py-6 bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-950 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-4xl mx-auto">
          <Link href="/avanto" className="inline-flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-50 mb-6">
            <ArrowLeft className="w-4 h-4" /> Kembali
          </Link>
          <div className="text-center">
            <div className="mx-auto mb-4 p-3 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl inline-block">
              <Barcode className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50 tracking-tight mb-2">Barcode Pricelist</h1>
            <p className="text-slate-600 dark:text-slate-400">Referensi harga HP untuk generate barcode</p>
          </div>
        </div>
      </header>

      {/* Gambar Referensi Pricelist - FULL ORIGINAL (no crop) */}
      <div className="w-full relative bg-slate-50 dark:bg-slate-900/50">
        <Image
          src="/pricelist-avanto.jpeg"
          alt="Pricelist Avanto"
          fill
          className="object-contain"
          priority
          sizes="100vw"
          style={{ minHeight: "60vh", maxHeight: "90vh" }}
        />
      </div>
    </div>
  );
}