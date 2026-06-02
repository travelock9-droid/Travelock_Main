import { NextRequest, NextResponse } from "next/server";

// Simple in-memory cache to reduce duplicate requests and avoid rate limits.
const flightCache = new Map<string, { ts: number; data: any }>();
const CACHE_TTL_MS = 60 * 1000; // 60s

async function fetchJsonWithRetry(url: string, options: any = {}, maxRetries = 3, initialDelay = 400) {
  let attempt = 0;
  let delay = initialDelay;
  while (attempt <= maxRetries) {
    try {
      const res = await fetch(url, options);
      const text = await res.text();
      let json: any = null;
      try {
        json = text ? JSON.parse(text) : null;
      } catch (e) {
        json = { raw: text };
      }

      if (res.status === 429 || (json && typeof json.message === "string" && /too many requests/i.test(json.message))) {
        if (attempt === maxRetries) return { status: res.status, body: json };
        await new Promise((r) => setTimeout(r, delay));
        attempt += 1;
        delay *= 2;
        continue;
      }

      return { status: res.status, body: json };
    } catch (err) {
      if (attempt === maxRetries) return { status: 0, body: { error: String(err) } };
      await new Promise((r) => setTimeout(r, delay));
      attempt += 1;
      delay *= 2;
    }
  }
  return { status: 0, body: { error: "unreachable" } };
}

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const from = searchParams.get("from") || "";
  const to = searchParams.get("to") || "";
  const date = searchParams.get("date") || "";
  const adults = searchParams.get("adults") || "1";
  const cabinClass = searchParams.get("cabinClass") || "economy";
  const apiKey = process.env.RAPIDAPI_KEY;
  // Default to the DataCrawler google-flights2 RapidAPI host.
  const host = process.env.RAPIDAPI_FLIGHTS_HOST || "google-flights2.p.rapidapi.com";
  if (!apiKey) {
    return NextResponse.json({ error: "Missing RAPIDAPI_KEY. Add it to environment or .env.local (see .env.example)" }, { status: 403 });
  }

  try {
    // Helper: resolve city/name to an IATA code by calling RapidAPI airport search endpoints.
    async function resolveToIata(query: string) {
      if (!query) return "";
      if (/^[A-Za-z]{3}$/.test(query)) return query.toUpperCase();

      const attempts = [
        `/api/v1/searchAirport?query=${encodeURIComponent(query)}&locale=en-US`,
        `/api/v1/flights/searchAirport?query=${encodeURIComponent(query)}&locale=en-US`,
      ];

      for (const path of attempts) {
        try {
          const url = `https://${host}${path}`;
          const cacheKey = `airport:${url}`;
          const cached = flightCache.get(cacheKey);
          if (cached && Date.now() - cached.ts < CACHE_TTL_MS) {
            const json = cached.data;
            const list = json?.data || json?.results || json?.airports || json?.locations || [];
            const first = Array.isArray(list) && list.length ? list[0] : list;
            const code = first?.code || first?.displayCode || first?.iata || first?.skyId || first?.entityId || first?.id;
            if (code) return String(code).toUpperCase();
            continue;
          }

          const { status, body } = await fetchJsonWithRetry(url, {
            headers: { "x-rapidapi-key": apiKey, "x-rapidapi-host": host, "Content-Type": "application/json" },
          }, 3, 300);

          if (status === 429) {
            // rate limited
            return "";
          }

          const json = body;
          flightCache.set(cacheKey, { ts: Date.now(), data: json });
          const list = json?.data || json?.results || json?.airports || json?.locations || [];
          const first = Array.isArray(list) && list.length ? list[0] : list;
          const code = first?.code || first?.displayCode || first?.iata || first?.skyId || first?.entityId || first?.id;
          if (code) return String(code).toUpperCase();
        } catch (e) {
          // ignore and try next
        }
      }

      return "";
    }

    // Resolve inputs to IATA where possible
    const resolvedFrom = await resolveToIata(from);
    const resolvedTo = await resolveToIata(to);

    const departure = resolvedFrom || from;
    const arrival = resolvedTo || to;

    if ((!resolvedFrom || !resolvedTo) && (searchParams.get("debug") === "1" || searchParams.get("debug") === "true")) {
      console.debug("Resolved airports:", { from, resolvedFrom, to, resolvedTo });
    }

    const travelClassParam = (cabinClass || "economy").toUpperCase();
    const requestedSearchType = (searchParams.get("searchType") || "cheap").toLowerCase();
    const allowedSearchType = requestedSearchType === "best" ? "best" : "cheap";

    const params = new URLSearchParams({
      departure_id: departure,
      arrival_id: arrival,
      travel_class: travelClassParam,
      adults: String(adults),
      show_hidden: "1",
      currency: "USD",
      language_code: "en-US",
      country_code: "US",
      search_type: allowedSearchType,
    });

    if (date) params.set("outbound_date", date);

    const searchUrl = `https://${host}/api/v1/searchFlights?${params.toString()}`;
    const cacheKey = `search:${searchUrl}`;
    const cached = flightCache.get(cacheKey);
    let flightData: any = null;
    if (cached && Date.now() - cached.ts < CACHE_TTL_MS) {
      flightData = cached.data;
    } else {
      const { status, body } = await fetchJsonWithRetry(searchUrl, {
        headers: { "x-rapidapi-key": apiKey, "x-rapidapi-host": host, "Content-Type": "application/json" },
      }, 3, 500);

      if (status === 429) {
        // Rate limited — surface to client with helpful message
        return NextResponse.json({ flights: [], raw: body }, { status: 429 });
      }

      // Detect common provider-side errors returned with message text
      const lowMsg = (body && body.message) ? String(body.message).toLowerCase() : "";
      if (lowMsg.includes("not subscribed") || lowMsg.includes("subscribe") || lowMsg.includes("unauthorized") || lowMsg.includes("forbidden")) {
        return NextResponse.json({ flights: [], raw: body }, { status: 403 });
      }

      flightData = body;
      flightCache.set(cacheKey, { ts: Date.now(), data: flightData });
    }

    const debug = searchParams.get("debug") === "1" || searchParams.get("debug") === "true";
    if (debug) {
      console.debug("Provider flight response:", JSON.stringify(flightData));
    }

    

    // Accept multiple possible response shapes for robustness
    let itineraries: any = flightData?.data?.itineraries || flightData?.itineraries || flightData?.results || [];

    // Provider sometimes returns an object with topFlights/otherFlights instead of an array
    if (itineraries && !Array.isArray(itineraries) && typeof itineraries === "object") {
      const top = Array.isArray(itineraries.topFlights) ? itineraries.topFlights : [];
      const other = Array.isArray(itineraries.otherFlights) ? itineraries.otherFlights : [];
      const combined = [...top, ...other];
      // If combined is empty, try to extract values from object entries
      if (combined.length === 0) {
        const fromEntries: any[] = [];
        for (const k of Object.keys(itineraries)) {
          const v = itineraries[k];
          if (Array.isArray(v)) fromEntries.push(...v);
        }
        itineraries = fromEntries;
      } else {
        itineraries = combined;
      }
    }

    const flights = (Array.isArray(itineraries) ? itineraries : []).slice(0, 20).map((it: any) => {
      // Provider can return different shapes. Normalize common fields.
      const leg = (it.legs && it.legs[0]) || it.leg || {};
      const carrier = (leg.carriers && leg.carriers.marketing && leg.carriers.marketing[0]) || leg.carrier || it.carrier || {};
      const segments = leg.segments || it.segments || [];

      // Alternate shape: top-level itinerary with `flights` array containing segments
      const firstFlight = Array.isArray(it.flights) && it.flights.length ? it.flights[0] : null;

      const originCode = firstFlight?.departure_airport?.airport_code || (leg.origin && leg.origin.displayCode) || leg.origin || from;
      const destinationCode = firstFlight?.arrival_airport?.airport_code || (leg.destination && leg.destination.displayCode) || leg.destination || to;
      const departureTime = it.departure_time || firstFlight?.departure_airport?.time || leg.departure || leg.departureTime || it?.departure || "";
      const arrivalTime = it.arrival_time || firstFlight?.arrival_airport?.time || leg.arrival || leg.arrivalTime || it?.arrival || "";
      const airlineName = it.airline || firstFlight?.airline || carrier?.name || carrier?.airline || "Unknown Airline";
      const flightNumber = it.flight_number || firstFlight?.flight_number || (segments[0] ? `${(segments[0].marketingCarrier && segments[0].marketingCarrier.alternateId) || ""}${segments[0].flightNumber || ""}` : "");
      const priceVal = it.price || (it.price && it.price.raw) || it?.price || null;

      return {
        id: it.id || it.booking_token || JSON.stringify(it).slice(0, 24),
        airline: airlineName,
        airlineCode: carrier?.alternateId || carrier?.code || "",
        flightNumber: flightNumber || "",
        origin: firstFlight?.departure_airport?.airport_name || (leg.origin && leg.origin.displayName) || originCode,
        originCode: originCode,
        destination: firstFlight?.arrival_airport?.airport_name || (leg.destination && leg.destination.displayName) || destinationCode,
        destinationCode: destinationCode,
        // Normalize common non-ISO provider date formats into ISO-like strings
        departureTime: normalizeDateToIso(departureTime),
        arrivalTime: normalizeDateToIso(arrivalTime),
        duration: it.duration?.text || (leg.duration) || `${Math.floor(((leg.durationInMinutes as number) || 0) / 60)}h ${((leg.durationInMinutes as number) || 0) % 60}m`,
        stops: it.stops || (leg.stopCount || 0),
        price: typeof priceVal === "number" ? priceVal : (priceVal && priceVal.raw) || priceVal || 0,
        currency: (it.price && it.price.currency) || it?.currency || "USD",
        cabinClass,
        logoUrl: it.airline_logo || carrier?.logoUrl || carrier?.logo || "",
      };
    });

    // Helper: normalize many provider date formats to an ISO-ish string that the browser can parse.
    function normalizeDateToIso(val: any) {
      if (!val) return "";
      if (typeof val !== "string") return String(val);
      // Match formats like "2026-6-16 06:00" or "2026-06-16 06:00"
      const m = val.match(/^(\d{4})-(\d{1,2})-(\d{1,2})[ T](\d{1,2}):(\d{2})/);
      if (m) {
        const y = m[1];
        const mo = m[2].padStart(2, "0");
        const d = m[3].padStart(2, "0");
        const hh = m[4].padStart(2, "0");
        const mm = m[5];
        // Return without timezone (browser will interpret as local) and also provide ISO fallback
        return `${y}-${mo}-${d}T${hh}:${mm}:00`;
      }

      // Common RFC/ISO fallback
      try {
        const parsed = new Date(val);
        if (!isNaN(parsed.getTime())) return parsed.toISOString();
      } catch (e) {
        // ignore
      }

      return val;
    }

    // If debug requested, include raw provider response for inspection.
    if (debug) return NextResponse.json({ flights, raw: flightData });

    return NextResponse.json({ flights });
  } catch (err) {
    console.error("Flights API error:", err);
    return NextResponse.json({ flights: [], error: "Flights service error" }, { status: 500 });
  }
}

