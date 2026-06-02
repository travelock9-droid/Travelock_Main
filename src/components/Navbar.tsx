"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Plane, Bus, Hotel, Map, Bell, User } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { href: "/flights", label: "Flights", icon: Plane },
  { href: "/buses", label: "Bus", icon: Bus },
  { href: "/hotels", label: "Hotels", icon: Hotel },
  { href: "/my-trips", label: "My Trips", icon: Map },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 h-16"
      style={{
        background: "rgba(13, 20, 21, 0.85)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-12 h-full flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{ background: "#ffb700" }}
          >
            <Plane size={15} color="#101415" className="-rotate-45" />
          </div>
          <span
            className="text-xl font-extrabold tracking-tight"
            style={{ fontFamily: "var(--font-syne)", color: "#e0e3e5" }}
          >
            Travelock
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map(({ href, label }) => {
            const active =
              pathname === href || pathname.startsWith(href + "/");
            return (
              <Link
                key={href}
                href={href}
                className="px-4 py-2 text-sm font-medium transition-all"
                style={{
                  fontFamily: "var(--font-dm-sans)",
                  color: active ? "#ffb700" : "#c7c5ce",
                  borderBottom: active ? "2px solid #ffb700" : "2px solid transparent",
                }}
              >
                {label}
              </Link>
            );
          })}
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-3">
          <button
            className="p-2 rounded-full transition-all"
            style={{ color: "#c7c5ce" }}
            title="Notifications"
          >
            <Bell size={18} />
          </button>
          <button
            className="w-9 h-9 rounded-full flex items-center justify-center transition-all"
            style={{
              background: "#1d2022",
              border: "1px solid rgba(255,255,255,0.12)",
              color: "#c7c5ce",
            }}
            title="Profile"
          >
            <User size={16} />
          </button>
          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2"
            style={{ color: "#c7c5ce" }}
            onClick={() => setMobileOpen(!mobileOpen)}
            title="Menu"
          >
            <div className="w-5 flex flex-col gap-1">
              <span
                className="block h-0.5 w-full transition-all"
                style={{ background: "#c7c5ce" }}
              />
              <span
                className="block h-0.5 w-full transition-all"
                style={{ background: "#c7c5ce" }}
              />
              <span
                className="block h-0.5 w-full transition-all"
                style={{ background: "#c7c5ce" }}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className="md:hidden absolute top-16 left-0 right-0 py-2"
          style={{
            background: "rgba(13,20,21,0.97)",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          {navLinks.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3 px-6 py-3 text-sm font-medium transition-all"
              style={{
                fontFamily: "var(--font-dm-sans)",
                color: pathname.startsWith(href) ? "#ffb700" : "#c7c5ce",
              }}
            >
              <Icon size={16} />
              {label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
