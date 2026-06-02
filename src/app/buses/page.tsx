"use client";
import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Bus, Clock, Wifi, Zap, Wind, AlertCircle, ArrowRight } from "lucide-react";
import GlassCard from "@/components/GlassCard";
import type { Bus as BusType } from "@/lib/types";

const amenityIcon: Record<string, React.ReactNode> = {
  "Lie-Flat Suites": <span>🛏️</span>,
  "5G WiFi": <Wifi size={12} />,
  WiFi: <Wifi size={12} />,
  "USB-C": <Zap size={12} />,
  "USB Charging": <Zap size={12} />,
  "A/C": <Wind size={12} />,
  Snacks: <span>🍫</span>,
};

const trendingRoutes = [
  { from: "New York", to: "Washington, DC", price: "$49", tag: "POPULAR" },
  { from: "New York", to: "Washington, DC", price: "$65", tag: "ELITE SERVICE" },
  { from: "New York", to: "Philadelphia", price: "$29", tag: "" },
  { from: "New York", to: "Boston", price: "$39", tag: "NEW" },
];

function BusCard({ bus }: { bus: BusType }) {
  const router = useRouter();
  const dep = bus.departureTime ? new Date(bus.departureTime).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }) : "—";
  const arr = bus.arrivalTime ? new Date(bus.arrivalTime).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }) : "—";
  const isPremium = bus.amenities.includes("Lie-Flat Suites");

  return (
    <GlassCard hover className="p-5" style={isPremium ? { border: "1px solid rgba(255,183,0,0.25)" } : {}}>
      <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
        {/* Operator */}
        <div className="flex items-center gap-3 w-full md:w-44 shrink-0">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0" style={{ background: isPremium ? "rgba(255,183,0,0.15)" : "rgba(255,255,255,0.06)" }}>
            <Bus size={18} style={{ color: isPremium ? "#ffb700" : "#919098" }} />
          </div>
          <div>
            <p className="text-sm font-semibold" style={{ color: "#e0e3e5", fontFamily: "var(--font-dm-sans)" }}>{bus.operator}</p>
            {isPremium && (
              <span className="text-xs" style={{ color: "#ffb700", fontFamily: "var(--font-dm-sans)" }}>⭐ Premium Suite</span>
            )}
          </div>
        </div>

        {/* Route */}
        <div className="flex items-center gap-4 flex-1">
          <div className="text-center">
            <p className="text-2xl font-bold" style={{ fontFamily: "var(--font-syne)", color: "#e0e3e5" }}>{dep}</p>
            <p className="text-xs mt-0.5" style={{ color: "#c7c5ce", fontFamily: "var(--font-dm-sans)" }}>{bus.origin}</p>
          </div>
          <div className="flex-1 flex flex-col items-center gap-1">
            <div className="flex items-center gap-1 text-xs" style={{ color: "#919098", fontFamily: "var(--font-dm-sans)" }}>
              <Clock size={11} />{bus.duration}
            </div>
            <div className="relative w-full flex items-center">
              <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,0.12)" }} />
              <ArrowRight size={12} className="mx-1" style={{ color: "#ffb700" }} />
              <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,0.12)" }} />
            </div>
            <p className="text-xs" style={{ color: "#00c8ff", fontFamily: "var(--font-dm-sans)" }}>Direct</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold" style={{ fontFamily: "var(--font-syne)", color: "#e0e3e5" }}>{arr}</p>
            <p className="text-xs mt-0.5" style={{ color: "#c7c5ce", fontFamily: "var(--font-dm-sans)" }}>{bus.destination}</p>
          </div>
        </div>

        {/* Amenities + Price */}
        <div className="flex flex-col items-end gap-2 shrink-0 md:min-w-[130px]">
          <div className="flex flex-wrap gap-1 justify-end">
            {bus.amenities.slice(0, 3).map((a) => (
              <span key={a} className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs" style={{ background: "rgba(0,200,255,0.08)", color: "#00c8ff", border: "1px solid rgba(0,200,255,0.2)", fontFamily: "var(--font-dm-sans)" }}>
                {amenityIcon[a] || null} {a}
              </span>
            ))}
          </div>
          <div className="text-right">
            <p className="text-2xl font-extrabold" style={{ fontFamily: "var(--font-syne)", color: "#ffb700" }}>${bus.price}</p>
            <p className="text-xs" style={{ color: "#919098", fontFamily: "var(--font-dm-sans)" }}>{bus.seatsAvailable} seats left</p>
          </div>
          <button
            onClick={() => router.push(`/checkout?type=bus&id=${bus.id}&price=${bus.price}`)}
            className="px-5 py-2 rounded-full text-sm font-semibold transition-all"
            style={{ background: "#ffb700", color: "#101415", fontFamily: "var(--font-dm-sans)" }}
          >
            Book Seat
          </button>
        </div>
      </div>
    </GlassCard>
  );
}

function BusesContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const from = searchParams.get("from") || "";
  const to = searchParams.get("to") || "";
  const date = searchParams.get("date") || "";
  const passengers = searchParams.get("passengers") || "1";

  const [buses, setBuses] = useState<BusType[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!from && !to) return;
    setLoading(true);
    const params = new URLSearchParams({ from, to, date, passengers });
    fetch(`/api/buses/search?${params}`)
      .then((r) => r.json())
      .then((d) => { setBuses(d.buses || []); setLoading(false); })
      .catch(() => { setError("Could not load buses."); setLoading(false); });
  }, [from, to, date, passengers]);

  return (
    <div className="min-h-screen" style={{ background: "#101415" }}>
      {/* Hero */}
      <div
        className="relative py-16 px-6 md:px-12 overflow-hidden"
        style={{ background: "linear-gradient(to bottom, rgba(0,200,255,0.05) 0%, transparent 100%)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}
      >
        <div className="max-w-[1280px] mx-auto">
          <p className="text-xs uppercase tracking-widest mb-3" style={{ color: "#00c8ff", fontFamily: "var(--font-dm-sans)" }}>Premium Bus</p>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-3" style={{ fontFamily: "var(--font-syne)", color: "#e0e3e5" }}>
            Redefine Ground Travel
          </h1>
          <p className="text-sm max-w-xl leading-relaxed" style={{ color: "#c7c5ce", fontFamily: "var(--font-dm-sans)" }}>
            180° lie-flat sleeper pods · Satellite 5G WiFi · Non-stop hub routes
          </p>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-6 md:px-12 py-10">
        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
          {[
            { icon: "🛏️", title: "Lie-Flat Suites", desc: "180° pods with premium linens and climate control." },
            { icon: "📡", title: "5G Connectivity", desc: "Satellite-linked WiFi and USB-C at every seat." },
            { icon: "🗺️", title: "Direct Routes", desc: "Non-stop connections between major hubs." },
          ].map((f) => (
            <GlassCard key={f.title} className="p-5 flex items-start gap-4">
              <span className="text-3xl">{f.icon}</span>
              <div>
                <h3 className="font-bold mb-1 text-sm" style={{ fontFamily: "var(--font-syne)", color: "#e0e3e5" }}>{f.title}</h3>
                <p className="text-xs leading-relaxed" style={{ color: "#c7c5ce", fontFamily: "var(--font-dm-sans)" }}>{f.desc}</p>
              </div>
            </GlassCard>
          ))}
        </div>

        {/* Trending routes (shown when no search) */}
        {!from && !to && (
          <div className="mb-10">
            <h2 className="text-xl font-bold mb-4" style={{ fontFamily: "var(--font-syne)", color: "#e0e3e5" }}>Trending Destinations</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {trendingRoutes.map((r, i) => (
                <GlassCard
                  key={i}
                  hover
                  className="p-4 cursor-pointer"
                  style={{ cursor: "pointer" }}
                >
                  <div className="flex justify-between items-start mb-2">
                    <p className="text-sm font-bold" style={{ fontFamily: "var(--font-syne)", color: "#e0e3e5" }}>{r.to}</p>
                    {r.tag && (
                      <span className="text-xs px-1.5 py-0.5 rounded-full" style={{ background: "rgba(255,183,0,0.12)", color: "#ffb700", fontFamily: "var(--font-dm-sans)" }}>{r.tag}</span>
                    )}
                  </div>
                  <p className="text-xs mb-2" style={{ color: "#919098", fontFamily: "var(--font-dm-sans)" }}>from {r.from}</p>
                  <p className="text-xl font-extrabold" style={{ fontFamily: "var(--font-syne)", color: "#ffb700" }}>{r.price}</p>
                </GlassCard>
              ))}
            </div>
          </div>
        )}

        {/* Results */}
        {(from || to) && (
          <div>
            <h2 className="text-xl font-bold mb-4" style={{ fontFamily: "var(--font-syne)", color: "#e0e3e5" }}>
              {from} → {to}
            </h2>
            {loading && (
              <div className="flex items-center justify-center py-16 gap-3">
                <div className="w-8 h-8 rounded-full border-2 animate-spin" style={{ borderColor: "#00c8ff", borderTopColor: "transparent" }} />
                <p style={{ color: "#c7c5ce", fontFamily: "var(--font-dm-sans)" }}>Searching routes…</p>
              </div>
            )}
            {error && (
              <GlassCard className="p-5 flex items-center gap-3">
                <AlertCircle size={18} style={{ color: "#ff6b9d" }} />
                <p style={{ color: "#e0e3e5", fontFamily: "var(--font-dm-sans)" }}>{error}</p>
              </GlassCard>
            )}
            <div className="flex flex-col gap-3">
              {!loading && buses.map((b) => <BusCard key={b.id} bus={b} />)}
            </div>
            {!loading && buses.length === 0 && !error && (
              <GlassCard className="p-12 text-center">
                <Bus size={40} className="mx-auto mb-4" style={{ color: "#46464e" }} />
                <p className="text-lg font-bold mb-2" style={{ fontFamily: "var(--font-syne)", color: "#e0e3e5" }}>No buses found</p>
                <button onClick={() => router.push("/")} className="mt-2 px-6 py-2 rounded-full text-sm font-semibold" style={{ background: "#ffb700", color: "#101415", fontFamily: "var(--font-dm-sans)" }}>
                  Back to Search
                </button>
              </GlassCard>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default function BusesPage() {
  return (
    <Suspense>
      <BusesContent />
    </Suspense>
  );
}
