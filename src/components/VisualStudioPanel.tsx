"use client";

import { useEffect, useState } from "react";
import { Check, Copy, Palette, RotateCcw, SlidersHorizontal, X } from "lucide-react";

export interface VisualStudioConfig {
  bgCanvas: string;
  bgSurface: string;
  inkPrimary: string;
  accentPrimary: string;
  accentSecondary: string;
  cardRadius: number;
  contentMaxWidth: number;
  modelWidth: number;
  modelHeight: number;
  modelRight: number;
  modelTopPercent: number;
}

export const DEFAULT_VISUAL_CONFIG: VisualStudioConfig = {
  bgCanvas: "",
  bgSurface: "",
  inkPrimary: "",
  accentPrimary: "",
  accentSecondary: "",
  cardRadius: 16,
  contentMaxWidth: 1152,
  modelWidth: 360,
  modelHeight: 400,
  modelRight: 20,
  modelTopPercent: 50,
};

const PRESETS: { name: string; values: Partial<VisualStudioConfig> }[] = [
  {
    name: "Padrão (Tema Auto)",
    values: {
      bgCanvas: "",
      bgSurface: "",
      inkPrimary: "",
      accentPrimary: "",
      accentSecondary: "",
    },
  },
  {
    name: "Studio Dark",
    values: {
      bgCanvas: "#0e1016",
      bgSurface: "#161923",
      inkPrimary: "#f3f4f6",
      accentPrimary: "#60a5fa",
      accentSecondary: "#fb7a5d",
    },
  },
  {
    name: "Sertão Quente",
    values: {
      bgCanvas: "#f6efe4",
      bgSurface: "#fffaf2",
      inkPrimary: "#231914",
      accentPrimary: "#c2410c",
      accentSecondary: "#d97706",
    },
  },
  {
    name: "Cyber Violet",
    values: {
      bgCanvas: "#09090f",
      bgSurface: "#131320",
      inkPrimary: "#f8fafc",
      accentPrimary: "#8b5cf6",
      accentSecondary: "#06b6d4",
    },
  },
  {
    name: "Minimal Mono",
    values: {
      bgCanvas: "#ffffff",
      bgSurface: "#f4f4f5",
      inkPrimary: "#09090b",
      accentPrimary: "#18181b",
      accentSecondary: "#e85d3f",
    },
  },
];

const STORAGE_KEY = "dl_visual_studio_v1";

interface VisualStudioPanelProps {
  config: VisualStudioConfig;
  onChange: (next: VisualStudioConfig) => void;
}

export function VisualStudioPanel({
  config,
  onChange,
}: VisualStudioPanelProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  // Load saved visual tweaks from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<VisualStudioConfig>;
        onChange({ ...DEFAULT_VISUAL_CONFIG, ...parsed });
      }
    } catch {
      // Ignore storage errors
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Apply CSS custom properties live to :root
  useEffect(() => {
    const root = document.documentElement;

    const setOrClear = (prop: string, val: string) => {
      if (val) {
        root.style.setProperty(prop, val);
      } else {
        root.style.removeProperty(prop);
      }
    };

    setOrClear("--bg-canvas", config.bgCanvas);
    setOrClear("--bg-surface", config.bgSurface);
    setOrClear("--ink-primary", config.inkPrimary);
    setOrClear("--accent-cobalt", config.accentPrimary);
    setOrClear("--accent-terracotta", config.accentSecondary);
    root.style.setProperty("--studio-card-radius", `${config.cardRadius}px`);

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Ignore
    }
  }, [config]);

  const update = <K extends keyof VisualStudioConfig>(
    key: K,
    value: VisualStudioConfig[K]
  ) => {
    onChange({ ...config, [key]: value });
  };

  const handleReset = () => {
    onChange(DEFAULT_VISUAL_CONFIG);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(config, null, 2));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore
    }
  };

  return (
    <div className="fixed bottom-4 left-4 z-40">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs font-semibold text-[var(--ink-primary)] shadow-lg backdrop-blur-md transition-transform hover:scale-[1.03] cursor-pointer"
        >
          <SlidersHorizontal className="h-3.5 w-3.5 text-[var(--accent-cobalt)]" />
          <span>Editor Visual</span>
        </button>
      ) : (
        <aside
          aria-label="Editor Visual ao Vivo"
          className="flex max-h-[82vh] w-[310px] flex-col overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-2xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-4 py-3">
            <div className="flex items-center gap-2">
              <Palette className="h-4 w-4 text-[var(--accent-cobalt)]" />
              <span className="font-display text-sm font-bold">
                Editor Visual
              </span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fechar editor visual"
              className="rounded-lg p-1 text-[var(--ink-secondary)] hover:bg-[var(--bg-muted)] hover:text-[var(--ink-primary)] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Scrollable controls */}
          <div className="space-y-5 overflow-y-auto p-4 text-xs">
            {/* Presets */}
            <div className="space-y-2">
              <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[var(--ink-secondary)]">
                Paletas Prontas
              </p>
              <div className="flex flex-wrap gap-1.5">
                {PRESETS.map((preset) => (
                  <button
                    key={preset.name}
                    type="button"
                    onClick={() => onChange({ ...config, ...preset.values })}
                    className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-2.5 py-1 text-[11px] font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-cobalt)] cursor-pointer"
                  >
                    {preset.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Pickers */}
            <div className="space-y-2.5">
              <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[var(--ink-secondary)]">
                Cores
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                <label className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-2.5 py-1.5">
                  <span>Fundo</span>
                  <input
                    type="color"
                    value={config.bgCanvas || "#f5f4f0"}
                    onChange={(e) => update("bgCanvas", e.target.value)}
                    className="h-5 w-7 cursor-pointer rounded border-0 bg-transparent"
                  />
                </label>
                <label className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-2.5 py-1.5">
                  <span>Cards</span>
                  <input
                    type="color"
                    value={config.bgSurface || "#ffffff"}
                    onChange={(e) => update("bgSurface", e.target.value)}
                    className="h-5 w-7 cursor-pointer rounded border-0 bg-transparent"
                  />
                </label>
                <label className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-2.5 py-1.5">
                  <span>Texto</span>
                  <input
                    type="color"
                    value={config.inkPrimary || "#111318"}
                    onChange={(e) => update("inkPrimary", e.target.value)}
                    className="h-5 w-7 cursor-pointer rounded border-0 bg-transparent"
                  />
                </label>
                <label className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-2.5 py-1.5">
                  <span>Destaque 1</span>
                  <input
                    type="color"
                    value={config.accentPrimary || "#2563eb"}
                    onChange={(e) => update("accentPrimary", e.target.value)}
                    className="h-5 w-7 cursor-pointer rounded border-0 bg-transparent"
                  />
                </label>
                <label className="col-span-2 flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-2.5 py-1.5">
                  <span>Destaque 2 (Hero / Badges)</span>
                  <input
                    type="color"
                    value={config.accentSecondary || "#e85d3f"}
                    onChange={(e) => update("accentSecondary", e.target.value)}
                    className="h-5 w-7 cursor-pointer rounded border-0 bg-transparent"
                  />
                </label>
              </div>
            </div>

            {/* 3D Character Position & Size */}
            <div className="space-y-2.5">
              <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[var(--ink-secondary)]">
                Personagem 3D (Desktop)
              </p>

              <label className="block space-y-1">
                <div className="flex justify-between">
                  <span>Tamanho 3D</span>
                  <span className="font-mono-tech text-[var(--ink-secondary)]">
                    {config.modelWidth}px
                  </span>
                </div>
                <input
                  type="range"
                  min={220}
                  max={520}
                  step={10}
                  value={config.modelWidth}
                  onChange={(e) => {
                    const w = Number(e.target.value);
                    onChange({
                      ...config,
                      modelWidth: w,
                      modelHeight: Math.round(w * 1.12),
                    });
                  }}
                  className="w-full cursor-pointer"
                />
              </label>

              <label className="block space-y-1">
                <div className="flex justify-between">
                  <span>Posição Vertical</span>
                  <span className="font-mono-tech text-[var(--ink-secondary)]">
                    {config.modelTopPercent}%
                  </span>
                </div>
                <input
                  type="range"
                  min={20}
                  max={82}
                  value={config.modelTopPercent}
                  onChange={(e) =>
                    update("modelTopPercent", Number(e.target.value))
                  }
                  className="w-full cursor-pointer"
                />
              </label>

              <label className="block space-y-1">
                <div className="flex justify-between">
                  <span>Distância da Direita</span>
                  <span className="font-mono-tech text-[var(--ink-secondary)]">
                    {config.modelRight}px
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={140}
                  step={4}
                  value={config.modelRight}
                  onChange={(e) => update("modelRight", Number(e.target.value))}
                  className="w-full cursor-pointer"
                />
              </label>
            </div>

            {/* Layout Sliders */}
            <div className="space-y-2.5">
              <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[var(--ink-secondary)]">
                Layout & Cards
              </p>

              <label className="block space-y-1">
                <div className="flex justify-between">
                  <span>Arredondamento dos Cards</span>
                  <span className="font-mono-tech text-[var(--ink-secondary)]">
                    {config.cardRadius}px
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={32}
                  step={2}
                  value={config.cardRadius}
                  onChange={(e) => update("cardRadius", Number(e.target.value))}
                  className="w-full cursor-pointer"
                />
              </label>

              <label className="block space-y-1">
                <div className="flex justify-between">
                  <span>Largura do Conteúdo</span>
                  <span className="font-mono-tech text-[var(--ink-secondary)]">
                    {config.contentMaxWidth}px
                  </span>
                </div>
                <input
                  type="range"
                  min={880}
                  max={1360}
                  step={16}
                  value={config.contentMaxWidth}
                  onChange={(e) =>
                    update("contentMaxWidth", Number(e.target.value))
                  }
                  className="w-full cursor-pointer"
                />
              </label>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="flex items-center gap-2 border-t border-[var(--border-subtle)] p-3">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-3 py-2 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--border-strong)] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Resetar</span>
            </button>
            <button
              type="button"
              onClick={() => void handleCopy()}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[var(--accent-cobalt)] px-3 py-2 text-xs font-semibold text-white hover:opacity-90 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>Copiado!</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copiar JSON</span>
                </>
              )}
            </button>
          </div>
        </aside>
      )}
    </div>
  );
}
