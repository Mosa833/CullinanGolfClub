import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { PageHero } from "./about";
import { IMG } from "@/lib/site-images";
import premierHotelImg from "../../images/premier hotel.png";
import iLoveCullinanImg from "../../images/i love cullinan.webp";
import mineTourImg from "../../images/cullinan-diamond-mine-underground-tour-steward-travel-4.jpg";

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
    image: premierHotelImg,
  },
  {
    t: "I Love Cullinan",
    d: "The community Facebook page — events, markets, news and what's happening this weekend.",
    href: "http://www.facebook.com/ilovecullinan/",
    n: "02",
    image: iLoveCullinanImg,
  },
  {
    t: "Cullinan Mine Tour",
    d: "Descend into the legendary mine that produced the world's largest rough diamond. Guided tours daily.",
    href: "http://www.cullinan-tours.co.za/",
    n: "03",
    image: mineTourImg,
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

      <section className="mx-auto max-w-7xl px-6 pb-28 space-y-5">
        {LINKS.map(l => (
          <a
            key={l.t}
            href={l.href}
            target="_blank"
            rel="noreferrer"
            className="group relative block overflow-hidden rounded-3xl border border-border"
          >
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
              style={{ backgroundImage: `linear-gradient(90deg, rgba(11,22,16,0.88) 0%, rgba(11,22,16,0.58) 42%, rgba(11,22,16,0.18) 100%), url(${l.image})` }}
            />
            <div className="relative grid min-h-[320px] gap-6 p-8 md:grid-cols-12 md:items-end md:p-10">
              <span className="md:col-span-1 font-display text-3xl text-white/60">{l.n}</span>
              <div className="md:col-span-7">
                <p className="text-[11px] uppercase tracking-[0.3em] text-white/65">Featured spot</p>
                <h3 className="mt-2 font-display text-3xl md:text-5xl text-white">{l.t}</h3>
              </div>
              <p className="md:col-span-3 md:justify-self-end max-w-md text-sm leading-relaxed text-white/80">{l.d}</p>
              <span className="md:col-span-1 text-right text-3xl text-white transition-transform duration-300 group-hover:translate-x-2">→</span>
            </div>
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
