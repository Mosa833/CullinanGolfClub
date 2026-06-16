import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { PageHero } from "./about";
import { IMG } from "@/lib/site-images";

export const Route = createFileRoute("/golf-shop")({
  head: () => ({
    meta: [
      { title: "Golf Shop — Cullinan Golf Club" },
      { name: "description", content: "Pop into the Cullinan Golf Club shop for quality apparel and equipment at competitive prices." },
      { property: "og:image", content: IMG.shop1 },
    ],
  }),
  component: GolfShop,
});

const SHOTS = [IMG.shop1, IMG.shop2, IMG.shop3, IMG.shop1, IMG.shop2, IMG.shop3];

function GolfShop() {
  return (
    <main className="bg-background text-foreground">
      <Header />
      <PageHero kicker="Pro Shop" title="Retail therapy. Fairly priced." image={IMG.shop1} />

      <section className="mx-auto max-w-5xl px-6 py-24 text-center">
        <p className="font-display text-3xl md:text-4xl text-primary leading-snug">Pop into the shop and do some retail therapy. The shop is stocked with great quality apparel and equipment at very competitive prices.</p>
        <Link to="/contact" className="mt-10 inline-block rounded-full bg-primary text-primary-foreground px-8 py-3 text-xs uppercase tracking-[0.25em]">Come Visit Us</Link>
      </section>

      <section className="bg-secondary py-20">
        <div className="mx-auto max-w-7xl px-6 grid grid-cols-2 md:grid-cols-3 gap-3">
          {SHOTS.map((src,i) => (
            <div key={i} className={`overflow-hidden ${i === 0 || i === 4 ? "md:row-span-2 aspect-[3/4]" : "aspect-[4/3]"}`}>
              <img src={src} alt={`Golf shop ${i+1}`} className="h-full w-full object-cover hover:scale-105 transition-transform duration-700" />
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-28 grid md:grid-cols-4 gap-6">
        {[
          { t: "Apparel", d: "Shirts, caps, layers and rainwear" },
          { t: "Equipment", d: "Drivers, irons, putters & balls" },
          { t: "Accessories", d: "Gloves, tees, bags and trolleys" },
          { t: "Pro Advice", d: "Honest fitting recommendations" },
        ].map(c => (
          <div key={c.t} className="border-t border-primary pt-6">
            <p className="font-display text-2xl text-primary">{c.t}</p>
            <p className="text-sm text-muted-foreground mt-3 leading-relaxed">{c.d}</p>
          </div>
        ))}
      </section>

      <Footer />
    </main>
  );
}
