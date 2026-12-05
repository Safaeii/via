
import { Badge } from "@/components/ui/badge";
import CloudBackground from "@/components/shared/effects/CloudBackground";

export function Hero() {
  return (
    <section className="relative isolate min-h-screen min-h-[100svh] w-full overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <CloudBackground />
      </div>

      {/* Overlay */}
      <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-slate-950/45 via-slate-900/20 to-slate-950/60" />

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-screen min-h-[100svh] w-full max-w-7xl flex-col items-center justify-center px-5 py-28 text-center sm:px-8 lg:px-12">

        <Badge className="group relative mb-8 overflow-hidden rounded-full border border-white/30 bg-white/[0.08] px-5 py-2.5 text-emerald-50 shadow-[0_0_25px_rgba(45,212,191,0.2)] backdrop-blur-xl before:absolute before:inset-0 before:-translate-x-full before:bg-gradient-to-r before:from-transparent before:via-white/25 before:to-transparent before:transition-transform before:duration-1000 hover:before:translate-x-full">
          <span className="relative z-10 bg-gradient-to-r from-white via-emerald-100 to-cyan-200 bg-clip-text font-semibold text-transparent drop-shadow-[0_0_8px_rgba(94,234,212,0.7)]">
            ✦ ویا؛ آغاز تجربه‌های تازه
          </span>
        </Badge>

        <h1 className="max-w-4xl text-balance font-display text-4xl font-bold leading-[1.7] text-white drop-shadow-lg sm:text-5xl md:text-6xl lg:text-7xl">
          سفر بعدی‌ات،
          <span className="block text-emerald-200">
            داستانی تازه برای زندگی
          </span>
        </h1>

        <p className="mt-7 max-w-2xl text-sm leading-8 text-white/90 drop-shadow sm:text-base sm:leading-9 md:text-lg">
          مقصدهای الهام‌بخش را کشف کن، اقامتگاه دلخواهت را پیدا کن و برای
          تجربه‌ای متفاوت آماده شو. با ویا، هر سفر می‌تواند آغاز یک خاطره
          ماندگار باشد.
        </p>

      </div>
    </section>
  );
}
