import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";
import project4 from "@/assets/project-4.jpg";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Qima Engineering" },
      { name: "description", content: "Selected projects by Qima Engineering across residential, commercial and cultural sectors." },
      { property: "og:title", content: "Projects — Qima Engineering" },
      { property: "og:description", content: "A portfolio of crafted buildings across Qatar and the Gulf." },
    ],
  }),
  component: ProjectsPage,
});

const projects = [
  { img: project1, title: "Marble Hall Lobby", tag: "Commercial · Doha", year: "2024", text: "Grand lobby renovation for a Class-A office tower, combining local marble craft with modern detail." },
  { img: project2, title: "Desert Edge Villa", tag: "Residential · Al Khor", year: "2023", text: "A private family residence set into the dunes, organized around a courtyard pool and majlis." },
  { img: project3, title: "Azure Office Tower", tag: "Commercial · Lusail", year: "2023", text: "22-storey HQ tower with a unitised facade tuned to the Gulf solar path." },
  { img: project4, title: "Pearl Cultural Pavilion", tag: "Cultural · Pearl-Qatar", year: "2022", text: "Waterfront pavilion designed for exhibitions and public gatherings." },
];

function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Selected projects"
        title="Built work across the Gulf."
        description="A sample of recent projects spanning residential, commercial, hospitality and cultural sectors."
      />
      <section className="container-tight py-20 md:py-28">
        <div className="space-y-16">
          {projects.map((p, i) => (
            <article key={p.title} className={`grid gap-8 md:grid-cols-2 md:items-center ${i % 2 ? "md:[&>div:first-child]:order-2" : ""}`}>
              <div className="overflow-hidden rounded-2xl shadow-card">
                <img src={p.img} alt={p.title} loading="lazy" width={1280} height={960} className="h-full w-full object-cover" />
              </div>
              <div>
                <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-accent">{p.tag} · {p.year}</p>
                <h2 className="mt-3 text-3xl font-bold md:text-4xl">{p.title}</h2>
                <p className="mt-4 text-muted-foreground">{p.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
