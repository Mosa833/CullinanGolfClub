import { Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";

const NAV = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Specials", to: "/specials" },
  { label: "Functions", to: "/functions" },
  { label: "Golf Shop", to: "/golf-shop" },
  { label: "Explore Cullinan", to: "/explore" },
  { label: "Membership", to: "/membership" },
  { label: "Contact", to: "/contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={`fixed top-0 z-50 w-full transition-all duration-500 ${scrolled ? "backdrop-blur-xl bg-primary/85 border-b border-white/10" : "bg-transparent"}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-3 group">
          <span className="grid place-items-center h-9 w-9 rounded-full border border-white/40 text-white text-sm group-hover:rotate-180 transition-transform duration-700">◆</span>
          <span className="font-display text-lg md:text-xl text-white tracking-tight">
            Cullinan <span className="italic font-light">Golf Club</span>
          </span>
        </Link>
        <nav className="hidden lg:flex items-center gap-8 text-[13px] uppercase tracking-[0.18em]">
          {NAV.map(n => (
            <Link
              key={n.to}
              to={n.to}
              className="text-white/75 hover:text-white transition-colors relative"
              activeProps={{ className: "text-white" }}
              activeOptions={{ exact: n.to === "/" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <Link to="/contact" className="hidden lg:inline-flex items-center gap-2 rounded-full bg-white text-primary px-5 py-2 text-xs uppercase tracking-[0.2em] font-medium hover:bg-white/90 transition">
          Book a Tee
        </Link>
        <button className="lg:hidden text-white text-2xl" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? "✕" : "☰"}
        </button>
      </div>
      {open && (
        <div className="lg:hidden bg-primary border-t border-white/10 px-6 py-6 space-y-4">
          {NAV.map(n => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="block text-white/80 hover:text-white text-sm uppercase tracking-widest">{n.label}</Link>
          ))}
        </div>
      )}
    </header>
  );
}
