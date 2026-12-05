
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { RefreshCw, MapPin } from "lucide-react";

type DestinationSuggestion = {
  id: string;
  name: string;
  country: string;
  latitude: number;
  longitude: number;
  population?: number;
  image: {
    url: string;
    sourceUrl: string;
    license?: string;
  } | null;
};

export function DestinationSuggestions() {
  const [destinations, setDestinations] = useState<
    DestinationSuggestion[]
  >([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadSuggestions() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        "/api/destinations/suggestions",
        { cache: "no-store" }
      );

      if (!response.ok) {
        throw new Error("دریافت پیشنهادهای سفر ناموفق بود.");
      }

      const data: DestinationSuggestion[] = await response.json();

      setDestinations(data);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "خطایی رخ داده است."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadSuggestions();
  }, []);

  return (
    <section className="mt-16">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="mb-2 text-sm font-semibold text-accent">
            DISCOVER PLACES
          </p>

          <h2 className="text-2xl font-bold sm:text-3xl">
            پیشنهادهای سفر
          </h2>

          <p className="mt-2 text-sm text-muted-foreground">
            مقصدهای جدید برای ماجراجویی بعدی تو
          </p>
        </div>

        <button
          type="button"
          onClick={loadSuggestions}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition hover:bg-muted disabled:opacity-50"
        >
          <RefreshCw
            size={17}
            className={loading ? "animate-spin" : ""}
          />
          پیشنهادهای جدید
        </button>
      </div>

      {error && (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-600">
          {error}
          <button
            onClick={loadSuggestions}
            className="mr-3 font-bold underline"
          >
            تلاش مجدد
          </button>
        </div>
      )}

      {loading ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="h-80 animate-pulse rounded-3xl bg-muted"
            />
          ))}
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {destinations.map((destination) => (
            <article
              key={destination.id}
              className="group overflow-hidden rounded-3xl border bg-card shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <Link
                href={`/destinations/${encodeURIComponent(destination.id)}`}
                className="block"
              >
                <div className="relative h-56 overflow-hidden bg-muted">
                  {destination.image?.url ? (
                    <img
                      src={destination.image.url}
                      alt={destination.name}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
                      تصویر موجود نیست
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

                  <span className="absolute bottom-4 right-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-900">
                    مقصد پیشنهادی
                  </span>
                </div>

                <div className="p-5">
                  <h3 className="text-xl font-bold transition group-hover:text-accent">
                    {destination.name}
                  </h3>

                  <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin size={16} />
                    {destination.country}
                  </p>

                  {destination.population !== undefined && (
                    <p className="mt-2 text-xs text-muted-foreground">
                      جمعیت:{" "}
                      {new Intl.NumberFormat("fa-IR").format(
                        destination.population
                      )}
                    </p>
                  )}

                  <div className="mt-5 border-t pt-4 text-sm font-semibold text-accent">
                    مشاهده مقصد ←
                  </div>
                </div>
              </Link>

              {destination.image?.sourceUrl && (
                <div className="px-5 pb-4">
                  <a
                    href={destination.image.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-muted-foreground underline"
                  >
                    منبع و مجوز تصویر
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
      )}

      {!loading && !error && destinations.length === 0 && (
        <p className="rounded-2xl border p-6 text-center text-muted-foreground">
          در حال حاضر مقصد پیشنهادی وجود ندارد.
        </p>
      )}
    </section>
  );
}

