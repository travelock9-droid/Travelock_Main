import { NextResponse } from "next/server";

// lightweight in-memory cache for airport suggestions
const airportCache = new Map<string, { ts: number; data: any }>();
const CACHE_TTL = 60 * 1000;

async function fetchJson(url: string, options: any = {}) {
  const r = await fetch(url, options);
  const txt = await r.text();
  try {
    return { status: r.status, body: txt ? JSON.parse(txt) : null };
  } catch (e) {
    return { status: r.status, body: { raw: txt } };
  }
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const q = String(url.searchParams.get("q") || "").trim();
  const limit = Number(url.searchParams.get("limit") || 6);
  const apiKey = process.env.RAPIDAPI_KEY;
  const host = process.env.RAPIDAPI_FLIGHTS_HOST || "google-flights2.p.rapidapi.com";

  if (!q) return NextResponse.json({ results: [] });
  if (!apiKey) return NextResponse.json({ error: "Missing RAPIDAPI_KEY" }, { status: 403 });

  const attemptPaths = [
    `/api/v1/searchAirport?query=${encodeURIComponent(q)}&locale=en-US`,
    `/api/v1/flights/searchAirport?query=${encodeURIComponent(q)}&locale=en-US`,
  ];

  const results: any[] = [];

  for (const path of attemptPaths) {
    try {
      const full = `https://${host}${path}`;
      const cacheKey = `ap:${full}`;
      const cached = airportCache.get(cacheKey);
      let body: any = null;
      if (cached && Date.now() - cached.ts < CACHE_TTL) {
        body = cached.data;
      } else {
        const { status, body: b } = await fetchJson(full, {
          headers: { "x-rapidapi-key": apiKey, "x-rapidapi-host": host },
        });
        if (status === 429) return NextResponse.json({ error: "rate_limited" }, { status: 429 });
        body = b;
        airportCache.set(cacheKey, { ts: Date.now(), data: body });
      }

      const list = (body && (body.data || body.results || body.airports || body.locations)) || [];
      if (Array.isArray(list)) {
        for (const item of list) {
          const code = item?.code || item?.displayCode || item?.iata || item?.id || item?.entityId;
          const name = item?.airport_name || item?.name || item?.displayName || item?.city || item?.label;
          const city = item?.city || item?.municipality || item?.cityName || "";
          const country = item?.country || item?.countryName || "";
          if (code) results.push({ code: String(code).toUpperCase(), name: name || "", city, country });
        }
      }

      if (results.length) break;
    } catch (e) {
      // ignore and try next path
    }
  }

  // dedupe by code
  const seen = new Set<string>();
  const out = [] as any[];
  for (const r of results) {
    if (!r.code) continue;
    if (seen.has(r.code)) continue;
    seen.add(r.code);
    out.push({ code: r.code, label: `${r.code} — ${r.name}${r.city ? `, ${r.city}` : ""}${r.country ? `, ${r.country}` : ""}` });
    if (out.length >= limit) break;
  }

  return NextResponse.json({ results: out });
}
