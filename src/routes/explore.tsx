import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { PageHero } from "./about";
import { IMG } from "@/lib/site-images";

export const Route = createFileRoute("/explore")({
  head: () => ({
    meta: [
      { title: "Explore Cullinan — Cullinan Golf Club" },
      { name: "description", content: "Beyond the fairways: the diamond mine tours, Cullinan Premier Hotel, the I Love Cullinan community and the historic Main Street." },
      { property: "og:image", content: IMG.cullinanTown },
    ],
  }),
  component: Explore,
});

const LINKS = [
  {
    t: "Cullinan Premier Hotel",
    d: "Stay over in the heart of the historic Main Street precinct, minutes from the first tee.",
    href: "http://cullinanpremierhotel.co.za/",
    n: "01",
  },
  {
    t: "I Love Cullinan",
    d: "The community Facebook page — events, markets, news and what's happening this weekend.",
    href: "http://www.facebook.com/ilovecullinan/",
    n: "02",
  },
  {
    t: "Cullinan Mine Tour",
    d: "Descend into the legendary mine that produced the world's largest rough diamond. Guided tours daily.",
    href: "http://www.cullinan-tours.co.za/",
    n: "03",
  },
];

function Explore() {
  return (
    <main className="bg-background text-foreground">
      <Header />
      <PageHero kicker="Explore Cullinan" title="More than a round of golf." image={IMG.cullinanTown} />

      <section className="mx-auto max-w-5xl px-6 py-24 text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-primary/60 mb-4">A town with sparkle</p>
        <h2 className="font-display text-5xl md:text-6xl text-primary leading-[1]">Click the links below to explore Cullinan.</h2>
        <p className="mt-6 text-muted-foreground max-w-2xl mx-auto">From the historic Premier Diamond Mine to Victorian cottages, art galleries, country pubs and quirky markets — make a weekend of it.</p>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-28 space-y-4">
        {LINKS.map(l => (
          <a key={l.t} href={l.href} target="_blank" rel="noreferrer" className="group grid md:grid-cols-12 gap-6 items-center border-t border-border py-10 hover:bg-primary hover:text-primary-foreground transition-colors px-4 md:px-8">
            <span className="md:col-span-1 font-display text-3xl text-primary group-hover:text-white/60">{l.n}</span>
            <h3 className="md:col-span-4 font-display text-3xl md:text-4xl text-primary group-hover:text-white">{l.t}</h3>
            <p className="md:col-span-6 text-muted-foreground group-hover:text-white/85 leading-relaxed">{l.d}</p>
            <span className="md:col-span-1 text-right text-2xl group-hover:translate-x-2 transition-transform">→</span>
          </a>
        ))}
      </section>

      <section className="bg-primary text-primary-foreground py-24">
        <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-3 gap-8">
          {[
            { t: "Mine Tours", d: "Walk inside the world's most famous diamond mine, 763 metres below the surface." },
            { t: "Eat & Drink", d: "Country bistros, craft beer and farm tables along Oak Avenue." },
            { t: "Stay Over", d: "Boutique guesthouses and the Premier Hotel within walking distance of the first tee." },
          ].map(e => (
            <div key={e.t} className="border-t border-white/30 pt-6">
              <p className="font-display text-3xl text-white">{e.t}</p>
              <p className="text-sm text-white/75 mt-3 leading-relaxed">{e.d}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
