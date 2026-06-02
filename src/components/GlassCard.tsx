import { ReactNode, CSSProperties } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  hover?: boolean;
  glow?: "primary" | "secondary" | "none";
}

export default function GlassCard({
  children,
  className = "",
  style = {},
  hover = false,
  glow = "none",
}: GlassCardProps) {
  const glowStyle =
    glow === "primary"
      ? "0 0 30px rgba(255,183,0,0.15)"
      : glow === "secondary"
      ? "0 0 30px rgba(0,200,255,0.15)"
      : "none";

  return (
    <div
      className={`rounded-xl transition-all duration-300 ${
        hover ? "hover:scale-[1.02] hover:shadow-lg cursor-pointer" : ""
      } ${className}`}
      style={{
        background: "rgba(255,255,255,0.06)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        border: "1px solid rgba(255,255,255,0.10)",
        boxShadow: glowStyle,
        ...style,
      }}
    >
      {children}
    </div>
  );
}
