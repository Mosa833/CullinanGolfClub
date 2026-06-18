import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { PageHero } from "./about";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?auto=format&fit=crop&w=1400&q=80";

const MEMBERSHIP_FEES = [
  { type: "Junior Member", fee: "R1 450.00", comment: "Ideal for younger golfers" },
  { type: "Student Member", fee: "R2 150.00", comment: "Valid student ID required" },
  { type: "Country Member", fee: "R1 450.00", comment: "For local members outside the club" },
  { type: "Affiliated Member", fee: "R3 000.00", comment: "Great for regular weekend play" },
  { type: "Pensioner Affiliated", fee: "R2 150.00", comment: "For retired members" },
];

const MONTHLY = [
  {
    label: "Debit Order Full Member",
    fee: "R725.00",
    note: "24 free rounds per year",
  },
];

const UNLIMITED = {
  fee: "R12 500.00",
  note: "Unlimited rounds (once-off payment)",
};

const PREPAID = [
  {
    label: "Gents / Ladies",
    values: [
      { rounds: "12 Rounds", fee: "R2 850.00" },
      { rounds: "24 Rounds", fee: "R5 400.00" },
      { rounds: "36 Rounds", fee: "R7 750.00" },
    ],
  },
  {
    label: "Pensioners / Students",
    values: [
      { rounds: "12 Rounds", fee: "R1 900.00" },
      { rounds: "24 Rounds", fee: "R3 650.00" },
      { rounds: "36 Rounds", fee: "R5 300.00" },
    ],
  },
];

const GREEN_FEES = [
  { category: "Members", weekday9: "R160.00", weekday18: "R260.00", weekend9: "R200.00", weekend18: "R330.00" },
  { category: "Pensioner Members", weekday9: "R110.00", weekday18: "R180.00", weekend9: "R160.00", weekend18: "R260.00" },
  { category: "Pensioner Visitors", weekday9: "R190.00", weekday18: "R210.00", weekend9: "R250.00", weekend18: "R270.00" },
  { category: "Affiliated Visitors", weekday9: "R170.00", weekday18: "R290.00", weekend9: "R210.00", weekend18: "R350.00" },
  { category: "Non Members", weekday9: "R220.00", weekday18: "R360.00", weekend9: "R260.00", weekend18: "R440.00" },
  { category: "Juniors Members", weekday9: "R0.00", weekday18: "R0.00", weekend9: "R80.00", weekend18: "R140.00" },
  { category: "Juniors Visitors", weekday9: "R100.00", weekday18: "R170.00", weekend9: "R130.00", weekend18: "R210.00" },
  { category: "Country Members", weekday9: "R170.00", weekday18: "R290.00", weekend9: "R210.00", weekend18: "R350.00" },
  { category: "Student Members", weekday9: "R110.00", weekday18: "R180.00", weekend9: "R160.00", weekend18: "R260.00" },
  { category: "Student Visitors", weekday9: "R130.00", weekday18: "R210.00", weekend9: "R160.00", weekend18: "R270.00" },
];

export const Route = createFileRoute("/membership")({
  head: () => ({
    meta: [
      { title: "Become a Member — Cullinan Golf Club" },
      { name: "description", content: "Explore membership fees, prepaid rounds, green fees, and special offers at Cullinan Golf Club." },
    ],
  }),
  component: Membership,
});

function Membership() {
  return (
    <main className="bg-background text-foreground">
      <Header />
      <PageHero kicker="Membership" title="Become part of the club." image={HERO_IMAGE} />

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-3xl bg-primary p-10 text-primary-foreground">
            <p className="text-xs uppercase tracking-[0.3em] text-white/60">Membership year</p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">1 March 2026 — 28 February 2027</h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/80">
              Pro rata rates apply for members joining during the year. Full affiliation fees remain due, and a range of options is available for juniors, students, pensioners, and visitors.
            </p>
          </div>
          <div className="relative overflow-hidden rounded-3xl min-h-[320px]">
            <img src={HERO_IMAGE} alt="Golfers on the course" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-black/20" />
            <div className="relative flex h-full items-end p-8">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-white/65">Club benefits</p>
                <p className="mt-2 font-display text-3xl text-white">Play more. Enjoy more.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-16">
        <div className="rounded-3xl border border-border bg-card p-8 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-primary/60">Membership fees</p>
              <h3 className="mt-2 font-display text-3xl text-primary">Choose your membership</h3>
            </div>
          </div>
          <div className="mt-6 overflow-hidden rounded-2xl border border-border">
            <table className="w-full text-left text-sm">
              <thead className="bg-muted/50">
                <tr>
                  <th className="px-4 py-3 font-semibold">Membership type</th>
                  <th className="px-4 py-3 font-semibold">Membership fee</th>
                  <th className="px-4 py-3 font-semibold">Comments</th>
                </tr>
              </thead>
              <tbody>
                {MEMBERSHIP_FEES.map((item) => (
                  <tr key={item.type} className="border-t border-border">
                    <td className="px-4 py-3">{item.type}</td>
                    <td className="px-4 py-3 font-medium text-primary">{item.fee}</td>
                    <td className="px-4 py-3 text-muted-foreground">{item.comment}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-16">
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-3xl bg-primary p-8 text-primary-foreground lg:col-span-1">
            <p className="text-xs uppercase tracking-[0.3em] text-white/60">Monthly members</p>
            {MONTHLY.map((item) => (
              <div key={item.label} className="mt-4">
                <p className="font-display text-3xl">{item.label}</p>
                <p className="mt-2 text-4xl font-semibold">{item.fee}</p>
                <p className="mt-3 text-sm text-white/75">{item.note}</p>
              </div>
            ))}
          </div>
          <div className="rounded-3xl border border-border bg-card p-8 lg:col-span-2">
            <p className="text-xs uppercase tracking-[0.3em] text-primary/60">Unlimited member</p>
            <div className="mt-4 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="font-display text-4xl text-primary">{UNLIMITED.fee}</p>
                <p className="mt-2 text-muted-foreground">{UNLIMITED.note}</p>
              </div>
              <span className="rounded-full bg-primary/5 px-4 py-2 text-sm font-medium text-primary">Best for frequent players</span>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-16">
        <div className="rounded-3xl border border-border bg-card p-8">
          <p className="text-xs uppercase tracking-[0.3em] text-primary/60">Prepaid rounds</p>
          <p className="mt-2 text-sm text-muted-foreground">Available for affiliated members as well.</p>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {PREPAID.map((group) => (
              <div key={group.label} className="rounded-2xl bg-muted/40 p-5">
                <p className="font-semibold text-primary">{group.label}</p>
                <div className="mt-4 space-y-3">
                  {group.values.map((row) => (
                    <div key={row.rounds} className="flex items-center justify-between border-b border-border pb-2 last:border-0 last:pb-0">
                      <span>{row.rounds}</span>
                      <span className="font-semibold text-primary">{row.fee}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="rounded-3xl border border-border bg-card p-8">
          <div className="flex items-center justify-between">
            <p className="text-xs uppercase tracking-[0.3em] text-primary/60">Green fees</p>
            <span className="rounded-full bg-primary/5 px-4 py-2 text-xs uppercase tracking-[0.25em] text-primary">Updated pricing</span>
          </div>
          <div className="mt-6 overflow-hidden rounded-2xl border border-border">
            <table className="w-full text-left text-sm">
              <thead className="bg-muted/50">
                <tr>
                  <th className="px-4 py-3 font-semibold">Category</th>
                  <th className="px-4 py-3 font-semibold">Weekday 9</th>
                  <th className="px-4 py-3 font-semibold">Weekday 18</th>
                  <th className="px-4 py-3 font-semibold">Weekend 9</th>
                  <th className="px-4 py-3 font-semibold">Weekend 18</th>
                </tr>
              </thead>
              <tbody>
                {GREEN_FEES.map((row) => (
                  <tr key={row.category} className="border-t border-border">
                    <td className="px-4 py-3">{row.category}</td>
                    <td className="px-4 py-3">{row.weekday9}</td>
                    <td className="px-4 py-3">{row.weekday18}</td>
                    <td className="px-4 py-3">{row.weekend9}</td>
                    <td className="px-4 py-3">{row.weekend18}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">
          <div className="relative overflow-hidden rounded-3xl min-h-[340px]">
            <img src="https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=1200&q=80" alt="Golf cart on the course" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/75 to-black/20" />
            <div className="relative flex h-full items-end p-8 text-white">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-white/65">Golf cart</p>
                <p className="mt-2 font-display text-4xl">R260.00 / R440.00</p>
                <p className="mt-2 text-sm text-white/75">Every day · based on round length</p>
              </div>
            </div>
          </div>
          <div className="rounded-3xl bg-primary p-8 text-primary-foreground">
            <p className="text-xs uppercase tracking-[0.3em] text-white/60">Specials</p>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-white/80">
              <div>
                <p className="font-semibold text-white">Weekday 18 Holes Special</p>
                <p>Affiliated Members Tuesdays & Wednesdays — R900.00</p>
              </div>
              <div>
                <p className="font-semibold text-white">Affiliated Pensioners</p>
                <p>Thursdays · 2 players / 1 cart — R800.00</p>
              </div>
              <div>
                <p className="font-semibold text-white">Sunday 18 Holes Special</p>
                <p>Affiliated Visitors · 4 ball — R1 900.00</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
