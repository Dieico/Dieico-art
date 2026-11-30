"use client";

import { useEffect, useState } from "react";
import { Briefcase, Calendar, Download, GraduationCap, MapPin } from "lucide-react";
import {
  EXPERIENCES,
  PROFILE,
  UI_COPY,
  type ExperienceItem,
  type Locale,
} from "@/data/portfolio";
import { getStoredLocale, SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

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

interface AboutPageProps {
  customExperiences?: ExperienceItem[];
}

export function AboutPage({ customExperiences }: AboutPageProps) {
  const [locale, setLocale] = useState<Locale>("pt");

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
      // ignore storage errors
    }
    syncMetaColorScheme(nextStored);
  };

  const t = UI_COPY[locale];
  const experiences = customExperiences && customExperiences.length > 0 ? customExperiences : EXPERIENCES;

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--ink-primary)] transition-colors duration-300">
      <SiteHeader
        locale={locale}
        onLocaleChange={setLocale}
        onToggleTheme={handleToggleTheme}
        activePage="about"
      />

      <main className="mx-auto max-w-4xl space-y-10 px-5 py-10 sm:px-8 sm:py-14">
        {/* ABOUT & TECHNICAL PIPELINE */}
        <section className="space-y-7 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8">
          <div className="space-y-3.5">
            <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
              {t.about.eyebrow}
            </p>
            <h1 className="font-display max-w-2xl text-2xl font-bold leading-tight tracking-tight sm:text-4xl">
              {t.about.title}
            </h1>
            <p className="max-w-3xl text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              {t.about.p1}
            </p>
            <p className="max-w-3xl text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              {t.about.p2}
            </p>

            {/* Key Metrics */}
            <div className="grid grid-cols-3 gap-4 border-t border-[var(--border-subtle)] pt-5">
              {t.about.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-xl font-bold text-[var(--ink-primary)] sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--ink-secondary)] sm:text-sm">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Stack */}
          <div className="space-y-3.5 border-t border-[var(--border-subtle)] pt-5">
            <h2 className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--ink-secondary)]">
              {t.about.skillsTitle}
            </h2>
            <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3">
              {t.about.skillGroups.map((group) => (
                <div
                  key={group.name}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4"
                >
                  <p className="font-display text-xs font-bold text-[var(--ink-primary)] sm:text-sm">
                    {group.name}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-md bg-[var(--bg-muted)] px-2 py-0.5 text-[11px] font-medium text-[var(--ink-body)]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Resume Download Shortcut */}
          <div className="flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-5">
            <a
              href={PROFILE.cv.pt}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--btn-primary-bg)] px-4 py-2 text-xs font-semibold text-[var(--btn-primary-ink)] transition-colors hover:bg-[#2563EB] hover:text-white"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{t.contact.cvPt}</span>
            </a>
            <a
              href={PROFILE.cv.en}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--ink-primary)]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{t.contact.cvEn}</span>
            </a>
          </div>
        </section>

        {/* PROFESSIONAL EXPERIENCE TIMELINE */}
        <section className="space-y-6">
          <div className="space-y-1.5">
            <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--accent-cobalt)]">
              {t.experience.eyebrow}
            </p>
            <h2 className="font-display text-xl font-bold tracking-tight sm:text-2xl">
              {t.experience.title}
            </h2>
          </div>

          {/* Vertical Timeline Container */}
          <div className="relative pl-6 sm:pl-8 before:absolute before:top-2 before:bottom-2 before:left-[11px] before:w-[2px] before:bg-gradient-to-b before:from-[var(--accent-cobalt)] before:via-[var(--border-subtle)] before:to-transparent">
            <div className="space-y-8">
              {experiences.map((exp, idx) => (
                <div
                  key={`${exp.company}-${exp.period.pt}-${idx}`}
                  className="relative group"
                >
                  {/* Timeline Glowing Node */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[30px] sm:-left-[38px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[var(--bg-canvas)] ring-2 ring-[var(--accent-cobalt)] shadow-[0_0_10px_rgba(37,99,235,0.4)]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-cobalt)]" />
                  </span>

                  {/* Timeline Card */}
                  <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-all duration-300 hover:border-[var(--border-strong)] hover:shadow-md">
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border-subtle)] pb-2.5">
                        <div>
                          <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
                            {exp.role[locale]}
                          </h3>
                          <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-[var(--ink-secondary)]">
                            <span className="font-semibold text-[var(--accent-cobalt)]">
                              {exp.company}
                            </span>
                            <span>•</span>
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="h-3 w-3 text-[var(--ink-secondary)]" />
                              {exp.location}
                            </span>
                          </div>
                        </div>

                        <span className="inline-flex items-center gap-1.5 rounded-md bg-[var(--bg-muted)] px-2.5 py-1 font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-primary)]">
                          <Calendar className="h-3 w-3 text-[var(--accent-cobalt)]" />
                          {exp.period[locale]}
                        </span>
                      </div>

                      <ul className="space-y-1.5 pt-1 text-xs leading-relaxed text-[var(--ink-body)] sm:text-sm">
                        {exp.highlights[locale].map((bullet, bulletIdx) => (
                          <li key={bulletIdx} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-terracotta)]" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education Callout */}
          <div className="flex items-center gap-3.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--bg-muted)] text-[var(--accent-cobalt)]">
              <GraduationCap className="h-5 w-5" />
            </span>
            <div>
              <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-widest text-[var(--ink-secondary)]">
                {t.experience.educationLabel}
              </p>
              <p className="font-display text-sm font-bold text-[var(--ink-primary)] sm:text-base">
                {t.experience.educationDegree}
              </p>
              <p className="text-xs text-[var(--ink-secondary)] sm:text-sm">
                {t.experience.educationSchool}
              </p>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter locale={locale} />
    </div>
  );
}
