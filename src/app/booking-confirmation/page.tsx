"use client";
import { Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { CheckCircle, Plane, Download, Share2, Hotel, Car } from "lucide-react";
import GlassCard from "@/components/GlassCard";
import Link from "next/link";

function ConfirmationContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const ref = searchParams.get("ref") || "TLK7X9W2A";
  const total = searchParams.get("total") || "1397";
  const type = searchParams.get("type") || "flight";

  return (
    <div className="min-h-screen flex flex-col items-center px-6 py-12" style={{ background: "#101415" }}>
      {/* Success */}
      <div className="text-center mb-10 animate-fade-up">
        <div className="relative inline-flex mb-5">
          <div className="w-20 h-20 rounded-full flex items-center justify-center animate-pulse-glow" style={{ background: "rgba(255,183,0,0.15)", border: "2px solid rgba(255,183,0,0.4)" }}>
            <CheckCircle size={40} style={{ color: "#ffb700" }} />
          </div>
        </div>
        <h1 className="text-4xl font-extrabold mb-2" style={{ fontFamily: "var(--font-syne)", color: "#e0e3e5" }}>Booking Confirmed!</h1>
        <p className="text-base" style={{ color: "#c7c5ce", fontFamily: "var(--font-dm-sans)" }}>
          Your journey has been locked in. Have a brilliant trip!
        </p>
      </div>

      <div className="w-full max-w-2xl flex flex-col gap-4">
        {/* Reference card */}
        <GlassCard className="p-6" glow="primary" style={{ border: "1px solid rgba(255,183,0,0.25)" }}>
          <div className="flex items-center justify-between mb-5">
            <div>
              <p className="text-xs uppercase tracking-widest mb-1" style={{ color: "#919098", fontFamily: "var(--font-dm-sans)" }}>Booking Reference</p>
              <p className="text-3xl font-extrabold tracking-wider" style={{ fontFamily: "var(--font-syne)", color: "#ffb700" }}>{ref}</p>
            </div>
            <div className="px-3 py-1.5 rounded-full text-xs font-semibold" style={{ background: "rgba(0,200,255,0.12)", color: "#00c8ff", border: "1px solid rgba(0,200,255,0.3)", fontFamily: "var(--font-dm-sans)" }}>
              CONFIRMED
            </div>
          </div>

          {/* Flight info */}
          <div className="p-4 rounded-xl mb-4" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}>
            <div className="flex items-center gap-2 mb-3">
              <Plane size={15} style={{ color: "#ffb700" }} />
              <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: "#ffb700", fontFamily: "var(--font-dm-sans)" }}>
                {type === "flight" ? "Flight GF-402" : type === "hotel" ? "Hotel Booking" : "Bus Journey"}
              </span>
            </div>
            {type === "flight" && (
              <div className="flex items-center gap-6">
                <div className="text-center">
                  <p className="text-2xl font-bold" style={{ fontFamily: "var(--font-syne)", color: "#e0e3e5" }}>LHR</p>
                  <p className="text-xs" style={{ color: "#c7c5ce", fontFamily: "var(--font-dm-sans)" }}>London Heathrow</p>
                  <p className="text-xs mt-0.5" style={{ color: "#919098", fontFamily: "var(--font-dm-sans)" }}>24 Dec · 09:00</p>
                </div>
                <div className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full h-px" style={{ background: "rgba(255,255,255,0.12)" }} />
                  <p className="text-xs" style={{ color: "#919098", fontFamily: "var(--font-dm-sans)" }}>Non-stop · 11h 30m</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold" style={{ fontFamily: "var(--font-syne)", color: "#e0e3e5" }}>TYO</p>
                  <p className="text-xs" style={{ color: "#c7c5ce", fontFamily: "var(--font-dm-sans)" }}>Tokyo Haneda</p>
                  <p className="text-xs mt-0.5" style={{ color: "#919098", fontFamily: "var(--font-dm-sans)" }}>25 Dec · 10:30</p>
                </div>
              </div>
            )}
            {type === "hotel" && (
              <p className="text-sm" style={{ color: "#c7c5ce", fontFamily: "var(--font-dm-sans)" }}>Check-in details will be emailed to you.</p>
            )}
          </div>

          {/* Total */}
          <div className="flex items-center justify-between">
            <span className="text-sm" style={{ color: "#919098", fontFamily: "var(--font-dm-sans)" }}>Total Paid</span>
            <span className="text-2xl font-extrabold" style={{ fontFamily: "var(--font-syne)", color: "#ffb700" }}>${Number(total).toLocaleString()}</span>
          </div>
        </GlassCard>

        {/* Suggested add-ons */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {[
            { icon: Hotel, label: "The Ritz Tokyo", desc: "25% off for Travelock members", color: "#ff6b9d" },
            { icon: Car, label: "Tesla Chauffeur", desc: "Private airport transfer", color: "#00c8ff" },
            { icon: Plane, label: "Baggage Add-on", desc: "Extra 23kg hold luggage", color: "#ffb700" },
          ].map(({ icon: Icon, label, desc, color }) => (
            <GlassCard key={label} hover className="p-4">
              <Icon size={18} style={{ color, marginBottom: "8px" }} />
              <p className="text-sm font-semibold mb-0.5" style={{ fontFamily: "var(--font-syne)", color: "#e0e3e5" }}>{label}</p>
              <p className="text-xs" style={{ color: "#919098", fontFamily: "var(--font-dm-sans)" }}>{desc}</p>
              <button className="mt-3 w-full py-1.5 rounded-full text-xs font-semibold" style={{ background: "rgba(255,255,255,0.06)", color: "#c7c5ce", border: "1px solid rgba(255,255,255,0.1)", fontFamily: "var(--font-dm-sans)" }}>
                Add
              </button>
            </GlassCard>
          ))}
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button className="flex-1 flex items-center justify-center gap-2 py-3 rounded-full font-semibold text-sm transition-all" style={{ background: "#ffb700", color: "#101415", fontFamily: "var(--font-dm-sans)" }}>
            <Download size={15} /> Download E-Ticket
          </button>
          <button className="flex-1 flex items-center justify-center gap-2 py-3 rounded-full font-semibold text-sm" style={{ background: "rgba(255,255,255,0.06)", color: "#e0e3e5", border: "1px solid rgba(255,255,255,0.1)", fontFamily: "var(--font-dm-sans)" }}>
            <Share2 size={15} /> Share Itinerary
          </button>
          <Link
            href="/my-trips"
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-full font-semibold text-sm"
            style={{ background: "rgba(255,255,255,0.06)", color: "#e0e3e5", border: "1px solid rgba(255,255,255,0.1)", fontFamily: "var(--font-dm-sans)" }}
          >
            View My Trips
          </Link>
        </div>

        <p className="text-center text-xs" style={{ color: "#919098", fontFamily: "var(--font-dm-sans)" }}>
          A confirmation email has been sent to your registered address.
        </p>
      </div>
    </div>
  );
}

export default function BookingConfirmationPage() {
  return (
    <Suspense>
      <ConfirmationContent />
    </Suspense>
  );
}
