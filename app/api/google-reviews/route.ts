
import { NextResponse } from "next/server";

export const revalidate = 3600;

export async function GET() {
  const apiKey = process.env.FEATURABLE_API_KEY;
  const widgetId = process.env.FEATURABLE_WIDGET_ID;

  if (!apiKey || !widgetId) {
    return NextResponse.json(
      { error: "Featurable API configuration missing." },
      { status: 500 }
    );
  }

  try {
    const response = await fetch(
      `https://featurable.com/api/v2/widgets/${widgetId}`,
      {
        method: "GET",
        headers: {
          Accept: "application/json",
          "X-API-Key": apiKey,
        },
        next: { revalidate: 3600 },
      }
    );

    if (!response.ok) {
      return NextResponse.json(
        { error: "Unable to retrieve Google reviews." },
        { status: response.status }
      );
    }

    const data = await response.json();

    if (!data.success || data.isExampleReviews) {
      return NextResponse.json(
        { error: "Real published reviews are not available." },
        { status: 503 }
      );
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error("Featurable API error:", error);

    return NextResponse.json(
      { error: "Something went wrong fetching reviews." },
      { status: 500 }
    );
  }
}
