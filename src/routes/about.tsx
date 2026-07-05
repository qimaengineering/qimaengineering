import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import aboutImg from "@/assets/about.jpg";
import { Award, Globe2, Leaf, Users } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Qima Engineering" },
      { name: "description", content: "Qima Engineering is an architecture, engineering and consultancy practice founded on years of Gulf-region delivery." },
      { property: "og:title", content: "About Qima Engineering" },
      { property: "og:description", content: "Our story, values and approach." },
    ],
  }),
  component: AboutPage,
});

const values = [
  { icon: Award, title: "Craft", text: "Detail-obsessed architecture and engineering, drawn and delivered with care." },
  { icon: Leaf, title: "Sustainability", text: "Designs tuned for the climate, with passive strategies and efficient systems." },
  { icon: Users, title: "Partnership", text: "Clients are co-authors. Open process, honest advice, long relationships." },
  { icon: Globe2, title: "Context", text: "Designs that respect local culture, climate and material traditions." },
];

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="A studio built on craft, climate and context."
        description="Founded by a Qatar-based architect with over a decade of regional experience, Qima Engineering is now a full-service practice delivering architecture, engineering and consultancy."
      />
      <section className="container-tight grid gap-12 py-20 md:grid-cols-2 md:py-28">
        <img src={aboutImg} alt="Architect working on plans" loading="lazy" width={1280} height={960} className="rounded-2xl object-cover shadow-card" />
        <div>
          <h2 className="text-3xl font-bold md:text-4xl">Our story</h2>
          <p className="mt-4 text-muted-foreground">
            After more than a decade designing and delivering landmark projects across Qatar — from
            residential villas to commercial towers and cultural venues — our founder established
            Qima Engineering to offer an integrated, owner-led service.
          </p>
          <p className="mt-4 text-muted-foreground">
            We pair regional intelligence with international standards. Every project is led by a
            senior architect or engineer who is accountable from the first sketch to the final
            handover.
          </p>
          <p className="mt-4 text-muted-foreground">
            Today we work with private clients, developers and institutions across the Gulf and
            beyond — building spaces that feel inevitable, perform beautifully, and age with grace.
          </p>
        </div>
      </section>

      <section className="bg-muted/40 py-20 md:py-28">
        <div className="container-tight">
          <h2 className="text-3xl font-bold md:text-4xl">What we believe</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="rounded-xl border border-border bg-card p-6 shadow-card">
                <div className="grid h-10 w-10 place-items-center rounded-md bg-gradient-accent text-accent-foreground">
                  <v.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-semibold">{v.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
