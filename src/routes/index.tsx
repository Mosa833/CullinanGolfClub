import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Cullinan Golf Club — Where the Fairways Sparkle" },
      { name: "description", content: "An 18-hole gem nestled in historic Cullinan. Tee times, memberships, functions and a warm clubhouse welcome." },
    ],
  }),
  component: Home,
});

const HERO = "https://static.wixstatic.com/media/a90439_48ea5a0397074de0886915627ac159be~mv2.jpg/v1/fill/w_1920,h_1371,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/a90439_48ea5a0397074de0886915627ac159be~mv2.jpg";
const COURSE_MAP = "https://static.wixstatic.com/media/a90439_3076e6e9071e4c9ca0daf416264a7685~mv2.png/v1/fill/w_735,h_714,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/CGC%20Combined%20V2.png";

const NAV = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Specials", href: "#specials" },
  { label: "Functions", href: "#functions" },
  { label: "Golf Shop", href: "#shop" },
  { label: "Explore Cullinan", href: "#explore" },
  { label: "Contact Us", href: "#contact" },
];

function Home() {
  const [open, setOpen] = useState(false);
  return (
    <main id="home" className="min-h-screen bg-background text-foreground">
      {/* NAV */}
      <header className="fixed top-0 z-50 w-full backdrop-blur-md bg-background/70 border-b border-border/60">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#home" className="flex items-center gap-2">
            <span className="text-accent text-2xl">◆</span>
            <span className="font-display text-xl font-semibold tracking-wide">Cullinan Golf Club</span>
          </a>
          <nav className="hidden lg:flex items-center gap-7 text-sm">
            {NAV.map(n => (
              <a key={n.label} href={n.href} className="text-muted-foreground hover:text-primary transition-colors">{n.label}</a>
            ))}
          </nav>
          <a href="#contact" className="hidden lg:inline-flex items-center rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground hover:bg-[var(--primary-glow)] transition-colors">Book a Tee Time</a>
          <button className="lg:hidden text-foreground" onClick={() => setOpen(!open)} aria-label="Menu">☰</button>
        </div>
        {open && (
          <div className="lg:hidden border-t border-border bg-background px-6 py-4 space-y-3">
            {NAV.map(n => (
              <a key={n.label} href={n.href} onClick={() => setOpen(false)} className="block text-sm text-muted-foreground hover:text-primary">{n.label}</a>
            ))}
          </div>
        )}
      </header>

      {/* HERO */}
      <section className="relative h-[100vh] w-full overflow-hidden">
        <img src={HERO} alt="Cullinan Golf Club fairway" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center px-6">
          <span className="text-accent tracking-[0.4em] text-xs mb-6 uppercase">Est. Diamond Country • Pretoria</span>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-medium text-white max-w-4xl leading-[1.05]">
            Where the fairways<br /><em className="text-accent not-italic">sparkle.</em>
          </h1>
          <p className="mt-6 max-w-xl text-white/85 text-base md:text-lg">
            An 18-hole gem cut into the rolling hills of historic Cullinan. Play, dine, gather.
          </p>
          <div className="mt-10 flex flex-wrap gap-4 justify-center">
            <a href="#contact" className="rounded-full bg-accent px-7 py-3 text-sm font-medium text-accent-foreground hover:opacity-90 transition" style={{ background: "var(--gradient-gold)" }}>Reserve a Round</a>
            <a href="#about" className="rounded-full border border-white/40 px-7 py-3 text-sm font-medium text-white hover:bg-white/10 transition">Discover the Course</a>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 text-xs tracking-widest animate-pulse">SCROLL ▾</div>
      </section>

      {/* QUICK ACTIONS */}
      <section className="mx-auto max-w-7xl px-6 -mt-16 relative z-20 grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { t: "Become a Member", d: "Join the club" },
          { t: "Bookings", d: "Reserve your tee" },
          { t: "Opening Hours", d: "Mon – Sun" },
          { t: "Events", d: "What's on" },
        ].map(c => (
          <div key={c.t} className="rounded-xl bg-card p-5 shadow-[var(--shadow-card)] border border-border hover:-translate-y-1 transition-transform">
            <p className="font-display text-lg text-primary">{c.t}</p>
            <p className="text-xs text-muted-foreground mt-1">{c.d}</p>
          </div>
        ))}
      </section>

      {/* ABOUT */}
      <section id="about" className="mx-auto max-w-7xl px-6 py-28 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <span className="text-accent tracking-[0.3em] text-xs uppercase">About the Club</span>
          <h2 className="font-display text-4xl md:text-5xl mt-4 text-primary">A diamond among South Africa's fairways.</h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            Tucked into the historic mining town of Cullinan — home of the world's largest diamond — our 18-hole course winds through indigenous bushveld, mature trees and gently rolling terrain. Forgiving from the tees, demanding around the greens.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-4 text-center">
            {[["18", "Holes"], ["72", "Par"], ["1962", "Founded"]].map(([n, l]) => (
              <div key={l} className="border-l border-accent pl-4 text-left">
                <p className="font-display text-3xl text-primary">{n}</p>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">{l}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative">
          <img src={HERO} alt="Course view" className="rounded-2xl shadow-[var(--shadow-elegant)] aspect-[4/5] object-cover" />
          <div className="absolute -bottom-6 -left-6 bg-accent text-accent-foreground px-6 py-4 rounded-xl shadow-[var(--shadow-card)]" style={{ background: "var(--gradient-gold)" }}>
            <p className="font-display text-2xl">★ ★ ★ ★ ★</p>
            <p className="text-xs">Member favourite since 1962</p>
          </div>
        </div>
      </section>

      {/* SPECIALS */}
      <section id="specials" className="bg-primary text-primary-foreground py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
            <div>
              <span className="text-accent tracking-[0.3em] text-xs uppercase">Specials</span>
              <h2 className="font-display text-4xl md:text-5xl mt-3">This week on the green.</h2>
            </div>
            <a href="#contact" className="text-accent text-sm border-b border-accent">View all offers →</a>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { t: "Twilight Tee", p: "R250", d: "After 14:00 weekdays. Includes cart." },
              { t: "Member's Sunday", p: "R180", d: "Bring a guest. Breakfast included." },
              { t: "Corporate Day", p: "From R450", d: "Groups of 12 or more. Catering optional." },
            ].map(s => (
              <div key={s.t} className="rounded-2xl bg-primary-foreground/5 border border-accent/30 p-7 hover:border-accent transition">
                <p className="font-display text-2xl text-accent">{s.t}</p>
                <p className="font-display text-4xl mt-3">{s.p}</p>
                <p className="text-sm text-primary-foreground/70 mt-4">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COURSE LAYOUT */}
      <section className="mx-auto max-w-7xl px-6 py-28 text-center">
        <span className="text-accent tracking-[0.3em] text-xs uppercase">Course Layout</span>
        <h2 className="font-display text-4xl md:text-5xl mt-4 text-primary">18 holes. One unforgettable round.</h2>
        <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">Study every dogleg, water hazard and signature green before you arrive.</p>
        <img src={COURSE_MAP} alt="Course layout map" className="mx-auto mt-12 max-w-2xl w-full" />
      </section>

      {/* FUNCTIONS */}
      <section id="functions" className="bg-secondary py-24">
        <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-2 gap-12 items-center">
          <img src={HERO} alt="Functions venue" className="rounded-2xl aspect-[5/4] object-cover shadow-[var(--shadow-elegant)]" />
          <div>
            <span className="text-accent tracking-[0.3em] text-xs uppercase">Functions</span>
            <h2 className="font-display text-4xl md:text-5xl mt-3 text-primary">Weddings, conferences & private events.</h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">Our clubhouse and terrace look out across the 18th green — a quietly spectacular setting for the moments that matter.</p>
            <ul className="mt-6 space-y-2 text-sm text-muted-foreground">
              <li>◆ Seating for up to 150 guests</li>
              <li>◆ In-house catering & bar</li>
              <li>◆ Bridal suite & garden ceremony lawn</li>
            </ul>
            <a href="#contact" className="mt-8 inline-block rounded-full bg-primary text-primary-foreground px-6 py-3 text-sm">Enquire about a date</a>
          </div>
        </div>
      </section>

      {/* GOLF SHOP */}
      <section id="shop" className="mx-auto max-w-7xl px-6 py-28">
        <div className="text-center mb-12">
          <span className="text-accent tracking-[0.3em] text-xs uppercase">Pro Shop</span>
          <h2 className="font-display text-4xl md:text-5xl mt-3 text-primary">Fully stocked. Fairly priced.</h2>
        </div>
        <div className="grid md:grid-cols-4 gap-6">
          {[
            { t: "Apparel", d: "Branded shirts, caps, layers" },
            { t: "Equipment", d: "Drivers, irons, putters" },
            { t: "Accessories", d: "Gloves, balls, tees, bags" },
            { t: "Lessons", d: "PGA-qualified pro on site" },
          ].map(i => (
            <div key={i.t} className="group rounded-2xl border border-border p-6 bg-card hover:shadow-[var(--shadow-card)] transition">
              <div className="h-32 rounded-xl mb-4" style={{ background: "var(--gradient-gold)" }} />
              <p className="font-display text-xl text-primary group-hover:text-accent transition">{i.t}</p>
              <p className="text-sm text-muted-foreground mt-1">{i.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* EXPLORE CULLINAN (renamed from "Living in Cullinan") */}
      <section id="explore" className="relative py-32 overflow-hidden">
        <img src={HERO} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-primary/85" />
        <div className="relative mx-auto max-w-4xl px-6 text-center text-primary-foreground">
          <span className="text-accent tracking-[0.3em] text-xs uppercase">Explore Cullinan</span>
          <h2 className="font-display text-4xl md:text-6xl mt-4">A town with a sparkle of its own.</h2>
          <p className="mt-6 text-primary-foreground/85 leading-relaxed">
            From the historic Premier Diamond Mine to charming Victorian cottages, art galleries and country pubs — Cullinan is more than a round of golf. It's an afternoon, a weekend, a way of life.
          </p>
          <div className="mt-10 grid sm:grid-cols-3 gap-4 text-left">
            {[
              { t: "Mine Tours", d: "Walk inside the world's most famous diamond mine." },
              { t: "Eat & Drink", d: "Country bistros, craft beer and farm tables." },
              { t: "Stay Over", d: "Boutique guesthouses minutes from the first tee." },
            ].map(e => (
              <div key={e.t} className="rounded-xl border border-accent/30 p-5 bg-primary-foreground/5">
                <p className="font-display text-xl text-accent">{e.t}</p>
                <p className="text-sm mt-2 text-primary-foreground/80">{e.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="mx-auto max-w-7xl px-6 py-28 grid md:grid-cols-2 gap-12">
        <div>
          <span className="text-accent tracking-[0.3em] text-xs uppercase">Contact</span>
          <h2 className="font-display text-4xl md:text-5xl mt-3 text-primary">Come play with us.</h2>
          <div className="mt-8 space-y-4 text-muted-foreground">
            <p><span className="text-primary font-medium">Address:</span><br />Main Street, Cullinan<br />Pretoria, South Africa, 1000</p>
            <p><span className="text-primary font-medium">Tel:</span> 012 734 0090</p>
            <p><span className="text-primary font-medium">Email:</span> cullinangolfclub@worldonline.co.za</p>
          </div>
        </div>
        <form className="rounded-2xl bg-card border border-border p-8 shadow-[var(--shadow-card)] space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <input placeholder="First name" className="w-full rounded-md border border-border bg-background px-4 py-3 text-sm" />
            <input placeholder="Last name" className="w-full rounded-md border border-border bg-background px-4 py-3 text-sm" />
          </div>
          <input type="email" placeholder="Email" className="w-full rounded-md border border-border bg-background px-4 py-3 text-sm" />
          <textarea rows={4} placeholder="Tell us about your enquiry…" className="w-full rounded-md border border-border bg-background px-4 py-3 text-sm" />
          <button type="button" className="w-full rounded-full bg-primary text-primary-foreground py-3 text-sm font-medium hover:bg-[var(--primary-glow)] transition">Send Message</button>
        </form>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border bg-secondary py-10">
        <div className="mx-auto max-w-7xl px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2"><span className="text-accent">◆</span> Cullinan Golf Club</div>
          <p>© {new Date().getFullYear()} Cullinan Golf Club. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
