"use client";

import { useState } from "react";
import Link from "next/link";
import { Download, Menu, Moon, Sun, X } from "lucide-react";
import { PROFILE, UI_COPY, type Locale } from "@/data/portfolio";
import { DieicoLogo } from "./DieicoLogo";
import siteSettings from "@/../content/settings/general.json";

export type ActivePage =
  | "home"
  | "cases"
  | "games"
  | "about"
  | "studio"
  | "contact";

interface SiteHeaderProps {
  locale: Locale;
  onLocaleChange: (next: Locale) => void;
  onToggleTheme: () => void;
  activePage: ActivePage;
  activeSection?: string;
  showScrollBar?: boolean;
}

export function getStoredLocale(): Locale {
  if (typeof window === "undefined") return "pt";
  try {
    const saved = localStorage.getItem("portfolio-locale");
    if (saved === "pt" || saved === "en" || saved === "zh") return saved;
  } catch {
    // ignore storage errors
  }
  return "pt";
}

export function saveLocale(next: Locale) {
  try {
    localStorage.setItem("portfolio-locale", next);
  } catch {
    // ignore storage errors
  }
}

export function SiteHeader({
  locale,
  onLocaleChange,
  onToggleTheme,
  activePage,
  showScrollBar = false,
}: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const t = UI_COPY[locale];

  const portfolioLabel =
    locale === "pt" ? "Portfólio" : locale === "zh" ? "作品集" : "Portfolio";

  const rawNavigation = siteSettings.navigation ?? [];
  const hiddenRoutes = new Set(
    rawNavigation.filter((item: any) => item.hidden || item.enabled === false).map((item: any) => item.href)
  );

  const defaultNavItems: { href: string; page: ActivePage; label: string }[] = [
    { href: "/cases", page: "cases", label: portfolioLabel },
    { href: "/games", page: "games", label: t.nav.games },
    { href: "/about", page: "about", label: t.nav.about },
    { href: "/studio", page: "studio", label: t.nav.studio },
    { href: "/contact", page: "contact", label: t.nav.contact },
  ];

  const navItems = defaultNavItems.filter((item) => !hiddenRoutes.has(item.href));

  const handleLocale = (next: Locale) => {
    saveLocale(next);
    onLocaleChange(next);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[var(--bg-header)] backdrop-blur-md">
      <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-3 px-4 py-3 sm:px-8 sm:py-3.5">
        {/* Brand -> returns to interactive Hub */}
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="inline-flex shrink-0 items-center text-[var(--ink-primary)] transition-opacity hover:opacity-85"
          aria-label="Dieico — Diego Linhares"
        >
          <DieicoLogo size="md" />
        </Link>

        {/* Desktop Navigation: Portfólio | Cases | Estúdio | Jogos | Contato */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 text-sm font-medium text-[var(--ink-secondary)] md:flex"
        >
          {navItems.map((item) => (
            <Link
              key={item.page}
              href={item.href}
              className={`transition-colors hover:text-[var(--ink-primary)] ${
                activePage === item.page
                  ? "font-semibold text-[var(--ink-primary)]"
                  : ""
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Two-state Dark Mode Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)] cursor-pointer"
            title={
              locale === "pt"
                ? "Alternar tema claro/noturno"
                : locale === "zh"
                  ? "切换浅色/深色主题"
                  : "Toggle light/dark theme"
            }
          >
            <span className="theme-toggle__dark-option items-center justify-center">
              <Moon className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="sr-only">Switch to dark theme</span>
            </span>
            <span className="theme-toggle__light-option items-center justify-center">
              <Sun className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="sr-only">Switch to light theme</span>
            </span>
          </button>

          {/* PT / EN / 中文 Toggle */}
          <div
            className="inline-flex rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-0.5"
            role="group"
            aria-label="Language switcher"
          >
            {(["pt", "en", "zh"] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => handleLocale(code)}
                className={`rounded-full px-2 py-1 text-[11px] font-semibold transition-colors cursor-pointer sm:px-2.5 sm:text-xs ${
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

          <a
            href={locale === "pt" ? PROFILE.cv.pt : PROFILE.cv.en}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-1.5 rounded-full bg-[var(--btn-primary-bg)] px-4 py-2 text-xs font-semibold text-[var(--btn-primary-ink)] transition-colors hover:bg-[#2563EB] hover:text-white md:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            <span>{t.nav.cv}</span>
          </a>

          {/* Mobile Hamburger Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)] md:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.page}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                  activePage === item.page
                    ? "bg-[var(--bg-muted)] text-[var(--ink-primary)]"
                    : "text-[var(--ink-secondary)] hover:bg-[var(--bg-muted)] hover:text-[var(--ink-primary)]"
                }`}
              >
                {item.label}
              </Link>
            ))}

            <a
              href={locale === "pt" ? PROFILE.cv.pt : PROFILE.cv.en}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[var(--btn-primary-bg)] px-4 py-2.5 text-xs font-semibold text-[var(--btn-primary-ink)] transition-colors hover:bg-[#2563EB] hover:text-white"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{t.nav.cv}</span>
            </a>
          </div>
        </nav>
      )}

      {showScrollBar && (
        <div
          aria-hidden="true"
          className="scroll-progress-bar h-[2px] w-full bg-gradient-to-r from-[#2563EB] via-[#60a5fa] to-[#e85d3f]"
        />
      )}
    </header>
  );
}
