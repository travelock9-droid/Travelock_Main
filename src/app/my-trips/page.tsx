"use client";
import { useState } from "react";
import Link from "next/link";
import { Plane, Bus, Hotel, Map, Star, Calendar, ChevronRight, Award, TrendingUp } from "lucide-react";
import GlassCard from "@/components/GlassCard";

const mockTrips = [
  {
    id: "1",
    type: "flight",
    status: "upcoming",
    ref: "TLK7X9W2A",
    title: "London → Tokyo",
    subtitle: "Flight GF-402 · Economy",
    date: "Dec 24, 2024",
    price: 1397,
    icon: Plane,
    color: "#ffb700",
  },
  {
    id: "2",
    type: "hotel",
    status: "upcoming",
    ref: "TLK3H8P4B",
    title: "The Ritz Carlton Tokyo",
    subtitle: "2 nights · Suite",
    date: "Dec 25–27, 2024",
    price: 1780,
    icon: Hotel,
    color: "#ff6b9d",
  },
  {
    id: "3",
    type: "flight",
    status: "completed",
    ref: "TLK2R5K9C",
    title: "Paris → New York",
    subtitle: "Flight UA901 · Business",
    date: "Nov 10, 2024",
    price: 2450,
    icon: Plane,
    color: "#00c8ff",
  },
  {
    id: "4",
    type: "bus",
    status: "completed",
    ref: "TLK9M1J7D",
    title: "New York → Washington DC",
    subtitle: "FlixBus Premium · Lie-Flat Suite",
    date: "Oct 5, 2024",
    price: 65,
    icon: Bus,
    color: "#ffb700",
  },
];

const stats = [
  { label: "Air Miles", value: "42,850", icon: TrendingUp, color: "#ffb700" },
  { label: "Trips Taken", value: "14", icon: Map, color: "#00c8ff" },
  { label: "Countries", value: "9", icon: Award, color: "#ff6b9d" },
  { label: "Saved", value: "$2,340", icon: Star, color: "#ffb700" },
];

export default function MyTripsPage() {
  const [tab, setTab] = useState<"upcoming" | "completed">("upcoming");

  const filtered = mockTrips.filter((t) => t.status === tab);

  return (
    <div className="min-h-screen" style={{ background: "#101415" }}>
      {/* Header */}
      <div
        className="relative py-12 px-6 md:px-12 overflow-hidden"
        style={{ background: "linear-gradient(to bottom, rgba(255,183,0,0.05) 0%, transparent 100%)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}
      >
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: "rgba(255,183,0,0.15)", border: "2px solid rgba(255,183,0,0.3)" }}>
                  <span className="text-lg font-bold" style={{ fontFamily: "var(--font-syne)", color: "#ffb700" }}>MV</span>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest" style={{ color: "#ffb700", fontFamily: "var(--font-dm-sans)" }}>Midnight Voyager</p>
                  <p className="font-bold" style={{ fontFamily: "var(--font-syne)", color: "#e0e3e5" }}>Platinum Tier</p>
                </div>
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold" style={{ fontFamily: "var(--font-syne)", color: "#e0e3e5" }}>My Trips</h1>
            </div>
            <Link
              href="/"
              className="flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm"
              style={{ background: "#ffb700", color: "#101415", fontFamily: "var(--font-dm-sans)" }}
            >
              + New Booking
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            {stats.map((s) => (
              <GlassCard key={s.label} className="p-4">
                <div className="flex items-center gap-2 mb-1">
                  <s.icon size={14} style={{ color: s.color }} />
                  <p className="text-xs uppercase tracking-wider" style={{ color: "#919098", fontFamily: "var(--font-dm-sans)" }}>{s.label}</p>
                </div>
                <p className="text-2xl font-extrabold" style={{ fontFamily: "var(--font-syne)", color: "#e0e3e5" }}>{s.value}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-6 md:px-12 py-8">
        {/* Tabs */}
        <div className="flex gap-1 mb-6 p-1 rounded-xl w-fit" style={{ background: "rgba(255,255,255,0.04)" }}>
          {["upcoming", "completed"].map((t) => (
            <button
              key={t}
              onClick={() => setTab(t as "upcoming"|"completed")}
              className="px-5 py-2 rounded-lg text-sm font-medium capitalize transition-all"
              style={{
                fontFamily: "var(--font-dm-sans)",
                background: tab === t ? "#ffb700" : "transparent",
                color: tab === t ? "#101415" : "#c7c5ce",
                fontWeight: tab === t ? "600" : "400",
              }}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Trip list */}
        <div className="flex flex-col gap-4">
          {filtered.length === 0 && (
            <GlassCard className="p-12 text-center">
              <Calendar size={40} className="mx-auto mb-4" style={{ color: "#46464e" }} />
              <p className="text-lg font-bold mb-2" style={{ fontFamily: "var(--font-syne)", color: "#e0e3e5" }}>No {tab} trips</p>
              <Link href="/" className="mt-2 inline-block px-6 py-2 rounded-full text-sm font-semibold" style={{ background: "#ffb700", color: "#101415", fontFamily: "var(--font-dm-sans)" }}>
                Book a Trip
              </Link>
            </GlassCard>
          )}

          {filtered.map((trip) => (
            <GlassCard key={trip.id} hover className="p-5">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ background: `rgba(${trip.color === "#ffb700" ? "255,183,0" : trip.color === "#ff6b9d" ? "255,107,157" : "0,200,255"},0.15)` }}>
                  <trip.icon size={20} style={{ color: trip.color }} />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <p className="font-bold truncate" style={{ fontFamily: "var(--font-syne)", color: "#e0e3e5" }}>{trip.title}</p>
                    <span
                      className="shrink-0 text-xs px-2 py-0.5 rounded-full"
                      style={{
                        background: trip.status === "upcoming" ? "rgba(0,200,255,0.12)" : "rgba(255,255,255,0.06)",
                        color: trip.status === "upcoming" ? "#00c8ff" : "#919098",
                        fontFamily: "var(--font-dm-sans)",
                        border: trip.status === "upcoming" ? "1px solid rgba(0,200,255,0.25)" : "1px solid rgba(255,255,255,0.08)",
                      }}
                    >
                      {trip.status}
                    </span>
                  </div>
                  <p className="text-xs" style={{ color: "#c7c5ce", fontFamily: "var(--font-dm-sans)" }}>{trip.subtitle}</p>
                  <div className="flex items-center gap-3 mt-1.5">
                    <span className="text-xs flex items-center gap-1" style={{ color: "#919098", fontFamily: "var(--font-dm-sans)" }}>
                      <Calendar size={11} />{trip.date}
                    </span>
                    <span className="text-xs" style={{ color: "#46464e" }}>·</span>
                    <span className="text-xs" style={{ color: "#919098", fontFamily: "var(--font-dm-sans)" }}>Ref: {trip.ref}</span>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <p className="text-lg font-extrabold" style={{ fontFamily: "var(--font-syne)", color: "#ffb700" }}>
                    ${trip.price.toLocaleString()}
                  </p>
                  <button className="mt-1 flex items-center gap-1 text-xs transition-all" style={{ color: "#00c8ff", fontFamily: "var(--font-dm-sans)" }}>
                    Details <ChevronRight size={12} />
                  </button>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>

        {/* Platinum perks */}
        <div className="mt-10">
          <h2 className="text-xl font-bold mb-4" style={{ fontFamily: "var(--font-syne)", color: "#e0e3e5" }}>Platinum Perks</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { icon: "🥂", title: "Priority Check-in", desc: "Skip the queue at 200+ airports worldwide." },
              { icon: "🛋️", title: "Lounge Access", desc: "Complimentary access to 1,400+ airport lounges." },
              { icon: "💎", title: "Exclusive Rates", desc: "Up to 30% off on partner hotels and upgrades." },
            ].map((p) => (
              <GlassCard key={p.title} className="p-4 flex items-start gap-3">
                <span className="text-2xl">{p.icon}</span>
                <div>
                  <p className="font-bold text-sm mb-0.5" style={{ fontFamily: "var(--font-syne)", color: "#e0e3e5" }}>{p.title}</p>
                  <p className="text-xs leading-relaxed" style={{ color: "#c7c5ce", fontFamily: "var(--font-dm-sans)" }}>{p.desc}</p>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
