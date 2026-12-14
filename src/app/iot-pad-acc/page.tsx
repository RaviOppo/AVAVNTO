import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Wifi } from "lucide-react";

export default function IotPadAccPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-950 py-8 px-4 sm:py-12 sm:px-6">
      <div className="max-w-2xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-50 mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali
        </Link>

        <Card className="bg-gradient-to-br from-amber-500 via-orange-500 to-red-600 text-white">
          <CardContent className="p-8 sm:p-12 text-center">
            <div className="mb-6 p-4 bg-white/10 backdrop-blur-sm rounded-2xl inline-block">
              <Wifi className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">IOT PAD ACC</h1>
            <p className="text-xl text-amber-100 mb-8 max-w-lg mx-auto">
              Halaman IOT PAD ACC — Coming Soon
            </p>
            <Link href="/">
              <Button variant="secondary" className="bg-white/20 text-white border-white/30 hover:bg-white/30">
                Kembali ke Home
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}