import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { BookingDialog } from "@/components/site/BookingDialog";
import { PageHero } from "./about";
import { IMG } from "@/lib/site-images";

export const Route = createFileRoute("/functions")({
  head: () => ({
    meta: [
      { title: "Functions & Café on the Green — Cullinan Golf Club" },
      { name: "description", content: "Golf days, private functions, business events and weddings at Cullinan Golf Club. Café on the Green serves a diverse, proudly South African menu." },
      { property: "og:image", content: IMG.cafe },
    ],
  }),
  component: Functions,
});

const HOURS = [
  ["Monday","07h00 – 19h00"],
  ["Tuesday","07h00 – 19h00"],
  ["Wednesday","07h00 – 19h00"],
  ["Thursday","07h00 – 19h00"],
  ["Friday","07h00 – 19h00"],
  ["Saturday","07h00 – 19h00"],
  ["Sunday","07h00 – 19h00"],
  ["Public Holidays","07h00 – 19h00"],
];

function Functions() {
  return (
    <main className="bg-background text-foreground">
      <Header />
      <PageHero kicker="Functions & Café" title="Café on the Green." image={IMG.cafe} />

      <section className="mx-auto max-w-7xl px-6 py-24 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-primary/60 mb-3">The kitchen</p>
          <h2 className="font-display text-5xl text-primary leading-[1]">A diverse menu with a proudly South African feel.</h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">Enjoy the different varieties the club has to offer. From a quick toasted sandwich at the turn to a sit-down Sunday lunch on the terrace, the Café on the Green serves real food, fairly priced.</p>
          <div className="mt-8 grid grid-cols-3 gap-3 text-xs uppercase tracking-widest text-primary">
            {["Golf Days","Private Functions","Business Functions"].map(t => (
              <div key={t} className="border border-border px-3 py-4 text-center bg-white">{t}</div>
            ))}
          </div>
        </div>
        <div className="aspect-square overflow-hidden bg-secondary">
          <img src={IMG.cafe} alt="Café on the Green" className="h-full w-full object-cover" />
        </div>
      </section>

      <section className="bg-primary text-primary-foreground py-24">
        <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-2 gap-8">
          <div className="group relative overflow-hidden aspect-[5/3] block">
            <img src={IMG.golfDays} alt="" className="absolute inset-0 h-full w-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition" />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/95 to-transparent" />
            <div className="relative h-full flex flex-col justify-end p-8">
              <p className="text-xs uppercase tracking-[0.3em] text-white/70 mb-2">For the corporate crowd</p>
              <h3 className="font-display text-4xl text-white">Golf Days</h3>
              <p className="text-white/80 mt-3 max-w-md">Tailored shotgun starts, branding on the tees, prize-giving on the lawn. We handle the day, you take the credit.</p>
              <BookingDialog triggerLabel="Book now →" defaultBookingType="Golf Day Package" options={["Golf Day Package", "18-Hole Golf Round", "Private Function"]} />
            </div>
          </div>
          <div className="group relative overflow-hidden aspect-[5/3] block">
            <img src={IMG.occasions} alt="" className="absolute inset-0 h-full w-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition" />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/95 to-transparent" />
            <div className="relative h-full flex flex-col justify-end p-8">
              <p className="text-xs uppercase tracking-[0.3em] text-white/70 mb-2">Birthdays, weddings, year-ends</p>
              <h3 className="font-display text-4xl text-white">Special Occasions</h3>
              <p className="text-white/80 mt-3 max-w-md">A relaxed venue with a view of the 9th. Tell us the moment, we'll set the table.</p>
              <BookingDialog triggerLabel="Book now →" defaultBookingType="Private Function" options={["Private Function", "Golf Day Package", "Sunday Special"]} />
            </div>
          </div>
        </div>
      </section>

      <section className="relative">
        <img src={IMG.bar} alt="The bar at Cullinan Golf Club" className="w-full h-[40vh] object-cover" />
      </section>

      <section className="mx-auto max-w-3xl px-6 py-24">
        <p className="text-xs uppercase tracking-[0.3em] text-primary/60 mb-3 text-center">Bar hours</p>
        <h2 className="font-display text-5xl text-primary text-center mb-12">Open. Every. Day.</h2>
        <ul className="divide-y divide-border border-y border-border">
          {HOURS.map(([d,h]) => (
            <li key={d} className="flex items-center justify-between py-5">
              <span className="font-display text-xl text-primary">{d}</span>
              <span className="text-sm tracking-widest text-muted-foreground">{h}</span>
            </li>
          ))}
        </ul>
      </section>

      <Footer />
    </main>
  );
}
