import { Link } from "@tanstack/react-router";
import { Facebook, Gem, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="border-y border-white/10 overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee py-6 font-display text-3xl md:text-5xl italic">
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={i} className="flex items-center gap-10 pr-10">
              <span>Cullinan Golf Club</span><Gem className="size-5 text-white/40" />
              <span>Established in the Diamond Town</span><Gem className="size-5 text-white/40" />
              <span>Possibly the best 9-holer in SA</span><Gem className="size-5 text-white/40" />
              <span>Pretoria, South Africa</span><Gem className="size-5 text-white/40" />
            </span>
          ))}
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-6 py-16 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="font-display text-2xl">Cullinan Golf Club</div>
          <p className="mt-4 text-white/70 text-sm leading-relaxed max-w-sm">
            1 Main Street, Cullinan, Pretoria, South Africa, 1000. A community club where the fairways are short, the welcome is long, and the view is forever.
          </p>
          <div className="mt-6 flex gap-3">
            <a href="https://www.facebook.com/possiblythebest9holerinSA/" target="_blank" rel="noreferrer" aria-label="Facebook" className="h-10 w-10 grid place-items-center rounded-full border border-white/20 hover:bg-white hover:text-primary transition">
              <Facebook className="h-4 w-4" />
            </a>
            <a href="https://www.instagram.com/cullinangolfclub2016/" target="_blank" rel="noreferrer" aria-label="Instagram" className="h-10 w-10 grid place-items-center rounded-full border border-white/20 hover:bg-white hover:text-primary transition">
              <Instagram className="h-4 w-4" />
            </a>
          </div>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-white/50 mb-4">Navigate</p>
          <ul className="space-y-2 text-sm">
            {["About","Specials","Functions","Golf Shop","Explore","Membership","Contact"].map(l => (
              <li key={l}><Link to={`/${l.toLowerCase().replace(" ","-")}` as string} className="text-white/80 hover:text-white">{l}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-white/50 mb-4">Reach Us</p>
          <ul className="space-y-2 text-sm text-white/80">
            <li>Tel: 012 734 0090</li>
            <li>Director: 079 891 7779</li>
            <li className="break-all">cullinangolfclub@worldonline.co.za</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/40">
        © {new Date().getFullYear()} Cullinan Golf Club. Copyright All Rights Reserved.
      </div>
    </footer>
  );
}
