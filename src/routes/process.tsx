import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";

export const Route = createFileRoute("/process")({
  head: () => ({
    meta: [
      { title: "Our Process — Qima Engineering" },
      { name: "description", content: "A clear, structured six-stage process from discovery through delivery." },
      { property: "og:title", content: "Our Process — Qima Engineering" },
      { property: "og:description", content: "How we work, from first conversation to keys in hand." },
    ],
  }),
  component: ProcessPage,
});

const steps = [
  { n: "01", title: "Discovery", text: "Understand your brief, site, budget and aspirations through a structured kick-off." },
  { n: "02", title: "Feasibility", text: "Site analysis, code review, zoning study and preliminary cost framework." },
  { n: "03", title: "Concept Design", text: "Massing, spatial concepts and material palettes — presented for direction." },
  { n: "04", title: "Detailed Design", text: "Coordinated architecture, structure and MEP with BIM-driven documentation." },
  { n: "05", title: "Tender & Procurement", text: "Contractor packages, pre-qualification, evaluation and award support." },
  { n: "06", title: "Construction & Handover", text: "On-site supervision, snagging, commissioning and a clean handover." },
];

function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="Process"
        title="A clear path from brief to building."
        description="Six structured stages, with clear deliverables and decision points so you always know what's next."
      />
      <section className="container-tight py-20 md:py-28">
        <ol className="space-y-6">
          {steps.map((s) => (
            <li key={s.n} className="grid gap-4 rounded-xl border border-border bg-card p-7 shadow-card md:grid-cols-[auto_1fr_2fr] md:items-center md:gap-10">
              <span className="font-display text-3xl font-bold text-accent">{s.n}</span>
              <h3 className="text-xl font-semibold">{s.title}</h3>
              <p className="text-muted-foreground">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
