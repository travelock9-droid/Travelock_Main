"use client";
import React, { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import {
  Plane, Clock, ArrowRight, Filter, ChevronDown, Wifi,
  Zap, Star, AlertCircle
} from "lucide-react";
import GlassCard from "@/components/GlassCard";
import type { Flight } from "@/lib/types";

function FlightCard({ flight }: { flight: Flight }) {
  const router = useRouter();
  const dep = flight.departureTime ? new Date(flight.departureTime).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }) : "—";
  const arr = flight.arrivalTime ? new Date(flight.arrivalTime).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }) : "—";

  return (
    <GlassCard className="p-5 flex flex-col md:flex-row items-center gap-4 hover:scale-[1.01] transition-transform" hover>
      {/* Airline */}
      <div className="flex items-center gap-3 w-full md:w-36 shrink-0">
        <div className="w-10 h-10 rounded-lg flex items-center justify-center text-lg font-bold shrink-0" style={{ background: "rgba(255,183,0,0.15)", color: "#ffb700", fontFamily: "var(--font-syne)" }}>
          {flight.airlineCode}
        </div>
        <div>
          <p className="text-xs font-medium" style={{ color: "#e0e3e5", fontFamily: "var(--font-dm-sans)" }}>{flight.airline}</p>
          <p className="text-xs" style={{ color: "#919098" }}>{flight.flightNumber}</p>
        </div>
      </div>

      {/* Route */}
      <div className="flex items-center gap-4 flex-1">
        <div className="text-center">
          <p className="text-2xl font-bold" style={{ fontFamily: "var(--font-syne)", color: "#e0e3e5" }}>{dep}</p>
          <p className="text-xs font-semibold mt-0.5" style={{ color: "#00c8ff", fontFamily: "var(--font-dm-sans)" }}>{flight.originCode}</p>
        </div>
        <div className="flex-1 flex flex-col items-center gap-1">
          <p className="text-xs" style={{ color: "#919098", fontFamily: "var(--font-dm-sans)" }}>{flight.duration}</p>
          <div className="relative w-full flex items-center">
            <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,0.15)" }} />
            <Plane size={14} className="shrink-0 mx-1" style={{ color: "#ffb700" }} />
            <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,0.15)" }} />
          </div>
          <p className="text-xs" style={{ color: flight.stops === 0 ? "#00c8ff" : "#c7c5ce", fontFamily: "var(--font-dm-sans)" }}>
            {flight.stops === 0 ? "Non-stop" : flight.stopInfo || `${flight.stops} stop`}
          </p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold" style={{ fontFamily: "var(--font-syne)", color: "#e0e3e5" }}>{arr}</p>
          <p className="text-xs font-semibold mt-0.5" style={{ color: "#00c8ff", fontFamily: "var(--font-dm-sans)" }}>{flight.destinationCode}</p>
        </div>
      </div>

      {/* Price & CTA */}
      <div className="flex flex-col items-center gap-2 shrink-0 md:min-w-[120px]">
        {flight.seatsLeft && (
          <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: "rgba(255,107,157,0.15)", color: "#ff6b9d", fontFamily: "var(--font-dm-sans)" }}>
            {flight.seatsLeft} seats left
          </span>
        )}
        <p className="text-2xl font-extrabold" style={{ fontFamily: "var(--font-syne)", color: "#ffb700" }}>
          ${flight.price}
        </p>
        <button
          onClick={() => router.push(`/seat-selection?flight=${flight.id}&price=${flight.price}`)}
          className="w-full px-5 py-2 rounded-full text-sm font-semibold transition-all glow-primary-hover"
          style={{ background: "#ffb700", color: "#101415", fontFamily: "var(--font-dm-sans)" }}
        >
          Select
        </button>
      </div>
    </GlassCard>
  );
}

function FlightsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const from = searchParams.get("from") || "";
  const to = searchParams.get("to") || "";
  const date = searchParams.get("date") || "";
  const adults = searchParams.get("adults") || "1";

  const [flights, setFlights] = useState<Flight[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [maxPrice, setMaxPrice] = useState(2000);
  const [stopsFilter, setStopsFilter] = useState<"all" | "0" | "1">("all");
  const [sortBy, setSortBy] = useState<"price" | "duration">("price");

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams({ from, to, date, adults });
    fetch(`/api/flights/search?${params}`)
      .then((r) => r.json())
      .then((d) => { setFlights(d.flights || []); setLoading(false); })
      .catch(() => { setError("Could not load flights. Please try again."); setLoading(false); });
  }, [from, to, date, adults]);

  const filtered = flights
    .filter((f) => f.price <= maxPrice)
    .filter((f) => stopsFilter === "all" || String(f.stops) === stopsFilter)
    .sort((a, b) => sortBy === "price" ? a.price - b.price : a.duration.localeCompare(b.duration));

  return (
    <div className="min-h-screen" style={{ background: "#101415" }}>
      {/* Header */}
      <div className="py-8 px-6 md:px-12" style={{ background: "rgba(255,255,255,0.02)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="max-w-[1280px] mx-auto">
          <div className="flex items-center gap-3 mb-2">
            <button onClick={() => router.push("/")} className="text-sm transition-all" style={{ color: "#919098", fontFamily: "var(--font-dm-sans)" }}>Home</button>
            <span style={{ color: "#46464e" }}>/</span>
            <span className="text-sm" style={{ color: "#e0e3e5", fontFamily: "var(--font-dm-sans)" }}>Flights</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-extrabold" style={{ fontFamily: "var(--font-syne)", color: "#e0e3e5" }}>
                {from || "Any"} → {to || "Any"}
              </h1>
              <p className="text-sm mt-1" style={{ color: "#c7c5ce", fontFamily: "var(--font-dm-sans)" }}>
                {date || "Any date"} · {adults} adult{Number(adults) > 1 ? "s" : ""} · {filtered.length} flights found
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <span className="text-xs" style={{ color: "#919098", fontFamily: "var(--font-dm-sans)" }}>Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as "price" | "duration")}
                  className="text-sm px-3 py-1.5 rounded-lg"
                  style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", color: "#e0e3e5", fontFamily: "var(--font-dm-sans)" }}
                >
                  <option value="price">Price</option>
                  <option value="duration">Duration</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-6 md:px-12 py-8 flex gap-6">
        {/* Sidebar filters */}
        <aside className="hidden md:block w-56 shrink-0">
          <GlassCard className="p-4 sticky top-20">
            <h3 className="text-sm font-semibold mb-4 flex items-center gap-2" style={{ fontFamily: "var(--font-syne)", color: "#e0e3e5" }}>
              <Filter size={14} /> Filters
            </h3>

            <div className="mb-5">
              <p className="text-xs mb-2" style={{ color: "#919098", fontFamily: "var(--font-dm-sans)" }}>Max Price: ${maxPrice}</p>
              <input
                type="range" min={500} max={3000} step={50}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-amber-400"
              />
            </div>

            <div className="mb-5">
              <p className="text-xs mb-2" style={{ color: "#919098", fontFamily: "var(--font-dm-sans)" }}>Stops</p>
              {([["all","Any"], ["0","Non-stop"], ["1","1 Stop"]] as [string,string][]).map(([val, label]) => (
                <button
                  key={val}
                  onClick={() => setStopsFilter(val as "all"|"0"|"1")}
                  className="w-full text-left px-3 py-1.5 rounded-lg mb-1 text-sm transition-all"
                  style={{
                    fontFamily: "var(--font-dm-sans)",
                    background: stopsFilter === val ? "rgba(255,183,0,0.15)" : "transparent",
                    color: stopsFilter === val ? "#ffb700" : "#c7c5ce",
                    border: stopsFilter === val ? "1px solid rgba(255,183,0,0.3)" : "1px solid transparent",
                  }}
                >
                  {label}
                </button>
              ))}
            </div>

            <div>
              <p className="text-xs mb-2" style={{ color: "#919098", fontFamily: "var(--font-dm-sans)" }}>Amenities</p>
              {([["In-flight WiFi", Wifi], ["Power Outlets", Zap]] as [string, React.ComponentType<{size:number,style:React.CSSProperties}>][]).map(([label, Icon]) => (
                <div key={label} className="flex items-center gap-2 py-1">
                  <div className="w-4 h-4 rounded border flex items-center justify-center" style={{ borderColor: "rgba(255,255,255,0.2)" }}>
                    <Icon size={10} style={{ color: "#919098" }} />
                  </div>
                  <span className="text-xs" style={{ color: "#c7c5ce", fontFamily: "var(--font-dm-sans)" }}>{label}</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </aside>

        {/* Results */}
        <div className="flex-1 flex flex-col gap-3">
          {loading && (
            <div className="flex flex-col items-center justify-center py-24 gap-4">
              <div className="w-10 h-10 rounded-full border-2 animate-spin" style={{ borderColor: "#ffb700", borderTopColor: "transparent" }} />
              <p style={{ color: "#c7c5ce", fontFamily: "var(--font-dm-sans)" }}>Searching premium flights…</p>
            </div>
          )}

          {error && (
            <GlassCard className="p-6 flex items-center gap-3">
              <AlertCircle size={20} style={{ color: "#ff6b9d" }} />
              <p style={{ color: "#e0e3e5", fontFamily: "var(--font-dm-sans)" }}>{error}</p>
            </GlassCard>
          )}

          {!loading && !error && filtered.length === 0 && (
            <GlassCard className="p-12 text-center">
              <Plane size={40} className="mx-auto mb-4" style={{ color: "#46464e" }} />
              <p className="text-lg font-bold mb-2" style={{ fontFamily: "var(--font-syne)", color: "#e0e3e5" }}>No flights found</p>
              <p className="text-sm" style={{ color: "#919098", fontFamily: "var(--font-dm-sans)" }}>Try adjusting your filters or search for a different route.</p>
            </GlassCard>
          )}

          {!loading && filtered.map((f) => <FlightCard key={f.id} flight={f} />)}
        </div>
      </div>
    </div>
  );
}

export default function FlightsPage() {
  return (
    <Suspense>
      <FlightsContent />
    </Suspense>
  );
}
