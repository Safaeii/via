
import { NextRequest, NextResponse } from "next/server";
import {
  getCityByName,
  OpenTripMapError,
} from "@/features/places/services/openTripMap.service";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;

  const name = searchParams.get("name")?.trim();
  const country = searchParams.get("country")?.trim().toUpperCase();

  if (
    !name ||
    name.length > 100 ||
    (country && !/^[A-Z]{2}$/.test(country))
  ) {
    return NextResponse.json(
      { error: "A valid city name and country code are required." },
      { status: 400 }
    );
  }

  try {
    const destination = await getCityByName(name, country || undefined);

    return NextResponse.json(destination);
  } catch (error) {
    if (error instanceof OpenTripMapError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.status }
      );
    }

    return NextResponse.json(
      { error: "Unable to reach OpenTripMap." },
      { status: 502 }
    );
  }
}
