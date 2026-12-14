"use client";

import Link from "next/link";
import { CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Smartphone, Calculator, Phone, Barcode, GitBranch, Globe, LogOut } from "lucide-react";

const menuItems = [
  {
    title: "Kalkulator Avanto",
    icon: Calculator,
    href: "/avanto/kalkulator",
    gradient: "linear-gradient(to bottom right, #3b82f6, #2563eb, #1d4ed8)",
  },
  {
    title: "Catatan Telfon CS Yesskredit",
    icon: Phone,
    href: "/avanto/catatan-cs",
    gradient: "linear-gradient(to bottom right, #6366f1, #4f46e5, #4338ca)",
  },
  {
    title: "Barcode Pricelist",
    icon: Barcode,
    href: "/avanto/barcode-pricelist",
    gradient: "linear-gradient(to bottom right, #06b6d4, #0891b2, #0e7490)",
  },
  {
    title: "Flow Cek Limit sampai Transaksi",
    icon: GitBranch,
    href: "/avanto/flow-cek-limit",
    gradient: "linear-gradient(to bottom right, #a855f7, #9333ea, #7e22ce)",
  },
  {
    title: "Transaksi Online Tanpa ke Toko",
    icon: Globe,
    href: "/avanto/transaksi-online",
    gradient: "linear-gradient(to bottom right, #14b8a6, #0d9488, #0f766e)",
  },
] as const;

export default function AvantoPage() {
  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.href = "/login";
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-950 py-6 px-4 sm:py-10 sm:px-6">
      <div className="max-w-xl mx-auto">
        {/* Header */}
        <header className="mb-8 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-50 mb-6 sm:mb-0"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali
          </Link>

          <Button variant="ghost" size="icon" onClick={handleLogout} className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-50">
            <LogOut className="w-5 h-5" />
            <span className="sr-only">Logout</span>
          </Button>
        </header>

        <div className="text-center">
            <div className="mx-auto mb-4 p-3 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl inline-block">
              <Smartphone className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-50 tracking-tight mb-2">
              Avanto
            </h1>
            <p className="text-slate-600 dark:text-slate-400">
              Pilih menu di bawah ini
            </p>
          </div>

        {/* Menu Grid - Mobile: 1 col, Tablet: 2 col */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {menuItems.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group"
            >
              <div
                className="relative overflow-hidden rounded-xl transition-all duration-300 hover:shadow-xl hover:-translate-y-1 h-[180px] sm:h-[170px] flex flex-col"
                style={{ background: item.gradient }}
              >
                <CardContent className="relative p-5 sm:p-6 flex flex-col h-full justify-between text-white">
                  <div>
                    <div className="mb-4 p-3 bg-white/20 backdrop-blur-sm rounded-xl group-hover:scale-110 transition-transform duration-300">
                      <item.icon className="w-7 h-7" />
                    </div>
                    <h3 className="font-semibold text-white text-base sm:text-lg leading-tight drop-shadow-sm">
                      {item.title}
                    </h3>
                  </div>

                  {/* Arrow indicator */}
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </CardContent>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}