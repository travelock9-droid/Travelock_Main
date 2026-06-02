"use client";
import { useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Plane, Check, Info } from "lucide-react";
import GlassCard from "@/components/GlassCard";

const ROWS = 10;
const COLS = ["A", "B", "C", "", "D", "E", "F"];

type SeatStatus = "standard" | "premium" | "occupied" | "selected";

function generateSeats() {
  const seats: Record<string, SeatStatus> = {};
  for (let row = 1; row <= ROWS; row++) {
    for (const col of COLS) {
      if (!col) continue;
      const id = `${row}${col}`;
      if (row <= 2) { seats[id] = "premium"; }
      else if (Math.random() < 0.3) { seats[id] = "occupied"; }
      else { seats[id] = "standard"; }
    }
  }
  return seats;
}

const initialSeats = generateSeats();

function SeatSelectionContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const flightId = searchParams.get("flight") || "GF-292";
  const basePrice = Number(searchParams.get("price")) || 895;

  const [seats, setSeats] = useState(initialSeats);
  const [selected, setSelected] = useState<string[]>([]);

  const toggle = (id: string) => {
    const status = seats[id];
    if (status === "occupied") return;
    if (selected.includes(id)) {
      setSelected(selected.filter((s) => s !== id));
      setSeats({ ...seats, [id]: status === "selected" ? "standard" : status });
    } else {
      if (selected.length >= 1) return; // max 1 for demo
      setSelected([...selected, id]);
      setSeats({ ...seats, [id]: "selected" });
    }
  };

  const isPremium = (id: string) => parseInt(id) <= 2;
  const seatPrice = selected.length > 0 && isPremium(selected[0]) ? basePrice + 120 : basePrice;
  const total = seatPrice + 12; // taxes

  const statusColor: Record<SeatStatus, string> = {
    standard: "#00c8ff",
    premium: "#ffb700",
    occupied: "#323537",
    selected: "#ffb700",
  };

  return (
    <div className="min-h-screen" style={{ background: "#101415" }}>
      <div className="max-w-[1280px] mx-auto px-6 md:px-12 py-8">
        {/* Flight info */}
        <GlassCard className="p-4 mb-6 flex flex-col md:flex-row md:items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: "rgba(255,183,0,0.15)" }}>
              <Plane size={18} style={{ color: "#ffb700" }} />
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider" style={{ color: "#919098", fontFamily: "var(--font-dm-sans)" }}>Your Flight</p>
              <p className="font-bold" style={{ fontFamily: "var(--font-syne)", color: "#e0e3e5" }}>Flight {flightId}</p>
            </div>
          </div>
          <div className="flex items-center gap-6 md:ml-8">
            <div className="text-center">
              <p className="text-xl font-bold" style={{ fontFamily: "var(--font-syne)", color: "#e0e3e5" }}>LHR</p>
              <p className="text-xs" style={{ color: "#c7c5ce", fontFamily: "var(--font-dm-sans)" }}>London</p>
            </div>
            <div className="flex flex-col items-center">
              <p className="text-xs mb-1" style={{ color: "#919098", fontFamily: "var(--font-dm-sans)" }}>7h 30m</p>
              <div className="w-20 h-px" style={{ background: "rgba(255,255,255,0.15)" }} />
              <p className="text-xs mt-1" style={{ color: "#00c8ff", fontFamily: "var(--font-dm-sans)" }}>Non-stop</p>
            </div>
            <div className="text-center">
              <p className="text-xl font-bold" style={{ fontFamily: "var(--font-syne)", color: "#e0e3e5" }}>JFK</p>
              <p className="text-xs" style={{ color: "#c7c5ce", fontFamily: "var(--font-dm-sans)" }}>New York</p>
            </div>
          </div>
          <p className="text-xs md:ml-auto" style={{ color: "#c7c5ce", fontFamily: "var(--font-dm-sans)" }}>Boeing 787-9 Dreamliner</p>
        </GlassCard>

        <div className="flex flex-col md:flex-row gap-6">
          {/* Seat map */}
          <GlassCard className="flex-1 p-6">
            <h2 className="text-xl font-bold mb-4" style={{ fontFamily: "var(--font-syne)", color: "#e0e3e5" }}>Choose Your Seat</h2>

            {/* Legend */}
            <div className="flex flex-wrap gap-4 mb-6">
              {[
                { color: "#00c8ff", label: "Standard" },
                { color: "#ffb700", label: "Premium Economy" },
                { color: "#ffb700", label: "Selected", border: true },
                { color: "#323537", label: "Occupied" },
              ].map((l) => (
                <div key={l.label} className="flex items-center gap-1.5">
                  <div className="w-4 h-4 rounded" style={{ background: l.color, opacity: l.label === "Occupied" ? 0.5 : 1 }} />
                  <span className="text-xs" style={{ color: "#c7c5ce", fontFamily: "var(--font-dm-sans)" }}>{l.label}</span>
                </div>
              ))}
            </div>

            {/* Plane nose */}
            <div className="flex justify-center mb-4">
              <div className="px-6 py-1.5 rounded-full text-xs" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "#919098", fontFamily: "var(--font-dm-sans)" }}>
                ✈ Front of Aircraft
              </div>
            </div>

            {/* Column headers */}
            <div className="flex justify-center gap-1 mb-2">
              <div className="w-8" />
              {COLS.map((col, i) => (
                <div
                  key={i}
                  className="w-8 text-center text-xs"
                  style={{ color: col ? "#919098" : "transparent", fontFamily: "var(--font-dm-sans)" }}
                >
                  {col || "·"}
                </div>
              ))}
            </div>

            {/* Rows */}
            {Array.from({ length: ROWS }, (_, ri) => {
              const row = ri + 1;
              return (
                <div key={row} className="flex justify-center gap-1 mb-1">
                  <div className="w-8 text-right pr-1.5 flex items-center justify-end">
                    <span className="text-xs" style={{ color: "#919098", fontFamily: "var(--font-dm-sans)" }}>{row}</span>
                  </div>
                  {COLS.map((col, ci) => {
                    if (!col) {
                      return <div key={ci} className="w-8" />;
                    }
                    const id = `${row}${col}`;
                    const status = seats[id];
                    const isSelected = status === "selected";
                    return (
                      <button
                        key={id}
                        onClick={() => toggle(id)}
                        disabled={status === "occupied"}
                        className="w-8 h-7 rounded text-xs flex items-center justify-center transition-all"
                        style={{
                          background: status === "occupied" ? "#1d2022" : isSelected ? "#ffb700" : status === "premium" ? "rgba(255,183,0,0.2)" : "rgba(0,200,255,0.12)",
                          border: `1px solid ${statusColor[status]}`,
                          color: isSelected ? "#101415" : status === "occupied" ? "#46464e" : statusColor[status],
                          cursor: status === "occupied" ? "not-allowed" : "pointer",
                        }}
                        title={id}
                      >
                        {isSelected ? <Check size={10} /> : null}
                      </button>
                    );
                  })}
                </div>
              );
            })}
          </GlassCard>

          {/* Summary sidebar */}
          <div className="md:w-72 shrink-0 flex flex-col gap-4">
            <GlassCard className="p-5">
              <h3 className="text-lg font-bold mb-4" style={{ fontFamily: "var(--font-syne)", color: "#e0e3e5" }}>Booking Summary</h3>

              <div className="flex flex-col gap-3 text-sm" style={{ fontFamily: "var(--font-dm-sans)" }}>
                <div className="flex justify-between">
                  <span style={{ color: "#919098" }}>Selected Seat</span>
                  <span style={{ color: "#ffb700", fontWeight: 600 }}>{selected[0] || "None"}</span>
                </div>
                <div className="flex justify-between">
                  <span style={{ color: "#919098" }}>Base Fare</span>
                  <span style={{ color: "#e0e3e5" }}>${basePrice}</span>
                </div>
                {selected[0] && isPremium(selected[0]) && (
                  <div className="flex justify-between">
                    <span style={{ color: "#919098" }}>Premium Upgrade</span>
                    <span style={{ color: "#ffb700" }}>+$120</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span style={{ color: "#919098" }}>Taxes & Fees</span>
                  <span style={{ color: "#e0e3e5" }}>$12.00</span>
                </div>
                <div className="pt-3 flex justify-between border-t" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                  <span style={{ color: "#e0e3e5", fontWeight: 600 }}>Total</span>
                  <span className="text-xl font-extrabold" style={{ color: "#ffb700", fontFamily: "var(--font-syne)" }}>${total}</span>
                </div>
              </div>

              <div className="mt-4 p-3 rounded-lg flex items-start gap-2" style={{ background: "rgba(0,200,255,0.06)", border: "1px solid rgba(0,200,255,0.15)" }}>
                <Info size={13} style={{ color: "#00c8ff", marginTop: 1, flexShrink: 0 }} />
                <p className="text-xs leading-relaxed" style={{ color: "#c7c5ce", fontFamily: "var(--font-dm-sans)" }}>
                  Your selection is reserved for <strong style={{ color: "#e0e3e5" }}>10:00 minutes</strong>. Prices include mandatory aviation taxes.
                </p>
              </div>

              <button
                onClick={() => router.push(`/checkout?seat=${selected[0]}&price=${total}`)}
                disabled={selected.length === 0}
                className="mt-5 w-full py-3 rounded-full font-semibold text-sm transition-all"
                style={{
                  background: selected.length > 0 ? "#ffb700" : "#1d2022",
                  color: selected.length > 0 ? "#101415" : "#46464e",
                  fontFamily: "var(--font-dm-sans)",
                  cursor: selected.length === 0 ? "not-allowed" : "pointer",
                }}
              >
                {selected.length === 0 ? "Select a Seat" : "Confirm Selection"}
              </button>
            </GlassCard>

            <GlassCard className="p-4">
              <p className="text-xs font-semibold mb-2" style={{ fontFamily: "var(--font-syne)", color: "#e0e3e5" }}>Cabin Class</p>
              {[["Economy", "Standard experience"], ["Premium Economy", "+$120 · Extra legroom"]].map(([cls, desc]) => (
                <div key={cls} className="flex items-center gap-2 py-1.5">
                  <div className="w-4 h-4 rounded-full border flex items-center justify-center" style={{ borderColor: cls === "Economy" ? "#00c8ff" : "#ffb700" }}>
                    {cls === "Economy" && <div className="w-2 h-2 rounded-full" style={{ background: "#00c8ff" }} />}
                  </div>
                  <div>
                    <p className="text-xs font-medium" style={{ color: "#e0e3e5", fontFamily: "var(--font-dm-sans)" }}>{cls}</p>
                    <p className="text-xs" style={{ color: "#919098", fontFamily: "var(--font-dm-sans)" }}>{desc}</p>
                  </div>
                </div>
              ))}
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SeatSelectionPage() {
  return (
    <Suspense>
      <SeatSelectionContent />
    </Suspense>
  );
}
