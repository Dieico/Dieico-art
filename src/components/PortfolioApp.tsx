"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Lenis from "lenis";
import {
  ArrowDown,
  ArrowUpRight,
  Box,
  Download,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Moon,
  Pause,
  Play,
  Sun,
} from "lucide-react";
import {
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  UI_COPY,
  type Locale,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";
import type { PortfolioSection, ShaderMode } from "./HeroScene";
import { ProjectDialog } from "./ProjectDialog";
import {
  DEFAULT_VISUAL_CONFIG,
  VisualStudioPanel,
  type VisualStudioConfig,
} from "./VisualStudioPanel";

const HeroScene = dynamic(
  () => import("./HeroScene").then((mod) => mod.HeroScene),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-[var(--ink-secondary)]">
        <Box className="h-8 w-8 animate-pulse text-[var(--accent-cobalt)]" />
        <span className="font-mono-tech text-xs uppercase tracking-widest">
          Loading 3D Studio...
        </span>
      </div>
    ),
  }
);

const SECTION_ORDER: PortfolioSection[] = [
  "hero",
  "work",
  "about",
  "experience",
  "contact",
];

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

export function PortfolioApp({
  projects = PROJECTS,
}: {
  projects?: ProjectItem[];
}) {
  const [locale, setLocale] = useState<Locale>("pt");
  const [shaderMode, setShaderMode] = useState<ShaderMode>("lit");
  const [motionPaused, setMotionPaused] = useState(false);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("all");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [activeSection, setActiveSection] = useState<PortfolioSection>("hero");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);
  const [visualConfig, setVisualConfig] = useState<VisualStudioConfig>(
    DEFAULT_VISUAL_CONFIG
  );

  const t = UI_COPY[locale];

  // Mount only a single WebGL canvas at a time (desktop overlay vs mobile inline)
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Sync dark mode state with stored override, cross-tab storage events, and OS preference changes
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    const updateResolvedTheme = () => {
      const stored = getStoredColorScheme();
      syncMetaColorScheme(stored);
      setIsDarkTheme(stored ? stored === "dark" : mediaQuery.matches);
    };

    const handleStorage = (event: StorageEvent) => {
      if (event.key === "color-scheme" || event.key === null) {
        updateResolvedTheme();
      }
    };

    updateResolvedTheme();
    mediaQuery.addEventListener("change", updateResolvedTheme);
    window.addEventListener("storage", handleStorage);

    return () => {
      mediaQuery.removeEventListener("change", updateResolvedTheme);
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  // Two-state toggle: switches to opposite of currently rendered scheme;
  // reverts to system default (removes stored override) when target matches OS preference.
  const handleToggleTheme = () => {
    const systemDark = getSystemPrefersDark();
    const systemScheme: "light" | "dark" = systemDark ? "dark" : "light";
    const stored = getStoredColorScheme();
    const rendered: "light" | "dark" = stored ?? systemScheme;
    const target: "light" | "dark" = rendered === "dark" ? "light" : "dark";

    let nextStored: "light" | "dark" | null;
    if (target === systemScheme) {
      nextStored = null;
      try {
        localStorage.removeItem("color-scheme");
      } catch {
        // Still apply theme even if storage is blocked
      }
    } else {
      nextStored = target;
      try {
        localStorage.setItem("color-scheme", target);
      } catch {
        // Still apply theme even if storage is blocked
      }
    }

    syncMetaColorScheme(nextStored);
    setIsDarkTheme(target === "dark");
  };

  // Track scroll progress & active section so the floating 3D character reacts as you scroll
  useEffect(() => {
    const handleScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        docHeight > 0 ? Math.min(Math.max(window.scrollY / docHeight, 0), 1) : 0;
      setScrollProgress(progress);

      const viewportMid = window.scrollY + window.innerHeight * 0.42;
      let current: PortfolioSection = "hero";

      for (const id of SECTION_ORDER) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= viewportMid) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  // Fallback for browsers without native CSS view() scroll-driven animations
  useEffect(() => {
    if (
      typeof window === "undefined" ||
      CSS.supports("(animation-timeline: view()) and (animation-range: entry)") ||
      !window.matchMedia("(prefers-reduced-motion: no-preference)").matches
    ) {
      return;
    }

    const elements = Array.from(
      document.querySelectorAll<HTMLElement>(".scroll-reveal")
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          const ratio = Math.min(Math.max(entry.intersectionRatio / 0.35, 0), 1);
          el.style.opacity = String(0.25 + ratio * 0.75);
          el.style.transform = `translateY(${(1 - ratio) * 24}px) scale(${0.97 + ratio * 0.03})`;
        }
      },
      { threshold: Array.from({ length: 21 }, (_, i) => i / 20) }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [activeCategory]);

  // Buttery smooth inertia wheel scrolling via Lenis (disabled when user prefers reduced motion)
  useEffect(() => {
    if (
      typeof window === "undefined" ||
      !window.matchMedia("(prefers-reduced-motion: no-preference)").matches
    ) {
      return;
    }

    const html = document.documentElement;
    const prevScrollBehavior = html.style.scrollBehavior;
    html.style.scrollBehavior = "auto";

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      html.style.scrollBehavior = prevScrollBehavior;
    };
  }, []);

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const categories: ProjectCategory[] = [
    "all",
    "environments",
    "characters",
  ];

  const shaderOptions: { id: ShaderMode; label: string }[] = [
    { id: "lit", label: t.hero.shaderLit },
    { id: "clay", label: t.hero.shaderClay },
    { id: "wireframe", label: t.hero.shaderWire },
  ];

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--ink-primary)] transition-colors duration-300">
      {/* Sticky Minimal Swiss Header */}
      <header className="sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[var(--bg-header)] backdrop-blur-md">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a
            href="#hero"
            className="font-display flex items-center gap-2.5 text-lg font-bold tracking-tight"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--btn-primary-bg)] font-mono-tech text-xs font-bold text-[var(--btn-primary-ink)]">
              DL
            </span>
            <span>Diego Linhares</span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 text-sm font-medium text-[var(--ink-secondary)] md:flex"
          >
            <a
              href="#work"
              className={`transition-colors hover:text-[var(--ink-primary)] ${
                activeSection === "work"
                  ? "font-semibold text-[var(--ink-primary)]"
                  : ""
              }`}
            >
              {t.nav.work}
            </a>
            <a
              href="#about"
              className={`transition-colors hover:text-[var(--ink-primary)] ${
                activeSection === "about"
                  ? "font-semibold text-[var(--ink-primary)]"
                  : ""
              }`}
            >
              {t.nav.about}
            </a>
            <a
              href="#experience"
              className={`transition-colors hover:text-[var(--ink-primary)] ${
                activeSection === "experience"
                  ? "font-semibold text-[var(--ink-primary)]"
                  : ""
              }`}
            >
              {t.nav.experience}
            </a>
            <a
              href="#contact"
              className={`transition-colors hover:text-[var(--ink-primary)] ${
                activeSection === "contact"
                  ? "font-semibold text-[var(--ink-primary)]"
                  : ""
              }`}
            >
              {t.nav.contact}
            </a>
          </nav>

          <div className="flex items-center gap-2">
            {/* Two-state Dark Mode Toggle (CSS-branched icons + accessible text) */}
            <button
              type="button"
              onClick={handleToggleTheme}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)] cursor-pointer"
              title={
                locale === "pt"
                  ? "Alternar tema claro/noturno"
                  : "Toggle light/dark theme"
              }
            >
              <span className="theme-toggle__dark-option items-center justify-center">
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="sr-only">
                  {locale === "pt"
                    ? "Mudar para modo noturno"
                    : "Switch to dark theme"}
                </span>
              </span>
              <span className="theme-toggle__light-option items-center justify-center">
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="sr-only">
                  {locale === "pt"
                    ? "Mudar para modo claro"
                    : "Switch to light theme"}
                </span>
              </span>
            </button>

            {/* PT / EN Toggle */}
            <div
              className="inline-flex rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-0.5"
              role="group"
              aria-label="Language switcher"
            >
              <button
                type="button"
                onClick={() => setLocale("pt")}
                className={`rounded-full px-2.5 py-1 font-mono-tech text-xs font-semibold transition-colors cursor-pointer ${
                  locale === "pt"
                    ? "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-ink)]"
                    : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                }`}
              >
                PT
              </button>
              <button
                type="button"
                onClick={() => setLocale("en")}
                className={`rounded-full px-2.5 py-1 font-mono-tech text-xs font-semibold transition-colors cursor-pointer ${
                  locale === "en"
                    ? "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-ink)]"
                    : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                }`}
              >
                EN
              </button>
            </div>

            <a
              href={locale === "pt" ? PROFILE.cv.pt : PROFILE.cv.en}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-1.5 rounded-full bg-[var(--btn-primary-bg)] px-4 py-2 text-xs font-semibold text-[var(--btn-primary-ink)] transition-colors hover:bg-[#2563EB] hover:text-white sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{t.nav.cv}</span>
            </a>
          </div>
        </div>
        {/* Smooth scroll-driven progress accent line */}
        <div
          aria-hidden="true"
          className="scroll-progress-bar h-[2px] w-full bg-gradient-to-r from-[#2563EB] via-[#60a5fa] to-[#e85d3f]"
        />
      </header>

      {/* FULL EDITORIAL CONTENT + FLOATING 3D COMPANION OVERLAY ON THE RIGHT */}
      <div
        className="relative mx-auto"
        style={{ maxWidth: `${visualConfig.contentMaxWidth}px` }}
      >
        {/* MAIN SCROLLING CONTENT */}
        <main className="w-full lg:pr-56 xl:pr-64">
          {/* HERO SECTION */}
          <section
            id="hero"
            className="relative px-5 py-10 sm:px-10 lg:flex lg:min-h-[calc(100vh-61px)] lg:flex-col lg:justify-center lg:py-14"
          >
            <div className="max-w-xl space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink-primary)] shadow-xs">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <span>{t.hero.badge}</span>
              </div>

              <div className="space-y-3">
                <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--accent-cobalt)]">
                  {t.hero.eyebrow}
                </p>
                <h1 className="font-display text-4xl font-bold leading-[1.04] tracking-tight text-[var(--ink-primary)] sm:text-6xl">
                  {t.hero.headlineLine1}
                  <br />
                  {t.hero.headlineLine2}{" "}
                  <span className="text-[var(--accent-terracotta)]">
                    {t.hero.headlineAccent}
                  </span>
                </h1>
              </div>

              <p className="text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
                {t.hero.description}
              </p>

              {/* Mobile-only inline 3D viewport (compact, transparent background) */}
              {!isDesktop && (
                <div className="relative h-[210px] w-full overflow-hidden bg-transparent lg:hidden">
                  <HeroScene
                    shaderMode={shaderMode}
                    paused={motionPaused}
                    activeSection={activeSection}
                    scrollProgress={scrollProgress}
                    isDarkTheme={isDarkTheme}
                  />
                  <div className="absolute right-2 bottom-2 left-2 z-10 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setMotionPaused((prev) => !prev)}
                      className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-pill)] px-2.5 py-1 font-mono-tech text-[11px] font-medium text-[var(--ink-primary)] backdrop-blur-sm"
                    >
                      {motionPaused ? (
                        <>
                          <Play className="h-3 w-3" />
                          <span>{t.hero.playMotion}</span>
                        </>
                      ) : (
                        <>
                          <Pause className="h-3 w-3" />
                          <span>{t.hero.pauseMotion}</span>
                        </>
                      )}
                    </button>
                    <div className="inline-flex rounded-full border border-[var(--border-subtle)] bg-[var(--bg-pill)] p-0.5 backdrop-blur-sm">
                      {shaderOptions.map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setShaderMode(opt.id)}
                          className={`rounded-full px-2.5 py-1 font-mono-tech text-[11px] font-semibold ${
                            shaderMode === opt.id
                              ? "bg-[#2563EB] text-white"
                              : "text-[var(--ink-secondary)]"
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--btn-primary-bg)] px-6 py-3.5 text-sm font-semibold text-[var(--btn-primary-ink)] transition-colors hover:bg-[#2563EB] hover:text-white"
                >
                  <span>{t.hero.ctaPrimary}</span>
                  <ArrowDown className="h-4 w-4 scroll-bob" />
                </a>
                <a
                  href={locale === "pt" ? PROFILE.cv.pt : PROFILE.cv.en}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-6 py-3.5 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--ink-primary)]"
                >
                  <Download className="h-4 w-4" />
                  <span>{t.hero.ctaSecondary}</span>
                </a>
              </div>

              {/* Quick Social Strip */}
              <div className="flex flex-wrap items-center gap-5 pt-2 text-xs font-medium text-[var(--ink-secondary)]">
                <a
                  href={PROFILE.links.artstation}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[var(--ink-primary)]"
                >
                  ArtStation <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={PROFILE.links.sketchfab}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[var(--ink-primary)]"
                >
                  Sketchfab <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[var(--ink-primary)]"
                >
                  LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={PROFILE.links.behance}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[var(--ink-primary)]"
                >
                  Behance <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <span className="inline-flex items-center gap-1 opacity-80">
                  <MapPin className="h-3.5 w-3.5" />
                  {PROFILE.location}
                </span>
              </div>
            </div>
          </section>

          {/* SELECTED WORKS / PROJECTS GALLERY (Compact height) */}
          <section id="work" className="px-5 py-10 sm:px-10 sm:py-12">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="space-y-1.5">
                <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--accent-cobalt)]">
                  {t.work.eyebrow}
                </p>
                <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                  {t.work.title}
                </h2>
              </div>

              {/* Category Filters */}
              <div className="flex flex-wrap gap-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      activeCategory === cat
                        ? "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-ink)]"
                        : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
                    }`}
                  >
                    {t.work.filters[cat]}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-4">
              {filteredProjects.map((project) => {
                const content = project[locale];

                return (
                  <article
                    key={project.id}
                    style={{ borderRadius: "var(--studio-card-radius, 16px)" }}
                    className="scroll-reveal group grid overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-shadow duration-300 hover:shadow-[0_18px_40px_-20px_rgba(0,0,0,0.28)] sm:grid-cols-12"
                  >
                    {/* Standardized Left Image */}
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="relative block h-44 w-full overflow-hidden bg-[#151821] text-left cursor-pointer sm:col-span-5 sm:h-full sm:min-h-[188px]"
                      aria-label={`${t.work.viewCase}: ${content.title}`}
                    >
                      {project.coverImage ? (
                        <img
                          src={project.coverImage}
                          alt={content.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                        />
                      ) : (
                        <div className="studio-grid-bg flex h-full w-full flex-col items-center justify-center gap-2 bg-[#151821] p-4 text-white/80">
                          <Layers
                            className="h-7 w-7"
                            style={{ color: project.accent }}
                          />
                          <span className="font-mono-tech text-[10px] uppercase tracking-widest">
                            {project.engine} • {t.work.wipBadge}
                          </span>
                        </div>
                      )}

                      <span className="font-mono-tech absolute top-2.5 left-2.5 rounded-full bg-black/70 px-2.5 py-0.5 text-[10px] font-semibold text-white backdrop-blur-sm">
                        {project.year}
                      </span>
                    </button>

                    {/* Standardized Right Text Content */}
                    <div className="flex flex-col justify-between gap-3 p-4 sm:col-span-7 sm:p-5">
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-1.5">
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: project.accent }}
                          />
                          <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[var(--ink-secondary)]">
                            {project.engine}
                          </span>
                        </div>
                        <h3 className="font-display text-lg font-bold tracking-tight text-[var(--ink-primary)] sm:text-xl">
                          {content.title}
                        </h3>
                        <p className="line-clamp-2 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
                          {content.summary}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                        <div className="flex flex-wrap gap-1.5">
                          {project.software.map((sw) => (
                            <span
                              key={sw}
                              className="rounded-full bg-[var(--bg-muted)] px-2.5 py-0.5 font-mono-tech text-[10px] font-medium text-[var(--ink-body)]"
                            >
                              {sw}
                            </span>
                          ))}
                        </div>

                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:text-[var(--accent-cobalt)] cursor-pointer"
                        >
                          <span>{t.work.viewCase}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* ABOUT & TECHNICAL PIPELINE */}
          <section id="about" className="px-5 py-10 sm:px-10 sm:py-14">
            <div className="scroll-reveal space-y-8 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8">
              <div className="space-y-4">
                <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
                  {t.about.eyebrow}
                </p>
                <h2 className="font-display text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
                  {t.about.title}
                </h2>
                <p className="text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                  {t.about.p1}
                </p>
                <p className="text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                  {t.about.p2}
                </p>

                {/* Key Metrics */}
                <div className="grid grid-cols-3 gap-4 border-t border-[var(--border-subtle)] pt-5">
                  {t.about.stats.map((stat) => (
                    <div key={stat.label}>
                      <p className="font-display text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl">
                        {stat.value}
                      </p>
                      <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technical Stack Cards */}
              <div className="space-y-3">
                <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--ink-secondary)]">
                  {t.about.skillsTitle}
                </p>
                <div className="grid gap-3">
                  {t.about.skillGroups.map((group) => (
                    <div
                      key={group.name}
                      className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-muted)] p-4"
                    >
                      <h3 className="font-display text-sm font-bold text-[var(--ink-primary)]">
                        {group.name}
                      </h3>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {group.items.map((item) => (
                          <span
                            key={item}
                            className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs font-medium text-[var(--ink-primary)]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* EXPERIENCE & EDUCATION */}
          <section id="experience" className="px-5 py-10 sm:px-10 sm:py-14">
            <div className="space-y-2">
              <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--accent-cobalt)]">
                {t.experience.eyebrow}
              </p>
              <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                {t.experience.title}
              </h2>
            </div>

            <div className="mt-8 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
              {EXPERIENCES.map((exp) => (
                <div
                  key={`${exp.company}-${exp.period.en}`}
                  className="scroll-reveal grid gap-3 py-5 sm:grid-cols-12"
                >
                  <div className="sm:col-span-4">
                    <p className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--ink-secondary)]">
                      {exp.period[locale]}
                    </p>
                    <p className="mt-1 text-xs text-[var(--ink-secondary)] opacity-80">
                      {exp.location}
                    </p>
                  </div>
                  <div className="space-y-1.5 sm:col-span-8">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
                        {exp.role[locale]}
                      </h3>
                      <span className="font-mono-tech text-xs font-medium text-[var(--accent-cobalt)]">
                        {exp.company}
                      </span>
                    </div>
                    <ul className="space-y-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {exp.highlights[locale].map((bullet) => (
                        <li key={bullet}>• {bullet}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            {/* Education Callout */}
            <div className="mt-6 flex items-center gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-muted)] text-[var(--accent-cobalt)]">
                <GraduationCap className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-widest text-[var(--ink-secondary)]">
                  {t.experience.educationLabel}
                </p>
                <p className="font-display text-base font-bold text-[var(--ink-primary)]">
                  {t.experience.educationDegree}
                </p>
                <p className="text-sm text-[var(--ink-secondary)]">
                  {t.experience.educationSchool}
                </p>
              </div>
            </div>
          </section>

          {/* CONTACT & FOOTER */}
          <section id="contact" className="px-5 pt-6 pb-14 sm:px-10">
            <div className="scroll-reveal rounded-3xl border border-white/10 bg-[#111318] p-7 text-white sm:p-10">
              <div className="space-y-5">
                <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#60a5fa]">
                  {t.contact.eyebrow}
                </p>
                <h2 className="font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                  {t.contact.title}
                </h2>
                <p className="max-w-xl text-sm leading-relaxed text-white/70 sm:text-base">
                  {t.contact.subtitle}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#e85d3f]"
                  >
                    <Mail className="h-4 w-4" />
                    <span>{PROFILE.email}</span>
                  </a>
                  <a
                    href={PROFILE.cv.pt}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/15"
                  >
                    <Download className="h-4 w-4" />
                    <span>{t.contact.cvPt}</span>
                  </a>
                  <a
                    href={PROFILE.cv.en}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/15"
                  >
                    <Download className="h-4 w-4" />
                    <span>{t.contact.cvEn}</span>
                  </a>
                </div>
              </div>

              <footer className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/55 sm:flex-row sm:items-center">
                <p>
                  © 2026 {PROFILE.name}. {t.contact.rights}
                </p>
                <div className="flex flex-wrap gap-5">
                  <a
                    href={PROFILE.links.artstation}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-white"
                  >
                    ArtStation
                  </a>
                  <a
                    href={PROFILE.links.sketchfab}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-white"
                  >
                    Sketchfab
                  </a>
                  <a
                    href={PROFILE.links.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-white"
                  >
                    LinkedIn
                  </a>
                  <a
                    href={PROFILE.links.behance}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-white"
                  >
                    Behance
                  </a>
                  <a
                    href={PROFILE.links.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-white"
                  >
                    Instagram
                  </a>
                </div>
              </footer>
            </div>
          </section>
        </main>

        {/* FLOATING TRANSPARENT 3D CHARACTER OVERLAY (Vertically centered on the right, click-through) */}
        {isDesktop && (
          <aside
            aria-label="Interactive 3D character companion"
            style={{
              width: `${visualConfig.modelWidth}px`,
              height: `${visualConfig.modelHeight}px`,
              right: `${visualConfig.modelRight}px`,
              top: `${visualConfig.modelTopPercent}%`,
            }}
            className="pointer-events-none fixed z-20 hidden -translate-y-1/2 items-center bg-transparent lg:flex"
          >
            {/* Persistent Transparent 3D Character Canvas (click-through) */}
            <div className="pointer-events-none h-full flex-1">
              <HeroScene
                shaderMode={shaderMode}
                paused={motionPaused}
                activeSection={activeSection}
                scrollProgress={scrollProgress}
                isDarkTheme={isDarkTheme}
              />
            </div>

            {/* Minimal Vertical Controls Rail on the Right Edge */}
            <div className="pointer-events-auto flex flex-col items-center gap-1.5 pr-1">
              <div
                className="flex flex-col items-stretch gap-1 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-pill)] p-1 shadow-sm backdrop-blur-md"
                role="group"
                aria-label="3D Viewport shading mode"
              >
                {shaderOptions.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setShaderMode(opt.id)}
                    className={`rounded-xl px-2 py-1 font-mono-tech text-[10px] font-semibold transition-colors cursor-pointer ${
                      shaderMode === opt.id
                        ? "bg-[#2563EB] text-white"
                        : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              {/* WCAG 2.2.2 Pause/Play control for persistent 3D motion */}
              <button
                type="button"
                onClick={() => setMotionPaused((prev) => !prev)}
                aria-label={motionPaused ? t.hero.playMotion : t.hero.pauseMotion}
                title={motionPaused ? t.hero.playMotion : t.hero.pauseMotion}
                className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-pill)] text-[var(--ink-primary)] shadow-sm backdrop-blur-md transition-colors hover:bg-[var(--btn-primary-bg)] hover:text-[var(--btn-primary-ink)] cursor-pointer"
              >
                {motionPaused ? (
                  <Play className="h-3 w-3" />
                ) : (
                  <Pause className="h-3 w-3" />
                )}
              </button>
            </div>
          </aside>
        )}
      </div>

      {/* Native <dialog> Case Study Modal */}
      <ProjectDialog
        project={selectedProject}
        locale={locale}
        onClose={() => setSelectedProject(null)}
      />

      {/* Live Visual Studio Editor (colors, presets, layout & 3D positioning) */}
      <VisualStudioPanel config={visualConfig} onChange={setVisualConfig} />
    </div>
  );
}
