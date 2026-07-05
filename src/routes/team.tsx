import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "Team — Qima Engineering" },
      { name: "description", content: "Meet the architects, engineers and consultants behind Qima Engineering." },
      { property: "og:title", content: "Team — Qima Engineering" },
      { property: "og:description", content: "The people delivering our work." },
    ],
  }),
  component: TeamPage,
});

const team = [
  { name: "Founder & Principal Architect", role: "Lead Architect · 12+ yrs in Qatar", bio: "Founder of Qima Engineering. Led delivery on landmark residential and commercial projects across the Gulf." },
  { name: "Head of Engineering", role: "Structural Engineer · PE", bio: "Specialises in reinforced concrete and steel structures for towers and large-span buildings." },
  { name: "MEP Director", role: "Mechanical & Electrical", bio: "Designs efficient, climate-tuned MEP systems for hot-arid environments." },
  { name: "Design Director", role: "Interiors & FF&E", bio: "Leads interiors with a focus on craft, materiality and atmosphere." },
  { name: "Project Director", role: "Delivery & PMC", bio: "Coordinates contractors and on-site delivery from tender through handover." },
  { name: "Sustainability Lead", role: "GSAS · LEED AP", bio: "Drives sustainability strategy, energy modelling and certification pathways." },
];

function initials(name: string) {
  return name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
}

function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow="Team"
        title="Senior-led, owner-accountable."
        description="Every project at Qima Engineering is led by a senior architect or engineer who stays with you from the first sketch to the final handover."
      />
      <section className="container-tight py-20 md:py-28">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((m) => (
            <div key={m.name} className="rounded-2xl border border-border bg-card p-7 shadow-card">
              <div className="grid h-16 w-16 place-items-center rounded-full bg-gradient-accent font-display text-xl font-bold text-accent-foreground">
                {initials(m.name)}
              </div>
              <h3 className="mt-5 text-lg font-semibold">{m.name}</h3>
              <p className="mt-1 text-xs uppercase tracking-wider text-accent">{m.role}</p>
              <p className="mt-3 text-sm text-muted-foreground">{m.bio}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
