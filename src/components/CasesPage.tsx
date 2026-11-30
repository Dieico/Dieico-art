"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Box,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  Layers,
  Play,
} from "lucide-react";
import {
  PROJECTS,
  UI_COPY,
  type Locale,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";
import { getStoredLocale, SiteHeader } from "./SiteHeader";

function getSystemPrefersDark(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function getStoredColorScheme(): "light" | "dark" | null {
  try {
    const val = localStorage.getItem("color-scheme");
    return val === "light" || val === "dark" ? val : null;
  } catch {
    return null;
  }
}

function syncMetaColorScheme(scheme: "light" | "dark" | null) {
  const meta = document.querySelector<HTMLMetaElement>(
    'meta[name="color-scheme"]'
  );
  if (meta) {
    meta.content = scheme ?? "light dark";
  }
}

/**
 * Exact row count so all tiles fit 100% of the viewport height on desktop (zero scroll)
 */
function getBentoGridRowsClass(total: number): string {
  if (total <= 2) return "lg:grid-rows-1";
  if (total <= 6 || total === 8) return "lg:grid-rows-2";
  return "lg:grid-rows-3";
}

/**
 * Exact column count: 24-col grid for 10 tiles enables a zero-gap 3-row asymmetric Bento
 * where EVERY tile has a natural ratio between 1.05:1 and 2.09:1 (zero ultra-thin strips).
 */
function getBentoGridColsClass(total: number): string {
  if (total >= 10) return "lg:grid-cols-[repeat(24,minmax(0,1fr))]";
  return "lg:grid-cols-12";
}

/**
 * Mathematically closed seamless asymmetric Bento (zero gaps, fits 1 viewport, natural ratios)
 */
function getBentoSpanClass(index: number, total: number): string {
  if (total === 1) return "lg:col-span-12 lg:row-span-1";
  if (total === 2) return "lg:col-span-6 lg:row-span-1";
  if (total === 3) {
    return index === 0
      ? "lg:col-span-7 lg:row-span-2"
      : "lg:col-span-5 lg:row-span-1";
  }
  if (total === 4) return "lg:col-span-6 lg:row-span-1";
  if (total === 5) {
    return index < 2
      ? "lg:col-span-6 lg:row-span-1"
      : "lg:col-span-4 lg:row-span-1";
  }
  if (total === 6) return "lg:col-span-4 lg:row-span-1";
  if (total === 7) {
    if (index === 0) return "lg:col-span-6 lg:row-span-2";
    if (index <= 2) return "lg:col-span-6 lg:row-span-1";
    return "lg:col-span-3 lg:row-span-1";
  }
  if (total === 8) return "lg:col-span-3 lg:row-span-1";
  if (total === 9) return "lg:col-span-4 lg:row-span-1";

  // 10 tiles across 24 cols x 3 rows = 72 cells (100% closed, ratios 1.05 to 2.09)
  // Square/portrait-friendly slots: 0 (8x2 = 1.05:1), 3 (5x1 = 1.31:1), 5 (5x1 = 1.31:1), 8 (5x1 = 1.31:1)
  // Widescreen 16:9 slots: 1 (8x1), 2 (8x1), 4 (6x1), 6 (6x1), 7 (7x1), 9 (6x1)
  const pattern = [
    "lg:col-span-8 lg:row-span-2", // 0: Square Hero (1.05:1)
    "lg:col-span-8 lg:row-span-1", // 1: Wide (2.09:1)
    "lg:col-span-8 lg:row-span-1", // 2: Wide (2.09:1)  -> row 1 right = 16
    "lg:col-span-5 lg:row-span-1", // 3: Compact (1.31:1)
    "lg:col-span-6 lg:row-span-1", // 4: Balanced (1.57:1)
    "lg:col-span-5 lg:row-span-1", // 5: Compact (1.31:1) -> row 2 right = 16
    "lg:col-span-6 lg:row-span-1", // 6: Balanced (1.57:1)
    "lg:col-span-7 lg:row-span-1", // 7: Exact 16:9 (1.83:1)
    "lg:col-span-5 lg:row-span-1", // 8: Compact (1.31:1)
    "lg:col-span-6 lg:row-span-1", // 9: Balanced (1.57:1) -> row 3 = 24
  ];

  return pattern[index % pattern.length];
}

interface CoverFraming {
  /** Whether the artwork fits best in square/compact slots (1:1 or tall standing figures) */
  preferSquareSlot?: boolean;
  /** Pin to the primary 1:1 hero slot when all 10 are visible */
  pinToHeroSquare?: boolean;
  /** Exact CSS object-position focal point so heads/focal subjects are never cropped */
  objectPosition: string;
  /** Optional subtle studio backdrop for transparent PNG character renders */
  backdrop?: string;
}

const COVER_FRAMING_RULES: Array<{ match: string; framing: CoverFraming }> = [
  {
    match: "dwarf-sword",
    framing: {
      preferSquareSlot: true,
      pinToHeroSquare: true,
      objectPosition: "50% 45%",
    },
  },
  {
    match: "sertania-fran",
    framing: {
      preferSquareSlot: true,
      objectPosition: "50% 34%",
      backdrop:
        "radial-gradient(circle at 50% 42%, rgba(59, 92, 148, 0.34) 0%, #151924 72%)",
    },
  },
  {
    match: "sertania-anda",
    framing: {
      preferSquareSlot: true,
      objectPosition: "50% 34%",
      backdrop:
        "radial-gradient(circle at 50% 42%, rgba(196, 118, 62, 0.30) 0%, #17151c 72%)",
    },
  },
  {
    match: "medieval-assets",
    framing: {
      preferSquareSlot: true,
      objectPosition: "50% 50%",
    },
  },
  {
    match: "arena-estilizada",
    framing: {
      objectPosition: "80% 55%",
    },
  },
  {
    match: "sertania-canju",
    framing: {
      objectPosition: "50% 38%",
    },
  },
  {
    match: "mushroom-monk",
    framing: {
      objectPosition: "49% 48%",
    },
  },
  {
    match: "saswirl-fanart",
    framing: {
      objectPosition: "51% 50%",
    },
  },
  {
    match: "pixel-living-room",
    framing: {
      objectPosition: "50% 52%",
    },
  },
  {
    match: "cube-forest",
    framing: {
      objectPosition: "50% 52%",
    },
  },
];

function getCoverFraming(project: ProjectItem): CoverFraming {
  const cover = (project.coverImage ?? "").toLowerCase();
  const found = COVER_FRAMING_RULES.find((r) => cover.includes(r.match));
  return found?.framing ?? { objectPosition: "50% 50%" };
}

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Aspect-aware shuffle: randomizes artwork order on every visit while placing
 * 1:1 / tall-figure covers into square/compact slots {0, 3, 5, 8} and
 * widescreen 16:9 covers into widescreen slots {1, 2, 4, 6, 7, 9}.
 */
function buildAspectAwareOrder(projects: ProjectItem[]): ProjectItem[] {
  if (projects.length < 10) return shuffleArray(projects);

  const heroSquare = projects.filter(
    (p) => getCoverFraming(p).pinToHeroSquare
  );
  const otherSquare = shuffleArray(
    projects.filter(
      (p) =>
        getCoverFraming(p).preferSquareSlot &&
        !getCoverFraming(p).pinToHeroSquare
    )
  );
  const widescreen = shuffleArray(
    projects.filter((p) => !getCoverFraming(p).preferSquareSlot)
  );

  const squareQueue = [...heroSquare, ...otherSquare];
  const squareSlots = new Set([0, 3, 5, 8]);
  const result: ProjectItem[] = new Array(projects.length);

  for (let i = 0; i < projects.length; i++) {
    if (squareSlots.has(i) && squareQueue.length > 0) {
      result[i] = squareQueue.shift()!;
    } else if (widescreen.length > 0) {
      result[i] = widescreen.shift()!;
    } else if (squareQueue.length > 0) {
      result[i] = squareQueue.shift()!;
    }
  }

  return result;
}

export const SESSION_CASES_ORDER_KEY = "dieico-cases-aspect-order";

export function getOrGenerateAspectOrder(projects: ProjectItem[]): ProjectItem[] {
  if (typeof window === "undefined") return projects;
  try {
    const raw = sessionStorage.getItem(SESSION_CASES_ORDER_KEY);
    if (raw) {
      const savedIds: string[] = JSON.parse(raw);
      if (Array.isArray(savedIds) && savedIds.length === projects.length) {
        const idMap = new Map(projects.map((p) => [p.id, p]));
        const reconstructed: ProjectItem[] = [];
        for (const id of savedIds) {
          const item = idMap.get(id);
          if (item) reconstructed.push(item);
        }
        if (reconstructed.length === projects.length) {
          return reconstructed;
        }
      }
    }
  } catch {
    // ignore
  }

  const generated = buildAspectAwareOrder(projects);
  try {
    sessionStorage.setItem(
      SESSION_CASES_ORDER_KEY,
      JSON.stringify(generated.map((p) => p.id))
    );
  } catch {
    // ignore
  }
  return generated;
}

interface OriginInset {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

interface TilePartTransform {
  x: string;
  y: string;
  scale: number;
  opacity: number;
}

function BentoCaseTile({
  project,
  locale,
  spanClass,
  viewCaseLabel,
  partTransform,
  isParted,
  registerRef,
  onSelect,
}: {
  project: ProjectItem;
  locale: Locale;
  spanClass: string;
  viewCaseLabel: string;
  partTransform?: TilePartTransform;
  isParted: boolean;
  registerRef: (el: HTMLElement | null) => void;
  onSelect: () => void;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const [slideIdx, setSlideIdx] = useState(0);

  const content = project[locale] ?? project.en;
  const framing = getCoverFraming(project);
  const images =
    project.gallery && project.gallery.length > 0
      ? project.gallery
      : project.coverImage
        ? [project.coverImage]
        : [];
  const hasMultipleImages = !project.videoUrl && images.length > 1;

  useEffect(() => {
    if (!isHovered || !hasMultipleImages || isParted) {
      setSlideIdx(0);
      return;
    }

    const firstTick = setTimeout(() => {
      setSlideIdx((prev) => (prev + 1) % images.length);
    }, 650);

    const interval = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % images.length);
    }, 1800);

    return () => {
      clearTimeout(firstTick);
      clearInterval(interval);
    };
  }, [isHovered, hasMultipleImages, images.length, isParted]);

  const inlineStyle: React.CSSProperties =
    isParted && partTransform
      ? {
          transform: `translate3d(${partTransform.x}, ${partTransform.y}, 0) scale(${partTransform.scale})`,
          opacity: partTransform.opacity,
          transition:
            "transform 540ms cubic-bezier(0.22, 1, 0.36, 1), opacity 360ms ease, filter 500ms ease-out",
          pointerEvents: "none",
        }
      : {
          transform: "translate3d(0, 0, 0) scale(1)",
          opacity: 1,
          transition:
            "transform 540ms cubic-bezier(0.22, 1, 0.36, 1), opacity 420ms ease, filter 500ms ease-out",
        };

  return (
    <article
      ref={registerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        ...inlineStyle,
        ...(framing.backdrop ? { background: framing.backdrop } : {}),
      }}
      className={`group relative overflow-hidden bg-[#111318] ring-1 ring-inset ring-white/10 md:group-hover/bento:brightness-[0.65] md:hover:!brightness-100 ${spanClass}`}
    >
      <button
        type="button"
        onClick={onSelect}
        className="relative block h-full w-full overflow-hidden text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#2563EB]"
        aria-label={`${viewCaseLabel}: ${content.title}`}
        title={content.title}
      >
        {images.length > 0 ? (
          <div className="relative h-full w-full">
            {images.map((src, i) => (
              <img
                key={src}
                src={src}
                alt={i === 0 ? content.title : `${content.title} — ${i + 1}`}
                style={{
                  objectPosition: i === 0 ? framing.objectPosition : "50% 45%",
                }}
                className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-700 ease-in-out group-hover:scale-[1.06] ${
                  i === slideIdx ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
          </div>
        ) : (
          <div className="studio-grid-bg flex h-full w-full items-center justify-center bg-[#151821] text-white/80">
            <Layers className="h-8 w-8" style={{ color: project.accent }} />
          </div>
        )}

        {project.videoUrl && isHovered && !isParted && (
          <video
            src={project.videoUrl}
            poster={project.coverImage ?? undefined}
            autoPlay
            loop
            muted
            playsInline
            className="pointer-events-none absolute inset-0 h-full w-full object-cover animate-[fadeIn_450ms_ease-out]"
          />
        )}

        {project.sketchfabEmbedId ? (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3 right-3 inline-flex h-7 w-7 items-center justify-center rounded-full bg-black/60 text-[#60a5fa] opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100"
          >
            <Box className="h-3.5 w-3.5" />
          </span>
        ) : project.videoUrl ? (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3 right-3 inline-flex h-7 w-7 items-center justify-center rounded-full bg-black/60 text-[#f87171] opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
          </span>
        ) : null}

        {hasMultipleImages && isHovered && !isParted && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center gap-1.5"
          >
            {images.map((_, i) => (
              <span
                key={i}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === slideIdx ? "w-5 bg-white" : "w-1.5 bg-white/45"
                }`}
              />
            ))}
          </div>
        )}
      </button>
    </article>
  );
}

/**
 * Full-Viewport Split-Screen Case View (Zero outer scroll):
 * Unfolds directly from between the Bento frames — Media Left, Breakdown Right
 */
function SplitCaseDetail({
  project,
  locale,
  isExpanded,
  originInset,
  onBack,
  onPrev,
  onNext,
  currentIndex,
  totalCount,
}: {
  project: ProjectItem;
  locale: Locale;
  isExpanded: boolean;
  originInset: OriginInset;
  onBack: () => void;
  onPrev: () => void;
  onNext: () => void;
  currentIndex: number;
  totalCount: number;
}) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [mediaTab, setMediaTab] = useState<"3d" | "video" | "renders">("renders");

  const t = UI_COPY[locale].work;
  const content = project[locale] ?? project.en;
  const backLabel =
    locale === "pt"
      ? "Voltar ao Portfólio"
      : locale === "zh"
        ? "返回作品集"
        : "Back to Portfolio";

  useEffect(() => {
    setActiveImageIndex(0);
    setMediaTab(
      project.sketchfabEmbedId
        ? "3d"
        : project.videoUrl
          ? "video"
          : "renders"
    );
  }, [project]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onBack();
      else if (e.key === "ArrowLeft") onPrev();
      else if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onBack, onPrev, onNext]);

  const activeImage =
    project.gallery[activeImageIndex] ?? project.coverImage ?? null;

  const clipClosed = `inset(${originInset.top}px ${originInset.right}px ${originInset.bottom}px ${originInset.left}px round 14px)`;
  const clipOpen = "inset(0px 0px 0px 0px round 0px)";

  return (
    <section
      aria-label={content.title}
      style={{
        clipPath: isExpanded ? clipOpen : clipClosed,
        opacity: isExpanded ? 1 : 0.25,
        transition:
          "clip-path 540ms cubic-bezier(0.22, 1, 0.36, 1), opacity 340ms ease",
      }}
      className="absolute inset-0 z-20 flex h-full w-full flex-col overflow-hidden bg-[var(--bg-canvas)] shadow-2xl"
    >
      {/* Compact Top Navigation Bar */}
      <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 sm:px-6">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--btn-primary-bg)] hover:text-[var(--btn-primary-ink)] cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{backLabel}</span>
        </button>

        <div className="flex items-center gap-2">
          <span className="font-mono-tech text-xs text-[var(--ink-secondary)]">
            {String(currentIndex + 1).padStart(2, "0")} /{" "}
            {String(totalCount).padStart(2, "0")}
          </span>
          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous case"
            className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)] cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onNext}
            aria-label="Next case"
            className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)] cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Zero-Page-Scroll Split Content: Left = Media, Right = Breakdown */}
      <div className="grid min-h-0 flex-1 grid-cols-1 overflow-y-auto lg:grid-cols-12 lg:overflow-hidden">
        {/* LEFT COLUMN: Full-Height Media Stage */}
        <div
          style={{
            transform: isExpanded ? "translateX(0)" : "translateX(-18px)",
            opacity: isExpanded ? 1 : 0,
            transition:
              "transform 540ms cubic-bezier(0.22, 1, 0.36, 1) 80ms, opacity 400ms ease 80ms",
          }}
          className="flex min-h-[340px] flex-col justify-between bg-[#0e1015] p-4 sm:p-5 lg:col-span-7 lg:h-full lg:min-h-0"
        >
          {/* Media Mode Switcher (3D / Video / Renders) */}
          {(project.sketchfabEmbedId ||
            (project.videoUrl && project.gallery.length > 1)) && (
            <div className="mb-3 inline-flex w-fit shrink-0 flex-wrap rounded-full border border-white/15 bg-white/5 p-1">
              {project.sketchfabEmbedId && (
                <button
                  type="button"
                  onClick={() => setMediaTab("3d")}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                    mediaTab === "3d"
                      ? "bg-[#2563EB] text-white"
                      : "text-white/70 hover:text-white"
                  }`}
                >
                  <Box className="h-3.5 w-3.5" />
                  <span>{t.tab3dViewer}</span>
                </button>
              )}
              {project.videoUrl && (
                <button
                  type="button"
                  onClick={() => setMediaTab("video")}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                    mediaTab === "video"
                      ? "bg-[#DC2626] text-white"
                      : "text-white/70 hover:text-white"
                  }`}
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  <span>
                    {locale === "pt"
                      ? "Vídeo / Animação"
                      : locale === "zh"
                        ? "视频 / 动画"
                        : "Video / Animation"}
                  </span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setMediaTab("renders")}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                  mediaTab === "renders"
                    ? "bg-white text-[#111318]"
                    : "text-white/70 hover:text-white"
                }`}
              >
                <ImageIcon className="h-3.5 w-3.5" />
                <span>{t.tabRenders}</span>
              </button>
            </div>
          )}

          {/* Primary Media Viewport */}
          <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#141720]">
            {project.sketchfabEmbedId && mediaTab === "3d" ? (
              <iframe
                title={`${content.title} — Sketchfab 3D Viewer`}
                src={`https://sketchfab.com/models/${project.sketchfabEmbedId}/embed?autostart=1&ui_theme=dark&ui_hint=2&dnt=1`}
                className="h-full w-full min-h-[300px]"
                allow="autoplay; fullscreen; xr-spatial-tracking"
                allowFullScreen
                loading="lazy"
              />
            ) : project.videoUrl && mediaTab === "video" ? (
              <video
                src={project.videoUrl}
                poster={project.coverImage ?? undefined}
                autoPlay
                loop
                muted
                playsInline
                controls
                className="max-h-full max-w-full object-contain"
              />
            ) : activeImage ? (
              <img
                src={activeImage}
                alt={`${content.title} — render ${activeImageIndex + 1}`}
                className="max-h-full max-w-full object-contain transition-opacity duration-500"
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-3 text-white/75">
                <Layers className="h-9 w-9" style={{ color: project.accent }} />
                <span className="font-mono-tech text-xs uppercase tracking-widest">
                  {t.wipBadge}
                </span>
              </div>
            )}
          </div>

          {/* Compact Thumbnail Strip */}
          {mediaTab === "renders" && project.gallery.length > 1 && (
            <div className="mt-3 flex shrink-0 gap-2 overflow-x-auto pb-0.5">
              {project.gallery.map((src, idx) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  className={`h-12 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition-all cursor-pointer ${
                    idx === activeImageIndex
                      ? "border-[#2563EB] opacity-100"
                      : "border-transparent opacity-55 hover:opacity-100"
                  }`}
                >
                  <img
                    src={src}
                    alt={`${content.title} thumbnail ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: Breakdown Content (clean, executive & direct) */}
        <div
          style={{
            transform: isExpanded ? "translateX(0)" : "translateX(24px)",
            opacity: isExpanded ? 1 : 0,
            transition:
              "transform 540ms cubic-bezier(0.22, 1, 0.36, 1) 120ms, opacity 400ms ease 120ms",
          }}
          className="flex flex-col justify-between gap-3.5 bg-[var(--bg-canvas)] p-4 sm:p-6 lg:col-span-5 lg:h-full lg:min-h-0 lg:overflow-y-auto"
        >
          <div className="space-y-3.5">
            {/* Title & Meta Header */}
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: project.accent }}
                />
                <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-cobalt)]">
                  {content.role}
                </span>
                <span className="text-[var(--ink-secondary)] text-xs">•</span>
                <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--ink-secondary)]">
                  {project.year} • {project.engine}
                </span>
                {content.contribution && (
                  <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono-tech text-[10px] font-medium text-[var(--ink-primary)]">
                    {content.contribution}
                  </span>
                )}
              </div>

              <h1 className="font-display text-xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-2xl">
                {content.title}
              </h1>
              {content.subtitle && (
                <p className="text-xs text-[var(--ink-secondary)] sm:text-sm">
                  {content.subtitle}
                </p>
              )}
            </div>

            {/* Direct Summary */}
            <div className="text-xs leading-relaxed text-[var(--ink-body)] sm:text-sm">
              <p>{content.summary}</p>
            </div>

            {/* Pipeline: Technical Flowchart Minigraph & Mermaid toggle */}
            {content.pipeline && content.pipeline.length > 0 && (
              <div className="space-y-2 border-t border-[var(--border-subtle)] pt-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: project.accent }} />
                    <h2 className="font-mono-tech text-[10px] font-semibold uppercase tracking-widest text-[var(--ink-secondary)]">
                      {t.modalPipeline} • Minigráfico Técnico
                    </h2>
                  </div>
                  <span className="font-mono-tech text-[9px] uppercase tracking-wider text-[var(--accent-cobalt)]">
                    Flowchart 3D
                  </span>
                </div>

                {/* Minigraph Visual Pipeline Nodes */}
                <div className="relative space-y-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3">
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {content.pipeline.map((step, sIdx) => {
                      const phaseLabels = ["01. BLOCKOUT & SCULPT", "02. RETOPOLOGY", "03. UV & PBR TEXTURE", "04. RIG & REAL-TIME"];
                      const phaseTag = phaseLabels[sIdx] ?? `0${sIdx + 1}. PIPELINE STEP`;

                      return (
                        <div
                          key={step}
                          className="relative flex flex-col justify-between gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2 transition-all hover:border-[var(--border-strong)]"
                        >
                          <div className="flex items-center justify-between gap-1">
                            <span className="font-mono-tech text-[9px] font-bold uppercase tracking-wider text-[var(--accent-cobalt)]">
                              {phaseTag}
                            </span>
                            {sIdx < content.pipeline.length - 1 && (
                              <span className="font-mono-tech text-[10px] text-[var(--ink-secondary)] opacity-60">
                                ➔
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] leading-snug text-[var(--ink-body)]">
                            {step}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* Specs: Clean 2-column Grid */}
            {content.specs && content.specs.length > 0 && (
              <div className="space-y-1.5 border-t border-[var(--border-subtle)] pt-2.5">
                <h2 className="font-mono-tech text-[10px] font-semibold uppercase tracking-widest text-[var(--ink-secondary)]">
                  {t.modalSpecs}
                </h2>
                <div className="grid grid-cols-2 gap-2">
                  {content.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2"
                    >
                      <p className="text-[10px] font-medium text-[var(--ink-secondary)]">
                        {spec.label}
                      </p>
                      <p className="font-mono-tech text-xs font-semibold text-[var(--ink-primary)]">
                        {spec.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Software & Action Links */}
          <div className="space-y-2.5 border-t border-[var(--border-subtle)] pt-3">
            {project.software && project.software.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {project.software.map((sw) => (
                  <span
                    key={sw}
                    className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono-tech text-[10px] font-medium text-[var(--ink-primary)]"
                  >
                    {sw}
                  </span>
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2">
              {project.sketchfabUrl && (
                <a
                  href={project.sketchfabUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--ink-primary)]"
                >
                  <Box className="h-3.5 w-3.5 text-[var(--accent-cobalt)]" />
                  <span>{t.modalSketchfab}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              {project.artstationUrl && (
                <a
                  href={project.artstationUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--btn-primary-bg)] px-3.5 py-1.5 text-xs font-semibold text-[var(--btn-primary-ink)] transition-colors hover:bg-[#2563EB] hover:text-white"
                >
                  <span>{t.modalArtstation}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CasesPage({
  projects = PROJECTS,
}: {
  projects?: ProjectItem[];
}) {
  const [locale, setLocale] = useState<Locale>("pt");
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("all");
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    null
  );
  const [isSplitExpanded, setIsSplitExpanded] = useState(false);
  const [originInset, setOriginInset] = useState<OriginInset>({
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  });
  const [tileTransforms, setTileTransforms] = useState<
    Record<string, TilePartTransform>
  >({});
  const [orderedProjects, setOrderedProjects] = useState<ProjectItem[]>(() =>
    getOrGenerateAspectOrder(projects)
  );

  const stageRef = useRef<HTMLDivElement>(null);
  const tileRefs = useRef<Record<string, HTMLElement | null>>({});
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setLocale(getStoredLocale());
    syncMetaColorScheme(getStoredColorScheme());
    setOrderedProjects(getOrGenerateAspectOrder(projects));

    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, [projects]);

  const handleToggleTheme = () => {
    const systemScheme: "light" | "dark" = getSystemPrefersDark()
      ? "dark"
      : "light";
    const stored = getStoredColorScheme();
    const rendered: "light" | "dark" = stored ?? systemScheme;
    const target: "light" | "dark" = rendered === "dark" ? "light" : "dark";
    const nextStored = target === systemScheme ? null : target;
    try {
      if (nextStored === null) localStorage.removeItem("color-scheme");
      else localStorage.setItem("color-scheme", nextStored);
    } catch {
      // ignore storage errors
    }
    syncMetaColorScheme(nextStored);
  };

  const t = UI_COPY[locale];

  const categories: ProjectCategory[] = [
    "all",
    "environments",
    "characters",
    "props",
  ];

  const filteredProjects =
    activeCategory === "all"
      ? orderedProjects
      : orderedProjects.filter((p) => p.category === activeCategory);

  const selectedIndex = selectedProjectId
    ? filteredProjects.findIndex((p) => p.id === selectedProjectId)
    : -1;
  const selectedProject =
    selectedIndex >= 0 ? filteredProjects[selectedIndex] : null;

  /**
   * Computes outward parting vectors for every tile around the clicked tile
   * and captures the clicked tile's exact bounding rect so the Split View
   * unfolds right from between the frames.
   */
  const computeOriginAndParting = useCallback((projectId: string) => {
    const stageEl = stageRef.current;
    const clickedEl = tileRefs.current[projectId];
    if (!stageEl || !clickedEl) {
      setOriginInset({ top: 0, right: 0, bottom: 0, left: 0 });
      setTileTransforms({});
      return;
    }

    const stageRect = stageEl.getBoundingClientRect();
    const clickedRect = clickedEl.getBoundingClientRect();

    setOriginInset({
      top: Math.max(0, clickedRect.top - stageRect.top),
      right: Math.max(0, stageRect.right - clickedRect.right),
      bottom: Math.max(0, stageRect.bottom - clickedRect.bottom),
      left: Math.max(0, clickedRect.left - stageRect.left),
    });

    const clickedCx = clickedRect.left + clickedRect.width / 2;
    const clickedCy = clickedRect.top + clickedRect.height / 2;

    const nextTransforms: Record<string, TilePartTransform> = {};
    for (const [id, el] of Object.entries(tileRefs.current)) {
      if (!el) continue;
      if (id === projectId) {
        nextTransforms[id] = { x: "0px", y: "0px", scale: 1.04, opacity: 0 };
        continue;
      }
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = cx - clickedCx;
      const dy = cy - clickedCy;

      // Part vertically if above/below, horizontally if left/right
      if (Math.abs(dy) >= Math.abs(dx) * 0.65) {
        nextTransforms[id] = {
          x: `${Math.round(dx * 0.14)}px`,
          y: dy < 0 ? "-115%" : "115%",
          scale: 0.94,
          opacity: 0,
        };
      } else {
        nextTransforms[id] = {
          x: dx < 0 ? "-115%" : "115%",
          y: `${Math.round(dy * 0.14)}px`,
          scale: 0.94,
          opacity: 0,
        };
      }
    }
    setTileTransforms(nextTransforms);
  }, []);

  const handleOpenProject = useCallback(
    (projectId: string) => {
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
      computeOriginAndParting(projectId);
      setSelectedProjectId(projectId);
      setIsSplitExpanded(false);

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsSplitExpanded(true);
        });
      });
    },
    [computeOriginAndParting]
  );

  const handleCloseProject = useCallback(() => {
    setIsSplitExpanded(false);
    closeTimerRef.current = setTimeout(() => {
      setSelectedProjectId(null);
      setTileTransforms({});
      closeTimerRef.current = null;
    }, 520);
  }, []);

  const handleSelectCategory = (cat: ProjectCategory) => {
    setActiveCategory(cat);
    if (selectedProjectId) {
      setIsSplitExpanded(false);
      setSelectedProjectId(null);
      setTileTransforms({});
    }
  };

  return (
    <div className="flex min-h-dvh flex-col bg-[var(--bg-canvas)] text-[var(--ink-primary)] transition-colors duration-300 lg:h-dvh lg:overflow-hidden">
      <SiteHeader
        locale={locale}
        onLocaleChange={setLocale}
        onToggleTheme={handleToggleTheme}
        activePage="cases"
      />

      {/* Compact category filter bar (smoothly fades when a case is open) */}
      <div
        className={`flex shrink-0 flex-wrap items-center justify-center gap-1.5 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 transition-all duration-300 ${
          isSplitExpanded
            ? "pointer-events-none max-h-0 overflow-hidden border-b-0 py-0 opacity-0"
            : "max-h-20 py-2 opacity-100"
        }`}
      >
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => handleSelectCategory(cat)}
            className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
              activeCategory === cat
                ? "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-ink)]"
                : "text-[var(--ink-secondary)] hover:bg-[var(--bg-muted)] hover:text-[var(--ink-primary)]"
            }`}
          >
            {t.work.filters[cat]}
          </button>
        ))}
      </div>

      {/* Zero-Scroll Full-Viewport Stage: Bento Grid + Parting Split-Screen Overlay */}
      <main
        ref={stageRef}
        className="relative flex-1 overflow-hidden bg-[#0e1015] lg:min-h-0"
      >
        {/* Seamless Full-Viewport Bento Grid */}
        <section
          aria-label={t.work.title}
          className="h-full w-full"
          aria-hidden={isSplitExpanded}
        >
          <div
            className={`group/bento grid h-full w-full grid-cols-1 auto-rows-[240px] gap-0 sm:grid-cols-2 sm:auto-rows-[260px] lg:auto-rows-auto ${getBentoGridColsClass(
              filteredProjects.length
            )} ${getBentoGridRowsClass(filteredProjects.length)}`}
          >
            {filteredProjects.map((project, index) => (
              <BentoCaseTile
                key={project.id}
                project={project}
                locale={locale}
                spanClass={getBentoSpanClass(index, filteredProjects.length)}
                viewCaseLabel={t.work.viewCase}
                partTransform={tileTransforms[project.id]}
                isParted={isSplitExpanded}
                registerRef={(el) => {
                  tileRefs.current[project.id] = el;
                }}
                onSelect={() => handleOpenProject(project.id)}
              />
            ))}
          </div>
        </section>

        {/* Split-Screen Case Detail unfolding directly from between the parted frames */}
        {selectedProject && (
          <SplitCaseDetail
            project={selectedProject}
            locale={locale}
            isExpanded={isSplitExpanded}
            originInset={originInset}
            currentIndex={selectedIndex}
            totalCount={filteredProjects.length}
            onBack={handleCloseProject}
            onPrev={() => {
              const prevIdx =
                selectedIndex === 0
                  ? filteredProjects.length - 1
                  : selectedIndex - 1;
              setSelectedProjectId(filteredProjects[prevIdx].id);
            }}
            onNext={() => {
              const nextIdx =
                selectedIndex === filteredProjects.length - 1
                  ? 0
                  : selectedIndex + 1;
              setSelectedProjectId(filteredProjects[nextIdx].id);
            }}
          />
        )}
      </main>
    </div>
  );
}
