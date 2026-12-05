import { NextRequest, NextResponse } from "next/server";
import {
  getCityByName,
  OpenTripMapError,
} from "@/features/places/services/openTripMap.service";

export async function GET(request: NextRequest) {
  const name = request.nextUrl.searchParams.get("name")?.trim();

  if (!name || name.length > 100) {
    return NextResponse.json(
      { error: "A valid place name is required." },
      { status: 400 }
    );
  }

  try {
    const place = await getCityByName(name);
    return NextResponse.json(place);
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
