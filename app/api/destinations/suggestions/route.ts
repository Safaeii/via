
import { NextResponse } from "next/server";
import { getCityByName } from "@/features/places/services/openTripMap.service";
import { getCityImage } from "@/features/places/services/commonsImage.service";

const CITIES = [
  { name: "Paris", country: "FR" },
  { name: "Tokyo", country: "JP" },
  { name: "Rome", country: "IT" },
  { name: "Dubai", country: "AE" },
  { name: "Istanbul", country: "TR" },
  { name: "Barcelona", country: "ES" },
  { name: "Bangkok", country: "TH" },
  { name: "London", country: "GB" },
  { name: "Prague", country: "CZ" },
  { name: "Seoul", country: "KR" },
];

export async function GET() {
  try {
    const shuffledCities = [...CITIES].sort(
      () => Math.random() - 0.5
    );

    const selectedCities = shuffledCities.slice(0, 4);

    const suggestions = await Promise.all(
      selectedCities.map(async (city) => {
        try {
          const destination = await getCityByName(
            city.name,
            city.country
          );

          const image = await getCityImage(destination.name);

          return {
            ...destination,
            image,
          };
        } catch {
          return null;
        }
      })
    );

    return NextResponse.json(
      suggestions.filter((item) => item !== null)
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to load destination suggestions." },
      { status: 502 }
    );
  }
}
