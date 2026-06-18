import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { IMG } from "@/lib/site-images";
import historyImage from "../../images/history cullinan.webp";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Cullinan Golf Club" },
      { name: "description", content: "Learn about Cullinan Golf Club, our 9-hole layout, history and the team that keep the fairways alive." },
      { property: "og:title", content: "About Cullinan Golf Club" },
      { property: "og:image", content: IMG.courseMap },
    ],
  }),
  component: About,
});

function About() {
  return (
    <main className="bg-background text-foreground">
      <Header />
      <PageHero kicker="Our story" title="A village club with a national heart." />

      <section className="mx-auto max-w-5xl px-6 py-24 space-y-10 text-lg text-muted-foreground leading-relaxed">
        <p className="font-display text-3xl md:text-4xl text-primary leading-snug">"Possibly the best 9-holer in South Africa." — and we don't say it lightly.</p>
        <p>Tucked into the historic mining town of Cullinan — birthplace of the world's largest rough diamond — our course winds through indigenous bushveld and mature gum trees. Forgiving from the tees, deceptively demanding around the greens.</p>
        <p>Founded as a community club and run with the same neighbourly spirit ever since, Cullinan Golf Club is the kind of place where the starter knows your name, the barman remembers your drink, and the 9th green doubles as the social hub on a Saturday afternoon.</p>
      </section>

      <section className="bg-primary text-primary-foreground py-24">
        <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-3 gap-10">
          {[
            ["9","Holes — play twice for a full round"],
            ["18","Tee positions for a varied second loop"],
            ["07h00","Bar opens. Every day. Yes, Sunday too."],
          ].map(([n,l]) => (
            <div key={l} className="border-l border-white/30 pl-6">
              <p className="font-display text-7xl text-white">{n}</p>
              <p className="text-sm text-white/70 mt-3 max-w-[18ch]">{l}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-28">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="relative overflow-hidden rounded-3xl min-h-[520px]">
            <img src={historyImage} alt="Historic Cullinan golf club scene" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
            <div className="relative flex h-full items-end p-8">
              <span className="rounded-full bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-white/80 backdrop-blur-sm">Since 1905</span>
            </div>
          </div>
          <div className="flex flex-col justify-center rounded-3xl border border-border bg-card p-8 md:p-10">
            <p className="text-xs uppercase tracking-[0.3em] text-primary/60">Steeped in History</p>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>One day in 1905 a group of Premier mine employees got together to form the Premier Mine Golf Club.</p>
              <p>The area chosen would certainly have been the general area of the present day Cullinan Golf Course.</p>
              <p>Mr William McHardy was the first President and Mr A.F. Pack the Captain and the club champ in 1907.</p>
              <p>As early as 1954 it was recorded that the course was the best 9-hole layout in the country and Bradley Type greens were planted.</p>
              <p>In 1969 it was decided that the course needed redesigning and a letter was sent out to Bob Grimsdell and Wilkes, asking them to look at the course. They recommended that the greens and the fairway on 5, 7 & 8 be re-positioned. Much of the course design remains whilst some necessary modifications and aesthetic revamps have been made.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-28 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 bg-white p-6 border border-border">
          <img src={IMG.courseMap} alt="Course layout" className="w-full" />
        </div>
        <div className="lg:col-span-5">
          <p className="text-xs uppercase tracking-[0.3em] text-primary/60 mb-4">Course Layout</p>
          <h2 className="font-display text-5xl text-primary leading-[1]">Every dogleg, every hazard.</h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">A walking-friendly nine with strategic bunkers, two water carries and small, well-protected greens. Bring an extra sleeve.</p>
          <Link to="/specials" className="mt-8 inline-block rounded-full bg-primary text-primary-foreground px-7 py-3 text-xs uppercase tracking-[0.25em]">Plan your round</Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}

export function PageHero({ kicker, title, image = IMG.hero }: { kicker: string; title: string; image?: string }) {
  return (
    <section className="relative h-[70vh] min-h-[480px] bg-primary text-primary-foreground overflow-hidden">
      <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-45" />
      <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
      <div className="relative z-10 mx-auto max-w-7xl px-6 h-full flex flex-col justify-end pb-20">
        <p className="text-xs uppercase tracking-[0.4em] text-white/70 mb-6">{kicker}</p>
        <h1 className="font-display text-[clamp(2.5rem,8vw,7rem)] leading-[0.95] text-white max-w-4xl">{title}</h1>
      </div>
    </section>
  );
}
