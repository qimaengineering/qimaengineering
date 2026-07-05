import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { MapPin } from "lucide-react";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers — Qima Engineering" },
      { name: "description", content: "Open roles at Qima Engineering — join an architecture, engineering and consultancy studio based in Qatar." },
      { property: "og:title", content: "Careers — Qima Engineering" },
      { property: "og:description", content: "Architects, engineers and consultants — come build with us." },
    ],
  }),
  component: CareersPage,
});

const roles = [
  { title: "Senior Architect", location: "Doha, Qatar", type: "Full-time", text: "Lead design teams on residential and commercial projects from concept to construction." },
  { title: "Structural Engineer", location: "Doha, Qatar", type: "Full-time", text: "Design reinforced concrete and steel structures, coordinate with architects and MEP." },
  { title: "MEP Engineer", location: "Doha, Qatar", type: "Full-time", text: "Engineer mechanical, electrical and plumbing systems for medium- and large-scale buildings." },
  { title: "BIM Coordinator", location: "Doha, Qatar", type: "Full-time", text: "Manage Revit models, run clash detection and own model standards across disciplines." },
  { title: "Interior Designer", location: "Doha, Qatar", type: "Full-time", text: "Develop interior concepts, material palettes and FF&E for residential and commercial work." },
  { title: "Internship — Architecture", location: "Doha, Qatar", type: "Internship · 3-6 months", text: "Work alongside senior architects on real projects across the studio." },
];

function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Come build with us."
        description="We're a senior-led studio looking for thoughtful architects, engineers and designers. Below are our currently open roles."
      />
      <section className="container-tight py-20 md:py-28">
        <div className="space-y-4">
          {roles.map((r) => (
            <div key={r.title} className="grid gap-4 rounded-xl border border-border bg-card p-7 shadow-card md:grid-cols-[2fr_1fr_auto] md:items-center">
              <div>
                <h3 className="text-lg font-semibold">{r.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{r.text}</p>
              </div>
              <div className="text-sm text-muted-foreground">
                <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-accent" /> {r.location}</p>
                <p className="mt-1">{r.type}</p>
              </div>
              <Link to="/contact" className="inline-flex rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90">
                Apply
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-border bg-muted/40 p-8 text-center">
          <h2 className="text-2xl font-bold">Don't see your role?</h2>
          <p className="mt-2 text-muted-foreground">Send your portfolio to <a className="text-accent hover:underline" href="mailto:careers@qimaengineering.com">careers@qimaengineering.com</a>.</p>
        </div>
      </section>
    </>
  );
}
