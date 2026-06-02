"use client";
import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Hotel, Star, MapPin, Wifi, Dumbbell, UtensilsCrossed, AlertCircle, Sparkles } from "lucide-react";
import GlassCard from "@/components/GlassCard";
import type { Hotel as HotelType } from "@/lib/types";

function HotelCard({ hotel }: { hotel: HotelType }) {
  const router = useRouter();
  const amenityIcons: Record<string, React.ReactNode> = {
    WiFi: <Wifi size={12} />, Gym: <Dumbbell size={12} />, Restaurant: <UtensilsCrossed size={12} />,
  };

  return (
    <GlassCard hover className="overflow-hidden">
      <div className="flex flex-col md:flex-row">
        {/* Image */}
        <div className="md:w-56 h-44 md:h-auto shrink-0 relative overflow-hidden rounded-t-xl md:rounded-l-xl md:rounded-tr-none" style={{ background: "rgba(255,255,255,0.04)" }}>
          {hotel.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={hotel.imageUrl} alt={hotel.name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <Hotel size={40} style={{ color: "#46464e" }} />
            </div>
          )}
          {hotel.deal && (
            <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-xs font-semibold" style={{ background: "#ff6b9d", color: "#fff", fontFamily: "var(--font-dm-sans)" }}>
              {hotel.deal}
            </span>
          )}
        </div>

        {/* Info */}
        <div className="flex-1 p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between mb-1">
              <h3 className="text-lg font-bold" style={{ fontFamily: "var(--font-syne)", color: "#e0e3e5" }}>{hotel.name}</h3>
              <div className="flex items-center gap-1 shrink-0 ml-2">
                <Star size={13} fill="#ffb700" color="#ffb700" />
                <span className="text-sm font-semibold" style={{ color: "#ffb700", fontFamily: "var(--font-dm-sans)" }}>{hotel.rating}</span>
                <span className="text-xs" style={{ color: "#919098" }}>({hotel.reviewCount})</span>
              </div>
            </div>
            <div className="flex items-center gap-1.5 mb-3">
              <MapPin size={12} style={{ color: "#ff6b9d" }} />
              <span className="text-xs" style={{ color: "#c7c5ce", fontFamily: "var(--font-dm-sans)" }}>{hotel.location}</span>
            </div>
            {/* Stars */}
            <div className="flex gap-0.5 mb-3">
              {[...Array(hotel.stars || 4)].map((_, i) => <Star key={i} size={11} fill="#ffb700" color="#ffb700" />)}
            </div>
            {/* Amenities */}
            {hotel.amenities.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {hotel.amenities.slice(0, 4).map((a) => (
                  <span key={a} className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs" style={{ background: "rgba(0,200,255,0.08)", color: "#00c8ff", border: "1px solid rgba(0,200,255,0.2)", fontFamily: "var(--font-dm-sans)" }}>
                    {amenityIcons[a] || null} {a}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-end justify-between mt-4">
            <div>
              <span className="text-2xl font-extrabold" style={{ fontFamily: "var(--font-syne)", color: "#ff6b9d" }}>${hotel.pricePerNight}</span>
              <span className="text-xs ml-1" style={{ color: "#919098" }}>/night</span>
            </div>
            <button
              onClick={() => router.push(`/checkout?type=hotel&id=${hotel.id}&price=${hotel.pricePerNight}`)}
              className="px-5 py-2 rounded-full text-sm font-semibold transition-all"
              style={{ background: "#ff6b9d", color: "#fff", fontFamily: "var(--font-dm-sans)" }}
            >
              Book Now
            </button>
          </div>
        </div>
      </div>
    </GlassCard>
  );
}

function HotelsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const destination = searchParams.get("destination") || "";
  const checkin = searchParams.get("checkin") || "";
  const checkout = searchParams.get("checkout") || "";
  const guests = searchParams.get("guests") || "2";

  const [hotels, setHotels] = useState<HotelType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [minRating, setMinRating] = useState(0);
  const [maxPrice, setMaxPrice] = useState(2000);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams({ destination, checkin, checkout, guests });
    fetch(`/api/hotels/search?${params}`)
      .then((r) => r.json())
      .then((d) => { setHotels(d.hotels || []); setLoading(false); })
      .catch(() => { setError("Could not load hotels."); setLoading(false); });
  }, [destination, checkin, checkout, guests]);

  const filtered = hotels.filter((h) => h.rating >= minRating && h.pricePerNight <= maxPrice);

  return (
    <div className="min-h-screen" style={{ background: "#101415" }}>
      {/* Hero */}
      <div
        className="relative py-16 px-6 md:px-12 text-center overflow-hidden"
        style={{ background: "linear-gradient(to bottom, rgba(255,107,157,0.06) 0%, transparent 100%)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}
      >
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(255,107,157,0.1) 0%, transparent 70%)" }} />
        <div className="relative max-w-2xl mx-auto">
          <p className="text-xs uppercase tracking-widest mb-3" style={{ color: "#ff6b9d", fontFamily: "var(--font-dm-sans)" }}>Luxury Stays</p>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-3" style={{ fontFamily: "var(--font-syne)", color: "#e0e3e5" }}>
            Elevate Your Escape
          </h1>
          <p className="text-sm leading-relaxed" style={{ color: "#c7c5ce", fontFamily: "var(--font-dm-sans)" }}>
            Discover hand-picked luxury accommodations in the world&apos;s most breathtaking destinations.
          </p>
          {destination && (
            <p className="mt-3 text-sm font-medium" style={{ color: "#ff6b9d", fontFamily: "var(--font-dm-sans)" }}>
              Showing results for &ldquo;{destination}&rdquo;
            </p>
          )}
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-6 md:px-12 py-8 flex gap-6">
        {/* Sidebar */}
        <aside className="hidden md:block w-56 shrink-0">
          <GlassCard className="p-4 sticky top-20">
            <h3 className="text-sm font-semibold mb-4" style={{ fontFamily: "var(--font-syne)", color: "#e0e3e5" }}>Filters</h3>
            <div className="mb-5">
              <p className="text-xs mb-2" style={{ color: "#919098", fontFamily: "var(--font-dm-sans)" }}>Max Price: ${maxPrice}/night</p>
              <input type="range" min={100} max={2000} step={50} value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} className="w-full accent-pink-400" />
            </div>
            <div>
              <p className="text-xs mb-2" style={{ color: "#919098", fontFamily: "var(--font-dm-sans)" }}>Min Rating: {minRating}+</p>
              <input type="range" min={0} max={9} step={0.5} value={minRating} onChange={(e) => setMinRating(Number(e.target.value))} className="w-full accent-pink-400" />
            </div>
          </GlassCard>

          {/* Flash deal */}
          <GlassCard className="p-4 mt-4" glow="secondary" style={{ border: "1px solid rgba(255,107,157,0.3)" }}>
            <div className="flex items-center gap-1.5 mb-2">
              <Sparkles size={14} style={{ color: "#ff6b9d" }} />
              <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: "#ff6b9d", fontFamily: "var(--font-dm-sans)" }}>Flash Deal</span>
            </div>
            <p className="text-sm font-bold mb-1" style={{ fontFamily: "var(--font-syne)", color: "#e0e3e5" }}>The Neo-Tokyo Grand</p>
            <p className="text-xs mb-2" style={{ color: "#c7c5ce", fontFamily: "var(--font-dm-sans)" }}>25% off · from $590/night</p>
            <button className="w-full py-1.5 rounded-full text-xs font-semibold" style={{ background: "#ff6b9d", color: "#fff", fontFamily: "var(--font-dm-sans)" }}>Grab Deal</button>
          </GlassCard>
        </aside>

        {/* Results */}
        <div className="flex-1 flex flex-col gap-4">
          {!destination && (
            <div className="mb-4">
              <h2 className="text-xl font-bold mb-1" style={{ fontFamily: "var(--font-syne)", color: "#e0e3e5" }}>Curated Collections</h2>
              <div className="flex gap-3 mt-3">
                {["Urban Escapes", "Secluded Villas", "Beach Resorts"].map((c) => (
                  <button key={c} className="px-4 py-1.5 rounded-full text-xs font-medium transition-all" style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", color: "#c7c5ce", fontFamily: "var(--font-dm-sans)" }}>
                    {c}
                  </button>
                ))}
              </div>
            </div>
          )}

          {loading && (
            <div className="flex flex-col items-center justify-center py-24 gap-4">
              <div className="w-10 h-10 rounded-full border-2 animate-spin" style={{ borderColor: "#ff6b9d", borderTopColor: "transparent" }} />
              <p style={{ color: "#c7c5ce", fontFamily: "var(--font-dm-sans)" }}>Finding luxury stays…</p>
            </div>
          )}

          {error && (
            <GlassCard className="p-6 flex items-center gap-3">
              <AlertCircle size={20} style={{ color: "#ff6b9d" }} />
              <p style={{ color: "#e0e3e5", fontFamily: "var(--font-dm-sans)" }}>{error}</p>
            </GlassCard>
          )}

          {!loading && !error && filtered.map((h) => <HotelCard key={h.id} hotel={h} />)}

          {!loading && !error && filtered.length === 0 && (
            <GlassCard className="p-12 text-center">
              <Hotel size={40} className="mx-auto mb-4" style={{ color: "#46464e" }} />
              <p className="text-lg font-bold mb-2" style={{ fontFamily: "var(--font-syne)", color: "#e0e3e5" }}>No hotels found</p>
              <p className="text-sm mb-4" style={{ color: "#919098", fontFamily: "var(--font-dm-sans)" }}>Try adjusting your search.</p>
              <button onClick={() => router.push("/?tab=hotels")} className="px-6 py-2 rounded-full text-sm font-semibold" style={{ background: "#ff6b9d", color: "#fff", fontFamily: "var(--font-dm-sans)" }}>
                New Search
              </button>
            </GlassCard>
          )}
        </div>
      </div>
    </div>
  );
}

export default function HotelsPage() {
  return (
    <Suspense>
      <HotelsContent />
    </Suspense>
  );
}
