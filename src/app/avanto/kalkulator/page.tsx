"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Smartphone, Calculator, DollarSign, CreditCard, ArrowRightLeft, Tag } from "lucide-react";

type SupportType = "kredivo" | "yessskredit" | "hci";

interface SupportConfig {
  label: string;
  tenors: number[];
  bungaOptions: number[];
  adminFee: number;
  promoAdminFeeOptions?: Record<number, number>; // tenor -> admin fee % for promo (e.g., 0.09 = 9%)
  calculationType: "anuitas" | "flat-with-admin" | "yessskredit-flat";
  color: "blue" | "green" | "red";
}

const SUPPORT_CONFIG: Record<SupportType, SupportConfig> = {
  kredivo: {
    label: "Avanto by Kredivo",
    tenors: [3, 6, 9, 12],
    bungaOptions: [2.99, 3.5, 3.75, 3.99], // per bulan
    adminFee: 0.02, // 2% default
    promoAdminFeeOptions: { 3: 0, 6: 0.09, 9: 0.10, 12: 0.12 }, // admin fee % per tenor when promo
    calculationType: "flat-with-admin" as const,
    color: "blue",
  },
  yessskredit: {
    label: "Avanto by Yessskredit",
    tenors: [3, 6, 9, 12, 15],
    bungaOptions: [3.5, 3.75, 3.99, 4.25, 4.5], // per bulan
    adminFee: 60000, // Rp 60.000 fixed admin fee
    promoAdminFeeOptions: { 3: 0, 6: 0.09, 9: 0.10, 12: 0.12, 15: 0.12 },
    calculationType: "yessskredit-flat" as const,
    color: "green",
  },
  hci: {
    label: "Avanto by HCI",
    tenors: [3, 6, 9, 12],
    bungaOptions: [3.0, 3.5, 3.75, 4.0], // per bulan
    adminFee: 0,
    promoAdminFeeOptions: { 3: 0, 6: 0.09, 9: 0.10, 12: 0.12 },
    calculationType: "anuitas" as const,
    color: "red",
  },
};

type CalculationType = "anuitas" | "flat-with-admin";

interface CalculationResult {
  cicilanPerBulan: number;
  totalPembayaran: number;
  totalBunga: number;
  totalAdminFee: number;
  dpAmount: number;
  pinjaman: number;
  bundlingAmount: number;
  hargaProduk: number;
}

export default function KalkulatorAvantoPage() {
  const [hargaProduk, setHargaProduk] = useState("");
  const [bundlingProduk, setBundlingProduk] = useState("");
  const [dpNominal, setDpNominal] = useState("");
  const [support, setSupport] = useState<SupportType>("kredivo");
  const [promo, setPromo] = useState(false);
  const [tenor, setTenor] = useState<number>(3);
  const [bunga, setBunga] = useState<number>(2.99);
  const [result, setResult] = useState<CalculationResult | null>(null);

  const config = SUPPORT_CONFIG[support];

  // Color mappings for button groups
  const activeColors = { blue: "bg-blue-600", green: "bg-green-600", red: "bg-red-600" };
  const inactiveColors = { blue: "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 hover:bg-blue-200 dark:hover:bg-blue-800/50", green: "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 hover:bg-green-200 dark:hover:bg-green-800/50", red: "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 hover:bg-red-200 dark:hover:bg-red-800/50" };

  // Reset tenor & bunga when support changes
  useEffect(() => {
    setTenor(config.tenors[0]);
    // Kredivo & Yessskredit default bunga 3.75%, others use first option
    const defaultBunga = (support === "kredivo" || support === "yessskredit") ? 3.75 : config.bungaOptions[0];
    setBunga(defaultBunga);
    setResult(null);
  }, [support]);

  // Reset result when inputs change
  useEffect(() => {
    setResult(null);
  }, [hargaProduk, bundlingProduk, dpNominal, promo, tenor, bunga]);

  const formatRupiah = (angka: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(angka);
  };

  const formatRupiahInput = (str: string) => {
    const num = parseInt(str.replace(/[^0-9]/g, "")) || 0;
    return new Intl.NumberFormat("id-ID").format(num);
  };

  const parseRupiah = (str: string) => {
    return parseInt(str.replace(/[^0-9]/g, "")) || 0;
  };

  const handleHargaChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^0-9]/g, "");
    setHargaProduk(value);
  };

  const handleDpChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^0-9]/g, "");
    setDpNominal(value);
  };

  const handleBundlingChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^0-9]/g, "");
    setBundlingProduk(value);
  };

  const calculate = () => {
    const harga = parseRupiah(hargaProduk);
    const bundling = parseRupiah(bundlingProduk);
    const dp = parseRupiah(dpNominal);
    const totalHarga = harga + bundling;

    if (dp > totalHarga) {
      alert("DP tidak boleh lebih besar dari Harga Produk + Bundling");
      return;
    }

    const pinjaman = totalHarga - dp;
    const jumlahBulan = tenor;
    const calcType = (config as any).calculationType || "anuitas";

    // Promo aktif: bunga 0%, admin fee dari promoAdminFeeOptions per tenor
    // Promo non aktif: bunga dari user, admin fee dari config.adminFee
    const effectiveBunga = promo ? 0 : bunga;
    const bungaBulanan = effectiveBunga / 100;
    const effectiveAdminFee = promo ? ((config.promoAdminFeeOptions?.[tenor] ?? config.adminFee) || 0) : (config.adminFee || 0);

    let cicilanPerBulan = 0;
    let totalBunga = 0;
    let totalAdminFee = 0;

    if (calcType === "flat-with-admin") {
      // Formula Kredivo: ((Pinjaman + Pinjaman*adminFee) + (Pinjaman + Pinjaman*adminFee) * Bunga * Bulan) / Bulan
      const pinjamanDenganAdmin = pinjaman * (1 + effectiveAdminFee);
      const adminFeeAmount = pinjaman * effectiveAdminFee; // admin fee nominal
      const totalBungaFlat = pinjamanDenganAdmin * bungaBulanan * jumlahBulan;
      const totalBayarPinjaman = pinjamanDenganAdmin + totalBungaFlat;
      cicilanPerBulan = totalBayarPinjaman / jumlahBulan;
      totalBunga = totalBungaFlat; // hanya bunga, bukan termasuk admin fee
      totalAdminFee = adminFeeAmount; // admin fee nominal
    } else if (calcType === "yessskredit-flat") {
      // Formula Yessskredit: ((Pinjaman + 60000) + (Pinjaman + 60000) * Bunga * Bulan) / Bulan
      const adminFeeFixed = 60000; // Rp 60.000 fixed
      const pinjamanDenganAdmin = pinjaman + adminFeeFixed;
      const totalBungaFlat = pinjamanDenganAdmin * bungaBulanan * jumlahBulan;
      const totalBayarPinjaman = pinjamanDenganAdmin + totalBungaFlat;
      cicilanPerBulan = totalBayarPinjaman / jumlahBulan;
      totalBunga = totalBungaFlat; // hanya bunga
      totalAdminFee = adminFeeFixed; // fixed admin fee
    } else {
      // Formula anuitas standar (admin fee tidak berlaku untuk anuitas, hanya bunga)
      if (bungaBulanan > 0) {
        cicilanPerBulan = pinjaman * bungaBulanan * Math.pow(1 + bungaBulanan, jumlahBulan) / (Math.pow(1 + bungaBulanan, jumlahBulan) - 1);
      } else {
        cicilanPerBulan = pinjaman / jumlahBulan;
      }
      totalBunga = cicilanPerBulan * jumlahBulan - pinjaman;
      totalAdminFee = 0;
    }

    const totalPembayaran = cicilanPerBulan * jumlahBulan + dp;

    setResult({
      cicilanPerBulan: Math.round(cicilanPerBulan),
      totalPembayaran: Math.round(totalPembayaran),
      totalBunga: Math.round(totalBunga),
      totalAdminFee: Math.round(totalAdminFee),
      dpAmount: dp,
      pinjaman,
      bundlingAmount: bundling,
      hargaProduk: harga,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    calculate();
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-950 py-6 px-4 sm:py-8 sm:px-6">
      <div className="max-w-xl mx-auto space-y-6">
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
            <div className="mx-auto mb-3 p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl inline-block">
              <Calculator className="w-7 h-7 text-white" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50 tracking-tight mb-1">
              Kalkulator Avanto
            </h1>
            <p className="text-slate-600 dark:text-slate-400 text-sm">
              Hitung estimasi cicilan HP
            </p>
          </div>
        </header>

        {/* Input Form */}
        <Card className="bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700">
          <CardContent className="p-5 sm:p-6 space-y-5">
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Harga Produk HP */}
              <div className="space-y-2">
                <Label className="text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-blue-500" />
                  Harga Produk HP
                </Label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-lg font-medium">Rp</span>
                  <Input
                    type="text"
                    placeholder="Contoh: 5000000"
                    value={hargaProduk ? formatRupiahInput(hargaProduk) : ""}
                    onChange={handleHargaChange}
                    inputMode="numeric"
                    className="text-lg font-mono text-right pl-8"
                    required
                  />
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Masukkan harga HP (cash price)</p>
              </div>

              {/* Bundling Produk */}
              <div className="space-y-2">
                <Label className="text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-emerald-500" />
                  Bundling Produk
                </Label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-lg font-medium">Rp</span>
                  <Input
                    type="text"
                    placeholder="0"
                    value={bundlingProduk ? formatRupiahInput(bundlingProduk) : ""}
                    onChange={handleBundlingChange}
                    inputMode="numeric"
                    className="text-lg font-mono text-right pl-8"
                  />
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Opsional — kosongkan untuk Bundling = 0</p>
              </div>

              {/* DP Nominal */}
              <div className="space-y-2">
                <Label className="text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-indigo-500" />
                  Down Payment (DP) Nominal
                </Label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-lg font-medium">Rp</span>
                  <Input
                    type="text"
                    placeholder="0"
                    value={dpNominal ? formatRupiahInput(dpNominal) : ""}
                    onChange={handleDpChange}
                    inputMode="numeric"
                    className="text-lg font-mono text-right pl-8"
                  />
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Opsional — kosongkan untuk DP = 0</p>
              </div>

              {/* Support By Button Group */}
              <div className="space-y-2">
                <Label className="text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-cyan-500" />
                  Support By
                </Label>
                <div className="flex flex-wrap gap-2">
                  {(["kredivo", "yessskredit", "hci"] as SupportType[]).map((s) => {
                    const cfg = SUPPORT_CONFIG[s];
                    return (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSupport(s)}
                        className={`flex-1 min-w-[80px] py-2.5 rounded-lg text-sm font-medium transition-all shadow-md ${
                          support === s
                            ? `${activeColors[cfg.color]} text-white`
                            : inactiveColors[cfg.color]
                        }`}
                      >
                        {cfg.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Promo Toggle */}
              <div className="space-y-2">
                <Label className="text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center gap-2">
                  <Tag className="w-4 h-4 text-orange-500" />
                  Promo Aktif
                </Label>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setPromo(!promo)}
                    className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                      promo
                        ? `bg-${config.color}-600 focus:ring-${config.color}-500`
                        : "bg-slate-300 dark:bg-slate-600 focus:ring-slate-400"
                    }`}
                    role="switch"
                    aria-checked={promo}
                  >
                    <span
                      className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-lg transition-transform ${
                        promo ? "translate-x-6" : "translate-x-1"
                      }`}
                    />
                  </button>
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    {promo
                      ? `Aktif (Bunga 0%, Admin ${Math.round((config.promoAdminFeeOptions?.[tenor] ?? 0) * 100)}% untuk ${tenor} bln)`
                      : "Non Aktif"}
                  </span>
                </div>
              </div>

              {/* Tenor */}
              <div className="space-y-2">
                <Label className="text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center gap-2">
                  <ArrowRightLeft className="w-4 h-4 text-cyan-500" />
                  Tenor (Bulan)
                </Label>
                <div className="flex flex-wrap gap-2">
                  {config.tenors.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTenor(t)}
                      className={`flex-1 min-w-[60px] py-2.5 rounded-lg text-sm font-medium transition-all shadow-md ${
                        tenor === t
                          ? `${activeColors[config.color]} text-white`
                          : inactiveColors[config.color]
                      }`}
                    >
                      {t} bln
                    </button>
                  ))}
                </div>
              </div>

              {/* Bunga */}
              <div className="space-y-2">
                <Label className="text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-purple-500" />
                  Bunga per Bulan (%)
                </Label>
                <div className="flex flex-wrap gap-2">
                  {config.bungaOptions.map((b) => (
                    <button
                      key={b}
                      type="button"
                      onClick={() => setBunga(b)}
                      className={`flex-1 min-w-[70px] py-2.5 rounded-lg text-sm font-medium transition-all shadow-md ${
                        bunga === b
                          ? `${activeColors[config.color]} text-white`
                          : inactiveColors[config.color]
                      }`}
                    >
                      {b.toLocaleString("id-ID", { minimumFractionDigits: 2 })}%
                    </button>
                  ))}
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Bunga per bulan sesuai {config.label}</p>
              </div>

              {/* Submit Button */}
              <Button type="submit" className="w-full py-3 text-lg bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 shadow-lg">
                Hitung Cicilan
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Result */}
        {result && (
          <Card className="bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-700 text-white border-0 shadow-xl">
            <CardContent className="p-5 sm:p-6 space-y-4">
              <h2 className="text-lg font-semibold text-center">Hasil Perhitungan</h2>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                  <p className="text-xs text-blue-100 uppercase tracking-wider mb-1">Harga HP</p>
                  <p className="text-xl font-bold">{formatRupiah(result.hargaProduk)}</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                  <p className="text-xs text-blue-100 uppercase tracking-wider mb-1">Bundling Produk</p>
                  <p className="text-xl font-bold">{formatRupiah(result.bundlingAmount)}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                  <p className="text-xs text-blue-100 uppercase tracking-wider mb-1">Total Harga</p>
                  <p className="text-xl font-bold">{formatRupiah(result.hargaProduk + result.bundlingAmount)}</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                  <p className="text-xs text-blue-100 uppercase tracking-wider mb-1">DP</p>
                  <p className="text-xl font-bold">{formatRupiah(result.dpAmount)}</p>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                <p className="text-xs text-blue-100 uppercase tracking-wider mb-1">Pinjaman</p>
                <p className="text-xl font-bold">{formatRupiah(result.pinjaman)}</p>
              </div>

              <div className="bg-white/15 backdrop-blur-sm rounded-xl p-4 text-center border border-white/20">
                <p className="text-xs text-blue-100 uppercase tracking-wider mb-1">Cicilan per Bulan</p>
                <p className="text-2xl sm:text-3xl font-bold">{formatRupiah(result.cicilanPerBulan)}</p>
                <p className="text-xs text-blue-100 mt-1">{tenor} bulan × {formatRupiah(result.cicilanPerBulan)}/bln</p>
                <p className="text-xs text-blue-100 mt-1">
                    {promo
                      ? `Bunga 0%/bln, Admin ${Math.round((config.promoAdminFeeOptions?.[tenor] ?? 0) * 100)}% (Promo)`
                      : `Bunga ${bunga}%/bln${config.adminFee > 0 ? `, Admin ${config.calculationType === "yessskredit-flat" ? formatRupiah(config.adminFee) : `${Math.round(config.adminFee * 100)}%`}` : ""}`}
                      • {config.label}
                  </p>
              </div>

              {!promo && (
                <>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                      <p className="text-xs text-blue-100 uppercase tracking-wider mb-1">Total Bunga</p>
                      <p className="text-lg font-bold">{formatRupiah(result.totalBunga)}</p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                      <p className="text-xs text-blue-100 uppercase tracking-wider mb-1">Total Admin Fee</p>
                      <p className="text-lg font-bold">{formatRupiah(result.totalAdminFee)}</p>
                    </div>
                  </div>

                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                    <p className="text-xs text-blue-100 uppercase tracking-wider mb-1">Total Bunga + Admin</p>
                    <p className="text-lg font-bold">{formatRupiah(result.totalBunga + result.totalAdminFee)}</p>
                  </div>
                </>
              )}

              {promo && (
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                  <p className="text-xs text-blue-100 uppercase tracking-wider mb-1">Total Bunga</p>
                  <p className="text-lg font-bold">{formatRupiah(result.totalBunga)}</p>
                </div>
              )}

            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}