
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  MapPin,
  Users,
} from "lucide-react";

import {
  getCityByName,
  OpenTripMapError,
} from "@/features/places/services/openTripMap.service";

import { getCityImage } from "@/features/places/services/commonsImage.service";
import DestinationWeather from "@/features/destinations/components/DestinationWeather";
import DestinationMapLoader from "@/features/places/components/DestinationMapLoader";
import DestinationReviews from "@/features/destinations/components/DestinationReviews";
type Props = {
  params: Promise<{ id: string }>;
};

export default async function DestinationPage({ params }: Props) {
  const { id: encodedId } = await params;

  let id: string;

  try {
    id = decodeURIComponent(encodedId);
  } catch {
    notFound();
  }

  const separatorIndex = id.lastIndexOf(",");

  if (separatorIndex === -1) {
    notFound();
  }

  const cityName = id.slice(0, separatorIndex);
  const countryCode = id.slice(separatorIndex + 1);

  let destination;

  try {
    destination = await getCityByName(cityName, countryCode);
  } catch (error) {
    if (
      error instanceof OpenTripMapError &&
      error.status === 404
    ) {
      notFound();
    }

    throw error;
  }

  // دریافت تصویر مقصد
  let image = null;

  try {
    image = await getCityImage(destination.name);
  } catch {
    image = null;
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Hero */}
      <div
        className="relative flex min-h-[65vh] items-end overflow-hidden bg-gradient-to-br from-sky-300 via-blue-500 to-indigo-800"
        style={
          image?.url
            ? {
                backgroundImage: `url("${image.url}")`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }
            : undefined
        }
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />

        <div className="relative z-10 w-full px-8 pb-16 text-white md:px-20">
          <span className="rounded-full border border-white/30 bg-white/15 px-4 py-2 text-sm backdrop-blur">
            مقصد گردشگری
          </span>

          <h1 className="mt-6 text-5xl font-bold md:text-7xl">
            {destination.name}
          </h1>

          <p className="mt-5 flex items-center gap-2 text-lg">
            <MapPin size={20} />
            {destination.country}
          </p>

          {image?.sourceUrl && (
            <a
              href={image.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block text-xs text-white/80 underline"
            >
              منبع تصویر
            </a>
          )}
        </div>
      </div>

      {/* Destination information */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <Link
          href="/destinations"
          className="inline-flex items-center gap-2 text-sm font-medium hover:text-accent"
        >
          <ArrowRight size={18} />
          بازگشت به مقاصد
        </Link>

        <div className="mt-12 rounded-3xl border bg-card p-8 shadow-sm">
          <h2 className="text-3xl font-bold">
            درباره {destination.name}
          </h2>

          <p className="mt-5 text-muted-foreground">
            اطلاعات جغرافیایی {destination.name} از سرویس
            OpenTripMap دریافت شده است.
          </p>

          {destination.population !== undefined && (
            <div className="mt-8 flex items-center gap-3">
              <Users className="text-accent" />

              <span className="font-semibold">
                جمعیت:{" "}
                {new Intl.NumberFormat("fa-IR").format(
                  destination.population
                )}
              </span>
            </div>
          )}

          <div className="mt-5 flex flex-wrap gap-6 text-sm text-muted-foreground">
            <span>
              عرض جغرافیایی: {destination.latitude}
            </span>

            <span>
              طول جغرافیایی: {destination.longitude}
            </span>
          </div>
        </div>

        <DestinationWeather
          latitude={destination.latitude}
          longitude={destination.longitude}
          
        />
        <DestinationMapLoader
  latitude={destination.latitude}
  longitude={destination.longitude}
  destinationName={destination.name}
/>
<DestinationReviews
  destinationName={destination.name}
/>
      </section>
    </main>
  );
}
