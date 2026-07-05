import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { Building2, Compass, HardHat, Home, Lightbulb, Map, Ruler, ShieldCheck, Sparkles, Box, Leaf, Landmark, PenTool, Layers, FileCheck2, TreePine, Camera, Wrench, Factory } from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Qima Engineering" },
      { name: "description", content: "Architecture, BIM, structural & MEP engineering, master planning, interiors, sustainability, project management and consultancy services." },
      { property: "og:title", content: "Services — Qima Engineering" },
      { property: "og:description", content: "An integrated studio offering architecture, engineering, BIM and consultancy." },
    ],
  }),
  component: ServicesPage,
});

const services = [
  { icon: Building2, title: "Architectural Design", text: "Concept design, schematic design, design development and construction documentation for buildings of every scale." },
  { icon: Home, title: "Residential Architecture", text: "Private villas, apartments and luxury residences tailored to lifestyle, climate and site." },
  { icon: Factory, title: "Commercial & Mixed-Use", text: "Offices, retail, hospitality and mixed-use developments designed for performance and brand." },
  { icon: Landmark, title: "Heritage & Adaptive Reuse", text: "Conservation, restoration and adaptive reuse of heritage buildings with respect for context." },
  { icon: Ruler, title: "Structural Engineering", text: "Reinforced concrete, steel and hybrid structures designed to local codes and seismic requirements." },
  { icon: Sparkles, title: "MEP Engineering", text: "Mechanical, electrical and plumbing systems engineered for performance, comfort and efficiency." },
  { icon: Box, title: "BIM Services (Revit)", text: "End-to-end BIM authoring, LOD 100–500 modeling, clash detection and 4D/5D coordination across disciplines." },
  { icon: Layers, title: "BIM Coordination & Clash Detection", text: "Navisworks-based federated models, clash resolution workflows and BEP (BIM Execution Plan) authoring." },
  { icon: Compass, title: "Urban & Master Planning", text: "Mixed-use developments, urban infill and site planning grounded in feasibility analysis." },
  { icon: TreePine, title: "Landscape Architecture", text: "Site landscaping, hardscape, softscape and outdoor experience design for arid and coastal climates." },
  { icon: Lightbulb, title: "Interior Design", text: "Concept-to-FF&E interiors that complete the architectural narrative." },
  { icon: PenTool, title: "3D Visualization & Renders", text: "Photo-real stills, animated walkthroughs and VR experiences using Lumion, V-Ray and Unreal Engine." },
  { icon: Leaf, title: "Sustainability & GSAS / LEED", text: "GSAS, LEED and Estidama consulting, energy modeling and passive design strategy." },
  { icon: HardHat, title: "Project & Construction Management", text: "Tendering, contractor coordination, cost control and site supervision through to handover." },
  { icon: FileCheck2, title: "Code Review & Authority Approvals", text: "Qatar Civil Defence, MME, Ashghal and Kahramaa submissions, NOCs and full approval management." },
  { icon: Wrench, title: "Quantity Surveying & BOQ", text: "Take-offs, BOQs, cost estimation, value engineering and tender documentation." },
  { icon: Camera, title: "Site Surveys & As-Built Drawings", text: "Topographic surveys, laser scanning and accurate as-built documentation of existing facilities." },
  { icon: ShieldCheck, title: "Consultancy & Feasibility", text: "Feasibility studies, due diligence, highest-and-best-use analysis and project advisory." },
  { icon: Map, title: "GIS & Site Analysis", text: "Geospatial analysis, solar studies, wind and shadow analysis to inform smarter design decisions." },
];

function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="One studio. Every stage of the project."
        description="From early-stage feasibility through to final handover, we cover every discipline you need to take a project from idea to opening day."
      />
      <section className="container-tight py-20 md:py-28">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className="rounded-xl border border-border bg-card p-7 shadow-card transition hover:-translate-y-1 hover:border-accent/40">
              <div className="grid h-11 w-11 place-items-center rounded-lg bg-gradient-accent text-accent-foreground">
                <s.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 rounded-2xl bg-gradient-hero p-10 text-primary-foreground md:p-14">
          <h2 className="text-2xl font-bold md:text-3xl">Not sure where to start?</h2>
          <p className="mt-3 max-w-2xl text-primary-foreground/80">
            Book a complimentary 30-minute consultation. We'll review your goals, site and timeline
            and recommend the right scope of services.
          </p>
          <Link to="/contact" hash="demo" className="mt-6 inline-flex rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition hover:opacity-90">
            Request a Demo
          </Link>
        </div>
      </section>
    </>
  );
}
