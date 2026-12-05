import type { Destination } from "@/features/destinations/types/destination";

const OPEN_TRIP_MAP_URL =
  "https://api.opentripmap.com/0.1/en/places/geoname";

type GeonameApiResponse = {
  name: string;
  country: string;
  lat: number;
  lon: number;
  timezone?: string;
  population?: number;
  partial_match?: boolean;
};

export class OpenTripMapError extends Error {
  constructor(
    message: string,
    public readonly status: number
  ) {
    super(message);
    this.name = "OpenTripMapError";
  }
}

export async function getCityByName(
  name: string,
  country?: string
): Promise<Destination> {
  const apiKey = process.env.OPENTRIPMAP_API_KEY;

  if (!apiKey) {
    throw new OpenTripMapError(
      "OpenTripMap API key is not configured.",
      500
    );
  }

  const url = new URL(OPEN_TRIP_MAP_URL);

  url.searchParams.set("name", name);
  url.searchParams.set("apikey", apiKey);

  if (country) {
    url.searchParams.set("country", country);
  }

  const response = await fetch(url, {
    cache: "no-store",
  });

  if (response.status === 404) {
    throw new OpenTripMapError("City not found.", 404);
  }

  if (!response.ok) {
    throw new OpenTripMapError(
      "OpenTripMap request failed.",
      response.status
    );
  }

  const data: GeonameApiResponse = await response.json();

  return {
    id: `${data.name},${data.country}`,
    name: data.name,
    country: data.country,
    latitude: data.lat,
    longitude: data.lon,
    population: data.population,
    timezone: data.timezone,
  };
}