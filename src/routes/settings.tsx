import { createFileRoute } from "@tanstack/react-router";
import { useSettings, type Palette, type Typography, type Layout, type Mode } from "@/lib/settings";
import { PageHero } from "@/components/PageHero";
import { Check, Moon, Sun, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Appearance Settings — Qima Engineering" },
      { name: "description", content: "Customize the color palette, typography, layout width, and theme of the Qima Engineering website." },
    ],
  }),
  component: SettingsPage,
});

const palettes: { id: Palette; label: string; swatches: string[] }[] = [
  { id: "ocean", label: "Ocean Deep", swatches: ["#0c2340", "#1a4a6e", "#2d8a9e", "#5cbdb9"] },
  { id: "emerald", label: "Emerald Prestige", swatches: ["#064e3b", "#0d7a5f", "#c9a84c", "#f5f0e0"] },
  { id: "noir", label: "Noir & Gold", swatches: ["#0d0d0d", "#1a1a1a", "#c9a84c", "#f0d78c"] },
  { id: "navy", label: "Navy Trust", swatches: ["#0f1b3d", "#1e3a5f", "#3b6fa0", "#e8edf3"] },
];

const typographies: { id: Typography; label: string; sample: string; fontPair: string }[] = [
  { id: "corporate", label: "Corporate Confident", sample: "Sora + Manrope", fontPair: "'Sora', sans-serif" },
  { id: "architectural", label: "Architectural Modern", sample: "Urbanist + Epilogue", fontPair: "'Urbanist', sans-serif" },
  { id: "editorial", label: "Editorial Luxury", sample: "Instrument Serif + Work Sans", fontPair: "'Instrument Serif', serif" },
  { id: "classic", label: "Timeless Classic", sample: "Cormorant + Karla", fontPair: "'Cormorant Garamond', serif" },
];

const layouts: { id: Layout; label: string; description: string }[] = [
  { id: "compact", label: "Compact", description: "Narrower content (1024px max) — focused reading." },
  { id: "comfortable", label: "Comfortable", description: "Balanced width (1152px max) — recommended." },
  { id: "wide", label: "Wide", description: "Expansive layout (1344px max) — more breathing room." },
];

function SettingsPage() {
  const { settings, update, reset } = useSettings();

  return (
    <div>
      <PageHero
        eyebrow="Settings"
        title="Appearance"
        description="Personalize how the website looks. Your preferences are saved on this device."
      />
      <section className="container-tight py-16 space-y-14">
        {/* Mode */}
        <Group title="Theme mode" description="Switch between light and dark.">
          <div className="grid grid-cols-2 gap-4 max-w-md">
            {(["light", "dark"] as Mode[]).map((m) => (
              <button
                key={m}
                onClick={() => update("mode", m)}
                className={cn(
                  "flex items-center justify-center gap-2 rounded-xl border-2 p-4 text-sm font-medium transition",
                  settings.mode === m ? "border-accent bg-accent/10" : "border-border hover:border-accent/50",
                )}
              >
                {m === "light" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                <span className="capitalize">{m}</span>
                {settings.mode === m && <Check className="h-4 w-4 text-accent" />}
              </button>
            ))}
          </div>
        </Group>

        {/* Palette */}
        <Group title="Color palette" description="Choose the primary brand color system.">
          <div className="grid gap-4 sm:grid-cols-2">
            {palettes.map((p) => (
              <button
                key={p.id}
                onClick={() => update("palette", p.id)}
                className={cn(
                  "group rounded-xl border-2 p-5 text-left transition",
                  settings.palette === p.id ? "border-accent shadow-card" : "border-border hover:border-accent/50",
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="font-display font-semibold">{p.label}</span>
                  {settings.palette === p.id && <Check className="h-4 w-4 text-accent" />}
                </div>
                <div className="mt-4 flex gap-2">
                  {p.swatches.map((c) => (
                    <span key={c} className="h-10 flex-1 rounded-md ring-1 ring-border" style={{ backgroundColor: c }} />
                  ))}
                </div>
              </button>
            ))}
          </div>
        </Group>

        {/* Typography */}
        <Group title="Typography" description="Pair of heading and body fonts used across the site.">
          <div className="grid gap-4 sm:grid-cols-2">
            {typographies.map((t) => (
              <button
                key={t.id}
                onClick={() => update("typography", t.id)}
                className={cn(
                  "rounded-xl border-2 p-5 text-left transition",
                  settings.typography === t.id ? "border-accent shadow-card" : "border-border hover:border-accent/50",
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-wider text-muted-foreground">{t.label}</span>
                  {settings.typography === t.id && <Check className="h-4 w-4 text-accent" />}
                </div>
                <p className="mt-2 text-2xl" style={{ fontFamily: t.fontPair }}>{t.sample}</p>
                <p className="mt-1 text-sm text-muted-foreground">The quick brown fox jumps over the lazy dog.</p>
              </button>
            ))}
          </div>
        </Group>

        {/* Layout */}
        <Group title="Layout width" description="Control the maximum content width across all pages.">
          <div className="grid gap-4 sm:grid-cols-3">
            {layouts.map((l) => (
              <button
                key={l.id}
                onClick={() => update("layout", l.id)}
                className={cn(
                  "rounded-xl border-2 p-5 text-left transition",
                  settings.layout === l.id ? "border-accent shadow-card" : "border-border hover:border-accent/50",
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="font-display font-semibold">{l.label}</span>
                  {settings.layout === l.id && <Check className="h-4 w-4 text-accent" />}
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{l.description}</p>
                <div className="mt-4 h-2 rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-accent"
                    style={{ width: l.id === "compact" ? "55%" : l.id === "comfortable" ? "75%" : "95%" }}
                  />
                </div>
              </button>
            ))}
          </div>
        </Group>

        <div className="border-t border-border pt-8">
          <button
            onClick={reset}
            className="inline-flex items-center gap-2 rounded-md border border-input px-4 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition"
          >
            <RotateCcw className="h-4 w-4" /> Reset to defaults
          </button>
        </div>
      </section>
    </div>
  );
}

function Group({ title, description, children }: { title: string; description: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-display text-2xl font-semibold">{title}</h2>
      <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      <div className="mt-6">{children}</div>
    </div>
  );
}
