"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Box,
  Compass,
  Download,
  Gamepad2,
  Menu,
  Moon,
  Sparkles,
  Sun,
  User,
  X,
} from "lucide-react";
import {
  EXPERIENCES,
  GAMES,
  PROFILE,
  PROJECTS,
  UI_COPY,
  type ExperienceItem,
  type GameItem,
  type Locale,
  type ProjectItem,
} from "@/data/portfolio";
import { getStoredLocale, saveLocale } from "./SiteHeader";
import { DieicoMark } from "./DieicoLogo";
import {
  ArtStationIcon,
  BehanceIcon,
  InstagramIcon,
  LinkedInIcon,
  SketchfabIcon,
} from "./SocialIcons";
import {
  getStoredColorScheme,
  syncMetaColorScheme,
  toggleColorScheme,
} from "@/lib/theme";
import { CasesPage } from "./CasesPage";
import { GamesPage } from "./GamesPage";
import { AboutPage } from "./AboutPage";
import { ContactPage } from "./ContactPage";
import { StudioPage } from "./StudioPage";
import siteSettings from "@/../content/settings/general.json";

export type HubSection = "cases" | "games" | "about" | "contact" | "studio";

interface HubTileItem {
  id: HubSection;
  num: string;
  href: string;
  label: string;
  tagline: string;
  accent: string;
  image: string;
  imagePosition?: string;
}

interface HubPageProps {
  initialSection?: HubSection | null;
  projects?: ProjectItem[];
  games?: GameItem[];
  experiences?: ExperienceItem[];
}

const SECTION_TO_PATH: Record<HubSection, string> = {
  cases: "/cases",
  games: "/games",
  about: "/about",
  contact: "/contact",
  studio: "/studio",
};

function pathToSection(pathname: string): HubSection | null {
  if (pathname.startsWith("/cases")) return "cases";
  if (pathname.startsWith("/games")) return "games";
  if (pathname.startsWith("/about")) return "about";
  if (pathname.startsWith("/contact")) return "contact";
  if (pathname.startsWith("/studio")) return "studio";
  return null;
}

export function HubPage({
  initialSection = null,
  projects = PROJECTS,
  games = GAMES,
  experiences = EXPERIENCES,
}: HubPageProps) {
  const [locale, setLocale] = useState<Locale>("pt");
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [hoveredId, setHoveredId] = useState<HubSection | null>(null);
  const [activeSection, setActiveSection] = useState<HubSection | null>(
    initialSection
  );
  const [renderedSection, setRenderedSection] = useState<HubSection | null>(
    initialSection
  );
  const [isSectionExpanded, setIsSectionExpanded] = useState<boolean>(
    Boolean(initialSection)
  );

  const transitionTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setLocale(getStoredLocale());
    syncMetaColorScheme(getStoredColorScheme());

    return () => {
      if (transitionTimerRef.current) clearTimeout(transitionTimerRef.current);
    };
  }, []);

  const openSection = useCallback(
    (sectionId: HubSection, pushHistory = true) => {
      if (transitionTimerRef.current) {
        clearTimeout(transitionTimerRef.current);
        transitionTimerRef.current = null;
      }

      if (sectionId === "cases") {
        try {
          sessionStorage.removeItem("dieico-cases-aspect-order");
        } catch {
          // ignore
        }
      }

      setHoveredId(null);
      setMobileDrawerOpen(false);

      if (pushHistory && typeof window !== "undefined") {
        const targetPath = SECTION_TO_PATH[sectionId];
        if (window.location.pathname !== targetPath) {
          window.history.pushState({ section: sectionId }, "", targetPath);
        }
      }

      // Already open on another section -> slide current prancheta DOWN, swap, then slide next UP!
      if (renderedSection && renderedSection !== sectionId && isSectionExpanded) {
        setActiveSection(sectionId);
        setIsSectionExpanded(false);

        transitionTimerRef.current = setTimeout(() => {
          setRenderedSection(sectionId);
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              setIsSectionExpanded(true);
            });
          });
          transitionTimerRef.current = null;
        }, 260);
        return;
      }

      // Opening fresh from the Hub (or re-expanding same section)
      setActiveSection(sectionId);
      setRenderedSection(sectionId);
      setIsSectionExpanded(false);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsSectionExpanded(true);
        });
      });
    },
    [renderedSection, isSectionExpanded]
  );

  const closeToHub = useCallback(
    (pushHistory = true) => {
      if (!activeSection && !renderedSection) return;

      if (transitionTimerRef.current) {
        clearTimeout(transitionTimerRef.current);
        transitionTimerRef.current = null;
      }

      setMobileDrawerOpen(false);
      setActiveSection(null);

      if (pushHistory && typeof window !== "undefined") {
        if (window.location.pathname !== "/") {
          window.history.pushState({ section: null }, "", "/");
        }
      }

      setIsSectionExpanded(false);

      transitionTimerRef.current = setTimeout(() => {
        setRenderedSection(null);
        transitionTimerRef.current = null;
      }, 300);
    },
    [activeSection, renderedSection]
  );

  // ESC always steps back: if a Case/Game popup is open, that popup handles ESC first;
  // otherwise ESC collapses the active section right back to the Hub!
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (mobileDrawerOpen) {
        setMobileDrawerOpen(false);
        return;
      }
      if (document.querySelector('[role="dialog"]')) return;
      if (activeSection && isSectionExpanded) {
        e.preventDefault();
        closeToHub(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeSection, isSectionExpanded, mobileDrawerOpen, closeToHub]);

  // Sync with browser Back / Forward buttons
  useEffect(() => {
    const onPopState = () => {
      const target = pathToSection(window.location.pathname);
      if (target) {
        openSection(target, false);
      } else {
        closeToHub(false);
      }
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [openSection, closeToHub]);

  const handleToggleTheme = () => {
    toggleColorScheme();
  };

  const t = UI_COPY[locale];

  const labels =
    locale === "zh"
      ? {
          role: "3D 场景与角色美术师",
          cvLabel: "简历 PDF",
          backToHub: "返回主页",
          backdropHint: "点击空白边缘或按 ESC 返回主页",
          toggleTheme: "切换浅色/深色主题",
          portfolio: "作品集",
          portfolioTag: "3D 作品与流程拆解",
          games: t.nav.games,
          gamesTag: "参与开发的游戏",
          about: t.nav.about,
          aboutTag: "经历与 3D 管线",
          studio: t.nav.studio,
          studioTag: "交互 3D 预览",
          contact: t.nav.contact,
          contactTag: "合作咨询与社交",
        }
      : locale === "en"
        ? {
            role: "3D Environment & Character Artist",
            cvLabel: "Resume PDF",
            backToHub: "Hub",
            backdropHint: "Click the Hub edge or press ESC to return",
            toggleTheme: "Toggle light/dark theme",
            portfolio: "Portfolio",
            portfolioTag: "Renders & Breakdowns",
            games: t.nav.games,
            gamesTag: "Published & Indie Games",
            about: t.nav.about,
            aboutTag: "Bio & 3D Pipeline",
            studio: t.nav.studio,
            studioTag: "Interactive 3D Lab",
            contact: t.nav.contact,
            contactTag: "Inquiries & Socials",
          }
        : {
            role: "Artista 3D • Cenários & Personagens",
            cvLabel: "CV PDF",
            backToHub: "Hub",
            backdropHint: "Clique na margem do Hub ou aperte ESC para voltar",
            toggleTheme: "Alternar tema claro/escuro",
            portfolio: "Portfólio",
            portfolioTag: "Renders & Breakdowns",
            games: t.nav.games,
            gamesTag: "Jogos & Créditos",
            about: t.nav.about,
            aboutTag: "Trajetória & Pipeline",
            studio: t.nav.studio,
            studioTag: "Viewport 3D Interativo",
            contact: t.nav.contact,
            contactTag: "Orçamentos & Redes",
          };

  const rawNavigation = siteSettings.navigation ?? [];
  const hiddenRoutes = new Set(
    rawNavigation
      .filter(
        (item: { hidden?: boolean; enabled?: boolean }) =>
          item.hidden || item.enabled === false
      )
      .map((item: { href: string }) => item.href)
  );

  const COBALT = "#2563EB";
  const TERRACOTTA = "#E85D3F";

  const allTiles: Omit<HubTileItem, "num">[] = [
    {
      id: "cases",
      href: "/cases",
      label: labels.portfolio,
      tagline: labels.portfolioTag,
      accent: COBALT,
      image: "/images/projects/cube-forest-cover.jpg",
      imagePosition: "50% 50%",
    },
    {
      id: "games",
      href: "/games",
      label: labels.games,
      tagline: labels.gamesTag,
      accent: TERRACOTTA,
      image: "/images/games/Sertania1.webp",
      imagePosition: "50% 50%",
    },
    {
      id: "about",
      href: "/about",
      label: labels.about,
      tagline: labels.aboutTag,
      accent: COBALT,
      image: "/images/projects/sertania-jacu-high.png",
      imagePosition: "50% 22%",
    },
    {
      id: "studio",
      href: "/studio",
      label: labels.studio,
      tagline: labels.studioTag,
      accent: COBALT,
      image: "/images/projects/medieval-assets-cover.jpg",
      imagePosition: "50% 50%",
    },
    {
      id: "contact",
      href: "/contact",
      label: labels.contact,
      tagline: labels.contactTag,
      accent: TERRACOTTA,
      image: "/images/projects/pixel-living-room-cover.jpg",
      imagePosition: "50% 50%",
    },
  ];

  const tiles: HubTileItem[] = allTiles
    .filter((item) => !hiddenRoutes.has(item.href))
    .map((item, idx) => ({
      ...item,
      num: String(idx + 1).padStart(2, "0"),
    }));

  const hoveredTile = tiles.find((tile) => tile.id === hoveredId) ?? null;
  const renderedTile = tiles.find((tile) => tile.id === renderedSection) ?? null;

  const quickSocialLinks = [
    { label: "ArtStation", href: PROFILE.links.artstation, icon: ArtStationIcon },
    { label: "Sketchfab", href: PROFILE.links.sketchfab, icon: SketchfabIcon },
    { label: "LinkedIn", href: PROFILE.links.linkedin, icon: LinkedInIcon },
    { label: "Behance", href: PROFILE.links.behance, icon: BehanceIcon },
    { label: "Instagram", href: PROFILE.links.instagram, icon: InstagramIcon },
  ];

  const cvHref = locale === "pt" ? PROFILE.cv.pt : PROFILE.cv.en;

  const getCornerAlignClass = (idx: number, total: number) => {
    if (total !== 4) {
      return "items-start justify-end text-left";
    }
    switch (idx) {
      case 0:
        return "items-start justify-end sm:items-start sm:justify-start text-left";
      case 1:
        return "items-start justify-end sm:items-end sm:justify-start sm:text-right";
      case 2:
        return "items-start justify-end text-left";
      case 3:
        return "items-start justify-end sm:items-end sm:justify-end sm:text-right";
      default:
        return "items-start justify-end text-left";
    }
  };

  return (
    <div className="relative flex h-dvh w-full flex-col overflow-hidden bg-[var(--bg-canvas)] text-[var(--ink-primary)] transition-colors duration-300">
      {/* Main Unified Stage: Mobile Brand Header + 2x2 Bento Hub underneath + Rising Prancheta Sheet */}
      <div className="relative flex flex-1 min-h-0 flex-col overflow-hidden bg-[#0b0d12]">
        {/* Mobile-Only Sharp Top Brand Bar (44px tall — stays peeking above expanded mobile sheets!) */}
        <header className="flex h-11 shrink-0 items-center justify-between border-b border-white/10 bg-[var(--bg-surface)] px-3.5 sm:hidden">
          <div className="flex items-center gap-2">
            <DieicoMark size={22} className="text-[var(--ink-primary)]" />
            <h1 className="font-display text-base font-bold leading-none tracking-[-0.04em] text-[var(--ink-primary)]">
              Dieico<span className="text-[var(--accent-terracotta)]">.</span>
            </h1>
          </div>
          <p className="font-mono-tech text-[9px] uppercase tracking-widest text-[var(--ink-secondary)]">
            {labels.role}
          </p>
        </header>

        {/* 2x2 Full-Viewport Sharp Bento Hub */}
        <div
          aria-hidden={isSectionExpanded}
          className={`group/bento grid flex-1 min-h-0 w-full gap-0 select-none ${
            tiles.length === 4
              ? "grid-cols-1 grid-rows-4 sm:grid-cols-2 sm:grid-rows-2"
              : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {tiles.map((tile, idx) => {
            const isHovered = hoveredId === tile.id;
            const isRightAligned = tiles.length === 4 && (idx === 1 || idx === 3);

            return (
              <button
                key={tile.id}
                type="button"
                onClick={() => openSection(tile.id)}
                onMouseEnter={() => setHoveredId(tile.id)}
                onMouseLeave={() =>
                  setHoveredId((prev) => (prev === tile.id ? null : prev))
                }
                onFocus={() => setHoveredId(tile.id)}
                onBlur={() =>
                  setHoveredId((prev) => (prev === tile.id ? null : prev))
                }
                className="group relative flex h-full w-full overflow-hidden rounded-none bg-[#0e1016] text-white ring-1 ring-inset ring-white/10 transition-all duration-500 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#2563EB] sm:group-hover/bento:brightness-[0.52] sm:hover:!brightness-100"
              >
                {/* Background 3D Artwork */}
                <img
                  src={tile.image}
                  alt=""
                  aria-hidden="true"
                  style={{ objectPosition: tile.imagePosition ?? "50% 50%" }}
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55 transition-all duration-700 ease-out group-hover:scale-[1.05] group-hover:opacity-90"
                />

                {/* Clean directional dark scrim */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
                    tiles.length === 4 && idx < 2
                      ? "bg-gradient-to-b from-black/80 via-black/35 to-black/55 group-hover:from-black/75 group-hover:via-black/15 group-hover:to-black/30"
                      : "bg-gradient-to-t from-black/80 via-black/35 to-black/55 group-hover:from-black/75 group-hover:via-black/15 group-hover:to-black/30"
                  }`}
                />

                {/* Sharp accent hairline on hover */}
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: tile.accent }}
                  className={`pointer-events-none absolute inset-x-0 h-[3px] transition-opacity duration-300 ${
                    tiles.length === 4 && idx < 2 ? "top-0" : "bottom-0"
                  } ${isHovered ? "opacity-100" : "opacity-0"}`}
                />

                {/* Quadrant Label */}
                <div
                  className={`relative z-10 flex h-full w-full flex-col p-5 sm:p-8 lg:p-10 ${getCornerAlignClass(
                    idx,
                    tiles.length
                  )}`}
                >
                  <div
                    className={`flex items-center gap-2 ${
                      isRightAligned ? "sm:flex-row-reverse" : ""
                    }`}
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-none"
                      style={{ backgroundColor: tile.accent }}
                    />
                    <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-widest text-white/70">
                      {tile.num}
                    </span>
                  </div>

                  <div
                    className={`mt-1 flex items-center gap-2 ${
                      isRightAligned ? "sm:flex-row-reverse" : ""
                    }`}
                  >
                    <h2 className="font-display text-2xl font-bold tracking-tight text-white drop-shadow sm:text-3xl lg:text-4xl">
                      {tile.label}
                    </h2>
                    <ArrowUpRight className="h-5 w-5 text-white/60 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white sm:h-6 sm:w-6" />
                  </div>

                  <p className="font-mono-tech mt-1 text-[11px] uppercase tracking-wider text-white/65 transition-colors duration-300 group-hover:text-white/95">
                    {tile.tagline}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* CENTRAL SHARP BRAND BLOCK — dead-center on the 2x2 intersection */}
        <div
          aria-hidden={isSectionExpanded}
          className={`pointer-events-none absolute inset-0 z-20 hidden items-center justify-center transition-all duration-300 sm:flex ${
            isSectionExpanded ? "scale-95 opacity-0" : "scale-100 opacity-100"
          }`}
        >
          <div
            style={
              hoveredTile ? { borderColor: hoveredTile.accent } : undefined
            }
            className="flex flex-col items-center justify-center rounded-none border border-[var(--border-strong)] bg-[var(--bg-surface)]/95 px-7 py-6 shadow-2xl backdrop-blur-md transition-colors duration-300"
          >
            <DieicoMark size={42} className="text-[var(--ink-primary)]" />
            <h1 className="font-display mt-2.5 text-center text-2xl font-bold tracking-[-0.04em] text-[var(--ink-primary)] sm:text-3xl">
              Dieico<span className="text-[var(--accent-terracotta)]">.</span>
            </h1>
            <p className="font-mono-tech mt-1 text-center text-[10px] uppercase tracking-widest text-[var(--ink-secondary)]">
              {labels.role}
            </p>
          </div>
        </div>

        {/* CLICKABLE HUB PEEK BACKDROP — stays steady during sheet swaps, fades out on Hub return */}
        {(activeSection || renderedSection) && (
          <button
            type="button"
            onClick={() => closeToHub(true)}
            aria-label={labels.backdropHint}
            title={labels.backdropHint}
            className={`absolute inset-0 z-[25] cursor-pointer bg-black/50 backdrop-blur-[2px] transition-opacity duration-300 hover:bg-black/30 ${
              activeSection
                ? "opacity-100"
                : "pointer-events-none opacity-0"
            }`}
          />
        )}

        {/* RISING PRANCHETA / CLIPBOARD SHEET — slides down on swap, then next slides up */}
        {renderedSection && (
          <div
            style={{
              transform: isSectionExpanded
                ? "translate3d(0, 0, 0)"
                : "translate3d(0, 100%, 0)",
              borderTopColor: renderedTile?.accent ?? "var(--accent-cobalt)",
              transition: isSectionExpanded
                ? "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)"
                : "transform 260ms cubic-bezier(0.4, 0, 1, 1)",
            }}
            className="absolute inset-x-0 top-11 bottom-0 z-30 flex flex-col overflow-hidden rounded-none border-x border-t-2 border-x-[var(--border-strong)] bg-[var(--bg-canvas)] shadow-[0_-24px_60px_rgba(0,0,0,0.65)] will-change-transform sm:inset-x-5 sm:top-10 md:inset-x-8"
          >
            {/* Floating Sharp Back-to-Hub Arrow (reverses expansion animation) */}
            <button
              type="button"
              onClick={() => closeToHub(true)}
              aria-label={labels.backToHub}
              title={`${labels.backToHub} (ESC)`}
              className={`absolute top-2 left-3 z-40 inline-flex items-center gap-1.5 rounded-none border border-[var(--border-strong)] bg-[var(--bg-surface)]/92 px-2.5 py-1.5 text-[11px] font-semibold text-[var(--ink-primary)] shadow-md backdrop-blur-md transition-all duration-300 hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white cursor-pointer ${
                isSectionExpanded
                  ? "translate-x-0 opacity-100"
                  : "pointer-events-none -translate-x-2 opacity-0"
              }`}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="font-mono-tech uppercase tracking-wider">
                {labels.backToHub}
              </span>
            </button>

            {/* Real Section Content */}
            <div className="min-h-0 flex-1 overflow-hidden">
              {renderedSection === "cases" && (
                <CasesPage
                  projects={projects}
                  embedded
                  localeOverride={locale}
                />
              )}
              {renderedSection === "games" && (
                <GamesPage games={games} embedded localeOverride={locale} />
              )}
              {renderedSection === "about" && (
                <AboutPage
                  customExperiences={experiences}
                  embedded
                  localeOverride={locale}
                />
              )}
              {renderedSection === "contact" && (
                <ContactPage embedded localeOverride={locale} />
              )}
              {renderedSection === "studio" && <StudioPage />}
            </div>
          </div>
        )}
      </div>

      {/* UNIFIED SHARP BOTTOM MENU BAR (Single-row app dock on mobile + full bar on desktop) */}
      <nav
        aria-label="Primary navigation"
        className="relative z-40 shrink-0 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]"
      >
        {/* MOBILE UPWARD DRAWER (Socials, CV PDF, Theme, Language) */}
        {mobileDrawerOpen && (
          <div className="absolute inset-x-0 bottom-full z-50 space-y-3 border-t border-[var(--border-strong)] bg-[var(--bg-surface)] p-4 shadow-2xl sm:hidden">
            {/* Social Icons */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1">
                {quickSocialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={social.label}
                      title={social.label}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-none border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)]"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>

              <a
                href={cvHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-9 items-center gap-1.5 rounded-none bg-[var(--btn-primary-bg)] px-3 font-mono-tech text-xs font-semibold text-[var(--btn-primary-ink)] transition-colors hover:bg-[#2563EB] hover:text-white"
              >
                <Download className="h-3.5 w-3.5" />
                <span>{labels.cvLabel}</span>
              </a>
            </div>

            {/* Theme + Language */}
            <div className="flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3">
              <button
                type="button"
                onClick={handleToggleTheme}
                className="inline-flex h-9 items-center gap-2 rounded-none border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-xs font-semibold text-[var(--ink-primary)] cursor-pointer"
              >
                <span className="theme-toggle__dark-option items-center justify-center">
                  <Moon className="h-3.5 w-3.5" />
                </span>
                <span className="theme-toggle__light-option items-center justify-center">
                  <Sun className="h-3.5 w-3.5" />
                </span>
                <span>{labels.toggleTheme}</span>
              </button>

              <div
                className="inline-flex items-center border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-0.5"
                role="group"
                aria-label="Language switcher"
              >
                {(["pt", "en", "zh"] as const).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => {
                      saveLocale(code);
                      setLocale(code);
                    }}
                    className={`rounded-none px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      code !== "zh" ? "font-mono-tech uppercase" : ""
                    } ${
                      locale === code
                        ? "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-ink)]"
                        : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                    }`}
                  >
                    {code === "zh" ? "中文" : code.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* MOBILE 1-ROW THUMB DOCK (< sm) */}
        <div className="flex h-12 items-stretch sm:hidden">
          {tiles.map((tile) => {
            const isActive = activeSection === tile.id;
            const SectionIcon =
              tile.id === "cases"
                ? Box
                : tile.id === "games"
                  ? Gamepad2
                  : tile.id === "about"
                    ? User
                    : tile.id === "studio"
                      ? Compass
                      : Sparkles;
            return (
              <button
                key={tile.id}
                type="button"
                onClick={() => {
                  if (isActive) closeToHub(true);
                  else openSection(tile.id);
                }}
                style={
                  isActive
                    ? { borderTopColor: tile.accent }
                    : undefined
                }
                className={`relative flex flex-1 flex-col items-center justify-center gap-0.5 rounded-none border-r border-[var(--border-subtle)] px-1 text-[10px] font-semibold transition-all duration-300 ease-out cursor-pointer ${
                  isActive
                    ? "z-10 -translate-y-1.5 border-t-2 border-x border-x-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] shadow-[0_-4px_14px_rgba(0,0,0,0.35)]"
                    : "text-[var(--ink-secondary)] hover:bg-[var(--bg-muted)] hover:text-[var(--ink-primary)]"
                }`}
              >
                <SectionIcon className="h-3.5 w-3.5" />
                <span className="truncate">{tile.label}</span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setMobileDrawerOpen((prev) => !prev)}
            aria-label={mobileDrawerOpen ? "Fechar menu" : "Mais opções"}
            aria-expanded={mobileDrawerOpen}
            className={`inline-flex w-12 shrink-0 items-center justify-center rounded-none transition-colors cursor-pointer ${
              mobileDrawerOpen
                ? "bg-[#2563EB] text-white"
                : "text-[var(--ink-primary)] hover:bg-[var(--bg-muted)]"
            }`}
          >
            {mobileDrawerOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>

        {/* DESKTOP FULL BOTTOM BAR (>= sm) */}
        <div className="hidden items-center justify-between gap-2 px-5 py-2 sm:flex">
          {/* Left: Back/Brand + Section Navigation */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (activeSection) closeToHub(true);
              }}
              aria-label="Dieico Hub"
              className={`inline-flex items-center gap-1.5 rounded-none px-1.5 py-1 text-left transition-colors ${
                activeSection
                  ? "cursor-pointer hover:bg-[var(--bg-muted)]"
                  : "cursor-default"
              }`}
            >
              {activeSection && (
                <ArrowLeft className="h-3.5 w-3.5 text-[var(--accent-cobalt)]" />
              )}
              <DieicoMark size={20} className="text-[var(--ink-primary)]" />
              <span className="font-display text-sm font-bold tracking-[-0.04em] text-[var(--ink-primary)]">
                Dieico<span className="text-[var(--accent-terracotta)]">.</span>
              </span>
            </button>

            <span
              aria-hidden="true"
              className="h-4 w-px bg-[var(--border-subtle)]"
            />

            <div className="flex flex-wrap items-center gap-1">
              {tiles.map((tile) => {
                const isActive = activeSection === tile.id;
                return (
                  <button
                    key={tile.id}
                    type="button"
                    onClick={() => {
                      if (isActive) closeToHub(true);
                      else openSection(tile.id);
                    }}
                    style={
                      isActive
                        ? { borderTopColor: tile.accent }
                        : undefined
                    }
                    className={`relative rounded-none px-3 py-1.5 text-xs font-semibold transition-all duration-300 ease-out cursor-pointer ${
                      isActive
                        ? "z-10 -translate-y-2 border-t-2 border-x border-b border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] shadow-[0_-6px_18px_rgba(0,0,0,0.4)]"
                        : "text-[var(--ink-secondary)] hover:bg-[var(--bg-muted)] hover:text-[var(--ink-primary)]"
                    }`}
                  >
                    {tile.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Quick Recruiter Links (Socials + CV PDF) + Theme + Language */}
          <div className="flex items-center gap-1.5">
            <div className="hidden items-center gap-0.5 md:flex">
              {quickSocialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    title={social.label}
                    className="inline-flex h-7 w-7 items-center justify-center rounded-none text-[var(--ink-secondary)] transition-colors hover:bg-[var(--bg-muted)] hover:text-[var(--ink-primary)]"
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </a>
                );
              })}
            </div>

            <a
              href={cvHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-none border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-2.5 py-1 font-mono-tech text-[11px] font-semibold text-[var(--ink-primary)] transition-colors hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white"
            >
              <Download className="h-3 w-3" />
              <span>{labels.cvLabel}</span>
            </a>

            <button
              type="button"
              onClick={handleToggleTheme}
              title={labels.toggleTheme}
              aria-label={labels.toggleTheme}
              className="inline-flex h-7 w-7 items-center justify-center rounded-none border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)] cursor-pointer"
            >
              <span className="theme-toggle__dark-option items-center justify-center">
                <Moon className="h-3.5 w-3.5" />
              </span>
              <span className="theme-toggle__light-option items-center justify-center">
                <Sun className="h-3.5 w-3.5" />
              </span>
            </button>

            <div
              className="inline-flex items-center border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-0.5"
              role="group"
              aria-label="Language switcher"
            >
              {(["pt", "en", "zh"] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => {
                    saveLocale(code);
                    setLocale(code);
                  }}
                  className={`rounded-none px-2 py-0.5 text-[11px] font-semibold transition-colors cursor-pointer ${
                    code !== "zh" ? "font-mono-tech uppercase" : ""
                  } ${
                    locale === code
                      ? "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-ink)]"
                      : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  {code === "zh" ? "中文" : code.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
}
