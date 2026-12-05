"use client";

import {
  Search,
  Compass,
  MapPin,
  LoaderCircle,
} from "lucide-react";

type DestinationFiltersProps = {
  search: string;
  onSearchChange: (value: string) => void;
  onSubmit: () => void;
  loading: boolean;
  error: string;
};

export function DestinationFilters({
  search,
  onSearchChange,
  onSubmit,
  loading,
  error,
}: DestinationFiltersProps) {
  return (
    <section className="relative mb-12 overflow-hidden rounded-[2rem] border border-sky-200 bg-gradient-to-br from-sky-200 via-blue-100 to-cyan-200 p-5 shadow-xl sm:p-8">
      <div className="relative">
        <div className="mb-8 flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/70 text-blue-700 shadow-md">
            <Compass className="h-7 w-7" />
          </div>

          <div>
            <p className="mb-2 text-xs font-bold tracking-wide text-blue-800">
              EXPLORE THE WORLD
            </p>

            <h2 className="text-xl font-black text-slate-950 sm:text-2xl">
              مقصد بعدی سفرت کجاست؟
            </h2>

            <p className="mt-2 text-sm text-slate-700">
              نام هر شهری در دنیا را جست‌وجو کن.
            </p>
          </div>
        </div>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            onSubmit();
          }}
          className="rounded-3xl border border-white/80 bg-white/75 p-5 shadow-lg backdrop-blur-xl sm:p-7"
        >
          <label
            htmlFor="destination-search"
            className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-900"
          >
            <MapPin className="h-4 w-4 text-blue-700" />
            نام شهر یا مقصد
          </label>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-blue-700" />

              <input
                id="destination-search"
                type="search"
                value={search}
                onChange={(event) =>
                  onSearchChange(event.target.value)
                }
                placeholder="مثلاً Paris، Tokyo یا Bali"
                className="w-full rounded-2xl border-2 border-sky-200 bg-white py-4 pl-4 pr-12 text-sm text-slate-950 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-400/20"
              />
            </div>

            <button
              type="submit"
              disabled={loading || !search.trim()}
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-blue-700 px-7 py-4 text-sm font-bold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <LoaderCircle className="h-5 w-5 animate-spin" />
                  در حال جست‌وجو
                </>
              ) : (
                <>
                  <Search className="h-5 w-5" />
                  جست‌وجوی مقصد
                </>
              )}
            </button>
          </div>

          {error && (
            <p className="mt-4 text-sm font-medium text-red-600">
              {error}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}