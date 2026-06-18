import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { BookingDialog } from "@/components/site/BookingDialog";
import { PageHero } from "./about";
import { IMG } from "@/lib/site-images";

export const Route = createFileRoute("/specials")({
  head: () => ({
    meta: [
      { title: "Specials — Cullinan Golf Club" },
      { name: "description", content: "Monday Buddy, Tue–Thu shared-cart rounds and the Sunday 4-Ball. Cullinan Golf Club green-fee specials for affiliated members." },
      { property: "og:image", content: IMG.monday },
    ],
  }),
  component: Specials,
});

const OFFERS = [
  {
    day: "Mon",
    title: "Monday Special",
    price: "R220 pp",
    note: "Sharing a cart",
    desc: "Bring a buddy and share a cart and enjoy 18 holes of golf for R220 each. Only pay for your cart.",
    img: IMG.monday,
    subject: "Weekday Special",
  },
  {
    day: "Tue — Thu",
    title: "Mid-Week Buddy",
    price: "R400 pp",
    note: "Sharing a cart",
    desc: "Bring a buddy, share a cart and enjoy 18 holes of golf for R400 per player. Tuesday through Thursday.",
    img: IMG.senior,
    subject: "Pensioner Weekday Special",
  },
  {
    day: "Sun",
    title: "Sunday Special",
    price: "R1900 / 4-ball",
    note: "Carts included",
    desc: "Experience our unique golf course for only R1900 — that's a four-ball including two carts. Pure Sunday joy.",
    img: IMG.sunday,
    subject: "Sunday Special",
  },
];

function Specials() {
  return (
    <main className="bg-background text-foreground">
      <Header />
      <PageHero kicker="Specials" title="Less spend. More fairway." />

      <section className="mx-auto max-w-7xl px-6 py-24 space-y-24">
        {OFFERS.map((o, i) => (
          <article key={o.title} className={`grid lg:grid-cols-12 gap-10 items-center ${i % 2 ? "lg:[direction:rtl]" : ""}`}>
            <div className="lg:col-span-7 lg:[direction:ltr]">
              <div className="aspect-[16/10] overflow-hidden bg-secondary">
                <img src={o.img} alt={o.title} className="h-full w-full object-cover" />
              </div>
            </div>
            <div className="lg:col-span-5 lg:[direction:ltr]">
              <p className="text-xs uppercase tracking-[0.3em] text-primary/60 mb-3">{o.day}</p>
              <h2 className="font-display text-5xl text-primary leading-[1]">{o.title}</h2>
              <div className="mt-6 flex items-baseline gap-4">
                <p className="font-display text-4xl text-primary">{o.price}</p>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">{o.note}</p>
              </div>
              <p className="mt-6 text-muted-foreground leading-relaxed">{o.desc}</p>
              <p className="mt-4 text-[11px] uppercase tracking-widest text-muted-foreground">Affiliated members</p>
              <BookingDialog triggerLabel="Book Now" defaultBookingType={o.title} options={[o.title, "18-Hole Golf Round", "Golf Day Package", "Private Function"]} />
            </div>
          </article>
        ))}
      </section>

      <section className="bg-primary text-primary-foreground py-20 text-center">
        <p className="font-display text-3xl md:text-5xl italic max-w-3xl mx-auto px-6">"Possibly the best 9-holer in SA — and certainly the most affordable round in Pretoria."</p>
      </section>

      <Footer />
    </main>
  );
}
