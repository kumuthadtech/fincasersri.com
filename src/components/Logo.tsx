import { Link } from "@tanstack/react-router";
import logo from "@/assets/fincaser-sri-logo.png";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-4 group" aria-label="FINCASER SRI PVT LTD">
      <img
        src={logo}
        alt="FINCASER SRI PVT LTD logo"
        
        className={compact ? "h-14 w-auto object-contain" : "h-20 md:h-24 lg:h-28 w-auto object-contain"}
      />
      <span
        className={`font-display font-black tracking-wide text-primary leading-none ${
          compact ? "text-lg" : "text-2xl md:text-4xl lg:text-5xl"
        }`}
      >
        FINCASER SRI
        <span className="block text-[0.4em] font-black tracking-[0.3em] mt-2" style={{ color: "var(--color-gold)" }}>
          PVT LTD
        </span>
      </span>
    </Link>
  );
}
