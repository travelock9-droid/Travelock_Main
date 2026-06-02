import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const from = searchParams.get("from") || "";
  const to = searchParams.get("to") || "";
  const date = searchParams.get("date") || "";
  const passengers = searchParams.get("passengers") || "1";

  const apiKey = process.env.RAPIDAPI_KEY;
  const host = process.env.RAPIDAPI_BUSES_HOST || "flixbus.p.rapidapi.com";

  if (!apiKey) {
    return NextResponse.json(getMockBuses(from, to));
  }

  try {
    // FlixBus: search cities first
    const [fromRes, toRes] = await Promise.all([
      fetch(
        `https://${host}/api/v1/city/search?q=${encodeURIComponent(from)}&lang=en_GB`,
        { headers: { "x-rapidapi-key": apiKey, "x-rapidapi-host": host } }
      ),
      fetch(
        `https://${host}/api/v1/city/search?q=${encodeURIComponent(to)}&lang=en_GB`,
        { headers: { "x-rapidapi-key": apiKey, "x-rapidapi-host": host } }
      ),
    ]);
    const fromData = await fromRes.json();
    const toData = await toRes.json();

    const fromId = fromData?.[0]?.id;
    const toId = toData?.[0]?.id;

    if (!fromId || !toId) {
      return NextResponse.json(getMockBuses(from, to));
    }

    const tripsRes = await fetch(
      `https://${host}/api/v1/search/results?from_city_id=${fromId}&to_city_id=${toId}&departure_date=${date}&number_adult=${passengers}&currency=USD&lang=en_GB`,
      { headers: { "x-rapidapi-key": apiKey, "x-rapidapi-host": host } }
    );
    const tripsData = await tripsRes.json();

    const trips = (tripsData?.trips || []).slice(0, 10).map((t: Record<string, unknown>, i: number) => ({
      id: t.uid || `bus-${i}`,
      operator: (t.transport_agency as Record<string, unknown>)?.name || "FlixBus",
      origin: from,
      destination: to,
      departureTime: t.departure as string || "",
      arrivalTime: t.arrival as string || "",
      duration: t.duration as string || "",
      price: (t.price as Record<string, unknown>)?.amount as number || 49,
      currency: "USD",
      amenities: ["WiFi", "USB Charging", "A/C"],
      seatsAvailable: t.available as number || 12,
    }));

    return NextResponse.json({ buses: trips });
  } catch (err) {
    console.error("Buses API error:", err);
    return NextResponse.json(getMockBuses(from, to));
  }
}

function getMockBuses(from: string, to: string) {
  const operators = ["FlixBus Premium", "Greyhound Elite", "Megabus Executive", "BoltBus Express"];
  return {
    buses: operators.map((op, i) => ({
      id: `mock-bus-${i}`,
      operator: op,
      origin: from || "New York",
      destination: to || "Washington DC",
      departureTime: `2024-12-24T${String(6 + i * 4).padStart(2, "0")}:00:00`,
      arrivalTime: `2024-12-24T${String(10 + i * 4).padStart(2, "0")}:30:00`,
      duration: `${4 + i}h 30m`,
      price: 49 + i * 16,
      currency: "USD",
      amenities: i === 0 ? ["Lie-Flat Suites", "5G WiFi", "USB-C", "A/C", "Snacks"] : ["WiFi", "USB Charging", "A/C"],
      seatsAvailable: 12 - i * 2,
    })),
  };
}
