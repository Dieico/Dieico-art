"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import Lenis from "lenis";
import {
  ArrowDown,
  ArrowUpRight,
  Box,
  ChevronLeft,
  ChevronRight,
  Download,
  Gamepad2,
  GraduationCap,
  Layers,
  Mail,
  MessageCircle,
  Moon,
  Pause,
  Play,
  Sun,
} from "lucide-react";
import {
  EXPERIENCES,
  GAMES,
  getProtectedEmail,
  PROFILE,
  PROJECTS,
  UI_COPY,
  type Locale,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";
import type { PortfolioSection, ShaderMode } from "./HeroScene";
import { ProjectDialog } from "./ProjectDialog";
import { getStoredLocale, SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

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
  const [isDesktop, setIsDesktop] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);

  const scrollToSlide = (index: number) => {
    const el = carouselRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(index, el.children.length - 1));
    const target = el.children[clamped] as HTMLElement | undefined;
    if (target) {
      el.scrollTo({ left: target.offsetLeft, behavior: "smooth" });
      setActiveSlide(clamped);
    }
  };

  const handleCarouselScroll = () => {
    const el = carouselRef.current;
    if (!el || el.children.length === 0) return;
    let closest = 0;
    let minDist = Infinity;
    for (let i = 0; i < el.children.length; i++) {
      const child = el.children[i] as HTMLElement;
      const dist = Math.abs(child.offsetLeft - el.scrollLeft);
      if (dist < minDist) {
        minDist = dist;
        closest = i;
      }
    }
    setActiveSlide(closest);
  };

  useEffect(() => {
    setActiveSlide(0);
    if (carouselRef.current) {
      carouselRef.current.scrollTo({ left: 0, behavior: "auto" });
    }
  }, [activeCategory]);

  const handleOpenMailto = () => {
    window.location.href = `mailto:${getProtectedEmail()}`;
  };

  const t = UI_COPY[locale];

  useEffect(() => {
    setLocale(getStoredLocale());
  }, []);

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
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
      html.style.scrollBehavior = prevScrollBehavior;
    };
  }, []);

  // Pause background Lenis smooth scroll while a case study <dialog> modal is open
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (selectedProject) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [selectedProject]);

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const categories: ProjectCategory[] = [
    "all",
    "environments",
    "characters",
    "props",
  ];

  const shaderOptions: { id: ShaderMode; label: string }[] = [
    { id: "lit", label: t.hero.shaderLit },
    { id: "clay", label: t.hero.shaderClay },
    { id: "wireframe", label: t.hero.shaderWire },
  ];

  return (
    <div className="min-h-screen overflow-x-clip bg-[var(--bg-canvas)] text-[var(--ink-primary)] transition-colors duration-300">
      <SiteHeader
        locale={locale}
        onLocaleChange={setLocale}
        onToggleTheme={handleToggleTheme}
        activePage="home"
        activeSection={activeSection}
        showScrollBar
      />

      {/* FULL EDITORIAL CONTENT (3D companion comentado temporariamente — cases ocupam 100% da largura horizontal) */}
      <div className="relative mx-auto max-w-6xl">
        {/* MAIN SCROLLING CONTENT (adicionar `lg:pr-56 xl:pr-64` se reativar o 3D flutuante na direita) */}
        <main className="w-full">
          {/* HERO SECTION — Full-bleed Monk on Island 3D render background */}
          <section
            id="hero"
            className="relative px-5 py-12 sm:px-10 lg:flex lg:min-h-[calc(100vh-61px)] lg:flex-col lg:justify-center lg:py-16"
          >
            {/* Full-bleed atmospheric 3D render background (Cube Forest live looping video with instant poster) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-1/2 w-screen -translate-x-1/2 overflow-hidden"
            >
              <video
                src="/videos/cube-forest.mp4"
                poster="/images/projects/cube-forest-cover.jpg"
                autoPlay
                loop
                muted
                playsInline
                className="h-full w-full object-cover object-[76%_46%] opacity-30 sm:opacity-45 lg:opacity-90"
              />
              {/* Directional scrim: keeps left typography razor-sharp while letting the Monk & island shine on the right */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(90deg, var(--bg-canvas) 0%, var(--bg-canvas) 36%, color-mix(in srgb, var(--bg-canvas) 78%, transparent) 54%, color-mix(in srgb, var(--bg-canvas) 14%, transparent) 78%, transparent 100%)",
                }}
              />
              {/* Soft bottom & top blend into the page canvas */}
              <div
                className="absolute inset-x-0 bottom-0 h-28"
                style={{
                  background:
                    "linear-gradient(to top, var(--bg-canvas) 0%, transparent 100%)",
                }}
              />
            </div>

            <div className="relative z-10 max-w-xl space-y-6">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink-primary)] shadow-xs">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  <span>{t.hero.badge}</span>
                </div>
                <p className="font-mono-tech text-[11px] text-[var(--ink-secondary)]">
                  {t.hero.availabilityMeta}
                </p>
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

              <div className="flex flex-wrap items-center gap-3.5">
                <Link
                  href="/cases"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--btn-primary-bg)] px-6 py-3.5 text-sm font-semibold text-[var(--btn-primary-ink)] transition-colors hover:bg-[#2563EB] hover:text-white"
                >
                  <span>{t.hero.ctaPrimary}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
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
            </div>
          </section>

          {/* SOCIAL PROOF / STUDIOS & BRANDS STRIP */}
          <section
            aria-label="Studios and brands"
            className="border-y border-[var(--border-subtle)] px-5 py-6 sm:px-10"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-mono-tech shrink-0 text-[10px] font-semibold uppercase tracking-widest text-[var(--ink-secondary)]">
                {locale === "pt"
                  ? "Estúdios & Marcas"
                  : locale === "zh"
                    ? "合作工作室与品牌"
                    : "Studios & Brands"}
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold tracking-tight text-[var(--ink-primary)] opacity-80 sm:text-sm">
                <span>Faber-Castell (Roblox)</span>
                <span className="opacity-30">•</span>
                <span>Red Twig Game Studio</span>
                <span className="opacity-30">•</span>
                <span>Rebuild! Studio</span>
                <span className="opacity-30">•</span>
                <span>LDI / FlexSim</span>
                <span className="opacity-30">•</span>
                <span>GamePlan.GG</span>
              </div>
            </div>
          </section>

          {/* FEATURED HIGHLIGHTS (3 visual anchors linking to /cases and /games) */}
          <section className="px-5 py-10 sm:px-10 sm:py-14">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="space-y-1">
                <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--accent-cobalt)]">
                  {locale === "pt"
                    ? "Destaques"
                    : locale === "zh"
                      ? "精选亮点"
                      : "Featured Highlights"}
                </p>
                <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                  {locale === "pt"
                    ? "Trabalhos em Destaque"
                    : locale === "zh"
                      ? "代表作品一览"
                      : "Selected Showcase"}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
                <Link
                  href="/cases"
                  className="inline-flex items-center gap-1 text-[var(--accent-cobalt)] transition-opacity hover:opacity-80"
                >
                  <span>
                    {locale === "pt"
                      ? `Ver todos os ${projects.length} Cases`
                      : locale === "zh"
                        ? `查看全部 ${projects.length} 个案例`
                        : `View all ${projects.length} Cases`}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/games"
                  className="inline-flex items-center gap-1 text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
                >
                  <span>
                    {locale === "pt"
                      ? "Ver Jogos"
                      : locale === "zh"
                        ? "查看参与游戏"
                        : "View Games"}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
              {projects.slice(0, 2).map((project) => {
                const content = project[locale] ?? project.en;
                return (
                  <article
                    key={project.id}
                    className="group relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#141720] transition-all duration-300 hover:border-[var(--border-strong)] hover:shadow-[0_18px_40px_-20px_rgba(0,0,0,0.35)]"
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="relative block aspect-[16/10] w-full overflow-hidden text-left cursor-pointer"
                      aria-label={`${t.work.viewCase}: ${content.title}`}
                    >
                      {project.coverImage && (
                        <img
                          src={project.coverImage}
                          alt={content.title}
                          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                        />
                      )}
                      {project.sketchfabEmbedId && (
                        <span className="pointer-events-none absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-black/65 px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold text-white backdrop-blur-md ring-1 ring-white/15">
                          <Box className="h-3 w-3 text-[#60a5fa]" />
                          <span>3D</span>
                        </span>
                      )}
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-4 pt-12 pb-3.5">
                        <p className="font-mono-tech text-[10px] uppercase tracking-wider text-white/75">
                          {project.year} • {project.engine}
                        </p>
                        <h3 className="font-display truncate text-base font-bold text-white">
                          {content.title}
                        </h3>
                      </div>
                    </button>
                  </article>
                );
              })}

              {/* 3rd Highlight Card: QG Queer The Game -> /games */}
              <article className="group relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#141720] transition-all duration-300 hover:border-[var(--border-strong)] hover:shadow-[0_18px_40px_-20px_rgba(0,0,0,0.35)]">
                <Link
                  href="/games"
                  className="relative block aspect-[16/10] w-full overflow-hidden text-left"
                >
                  <img
                    src="/images/games/qg-queer.png"
                    alt="QG Queer The Game"
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                  />
                  <span className="pointer-events-none absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-black/65 px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-md ring-1 ring-white/15">
                    {locale === "pt" ? "Jogo" : locale === "zh" ? "游戏" : "Game"}
                  </span>
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-4 pt-12 pb-3.5">
                    <p className="font-mono-tech text-[10px] uppercase tracking-wider text-white/75">
                      Rebuild! Studio • itch.io
                    </p>
                    <h3 className="font-display truncate text-base font-bold text-white">
                      QG Queer The Game
                    </h3>
                  </div>
                </Link>
              </article>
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

          {/* COMPACT CLOSING CTA BANNER */}
          <section className="px-5 pt-4 pb-6 sm:px-10">
            <div className="flex flex-col items-start justify-between gap-5 rounded-3xl border border-white/10 bg-[#111318] p-7 text-white sm:flex-row sm:items-center sm:p-9">
              <div className="space-y-1.5">
                <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-widest text-[#60a5fa]">
                  {t.contact.eyebrow}
                </p>
                <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                  {t.contact.title}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleOpenMailto}
                  className="inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#e85d3f] cursor-pointer"
                >
                  <Mail className="h-4 w-4" />
                  <span>{t.contact.emailCta}</span>
                </button>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20"
                >
                  <span>{t.nav.contact}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </section>

        </main>

        {/* FLOATING TRANSPARENT 3D CHARACTER OVERLAY — COMENTADO TEMPORARIAMENTE PARA TESTE FULL-WIDTH
        {isDesktop && (
          <aside
            aria-label="Interactive 3D character companion"
            className="group pointer-events-auto fixed top-1/2 right-2 z-20 hidden h-[360px] w-[320px] -translate-y-1/2 items-center bg-transparent lg:flex xl:right-5 xl:h-[400px] xl:w-[360px]"
          >
            <div className="pointer-events-none h-full flex-1">
              <HeroScene
                shaderMode={shaderMode}
                paused={motionPaused}
                activeSection={activeSection}
                scrollProgress={scrollProgress}
                isDarkTheme={isDarkTheme}
              />
            </div>

            <div className="pointer-events-auto flex translate-x-2 flex-col items-center gap-1.5 pr-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-within:translate-x-0 group-focus-within:opacity-100">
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
        */}
      </div>

      <SiteFooter locale={locale} />

      {/* Native <dialog> Case Study Modal */}
      <ProjectDialog
        project={selectedProject}
        locale={locale}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
