import Link from "next/link";
import { ArrowUpLeft, Compass, Search } from "lucide-react";

export function DestinationsSection() {
  return (
    <section
      id="destinations"
      className="mx-auto max-w-7xl px-6 py-20"
    >
      <div className="rounded-[2rem] border border-sky-200 bg-gradient-to-br from-sky-300 via-blue-50 to-cyan-100 p-8 text-center shadow-sm sm:p-14">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-blue-700 shadow-md">
          <Compass className="h-8 w-8" />
        </div>

        <p className="mt-6 text-sm font-bold tracking-wider text-blue-700">
          EXPLORE THE WORLD
        </p>

        <h2 className="mt-3 text-3xl font-bold text-slate-950 sm:text-4xl">
          مقصد بعدی خودت را پیدا کن
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-slate-600">
          از خیابان‌های پاریس تا طبیعت بالی؛
          شهر موردنظرت را جست‌وجو کن و اطلاعات واقعی آن را ببین.
        </p>

        <Link
          href="/destinations"
          className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-blue-700 px-7 py-4 text-sm font-bold text-blue-700 transition hover:bg-blue-800"
        >
          <Search className="h-5 w-5 " />
          جست‌وجوی مقصد
          <ArrowUpLeft className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}