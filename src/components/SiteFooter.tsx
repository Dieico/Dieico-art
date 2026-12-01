"use client";

import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import {
  getProtectedEmail,
  PROFILE,
  UI_COPY,
  type Locale,
} from "@/data/portfolio";
import { DieicoLogo } from "./DieicoLogo";
import siteSettings from "@/../content/settings/general.json";
import {
  ArtStationIcon,
  BehanceIcon,
  InstagramIcon,
  LinkedInIcon,
  SketchfabIcon,
} from "./SocialIcons";

interface SiteFooterProps {
  locale: Locale;
}

export function SiteFooter({ locale }: SiteFooterProps) {
  const t = UI_COPY[locale];

  const portfolioLabel =
    locale === "pt" ? "Portfólio" : locale === "zh" ? "作品集" : "Portfolio";
  const navHeading =
    locale === "pt" ? "Navegação" : locale === "zh" ? "页面导航" : "Navigation";
  const socialHeading =
    locale === "pt" ? "Redes & Links" : locale === "zh" ? "社交与作品平台" : "Links & Profiles";
  const tagline =
    locale === "pt"
      ? "Mundos estilizados, kits modulares e personagens game-ready para Unity, Unreal, Godot e Roblox."
      : locale === "zh"
        ? "面向 Unity、Unreal、Godot 与 Roblox 的风格化场景、模块化套件与游戏级 3D 角色。"
        : "Stylized worlds, modular kits, and game-ready characters for Unity, Unreal, Godot, and Roblox.";
  const humanArtBadge =
    locale === "pt"
      ? "Arte 3D 100% Humana • #NoAI"
      : locale === "zh"
        ? "100% 原创人工 3D 美术 • #NoAI"
        : "100% Human-Crafted 3D Art • #NoAI";

  const handleOpenMailto = () => {
    window.location.href = `mailto:${getProtectedEmail()}`;
  };

  const rawNavigation = siteSettings.navigation ?? [];
  const hiddenRoutes = new Set(
    rawNavigation.filter((item: any) => item.hidden || item.enabled === false).map((item: any) => item.href)
  );

  const footerNavLinks = [
    { href: "/cases", label: portfolioLabel },
    { href: "/games", label: t.nav.games },
    { href: "/about", label: t.nav.about },
    { href: "/studio", label: t.nav.studio },
    { href: "/contact", label: t.nav.contact },
  ].filter((item) => !hiddenRoutes.has(item.href));

  return (
    <footer className="mt-12 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)]">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-10 sm:py-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="space-y-3 lg:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center text-[var(--ink-primary)] transition-opacity hover:opacity-85"
              aria-label="Dieico — Diego Linhares"
            >
              <DieicoLogo size="md" />
            </Link>
            <p className="max-w-sm text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
              {tagline}
            </p>
            <p className="font-mono-tech text-[11px] text-[var(--ink-secondary)] opacity-80">
              {PROFILE.location} • UTC-3
            </p>
          </div>

          {/* Navigation Column */}
          <div className="space-y-3 lg:col-span-3">
            <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-widest text-[var(--ink-primary)]">
              {navHeading}
            </p>
            <ul className="space-y-2 text-sm">
              {footerNavLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-[var(--ink-primary)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Direct Contact Column */}
          <div className="space-y-3 lg:col-span-4">
            <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-widest text-[var(--ink-primary)]">
              {socialHeading}
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                { label: "ArtStation", href: PROFILE.links.artstation, icon: ArtStationIcon },
                { label: "Sketchfab", href: PROFILE.links.sketchfab, icon: SketchfabIcon },
                { label: "LinkedIn", href: PROFILE.links.linkedin, icon: LinkedInIcon },
                { label: "Behance", href: PROFILE.links.behance, icon: BehanceIcon },
                { label: "Instagram", href: PROFILE.links.instagram, icon: InstagramIcon },
              ].map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--accent-cobalt)]"
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0 opacity-85" />
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3 w-3 opacity-70" />
                  </a>
                );
              })}
            </div>
            <div className="pt-1">
              <button
                type="button"
                onClick={handleOpenMailto}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-cobalt)] transition-opacity hover:opacity-80 cursor-pointer"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>{t.contact.emailCta}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--ink-secondary)] sm:flex-row sm:items-center">
          <p>
            © 2026 {PROFILE.name}. {t.contact.rights}
          </p>
          <span className="font-mono-tech text-[11px] opacity-80">
            {humanArtBadge}
          </span>
        </div>
      </div>
    </footer>
  );
}
