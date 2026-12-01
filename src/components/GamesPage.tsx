"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Gamepad2,
  X,
} from "lucide-react";
import { GAMES, UI_COPY, type GameItem, type Locale } from "@/data/portfolio";
import { getStoredLocale, SiteHeader } from "./SiteHeader";
import {
  getStoredColorScheme,
  syncMetaColorScheme,
  toggleColorScheme,
} from "@/lib/theme";

interface OriginInset {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

interface GamesPageProps {
  games?: GameItem[];
  embedded?: boolean;
  localeOverride?: Locale;
}

export function GamesPage({
  games = GAMES,
  embedded = false,
  localeOverride,
}: GamesPageProps) {
  const [internalLocale, setInternalLocale] = useState<Locale>("pt");
  const locale = localeOverride ?? internalLocale;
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
    if (!localeOverride) {
      setInternalLocale(getStoredLocale());
    }
    syncMetaColorScheme(getStoredColorScheme());
  }, [localeOverride]);

  const handleToggleTheme = () => {
    toggleColorScheme();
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
    }, 260);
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
    <div
      className={
        embedded
          ? "relative flex h-full w-full flex-col overflow-hidden bg-[#0b0d12] text-white transition-colors duration-300 select-none"
          : "relative flex flex-col bg-[#0b0d12] text-white transition-colors duration-300 lg:h-dvh lg:overflow-hidden select-none"
      }
    >
      {!embedded && (
        <SiteHeader
          locale={locale}
          onLocaleChange={setInternalLocale}
          onToggleTheme={handleToggleTheme}
          activePage="games"
        />
      )}

      <main
        ref={containerRef}
        className="group/bento relative flex flex-1 flex-col overflow-y-auto bg-black p-0 md:overflow-hidden"
      >
        {/* Full-bleed seamless Bento Grid matching CasesPage exactly (no rounded corners, no gaps) */}
        <div className="grid grid-cols-1 gap-0 md:flex-1 md:grid-cols-6 lg:min-h-0">
          {games.map((game, idx) => {
            const spanClass =
              games.length === 5
                ? idx < 2
                  ? "aspect-[16/10] md:aspect-auto md:col-span-3 md:h-auto"
                  : "aspect-[16/10] md:aspect-auto md:col-span-2 md:h-auto"
                : games.length === 4
                  ? "aspect-[16/10] md:aspect-auto md:col-span-3 md:h-auto"
                  : "aspect-[16/10] md:aspect-auto md:col-span-2 md:h-auto";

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
                    <>
                      {game.coverPosition === "contain" && (
                        <img
                          src={game.coverImage}
                          alt=""
                          aria-hidden="true"
                          className="absolute inset-0 h-full w-full object-cover blur-2xl opacity-40 scale-125"
                        />
                      )}
                      <img
                        src={game.coverImage}
                        alt={game.title}
                        style={{
                          objectPosition:
                            game.coverPosition === "top"
                              ? "50% 8%"
                              : game.coverPosition === "top-center"
                              ? "50% 22%"
                              : game.coverPosition === "bottom"
                              ? "50% 92%"
                              : "50% 50%",
                        }}
                        className={`h-full w-full transition-transform duration-700 ease-in-out ${
                          game.coverPosition === "contain"
                            ? "relative object-contain p-3"
                            : "object-cover"
                        } ${isHovered ? "scale-105" : "scale-100"}`}
                      />
                    </>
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

                  {/* High-end gradient scrim — always subtly visible on touch/mobile, hover-only on desktop */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent opacity-100 transition-opacity duration-300 md:from-black/90 md:via-black/30 md:opacity-0 md:group-hover:opacity-100" />

                  {/* Bottom Title Bar — visible on touch/mobile, hover-only on desktop */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 opacity-100 transition-all duration-300 ease-out md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 sm:p-5">
                    <h2 className="font-display text-lg font-bold tracking-tight text-white drop-shadow sm:text-xl">
                      {game.title}
                    </h2>
                    <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#60a5fa]">
                      {game.role[locale]}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* CENTERED SHARP-CORNERED GAME DETAIL POPUP */}
        {activeGame && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeGame.title}
            onClick={handleCloseGame}
            className={`fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-2 backdrop-blur-sm transition-opacity duration-250 sm:p-6 md:p-8 ${
              isSplitExpanded ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          >
            <section
              onClick={(e) => e.stopPropagation()}
              className={`flex max-h-[92dvh] w-full max-w-6xl flex-col overflow-hidden rounded-none border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] shadow-2xl transition-all duration-250 ease-out sm:max-h-[90dvh] lg:h-[min(80dvh,700px)] ${
                isSplitExpanded ? "scale-100 opacity-100" : "scale-95 opacity-0"
              }`}
            >
              {/* Sharp-Cornered Compact Top Bar */}
              <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 sm:px-4">
                <div className="flex items-center gap-1.5">
                  <span className="font-mono-tech mr-1 text-[11px] text-[var(--ink-secondary)]">
                    {String(activeIndex + 1).padStart(2, "0")} /{" "}
                    {String(games.length).padStart(2, "0")}
                  </span>
                  <button
                    type="button"
                    onClick={handlePrevGame}
                    aria-label="Previous game"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-none border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)] cursor-pointer sm:h-7 sm:w-7"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextGame}
                    aria-label="Next game"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-none border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)] cursor-pointer sm:h-7 sm:w-7"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleCloseGame}
                  aria-label={locale === "pt" ? "Fechar" : locale === "zh" ? "关闭" : "Close"}
                  className="inline-flex items-center gap-1.5 rounded-none border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-[11px] font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--btn-primary-bg)] hover:text-[var(--btn-primary-ink)] cursor-pointer sm:px-2.5 sm:py-1"
                >
                  <X className="h-3.5 w-3.5" />
                  <span>
                    {locale === "pt" ? "Fechar" : locale === "zh" ? "关闭" : "Close"}
                  </span>
                </button>
              </div>

              {/* Popup Split View: Wide Media Left + Compact Text Right */}
              <div className="grid min-h-0 flex-1 grid-cols-1 overflow-y-auto lg:grid-cols-[minmax(0,1fr)_320px] lg:overflow-hidden xl:grid-cols-[minmax(0,1fr)_340px]">
                {/* LEFT COLUMN: Media Viewport & Gallery */}
                <div className="flex min-h-[280px] flex-col justify-between bg-[#0b0d12] p-3 sm:p-4 lg:h-full lg:min-h-0">
                  <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-none border border-white/10 bg-[#11141c]">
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

                  {/* Sharp Thumbnails if gallery > 1 */}
                  {activeGame.gallery && activeGame.gallery.length > 1 && (
                    <div className="mt-2.5 flex shrink-0 gap-1.5 overflow-x-auto pb-0.5">
                      {activeGame.gallery.map((imgSrc: string, idx: number) => (
                        <button
                          key={imgSrc}
                          type="button"
                          onClick={() => setActiveImageIndex(idx)}
                          className={`h-11 w-18 shrink-0 overflow-hidden rounded-none border-2 transition-all cursor-pointer ${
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

                {/* RIGHT COLUMN: Compact Game Breakdown & Action */}
                <div className="flex flex-col justify-between gap-3 border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 lg:h-full lg:min-h-0 lg:overflow-y-auto lg:border-t-0 lg:border-l">
                  <div className="space-y-2.5">
                    {/* Meta header */}
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className="h-1.5 w-1.5 shrink-0 rounded-none"
                          style={{ backgroundColor: activeGame.accent }}
                        />
                        <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-cobalt)]">
                          {activeGame.status[locale]}
                        </span>
                        <span className="text-[var(--ink-secondary)] text-[10px]">•</span>
                        <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--ink-secondary)]">
                          {activeGame.year} • {activeGame.engine}
                        </span>
                      </div>

                      <h1 className="font-display text-lg font-bold leading-snug tracking-tight text-[var(--ink-primary)] sm:text-xl">
                        {activeGame.title}
                      </h1>

                      <p className="text-[11px] font-semibold text-[var(--accent-terracotta)]">
                        {activeGame.role[locale]}
                      </p>
                    </div>

                    {/* Compact Summary */}
                    <p className="text-xs leading-relaxed text-[var(--ink-body)]">
                      {activeGame.summary[locale]}
                    </p>

                    {/* Deliverables */}
                    <div className="space-y-1.5 border-t border-[var(--border-subtle)] pt-2.5">
                      <h2 className="font-mono-tech text-[10px] font-semibold uppercase tracking-widest text-[var(--ink-secondary)]">
                        {locale === "pt"
                          ? "Entregas & Pipeline"
                          : locale === "zh"
                            ? "交付内容与管线"
                            : "Deliverables & Scope"}
                      </h2>
                      <div className="flex flex-wrap gap-1">
                        {activeGame.deliverables[locale].map((item: string) => (
                          <span
                            key={item}
                            className="rounded-none border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-1.5 py-0.5 font-mono-tech text-[10px] font-medium text-[var(--ink-body)]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* External Action Button (Itch.io) */}
                  {activeGame.externalUrl && (
                    <div className="border-t border-[var(--border-subtle)] pt-2.5">
                      <a
                        href={activeGame.externalUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex w-full items-center justify-center gap-1.5 rounded-none bg-[#2563EB] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#e85d3f] cursor-pointer"
                      >
                        <Gamepad2 className="h-3.5 w-3.5" />
                        <span>{playLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
}
