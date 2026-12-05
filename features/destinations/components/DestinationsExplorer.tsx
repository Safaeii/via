"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { DestinationFilters } from "./DestinationFilters";
import type { Destination } from "@/features/destinations/types/destination";

export function DestinationsExplorer() {
  const router = useRouter();

  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSearch() {
    const query = search.trim();

    if (!query || loading) return;

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `/api/places?name=${encodeURIComponent(query)}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "دریافت اطلاعات مقصد با خطا مواجه شد."
        );
      }

const destination = data as Destination;

if (
  !destination.id ||
  !destination.name ||
  !destination.country ||
  typeof destination.latitude !== "number" ||
  typeof destination.longitude !== "number"
) {
  throw new Error("اطلاعات مقصد معتبر نیست.");
}

router.push(
  `/destinations/${encodeURIComponent(destination.id)}`
);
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

  return (
    <div>
      <DestinationFilters
        search={search}
        onSearchChange={setSearch}
        onSubmit={handleSearch}
        loading={loading}
        error={error}
      />
    </div>
  );
}