"use client";
import { useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { CreditCard, Smartphone, Wallet, Lock, Plus, Minus } from "lucide-react";
import GlassCard from "@/components/GlassCard";

interface AddOn {
  id: string;
  label: string;
  desc: string;
  price: number;
  selected: boolean;
}

function CheckoutContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const type = searchParams.get("type") || "flight";
  const basePrice = Number(searchParams.get("price")) || 1240;
  const seat = searchParams.get("seat") || "34D";

  const [payMethod, setPayMethod] = useState<"card" | "apple" | "paypal">("card");
  const [name, setName] = useState("");
  const [passport, setPassport] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cardNum, setCardNum] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");

  const [addOns, setAddOns] = useState<AddOn[]>([
    { id: "baggage", label: "Extra Baggage (23kg)", desc: "Additional checked luggage", price: 45, selected: false },
    { id: "priority", label: "Priority Boarding", desc: "Be first to board", price: 25, selected: false },
    { id: "dining", label: "Gourmet Dining Experience", desc: "Chef-curated in-flight menu", price: 60, selected: false },
    { id: "lounge", label: "Lounge Access", desc: "Premium airport lounge", price: 85, selected: false },
  ]);

  const toggleAddOn = (id: string) => {
    setAddOns(addOns.map((a) => a.id === id ? { ...a, selected: !a.selected } : a));
  };

  const addOnsTotal = addOns.filter((a) => a.selected).reduce((s, a) => s + a.price, 0);
  const taxes = Math.round(basePrice * 0.13);
  const total = basePrice + addOnsTotal + taxes;

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/booking-confirmation?ref=TLK${Math.random().toString(36).substring(2, 8).toUpperCase()}&total=${total}&type=${type}`);
  };

  const inputStyle: React.CSSProperties = {
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.10)",
    color: "#e0e3e5",
    borderRadius: "0.5rem",
    padding: "0.625rem 0.875rem",
    fontSize: "14px",
    fontFamily: "var(--font-dm-sans)",
    width: "100%",
    outline: "none",
  };

  return (
    <div className="min-h-screen" style={{ background: "#101415" }}>
      <div className="max-w-[1280px] mx-auto px-6 md:px-12 py-8">
        <h1 className="text-3xl font-extrabold mb-6" style={{ fontFamily: "var(--font-syne)", color: "#e0e3e5" }}>
          Checkout
        </h1>

        <form onSubmit={handleBook} className="flex flex-col lg:flex-row gap-6">
          {/* Left column */}
          <div className="flex-1 flex flex-col gap-5">
            {/* Traveler details */}
            <GlassCard className="p-5">
              <h2 className="text-lg font-bold mb-4" style={{ fontFamily: "var(--font-syne)", color: "#e0e3e5" }}>Traveler Details</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-xs mb-1.5" style={{ color: "#919098", fontFamily: "var(--font-dm-sans)" }}>Full Name (as on passport)</label>
                  <input required style={inputStyle} placeholder="John Michael Doe" value={name} onChange={(e) => setName(e.target.value)} />
                </div>
                <div>
                  <label className="block text-xs mb-1.5" style={{ color: "#919098", fontFamily: "var(--font-dm-sans)" }}>Passport Number</label>
                  <input required style={inputStyle} placeholder="AB1234567" value={passport} onChange={(e) => setPassport(e.target.value)} />
                </div>
                <div>
                  <label className="block text-xs mb-1.5" style={{ color: "#919098", fontFamily: "var(--font-dm-sans)" }}>Passport Expiry</label>
                  <input required type="date" style={{ ...inputStyle, colorScheme: "dark" }} value={expiry} onChange={(e) => setExpiry(e.target.value)} />
                </div>
                <div>
                  <label className="block text-xs mb-1.5" style={{ color: "#919098", fontFamily: "var(--font-dm-sans)" }}>Seat</label>
                  <input readOnly style={{ ...inputStyle, opacity: 0.7 }} value={seat || "Auto-assigned"} />
                </div>
                <div>
                  <label className="block text-xs mb-1.5" style={{ color: "#919098", fontFamily: "var(--font-dm-sans)" }}>Cabin Class</label>
                  <select style={inputStyle}>
                    <option>Economy</option>
                    <option>Premium Economy</option>
                    <option>Business</option>
                  </select>
                </div>
              </div>
            </GlassCard>

            {/* Add-ons */}
            <GlassCard className="p-5">
              <h2 className="text-lg font-bold mb-4" style={{ fontFamily: "var(--font-syne)", color: "#e0e3e5" }}>Premium Add-ons</h2>
              <div className="flex flex-col gap-3">
                {addOns.map((a) => (
                  <div
                    key={a.id}
                    onClick={() => toggleAddOn(a.id)}
                    className="flex items-center gap-4 p-3 rounded-xl cursor-pointer transition-all"
                    style={{
                      background: a.selected ? "rgba(255,183,0,0.08)" : "rgba(255,255,255,0.03)",
                      border: a.selected ? "1px solid rgba(255,183,0,0.3)" : "1px solid rgba(255,255,255,0.06)",
                    }}
                  >
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-all" style={{ background: a.selected ? "#ffb700" : "rgba(255,255,255,0.06)" }}>
                      {a.selected ? <Minus size={14} color="#101415" /> : <Plus size={14} style={{ color: "#919098" }} />}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium" style={{ color: "#e0e3e5", fontFamily: "var(--font-dm-sans)" }}>{a.label}</p>
                      <p className="text-xs" style={{ color: "#919098", fontFamily: "var(--font-dm-sans)" }}>{a.desc}</p>
                    </div>
                    <span className="font-semibold text-sm shrink-0" style={{ color: a.selected ? "#ffb700" : "#c7c5ce", fontFamily: "var(--font-dm-sans)" }}>
                      +${a.price}
                    </span>
                  </div>
                ))}
              </div>
            </GlassCard>

            {/* Payment */}
            <GlassCard className="p-5">
              <h2 className="text-lg font-bold mb-4" style={{ fontFamily: "var(--font-syne)", color: "#e0e3e5" }}>Payment Method</h2>
              <div className="flex gap-3 mb-5">
                {[
                  { id: "card", label: "Card", icon: CreditCard },
                  { id: "apple", label: "Apple Pay", icon: Smartphone },
                  { id: "paypal", label: "PayPal", icon: Wallet },
                ].map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setPayMethod(id as "card"|"apple"|"paypal")}
                    className="flex-1 flex flex-col items-center gap-1.5 py-3 rounded-xl text-xs font-medium transition-all"
                    style={{
                      fontFamily: "var(--font-dm-sans)",
                      background: payMethod === id ? "rgba(255,183,0,0.1)" : "rgba(255,255,255,0.04)",
                      border: payMethod === id ? "1px solid rgba(255,183,0,0.4)" : "1px solid rgba(255,255,255,0.06)",
                      color: payMethod === id ? "#ffb700" : "#c7c5ce",
                    }}
                  >
                    <Icon size={18} />
                    {label}
                  </button>
                ))}
              </div>

              {payMethod === "card" && (
                <div className="flex flex-col gap-3">
                  <div>
                    <label className="block text-xs mb-1.5" style={{ color: "#919098", fontFamily: "var(--font-dm-sans)" }}>Card Number</label>
                    <input style={inputStyle} placeholder="1234 5678 9012 3456" value={cardNum} onChange={(e) => setCardNum(e.target.value)} maxLength={19} />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs mb-1.5" style={{ color: "#919098", fontFamily: "var(--font-dm-sans)" }}>Expiry</label>
                      <input style={inputStyle} placeholder="MM/YY" value={cardExpiry} onChange={(e) => setCardExpiry(e.target.value)} maxLength={5} />
                    </div>
                    <div>
                      <label className="block text-xs mb-1.5" style={{ color: "#919098", fontFamily: "var(--font-dm-sans)" }}>CVV</label>
                      <input style={inputStyle} placeholder="•••" type="password" value={cardCvv} onChange={(e) => setCardCvv(e.target.value)} maxLength={3} />
                    </div>
                  </div>
                </div>
              )}
              {payMethod !== "card" && (
                <div className="p-4 rounded-xl text-center" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
                  <p className="text-sm" style={{ color: "#c7c5ce", fontFamily: "var(--font-dm-sans)" }}>You will be redirected to {payMethod === "apple" ? "Apple Pay" : "PayPal"} to complete payment.</p>
                </div>
              )}
            </GlassCard>
          </div>

          {/* Right column — Order summary */}
          <div className="lg:w-80 shrink-0">
            <GlassCard className="p-5 sticky top-20">
              <h2 className="text-lg font-bold mb-4" style={{ fontFamily: "var(--font-syne)", color: "#e0e3e5" }}>Order Summary</h2>
              <div className="flex flex-col gap-2.5 text-sm" style={{ fontFamily: "var(--font-dm-sans)" }}>
                <div className="flex justify-between">
                  <span style={{ color: "#919098" }}>{type === "hotel" ? "Hotel" : type === "bus" ? "Bus Ticket" : "Round-trip Fare"}</span>
                  <span style={{ color: "#e0e3e5" }}>${basePrice.toLocaleString()}</span>
                </div>
                {addOns.filter((a) => a.selected).map((a) => (
                  <div key={a.id} className="flex justify-between">
                    <span style={{ color: "#919098" }}>{a.label}</span>
                    <span style={{ color: "#e0e3e5" }}>+${a.price}</span>
                  </div>
                ))}
                <div className="flex justify-between">
                  <span style={{ color: "#919098" }}>Taxes & Fees (13%)</span>
                  <span style={{ color: "#e0e3e5" }}>${taxes}</span>
                </div>
                <div className="pt-3 flex justify-between border-t" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                  <span style={{ color: "#e0e3e5", fontWeight: 600 }}>Total</span>
                  <span className="text-2xl font-extrabold" style={{ color: "#ffb700", fontFamily: "var(--font-syne)" }}>
                    ${total.toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="mt-3 flex items-center gap-1.5">
                <Lock size={11} style={{ color: "#00c8ff" }} />
                <span className="text-xs" style={{ color: "#919098", fontFamily: "var(--font-dm-sans)" }}>Secured with 256-bit SSL encryption</span>
              </div>

              <button
                type="submit"
                className="mt-5 w-full py-3.5 rounded-full font-semibold text-sm transition-all glow-primary-hover"
                style={{ background: "#ffb700", color: "#101415", fontFamily: "var(--font-dm-sans)" }}
              >
                Complete Booking — ${total.toLocaleString()}
              </button>

              <p className="text-xs text-center mt-3" style={{ color: "#919098", fontFamily: "var(--font-dm-sans)" }}>
                Free cancellation within 24 hours
              </p>
            </GlassCard>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense>
      <CheckoutContent />
    </Suspense>
  );
}
