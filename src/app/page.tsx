import { NavigationCard } from "@/components/ui/navigation-card";
import { serviceConfig } from "@/lib/services";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-950 py-8 px-4 sm:py-12 sm:px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <header className="text-center mb-10 sm:mb-14">
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-50 tracking-tight mb-3">
            Pilih Layanan
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-lg max-w-xl mx-auto">
            Tekan kartu untuk masuk ke halaman masing-masing layanan
          </p>
        </header>

        {/* Cards Grid - Mobile first: 1 col, tablet: 2 col, desktop: 3 col */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {serviceConfig.map((service) => (
            <NavigationCard
              key={service.title}
              title={service.title}
              icon={service.icon}
              gradient={service.gradient}
              href={service.href}
              badge={service.badge}
            />
          ))}
        </div>
      </div>
    </div>
  );
}