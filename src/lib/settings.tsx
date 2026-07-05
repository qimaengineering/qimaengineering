import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Palette = "ocean" | "emerald" | "noir" | "navy";
export type Typography = "corporate" | "editorial" | "architectural" | "classic";
export type Layout = "comfortable" | "compact" | "wide";
export type Mode = "light" | "dark";

export interface Settings {
  palette: Palette;
  typography: Typography;
  layout: Layout;
  mode: Mode;
}

const DEFAULTS: Settings = {
  palette: "ocean",
  typography: "corporate",
  layout: "comfortable",
  mode: "light",
};

const STORAGE_KEY = "qima-settings";

interface Ctx {
  settings: Settings;
  update: <K extends keyof Settings>(key: K, value: Settings[K]) => void;
  reset: () => void;
}

const SettingsContext = createContext<Ctx | null>(null);

function applyToDocument(s: Settings) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.dataset.palette = s.palette;
  root.dataset.typography = s.typography;
  root.dataset.layout = s.layout;
  root.classList.toggle("dark", s.mode === "dark");
}

export function SettingsProvider({ children }: { children: ReactNode }) {
  // Load from localStorage synchronously to avoid flash of defaults
  const getInitialSettings = (): Settings => {
    if (typeof window === "undefined") return DEFAULTS;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const merged = { ...DEFAULTS, ...parsed } as Settings;
        applyToDocument(merged);
        return merged;
      }
    } catch {}
    applyToDocument(DEFAULTS);
    return DEFAULTS;
  };

  const [settings, setSettings] = useState<Settings>(getInitialSettings);

  useEffect(() => {
    applyToDocument(settings);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch (e) {
      console.error("Failed to save settings to localStorage:", e);
    }
  }, [settings]);

  const update: Ctx["update"] = (key, value) =>
    setSettings((prev) => ({ ...prev, [key]: value }));
  const reset = () => setSettings(DEFAULTS);

  return (
    <SettingsContext.Provider value={{ settings, update, reset }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error("useSettings must be used within SettingsProvider");
  return ctx;
}
