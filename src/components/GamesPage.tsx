"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Gamepad2,
  Layers,
  Play,
  Sparkles,
} from "lucide-react";
import { GAMES, UI_COPY, type GameItem, type Locale } from "@/data/portfolio";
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

interface OriginInset {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

interface GamesPageProps {
  games?: GameItem[];
}

export function GamesPage({ games = GAMES }: GamesPageProps) {
  const [locale, setLocale] = useState<Locale>("pt");
  const [selectedGameId, setSelectedGameId] = useState<string | null>(null);
  const [isSplitExpanded, setIsSplitExpanded] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [hoveredGameId, setHoveredGameId] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Map<string, HTMLElement>>(new Map());
  const [originInset, setOriginInset] = useState<OriginInset>({
    top: 60,
    right: 0,
    bottom: 0,
    left: 0,
  });

  useEffect(() => {
    setLocale(getStoredLocale());
    syncMetaColorScheme(getStoredColorScheme());
  }, []);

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
      // ignore
    }
    syncMetaColorScheme(nextStored);
  };

  const handleOpenGame = (gameId: string) => {
    const cardEl = cardRefs.current.get(gameId);
    const containerEl = containerRef.current;
    if (cardEl && containerEl) {
      const cRect = containerEl.getBoundingClientRect();
      const tRect = cardEl.getBoundingClientRect();
      setOriginInset({
        top: Math.max(0, tRect.top - cRect.top),
        left: Math.max(0, tRect.left - cRect.left),
        right: Math.max(0, cRect.right - tRect.right),
        bottom: Math.max(0, cRect.bottom - tRect.bottom),
      });
    }

    setSelectedGameId(gameId);
    setActiveImageIndex(0);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setIsSplitExpanded(true);
      });
    });
  };

  const handleCloseGame = () => {
    setIsSplitExpanded(false);
    setTimeout(() => {
      setSelectedGameId(null);
    }, 450);
  };

  const activeIndex = games.findIndex((g) => g.id === selectedGameId);
  const activeGame = activeIndex >= 0 ? games[activeIndex] : null;

  const handlePrevGame = () => {
    if (games.length === 0) return;
    const nextIdx = (activeIndex - 1 + games.length) % games.length;
    setSelectedGameId(games[nextIdx].id);
    setActiveImageIndex(0);
  };

  const handleNextGame = () => {
    if (games.length === 0) return;
    const nextIdx = (activeIndex + 1) % games.length;
    setSelectedGameId(games[nextIdx].id);
    setActiveImageIndex(0);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!selectedGameId) return;
      if (e.key === "Escape") handleCloseGame();
      else if (e.key === "ArrowLeft") handlePrevGame();
      else if (e.key === "ArrowRight") handleNextGame();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedGameId, activeIndex]);

  const backLabel =
    locale === "pt"
      ? "Voltar aos Jogos"
      : locale === "zh"
        ? "返回游戏列表"
        : "Back to Games";

  const playLabel =
    locale === "pt"
      ? "Jogar no Itch.io"
      : locale === "zh"
        ? "在 Itch.io 上试玩"
        : "Play on Itch.io";

  const clipClosed = `inset(${originInset.top}px ${originInset.right}px ${originInset.bottom}px ${originInset.left}px round 0px)`;
  const clipOpen = "inset(0px 0px 0px 0px round 0px)";

  return (
    <div className="relative flex flex-col bg-[#0b0d12] text-white transition-colors duration-300 lg:h-dvh lg:overflow-hidden select-none">
      <SiteHeader
        locale={locale}
        onLocaleChange={setLocale}
        onToggleTheme={handleToggleTheme}
        activePage="games"
      />

      <main
        ref={containerRef}
        className="group/bento relative flex flex-1 flex-col overflow-hidden bg-black p-0"
      >
        {/* Full-bleed seamless Bento Grid matching CasesPage exactly (no rounded corners, no gaps) */}
        <div className="grid flex-1 grid-cols-1 md:grid-cols-6 lg:min-h-0 gap-0">
          {games.map((game, idx) => {
            const spanClass =
              games.length === 5
                ? idx < 2
                  ? "md:col-span-3 h-[48dvh] md:h-auto"
                  : "md:col-span-2 h-[32dvh] md:h-auto"
                : "md:col-span-2 h-auto";

            const isHovered = hoveredGameId === game.id;
            const isCurrentSelected = game.id === selectedGameId;

            return (
              <article
                key={game.id}
                ref={(el) => {
                  if (el) cardRefs.current.set(game.id, el);
                  else cardRefs.current.delete(game.id);
                }}
                onMouseEnter={() => setHoveredGameId(game.id)}
                onMouseLeave={() => setHoveredGameId(null)}
                className={`group relative overflow-hidden bg-[#111318] ring-1 ring-inset ring-white/10 md:group-hover/bento:brightness-[0.65] md:hover:!brightness-100 rounded-none cursor-pointer ${spanClass}`}
                onClick={() => handleOpenGame(game.id)}
              >
                {/* Image Stage with smooth zoom & video preview support on hover */}
                <div className="relative h-full w-full overflow-hidden bg-[#141720]">
                  {game.coverImage ? (
                    <img
                      src={game.coverImage}
                      alt={game.title}
                      className={`h-full w-full object-cover object-center transition-transform duration-700 ease-in-out ${
                        isHovered ? "scale-105" : "scale-100"
                      }`}
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#141720] p-4 text-white/70">
                      <Gamepad2 className="h-8 w-8" style={{ color: game.accent }} />
                      <span className="font-mono-tech text-[10px] uppercase tracking-widest">
                        {game.engine}
                      </span>
                    </div>
                  )}

                  {/* Video preview on hover if game has videoUrl */}
                  {game.videoUrl && isHovered && (
                    <video
                      src={game.videoUrl}
                      poster={game.coverImage ?? undefined}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="pointer-events-none absolute inset-0 h-full w-full object-cover animate-[fadeIn_350ms_ease-out]"
                    />
                  )}

                  {/* High-end gradient scrim */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent transition-opacity duration-300 group-hover:from-black/90 group-hover:via-black/15" />

                  {/* Top Badges */}
                  <div className="pointer-events-none absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="font-mono-tech inline-flex items-center gap-1.5 rounded-none bg-black/75 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-md ring-1 ring-inset ring-white/15">
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: game.accent }}
                      />
                      {game.status[locale]}
                    </span>
                    <span className="font-mono-tech rounded-none bg-black/75 px-2.5 py-1 text-[10px] font-semibold text-white/90 backdrop-blur-md ring-1 ring-inset ring-white/15">
                      {game.year}
                    </span>
                  </div>

                  {/* Bottom Title Bar */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 sm:p-5">
                    <div className="flex items-baseline justify-between gap-2">
                      <div>
                        <h2 className="font-display text-lg font-bold tracking-tight text-white drop-shadow sm:text-xl">
                          {game.title}
                        </h2>
                        <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#60a5fa]">
                          {game.role[locale]}
                        </p>
                      </div>
                      <span className="font-mono-tech rounded-none border border-white/20 bg-white/10 px-2 py-0.5 text-[10px] font-medium text-white/90 backdrop-blur-sm">
                        {game.engine}
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* FULL-VIEWPORT SPLIT-SCREEN GAME DETAIL (Identical to Portfolio Cases) */}
        {activeGame && (
          <section
            aria-label={activeGame.title}
            style={{
              clipPath: isSplitExpanded ? clipOpen : clipClosed,
              opacity: isSplitExpanded ? 1 : 0.2,
              transition:
                "clip-path 520ms cubic-bezier(0.16, 1, 0.3, 1), opacity 350ms ease",
            }}
            className="absolute inset-0 z-30 flex h-full w-full flex-col overflow-hidden bg-[var(--bg-canvas)] shadow-2xl"
          >
            {/* Top Navigation Bar */}
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 sm:px-6">
              <button
                type="button"
                onClick={handleCloseGame}
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--btn-primary-bg)] hover:text-[var(--btn-primary-ink)] cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>{backLabel}</span>
              </button>

              <div className="flex items-center gap-2">
                <span className="font-mono-tech text-xs text-[var(--ink-secondary)]">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(games.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  onClick={handlePrevGame}
                  aria-label="Previous game"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)] cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNextGame}
                  aria-label="Next game"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)] cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Zero-Scroll Split View: Left = Media, Right = Breakdown */}
            <div className="grid min-h-0 flex-1 grid-cols-1 overflow-y-auto lg:grid-cols-12 lg:overflow-hidden">
              {/* LEFT COLUMN: Media Viewport & Gallery */}
              <div className="flex min-h-[300px] flex-col justify-between bg-[#0e1015] p-4 sm:p-5 lg:col-span-7 lg:h-full lg:min-h-0">
                <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-[#141720]">
                  {activeGame.gallery && activeGame.gallery[activeImageIndex] ? (
                    <img
                      src={activeGame.gallery[activeImageIndex]}
                      alt={`${activeGame.title} screenshot ${activeImageIndex + 1}`}
                      className="max-h-full max-w-full object-contain"
                    />
                  ) : activeGame.coverImage ? (
                    <img
                      src={activeGame.coverImage}
                      alt={activeGame.title}
                      className="max-h-full max-w-full object-contain"
                    />
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center gap-2 text-white/70">
                      <Gamepad2 className="h-10 w-10" style={{ color: activeGame.accent }} />
                      <span className="font-mono-tech text-xs uppercase tracking-widest">
                        {activeGame.engine}
                      </span>
                    </div>
                  )}
                </div>

                {/* Thumbnails if gallery > 1 */}
                {activeGame.gallery && activeGame.gallery.length > 1 && (
                  <div className="mt-2.5 flex shrink-0 gap-2 overflow-x-auto pb-0.5">
                    {activeGame.gallery.map((imgSrc: string, idx: number) => (
                      <button
                        key={imgSrc}
                        type="button"
                        onClick={() => setActiveImageIndex(idx)}
                        className={`h-11 w-18 shrink-0 overflow-hidden rounded-md border-2 transition-all cursor-pointer ${
                          idx === activeImageIndex
                            ? "border-[#2563EB] opacity-100"
                            : "border-transparent opacity-50 hover:opacity-100"
                        }`}
                      >
                        <img
                          src={imgSrc}
                          alt={`${activeGame.title} thumb ${idx + 1}`}
                          className="h-full w-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* RIGHT COLUMN: Game Breakdown & Action */}
              <div className="flex flex-col justify-between gap-3.5 bg-[var(--bg-canvas)] p-4 sm:p-6 lg:col-span-5 lg:h-full lg:min-h-0 lg:overflow-y-auto">
                <div className="space-y-3.5">
                  {/* Meta header */}
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: activeGame.accent }}
                      />
                      <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-cobalt)]">
                        {activeGame.status[locale]}
                      </span>
                      <span className="text-[var(--ink-secondary)] text-xs">•</span>
                      <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--ink-secondary)]">
                        {activeGame.year} • {activeGame.engine}
                      </span>
                    </div>

                    <h1 className="font-display text-xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-2xl">
                      {activeGame.title}
                    </h1>

                    <p className="text-xs font-semibold text-[var(--accent-terracotta)] sm:text-sm">
                      {activeGame.role[locale]}
                    </p>
                  </div>

                  {/* Summary */}
                  <div className="text-xs leading-relaxed text-[var(--ink-body)] sm:text-sm">
                    <p>{activeGame.summary[locale]}</p>
                  </div>

                  {/* Deliverables */}
                  <div className="space-y-2 border-t border-[var(--border-subtle)] pt-2.5">
                    <h2 className="font-mono-tech text-[10px] font-semibold uppercase tracking-widest text-[var(--ink-secondary)]">
                      {locale === "pt"
                        ? "Entregas & Pipeline"
                        : locale === "zh"
                          ? "交付内容与管线"
                          : "Deliverables & Scope"}
                    </h2>
                    <div className="flex flex-wrap gap-1.5">
                      {activeGame.deliverables[locale].map((item: string) => (
                        <span
                          key={item}
                          className="rounded-md bg-[var(--bg-muted)] px-2 py-0.5 font-mono-tech text-[10px] font-medium text-[var(--ink-body)]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* External Action Button (Itch.io) */}
                <div className="border-t border-[var(--border-subtle)] pt-3">
                  {activeGame.externalUrl && (
                    <a
                      href={activeGame.externalUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#e85d3f] cursor-pointer"
                    >
                      <Gamepad2 className="h-4 w-4" />
                      <span>{playLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
