import { createFileRoute } from "@tanstack/react-router";
import { Facebook, Instagram } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { PageHero } from "./about";
import { IMG } from "@/lib/site-images";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Cullinan Golf Club" },
      { name: "description", content: "Cullinan Golf Club, 1 Main Street, Cullinan, Pretoria. Tel 012 734 0090. Email cullinangolfclub@worldonline.co.za." },
      { property: "og:image", content: IMG.hero },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <main className="bg-background text-foreground">
      <Header />
      <PageHero kicker="Let's talk" title="Come play with us." />

      <section className="mx-auto max-w-7xl px-6 py-24 grid lg:grid-cols-2 gap-16">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-primary/60 mb-4">Cullinan Golf Club</p>
          <h2 className="font-display text-4xl text-primary leading-[1.1]">1 Main Street, Cullinan<br />Pretoria, South Africa, 1000</h2>

          <dl className="mt-10 divide-y divide-border border-y border-border">
            {[
              ["Tel", "012 734 0090"],
              ["Director", "Johan van den Berg — 079 891 7779"],
              ["Email", "cullinangolfclub@worldonline.co.za"],
              ["Hours", "Daily 07h00 – 19h00"],
            ].map(([k,v]) => (
              <div key={k} className="grid grid-cols-3 py-5 gap-4">
                <dt className="text-xs uppercase tracking-widest text-muted-foreground">{k}</dt>
                <dd className="col-span-2 text-primary break-words">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex gap-3">
            <a href="https://www.facebook.com/possiblythebest9holerinSA/" target="_blank" rel="noreferrer" aria-label="Facebook" className="h-11 w-11 grid place-items-center rounded-full border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition">
              <Facebook className="h-5 w-5" />
            </a>
            <a href="https://www.instagram.com/cullinangolfclub2016/" target="_blank" rel="noreferrer" aria-label="Instagram" className="h-11 w-11 grid place-items-center rounded-full border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition">
              <Instagram className="h-5 w-5" />
            </a>
          </div>
        </div>

        <form
          onSubmit={(e) => { e.preventDefault(); alert("Your details were sent successfully!"); }}
          className="bg-primary text-primary-foreground p-8 md:p-10 space-y-5"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-white/60">Send a message</p>
          <Field label="Name *"><input required className="w-full bg-transparent border-b border-white/30 py-3 focus:outline-none focus:border-white" /></Field>
          <Field label="Email *"><input required type="email" className="w-full bg-transparent border-b border-white/30 py-3 focus:outline-none focus:border-white" /></Field>
          <Field label="Phone No. *"><input required className="w-full bg-transparent border-b border-white/30 py-3 focus:outline-none focus:border-white" /></Field>
          <Field label="Subject"><input className="w-full bg-transparent border-b border-white/30 py-3 focus:outline-none focus:border-white" /></Field>
          <Field label="Message"><textarea rows={4} className="w-full bg-transparent border-b border-white/30 py-3 focus:outline-none focus:border-white resize-none" /></Field>
          <button type="submit" className="mt-4 rounded-full bg-white text-primary px-8 py-3 text-xs uppercase tracking-[0.25em] font-medium hover:bg-white/90 transition">Send</button>
        </form>
      </section>

      <section className="relative h-[50vh]">
        <iframe
          title="Cullinan Golf Club map"
          className="w-full h-full border-0 grayscale"
          src="https://www.google.com/maps?q=Cullinan%20Golf%20Club%2C%20Cullinan%2C%20South%20Africa&output=embed"
          loading="lazy"
        />
      </section>

      <Footer />
    </main>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-[11px] uppercase tracking-widest text-white/60">{label}</span>
      {children}
    </label>
  );
}
