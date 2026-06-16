import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { IMG } from "@/lib/site-images";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Cullinan Golf Club — Possibly the Best 9-Holer in SA" },
      { name: "description", content: "A 9-hole community golf club in historic Cullinan. Affordable specials, friendly functions, a stocked golf shop and the warmest 19th hole in Pretoria." },
      { property: "og:title", content: "Cullinan Golf Club" },
      { property: "og:image", content: IMG.hero },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <main className="bg-background text-foreground">
      <Header />

      {/* HERO — split portrait + huge serif */}
      <section className="relative min-h-screen bg-primary text-primary-foreground overflow-hidden">
        <div className="absolute inset-0">
          <img src={IMG.hero} alt="Cullinan Golf Club fairway at dawn" className="h-full w-full object-cover opacity-40" />
          <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-6 pt-40 pb-24 grid lg:grid-cols-12 gap-10 items-end min-h-screen">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.35em] text-white/70 mb-6">
              <span className="h-px w-12 bg-white/60" />
              Est. Cullinan, Pretoria
            </div>
            <h1 className="font-display text-[clamp(3rem,10vw,9rem)] leading-[0.9] text-white">
              Short course.<br />
              <em className="italic font-light text-white/90">Long welcome.</em>
            </h1>
            <p className="mt-8 max-w-xl text-white/80 text-lg">
              Nine holes carved through the bushveld of South Africa's diamond town. Bring a buddy, share a cart, stay for sundowners.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/contact" className="rounded-full bg-white text-primary px-8 py-4 text-xs uppercase tracking-[0.25em] font-medium hover:bg-white/90 transition">Book a Tee Time</Link>
              <Link to="/specials" className="rounded-full border border-white/40 text-white px-8 py-4 text-xs uppercase tracking-[0.25em] hover:bg-white/10">See Specials</Link>
            </div>
          </div>
          <div className="lg:col-span-4 hidden lg:block">
            <div className="border border-white/20 p-6 backdrop-blur-md bg-white/5">
              <p className="text-xs uppercase tracking-[0.25em] text-white/60 mb-4">Today on the green</p>
              <ul className="space-y-3 text-sm text-white/85">
                <li className="flex justify-between border-b border-white/10 pb-2"><span>Bar Hours</span><span>07h00 – 19h00</span></li>
                <li className="flex justify-between border-b border-white/10 pb-2"><span>Monday Buddy</span><span>R220 pp</span></li>
                <li className="flex justify-between border-b border-white/10 pb-2"><span>Sunday 4-Ball</span><span>R1900</span></li>
                <li className="flex justify-between"><span>Director</span><span>079 891 7779</span></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/50 text-[10px] tracking-[0.4em]">SCROLL ▾</div>
      </section>

      {/* STATS BAND */}
      <section className="bg-white border-y border-border">
        <div className="mx-auto max-w-7xl px-6 py-12 grid grid-cols-2 md:grid-cols-4 divide-x divide-border">
          {[["9","Holes of charm"],["07-19","Bar daily"],["R220","Buddy round"],["1962","On the map"]].map(([n,l]) => (
            <div key={l} className="px-6 first:pl-0 text-center md:text-left">
              <p className="font-display text-4xl md:text-5xl text-primary">{n}</p>
              <p className="text-xs uppercase tracking-widest text-muted-foreground mt-2">{l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* INTRO */}
      <section className="mx-auto max-w-7xl px-6 py-28 grid md:grid-cols-12 gap-12 items-start">
        <div className="md:col-span-5 md:sticky md:top-32">
          <p className="text-xs uppercase tracking-[0.3em] text-primary/60 mb-4">A quiet gem</p>
          <h2 className="font-display text-5xl md:text-6xl text-primary leading-[0.95]">
            Where Cullinan<br /><em className="italic font-light">comes to play.</em>
          </h2>
        </div>
        <div className="md:col-span-7 space-y-6 text-muted-foreground leading-relaxed text-lg">
          <p>Cullinan Golf Club has been the village's living room for decades — equal parts golf course, family braai, business lunch and Sunday escape. Our 9 holes loop through indigenous bushveld and old farm trees with views that stretch to the Magaliesberg.</p>
          <p>We're an affiliated club, but informal at heart. Walk on after work, bring the kids on Saturday, host the company year-end on the lawn. Whatever brings you down Main Street, the gate is open.</p>
          <div className="grid sm:grid-cols-3 gap-4 pt-6">
            {[
              { t: "Play", to: "/specials" as const, d: "Daily specials & open tee times" },
              { t: "Gather", to: "/functions" as const, d: "Golf days, weddings, year-ends" },
              { t: "Explore", to: "/explore" as const, d: "What to do around Cullinan" },
            ].map(c => (
              <Link key={c.t} to={c.to} className="group border border-border p-5 hover:border-primary transition bg-card">
                <p className="font-display text-2xl text-primary">{c.t}</p>
                <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{c.d}</p>
                <span className="text-xs uppercase tracking-widest text-primary mt-4 inline-block group-hover:translate-x-1 transition-transform">More →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* COURSE LAYOUT TEASER */}
      <section className="bg-primary text-primary-foreground py-28">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-white/60 mb-4">The course</p>
            <h2 className="font-display text-5xl text-white leading-[1]">9 holes,<br /><em className="italic font-light">infinite excuses.</em></h2>
            <p className="mt-6 text-white/75 leading-relaxed max-w-md">Forgiving from the tees, demanding around the greens. Play the front nine twice for a full round, or sneak in a quick loop after work.</p>
            <Link to="/about" className="mt-8 inline-block text-white border-b border-white/40 hover:border-white pb-1 text-xs uppercase tracking-[0.25em]">Study the layout</Link>
          </div>
          <div className="bg-white p-6 rounded-sm shadow-[var(--shadow-white)]">
            <img src={IMG.courseMap} alt="Cullinan Golf Club course layout map" className="w-full" />
          </div>
        </div>
      </section>

      {/* FEATURED SPECIALS preview */}
      <section className="mx-auto max-w-7xl px-6 py-28">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-primary/60 mb-3">This week</p>
            <h2 className="font-display text-5xl text-primary">Specials worth driving for.</h2>
          </div>
          <Link to="/specials" className="text-primary text-xs uppercase tracking-[0.25em] border-b border-primary pb-1">All offers →</Link>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { img: IMG.monday, t: "Monday Buddy", p: "R220 pp", d: "Bring a buddy, share a cart, 18 holes. Only pay for the cart." },
            { img: IMG.senior, t: "Tue – Thu", p: "R400 pp", d: "Shared cart, 18 holes, all week through Thursday." },
            { img: IMG.sunday, t: "Sunday 4-Ball", p: "R1900 / 4", d: "Four players, two carts, one unforgettable Sunday." },
          ].map(s => (
            <article key={s.t} className="group">
              <div className="aspect-[4/5] overflow-hidden bg-secondary">
                <img src={s.img} alt={s.t} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="pt-5 flex items-start justify-between gap-4">
                <div>
                  <p className="font-display text-2xl text-primary">{s.t}</p>
                  <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{s.d}</p>
                </div>
                <p className="font-display text-xl text-primary whitespace-nowrap">{s.p}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-32 overflow-hidden">
        <img src={IMG.bar} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-primary/85" />
        <div className="relative mx-auto max-w-3xl px-6 text-center text-primary-foreground">
          <p className="text-xs uppercase tracking-[0.3em] text-white/70 mb-6">Drop in</p>
          <h2 className="font-display text-5xl md:text-7xl text-white leading-[1]">See you on the first tee.</h2>
          <p className="mt-6 text-white/80 max-w-xl mx-auto">No membership required. Walk-ons welcome. Bar open from seven.</p>
          <Link to="/contact" className="mt-10 inline-block rounded-full bg-white text-primary px-10 py-4 text-xs uppercase tracking-[0.25em] font-medium hover:bg-white/90 transition">Get in Touch</Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
