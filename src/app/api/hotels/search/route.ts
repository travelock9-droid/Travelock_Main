import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const destination = searchParams.get("destination") || "";
  const checkin = searchParams.get("checkin") || "";
  const checkout = searchParams.get("checkout") || "";
  const guests = searchParams.get("guests") || "2";

  const apiKey = process.env.RAPIDAPI_KEY;
  const host = process.env.RAPIDAPI_HOTELS_HOST || "booking-com.p.rapidapi.com";

  if (!apiKey) {
    return NextResponse.json(getMockHotels(destination));
  }

  try {
    // Step 1: Search destination
    const destRes = await fetch(
      `https://${host}/v1/hotels/locations?name=${encodeURIComponent(destination)}&locale=en-gb`,
      { headers: { "x-rapidapi-key": apiKey, "x-rapidapi-host": host } }
    );
    const destData = await destRes.json();
    const destId = destData?.[0]?.dest_id || destination;
    const destType = destData?.[0]?.dest_type || "city";

    // Step 2: Search hotels
    const hotelRes = await fetch(
      `https://${host}/v1/hotels/search?dest_id=${destId}&dest_type=${destType}&checkin_date=${checkin}&checkout_date=${checkout}&adults_number=${guests}&room_number=1&order_by=popularity&locale=en-gb&currency=USD&units=metric`,
      { headers: { "x-rapidapi-key": apiKey, "x-rapidapi-host": host } }
    );
    const hotelData = await hotelRes.json();
    const results = hotelData?.result || [];

    const hotels = results.slice(0, 15).map((h: Record<string, unknown>) => ({
      id: String(h.hotel_id),
      name: h.hotel_name_trans || h.hotel_name,
      location: `${h.city_trans || destination}, ${h.country_trans || ""}`,
      stars: h.stars || 4,
      rating: h.review_score || 8.5,
      reviewCount: h.review_nr || 0,
      pricePerNight: (h.min_total_price as number) || 0,
      currency: "USD",
      imageUrl: h.main_photo_url as string || "",
      amenities: [],
      checkIn: checkin,
      checkOut: checkout,
    }));

    return NextResponse.json({ hotels });
  } catch (err) {
    console.error("Hotels API error:", err);
    return NextResponse.json(getMockHotels(destination));
  }
}

function getMockHotels(destination: string) {
  const hotels = [
    { name: "The Neo-Tokyo Grand", location: "Shinjuku, Tokyo", rating: 9.2, price: 590, stars: 5, deal: "25% OFF", amenities: ["Pool", "Spa", "Gym", "Restaurant"] },
    { name: "The Ritz Carlton", location: `${destination || "Tokyo"}, Premium District`, rating: 9.5, price: 890, stars: 5, amenities: ["Pool", "Spa", "Concierge", "Airport Transfer"] },
    { name: "Urban Glass Penthouse", location: `${destination || "Tokyo"}, City Center`, rating: 8.9, price: 420, stars: 4, amenities: ["Rooftop Bar", "Gym", "Co-working"] },
    { name: "Secluded Villa & Spa", location: `${destination || "Tokyo"}, Outskirts`, rating: 9.1, price: 1100, stars: 5, amenities: ["Private Pool", "Butler", "Helipad"] },
    { name: "The Boutique Loft", location: `${destination || "Tokyo"}, Arts District`, rating: 8.6, price: 280, stars: 4, amenities: ["Breakfast", "Gym", "Garden"] },
  ];
  return {
    hotels: hotels.map((h, i) => ({
      id: `mock-hotel-${i}`,
      ...h,
      reviewCount: 234 + i * 89,
      currency: "USD",
      imageUrl: "",
    })),
  };
}
