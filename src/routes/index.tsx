import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Building2, Compass, HardHat, Lightbulb, Ruler, ShieldCheck } from "lucide-react";
import hero from "@/assets/hero.jpg";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";
import project4 from "@/assets/project-4.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Qima Engineering — Architecture & Consultancy in Qatar" },
      { name: "description", content: "Architecture, engineering and consultancy by Qima Engineering. Decades of Gulf-region experience, delivered for residential, commercial and cultural projects." },
      { property: "og:title", content: "Qima Engineering — Architecture & Consultancy" },
      { property: "og:description", content: "Crafted spaces, precise engineering, sustainable thinking." },
    ],
  }),
  component: Home,
});

const services = [
  { icon: Building2, title: "Architectural Design", text: "Concept to construction documents for residential, commercial and cultural buildings." },
  { icon: Ruler, title: "Engineering", text: "Structural, MEP and civil engineering coordinated under one roof." },
  { icon: Compass, title: "Master Planning", text: "Mixed-use master planning, site analysis and urban strategy." },
  { icon: Lightbulb, title: "Interior Design", text: "Bespoke interiors aligned with the architectural vision and brand." },
  { icon: HardHat, title: "Project Management", text: "Tendering, cost control, supervision and delivery on time and budget." },
  { icon: ShieldCheck, title: "Consultancy", text: "Feasibility, code compliance, sustainability and value engineering." },
];

const projects = [
  { img: project1, title: "Marble Hall Lobby", tag: "Commercial · Doha" },
  { img: project2, title: "Desert Edge Villa", tag: "Residential · Al Khor" },
  { img: project3, title: "Azure Office Tower", tag: "Commercial · Lusail" },
  { img: project4, title: "Pearl Cultural Pavilion", tag: "Cultural · Pearl-Qatar" },
];

function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-primary text-primary-foreground">
        <img
          src={hero}
          alt="Architectural skyscraper at blue hour"
          width={1920}
          height={1280}
          className="absolute inset-0 -z-10 h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary via-primary/80 to-transparent" />
        <div className="container-tight py-24 md:py-36">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.25em] text-accent-soft">
            Architecture · Engineering · Consultancy
          </p>
          <h1 className="mt-5 max-w-4xl text-balance text-4xl font-bold leading-[1.05] md:text-7xl">
            Designing the next generation of spaces in Qatar and beyond.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-primary-foreground/80">
            Qima Engineering is an integrated architecture and engineering practice
            crafting precise, sustainable buildings — from intimate villas to
            landmark cultural projects.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/contact" hash="demo" className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground shadow-elegant transition hover:opacity-90">
              Request a Demo <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/projects" className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/30 px-6 py-3 text-sm font-semibold transition hover:bg-primary-foreground/10">
              View Our Work
            </Link>
          </div>

          <dl className="mt-16 grid max-w-3xl grid-cols-2 gap-8 border-t border-primary-foreground/15 pt-10 md:grid-cols-4">
            {[
              ["15+", "Years in Qatar"],
              ["120+", "Projects delivered"],
              ["40+", "Engineers & architects"],
              ["98%", "On-time delivery"],
            ].map(([n, l]) => (
              <div key={l}>
                <dt className="font-display text-3xl font-bold text-accent-soft md:text-4xl">{n}</dt>
                <dd className="mt-1 text-sm text-primary-foreground/70">{l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Services */}
      <section className="container-tight py-20 md:py-28">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-accent">What we do</p>
            <h2 className="mt-3 text-3xl font-bold md:text-5xl">A full studio under one roof</h2>
          </div>
          <Link to="/services" className="text-sm font-semibold text-accent hover:underline">All services →</Link>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className="group rounded-xl border border-border bg-card p-7 shadow-card transition hover:-translate-y-1 hover:border-accent/40">
              <div className="grid h-11 w-11 place-items-center rounded-lg bg-gradient-accent text-accent-foreground">
                <s.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="bg-muted/40 py-20 md:py-28">
        <div className="container-tight">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-accent">Selected work</p>
              <h2 className="mt-3 text-3xl font-bold md:text-5xl">Projects that speak for us</h2>
            </div>
            <Link to="/projects" className="text-sm font-semibold text-accent hover:underline">See all projects →</Link>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {projects.map((p) => (
              <div key={p.title} className="group overflow-hidden rounded-2xl bg-card shadow-card">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={p.img} alt={p.title} loading="lazy" width={1280} height={960} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                </div>
                <div className="flex items-center justify-between p-6">
                  <div>
                    <h3 className="font-display text-lg font-semibold">{p.title}</h3>
                    <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{p.tag}</p>
                  </div>
                  <ArrowRight className="h-5 w-5 text-accent" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-tight py-20 md:py-28">
        <div className="overflow-hidden rounded-3xl bg-gradient-hero p-10 text-primary-foreground shadow-elegant md:p-16">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div>
              <h2 className="text-balance text-3xl font-bold md:text-4xl">Have a project in mind? Let's draw the first line together.</h2>
              <p className="mt-4 text-primary-foreground/75">
                Tell us about your site, brief and timeline. We'll respond within one business day with next steps and a tailored consultation.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <Link to="/contact" hash="demo" className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition hover:opacity-90">
                Request a Demo <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/30 px-6 py-3 text-sm font-semibold transition hover:bg-primary-foreground/10">
                Contact us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
