"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Plane,
  Bus,
  Hotel,
  ArrowRight,
  MapPin,
  Calendar,
  Users,
  Star,
  ChevronRight,
} from "lucide-react";
import GlassCard from "@/components/GlassCard";

const tabs = [
  { id: "flights", label: "Flights", icon: Plane },
  { id: "buses", label: "Bus", icon: Bus },
  { id: "hotels", label: "Hotels", icon: Hotel },
];

const destinations = [
  {
    name: "Maldives",
    subtitle: "Overwater Bungalows",
    price: "$1,250",
    unit: "/night",
    tag: "SOLD OUT FAST",
    img: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=600&auto=format&fit=crop",
  },
  {
    name: "Zermatt",
    subtitle: "Alpine Luxury Retreat",
    price: "$840",
    unit: "/night",
    tag: "POPULAR",
    img: "https://images.unsplash.com/photo-1531210483974-4f8c1f33fd35?w=600&auto=format&fit=crop",
  },
  {
    name: "Agra",
    subtitle: "Heritage Collection",
    price: "$420",
    unit: "/night",
    tag: "NEW",
    img: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=600&auto=format&fit=crop",
  },
];

export default function HomePage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("flights");

  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [adults, setAdults] = useState("1");
  const [fromSuggestions, setFromSuggestions] = useState<{code:string,label:string}[]>([]);
  const [toSuggestions, setToSuggestions] = useState<{code:string,label:string}[]>([]);
  const [showFromSuggestions, setShowFromSuggestions] = useState(false);
  const [showToSuggestions, setShowToSuggestions] = useState(false);
  const fromTimer = useRef<number | null>(null);
  const toTimer = useRef<number | null>(null);

  // Debounced fetch for 'from' suggestions
  useEffect(() => {
    if (!from || from.length < 2) { setFromSuggestions([]); return; }
    if (fromTimer.current) window.clearTimeout(fromTimer.current);
    fromTimer.current = window.setTimeout(() => {
      fetch(`/api/airports/search?q=${encodeURIComponent(from)}&limit=6`)
        .then((r) => r.json())
        .then((d) => setFromSuggestions(d.results || []))
        .catch(() => setFromSuggestions([]));
    }, 300) as unknown as number;
    return () => { if (fromTimer.current) window.clearTimeout(fromTimer.current); };
  }, [from]);

  // Debounced fetch for 'to' suggestions
  useEffect(() => {
    if (!to || to.length < 2) { setToSuggestions([]); return; }
    if (toTimer.current) window.clearTimeout(toTimer.current);
    toTimer.current = window.setTimeout(() => {
      fetch(`/api/airports/search?q=${encodeURIComponent(to)}&limit=6`)
        .then((r) => r.json())
        .then((d) => setToSuggestions(d.results || []))
        .catch(() => setToSuggestions([]));
    }, 300) as unknown as number;
    return () => { if (toTimer.current) window.clearTimeout(toTimer.current); };
  }, [to]);

  const [busFrom, setBusFrom] = useState("");
  const [busTo, setBusTo] = useState("");
  const [busDate, setBusDate] = useState("");
  const [passengers, setPassengers] = useState("1");

  const [hotelDest, setHotelDest] = useState("");
  const [checkin, setCheckin] = useState("");
  const [checkout, setCheckout] = useState("");
  const [guests, setGuests] = useState("2");

  const inputStyle: React.CSSProperties = {
    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.10)",
    color: "#e0e3e5",
    borderRadius: "0.5rem",
    padding: "0.625rem 0.875rem",
    fontSize: "14px",
    fontFamily: "var(--font-dm-sans)",
    width: "100%",
    outline: "none",
  };

  const handleFlightSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/flights?from=${from}&to=${to}&date=${date}&adults=${adults}`);
  };

  const handleBusSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/buses?from=${busFrom}&to=${busTo}&date=${busDate}&passengers=${passengers}`);
  };

  const handleHotelSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/hotels?destination=${hotelDest}&checkin=${checkin}&checkout=${checkout}&guests=${guests}`);
  };

  return (
    <div className="min-h-screen" style={{ background: "#101415" }}>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center px-6 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(255,183,0,0.08) 0%, transparent 70%)" }}
        />
        <div className="absolute top-1/3 -left-40 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none" style={{ background: "#00c8ff" }} />
        <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full opacity-10 blur-3xl pointer-events-none" style={{ background: "#ff6b9d" }} />

        <div
          className="mb-6 px-4 py-1.5 rounded-full text-xs font-medium uppercase tracking-widest animate-fade-up"
          style={{ background: "rgba(255,183,0,0.12)", border: "1px solid rgba(255,183,0,0.3)", color: "#ffb700", fontFamily: "var(--font-dm-sans)" }}
        >
          Elite Escapes Collection
        </div>

        <h1
          className="text-center text-5xl md:text-7xl lg:text-8xl font-extrabold leading-tight mb-4 animate-fade-up delay-100"
          style={{ fontFamily: "var(--font-syne)", color: "#e0e3e5", letterSpacing: "-0.02em" }}
        >
          The Sky Is<br />
          <span style={{ color: "#ffb700" }}>Not The Limit</span>
        </h1>

        <p
          className="text-center max-w-xl mb-10 text-base animate-fade-up delay-200"
          style={{ fontFamily: "var(--font-dm-sans)", color: "#c7c5ce", lineHeight: 1.7 }}
        >
          Elevating the journey for global explorers with precision technology and a luxury experience unlike any other.
        </p>

        <GlassCard className="w-full max-w-3xl animate-fade-up delay-300" style={{ borderRadius: "1rem", padding: "1rem" }}>
          {/* Tabs */}
          <div className="flex gap-1 mb-5 p-1 rounded-lg" style={{ background: "rgba(255,255,255,0.04)" }}>
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm transition-all"
                style={{
                  fontFamily: "var(--font-dm-sans)",
                  background: activeTab === id ? "#ffb700" : "transparent",
                  color: activeTab === id ? "#101415" : "#c7c5ce",
                  fontWeight: activeTab === id ? "600" : "400",
                }}
              >
                <Icon size={15} />
                {label}
              </button>
            ))}
          </div>

          {/* Flights */}
          {activeTab === "flights" && (
            <form onSubmit={handleFlightSearch} className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="col-span-2 md:col-span-1">
                <label className="block text-xs mb-1.5" style={{ color: "#919098", fontFamily: "var(--font-dm-sans)" }}>From</label>
                <div className="relative">
                  <MapPin size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "#00c8ff" }} />
                    <input
                      style={{ ...inputStyle, paddingLeft: "2rem" }}
                      placeholder="LHR, London"
                      value={from}
                      onChange={(e) => {
                        setFrom(e.target.value);
                        setShowFromSuggestions(true);
                      }}
                      onFocus={() => setShowFromSuggestions(true)}
                      onBlur={() => setTimeout(() => setShowFromSuggestions(false), 150)}
                    />
                    {showFromSuggestions && fromSuggestions.length > 0 && (
                      <ul className="absolute left-0 right-0 mt-2 z-50" style={{ background: "#0d1415", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 8, maxHeight: 220, overflow: "auto" }}>
                        {fromSuggestions.map((s) => (
                          <li key={s.code} onMouseDown={() => { setFrom(s.code); setShowFromSuggestions(false); }} className="px-3 py-2 text-sm hover:bg-white/5" style={{ color: "#e0e3e5" }}>{s.label}</li>
                        ))}
                      </ul>
                    )}
                </div>
              </div>
              <div className="col-span-2 md:col-span-1">
                <label className="block text-xs mb-1.5" style={{ color: "#919098", fontFamily: "var(--font-dm-sans)" }}>To</label>
                <div className="relative">
                  <MapPin size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "#00c8ff" }} />
                  <input
                    style={{ ...inputStyle, paddingLeft: "2rem" }}
                    placeholder="JFK, New York"
                    value={to}
                    onChange={(e) => { setTo(e.target.value); setShowToSuggestions(true); }}
                    onFocus={() => setShowToSuggestions(true)}
                    onBlur={() => setTimeout(() => setShowToSuggestions(false), 150)}
                  />
                  {showToSuggestions && toSuggestions.length > 0 && (
                    <ul className="absolute left-0 right-0 mt-2 z-50" style={{ background: "#0d1415", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 8, maxHeight: 220, overflow: "auto" }}>
                      {toSuggestions.map((s) => (
                        <li key={s.code} onMouseDown={() => { setTo(s.code); setShowToSuggestions(false); }} className="px-3 py-2 text-sm hover:bg-white/5" style={{ color: "#e0e3e5" }}>{s.label}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
              <div>
                <label className="block text-xs mb-1.5" style={{ color: "#919098", fontFamily: "var(--font-dm-sans)" }}>Date</label>
                <div className="relative">
                  <Calendar size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "#00c8ff" }} />
                  <input type="date" style={{ ...inputStyle, paddingLeft: "2rem", colorScheme: "dark" }} value={date} onChange={(e) => setDate(e.target.value)} />
                </div>
              </div>
              <div>
                <label className="block text-xs mb-1.5" style={{ color: "#919098", fontFamily: "var(--font-dm-sans)" }}>Passengers</label>
                <div className="relative">
                  <Users size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "#00c8ff" }} />
                  <select style={{ ...inputStyle, paddingLeft: "2rem" }} value={adults} onChange={(e) => setAdults(e.target.value)}>
                    {[1,2,3,4,5,6].map((n) => <option key={n} value={n}>{n} Adult{n>1?"s":""}</option>)}
                  </select>
                </div>
              </div>
              <div className="col-span-2 md:col-span-4 flex justify-end mt-1">
                <button type="submit" className="flex items-center gap-2 px-8 py-3 rounded-full font-semibold text-sm glow-primary-hover transition-all" style={{ background: "#ffb700", color: "#101415", fontFamily: "var(--font-dm-sans)" }}>
                  Search Flights <ArrowRight size={16} />
                </button>
              </div>
            </form>
          )}

          {/* Buses */}
          {activeTab === "buses" && (
            <form onSubmit={handleBusSearch} className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="col-span-2 md:col-span-1">
                <label className="block text-xs mb-1.5" style={{ color: "#919098", fontFamily: "var(--font-dm-sans)" }}>From</label>
                <div className="relative">
                  <MapPin size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "#00c8ff" }} />
                  <input style={{ ...inputStyle, paddingLeft: "2rem" }} placeholder="New York" value={busFrom} onChange={(e) => setBusFrom(e.target.value)} />
                </div>
              </div>
              <div className="col-span-2 md:col-span-1">
                <label className="block text-xs mb-1.5" style={{ color: "#919098", fontFamily: "var(--font-dm-sans)" }}>To</label>
                <div className="relative">
                  <MapPin size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "#00c8ff" }} />
                  <input style={{ ...inputStyle, paddingLeft: "2rem" }} placeholder="Washington DC" value={busTo} onChange={(e) => setBusTo(e.target.value)} />
                </div>
              </div>
              <div>
                <label className="block text-xs mb-1.5" style={{ color: "#919098", fontFamily: "var(--font-dm-sans)" }}>Date</label>
                <div className="relative">
                  <Calendar size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "#00c8ff" }} />
                  <input type="date" style={{ ...inputStyle, paddingLeft: "2rem", colorScheme: "dark" }} value={busDate} onChange={(e) => setBusDate(e.target.value)} />
                </div>
              </div>
              <div>
                <label className="block text-xs mb-1.5" style={{ color: "#919098", fontFamily: "var(--font-dm-sans)" }}>Passengers</label>
                <div className="relative">
                  <Users size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "#00c8ff" }} />
                  <select style={{ ...inputStyle, paddingLeft: "2rem" }} value={passengers} onChange={(e) => setPassengers(e.target.value)}>
                    {[1,2,3,4,5].map((n) => <option key={n} value={n}>{n}</option>)}
                  </select>
                </div>
              </div>
              <div className="col-span-2 md:col-span-4 flex justify-end mt-1">
                <button type="submit" className="flex items-center gap-2 px-8 py-3 rounded-full font-semibold text-sm transition-all" style={{ background: "#ffb700", color: "#101415", fontFamily: "var(--font-dm-sans)" }}>
                  Search Buses <ArrowRight size={16} />
                </button>
              </div>
            </form>
          )}

          {/* Hotels */}
          {activeTab === "hotels" && (
            <form onSubmit={handleHotelSearch} className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="col-span-2">
                <label className="block text-xs mb-1.5" style={{ color: "#919098", fontFamily: "var(--font-dm-sans)" }}>Destination</label>
                <div className="relative">
                  <MapPin size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "#ff6b9d" }} />
                  <input style={{ ...inputStyle, paddingLeft: "2rem" }} placeholder="Tokyo, Japan" value={hotelDest} onChange={(e) => setHotelDest(e.target.value)} />
                </div>
              </div>
              <div>
                <label className="block text-xs mb-1.5" style={{ color: "#919098", fontFamily: "var(--font-dm-sans)" }}>Check In</label>
                <div className="relative">
                  <Calendar size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "#ff6b9d" }} />
                  <input type="date" style={{ ...inputStyle, paddingLeft: "2rem", colorScheme: "dark" }} value={checkin} onChange={(e) => setCheckin(e.target.value)} />
                </div>
              </div>
              <div>
                <label className="block text-xs mb-1.5" style={{ color: "#919098", fontFamily: "var(--font-dm-sans)" }}>Check Out</label>
                <div className="relative">
                  <Calendar size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "#ff6b9d" }} />
                  <input type="date" style={{ ...inputStyle, paddingLeft: "2rem", colorScheme: "dark" }} value={checkout} onChange={(e) => setCheckout(e.target.value)} />
                </div>
              </div>
              <div className="col-span-2 md:col-span-3">
                <label className="block text-xs mb-1.5" style={{ color: "#919098", fontFamily: "var(--font-dm-sans)" }}>Guests</label>
                <div className="relative">
                  <Users size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "#ff6b9d" }} />
                  <select style={{ ...inputStyle, paddingLeft: "2rem" }} value={guests} onChange={(e) => setGuests(e.target.value)}>
                    {[1,2,3,4].map((n) => <option key={n} value={n}>{n} Guest{n>1?"s":""}</option>)}
                  </select>
                </div>
              </div>
              <div className="col-span-2 md:col-span-1 flex items-end">
                <button type="submit" className="w-full flex items-center justify-center gap-2 py-2.5 rounded-full font-semibold text-sm transition-all" style={{ background: "#ff6b9d", color: "#fff", fontFamily: "var(--font-dm-sans)" }}>
                  Search <ArrowRight size={15} />
                </button>
              </div>
            </form>
          )}
        </GlassCard>
      </section>

      {/* Elite Escapes */}
      <section className="max-w-[1280px] mx-auto px-6 md:px-12 py-20">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-xs uppercase tracking-widest mb-2" style={{ color: "#ffb700", fontFamily: "var(--font-dm-sans)" }}>Elite Escapes</p>
            <h2 className="text-3xl md:text-4xl font-extrabold" style={{ fontFamily: "var(--font-syne)", color: "#e0e3e5" }}>Curated Luxury Destinations</h2>
          </div>
          <Link href="/hotels" className="hidden md:flex items-center gap-1.5 text-sm font-medium" style={{ color: "#00c8ff", fontFamily: "var(--font-dm-sans)" }}>
            View All <ChevronRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {destinations.map((dest, i) => (
            <GlassCard key={i} hover className="overflow-hidden">
              <div className="relative h-52 overflow-hidden rounded-t-xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={dest.img} alt={dest.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(16,20,21,0.9) 0%, transparent 60%)" }} />
                <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-semibold tracking-wider" style={{ background: "rgba(255,183,0,0.2)", border: "1px solid rgba(255,183,0,0.4)", color: "#ffb700", fontFamily: "var(--font-dm-sans)" }}>{dest.tag}</span>
              </div>
              <div className="p-4">
                <h3 className="text-xl font-extrabold mb-1" style={{ fontFamily: "var(--font-syne)", color: "#e0e3e5" }}>{dest.name}</h3>
                <p className="text-sm mb-3" style={{ color: "#c7c5ce", fontFamily: "var(--font-dm-sans)" }}>{dest.subtitle}</p>
                <div className="flex items-center justify-between">
                  <span>
                    <span className="text-xl font-bold" style={{ color: "#ffb700", fontFamily: "var(--font-syne)" }}>{dest.price}</span>
                    <span className="text-xs ml-1" style={{ color: "#919098" }}>{dest.unit}</span>
                  </span>
                  <div className="flex">{[...Array(5)].map((_, si) => <Star key={si} size={12} fill="#ffb700" color="#ffb700" />)}</div>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Why Travelock */}
      <section className="py-20 px-6 md:px-12" style={{ background: "rgba(255,255,255,0.02)", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
        <div className="max-w-[1280px] mx-auto text-center mb-12">
          <p className="text-xs uppercase tracking-widest mb-3" style={{ color: "#00c8ff", fontFamily: "var(--font-dm-sans)" }}>Why Travelock</p>
          <h2 className="text-3xl md:text-4xl font-extrabold" style={{ fontFamily: "var(--font-syne)", color: "#e0e3e5" }}>Precision. Luxury. Discovery.</h2>
        </div>
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: "✈️", title: "Curated Flights", desc: "Hand-picked routes across 500+ destinations with exclusive carrier partnerships." },
            { icon: "🚌", title: "Lie-Flat Bus Suites", desc: "Experience 180° sleeper pods with 5G WiFi on premium intercity routes." },
            { icon: "🏨", title: "Luxury Stays", desc: "Access hand-vetted 5-star properties and boutique escapes worldwide." },
          ].map((item, i) => (
            <GlassCard key={i} className="p-6 text-center" hover>
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="text-lg font-bold mb-2" style={{ fontFamily: "var(--font-syne)", color: "#e0e3e5" }}>{item.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: "#c7c5ce", fontFamily: "var(--font-dm-sans)" }}>{item.desc}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 px-6 md:px-12" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="text-xl font-extrabold" style={{ fontFamily: "var(--font-syne)", color: "#e0e3e5" }}>Travelock</span>
          <div className="flex gap-6 text-sm" style={{ color: "#919098", fontFamily: "var(--font-dm-sans)" }}>
            <Link href="#" className="hover:text-white transition-colors">About Us</Link>
            <Link href="#" className="hover:text-white transition-colors">Careers</Link>
            <Link href="#" className="hover:text-white transition-colors">Support</Link>
            <Link href="#" className="hover:text-white transition-colors">Privacy</Link>
          </div>
          <span className="text-xs" style={{ color: "#919098", fontFamily: "var(--font-dm-sans)" }}>© 2025 Travelock Premium Travel</span>
        </div>
      </footer>
    </div>
  );
}
