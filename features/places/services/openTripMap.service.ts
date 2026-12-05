const OPEN_TRIP_MAP_URL = "https://api.opentripmap.com/0.1/en/places/geoname";

export class OpenTripMapError extends Error {
  constructor(
    message: string,
    public readonly status: number
  ) {
    super(message);
    this.name = "OpenTripMapError";
  }
}

export async function getCityByName(name: string): Promise<unknown> {
  const apiKey = process.env.OPENTRIPMAP_API_KEY;

  if (!apiKey) {
    throw new OpenTripMapError("OpenTripMap API key is not configured.", 500);
  }

  const url = new URL(OPEN_TRIP_MAP_URL);
  url.searchParams.set("name", name);
  url.searchParams.set("apikey", apiKey);

  const response = await fetch(url, { cache: "no-store" });

  if (!response.ok) {
    throw new OpenTripMapError(
      "OpenTripMap request failed.",
      response.status
    );
  }

  return response.json();
}
