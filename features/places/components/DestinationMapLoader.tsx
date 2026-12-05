"use client";

import dynamic from "next/dynamic";

const DestinationMap = dynamic(
  () => import("./DestinationMap"),
  {
    ssr: false,
    loading: () => (
      <div className="mt-12 flex h-[400px] items-center justify-center rounded-3xl border bg-muted">
        در حال بارگذاری نقشه...
      </div>
    ),
  }
);

type DestinationMapLoaderProps = {
  latitude: number;
  longitude: number;
  destinationName: string;
};

export default function DestinationMapLoader(
  props: DestinationMapLoaderProps
) {
  return <DestinationMap {...props} />;
}