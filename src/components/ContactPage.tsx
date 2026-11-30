"use client";

import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Download,
  Mail,
  MapPin,
} from "lucide-react";
import {
  getProtectedEmail,
  PROFILE,
  UI_COPY,
  type Locale,
} from "@/data/portfolio";
import { getStoredLocale, SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

const CONTACT_PAGE_COPY = {
  pt: {
    eyebrow: "Contato & Orçamentos",
    title: "Vamos conversar sobre o seu próximo projeto ou vaga.",
    subtitle:
      "Atendimento direto para estúdios de games, agências, marcas e recrutadores no Brasil e no exterior. Resposta rápida em horário comercial (UTC-3).",
    directTitle: "Canais Diretos",
    profilesTitle: "Portfólios & Redes",
    resumesTitle: "Currículos em PDF",
  },
  en: {
    eyebrow: "Contact & Inquiries",
    title: "Let’s talk about your next game, 3D project, or role.",
    subtitle:
      "Direct contact for game studios, brands, and recruiters worldwide. Fast replies during business hours (UTC-3).",
    directTitle: "Direct Channels",
    profilesTitle: "Portfolios & Socials",
    resumesTitle: "PDF Resumes",
  },
  zh: {
    eyebrow: "联系与项目咨询",
    title: "期待沟通您的下一个游戏项目或职位机会。",
    subtitle:
      "面向全球游戏工作室、品牌方与招聘团队的直接沟通渠道，巴西工作时间（UTC-3）内快速回复。",
    directTitle: "直接联系",
    profilesTitle: "作品平台与社交主页",
    resumesTitle: "PDF 简历下载",
  },
} as const;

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

export function ContactPage() {
  const [locale, setLocale] = useState<Locale>("pt");
  const [emailCopied, setEmailCopied] = useState(false);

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
  const c = CONTACT_PAGE_COPY[locale];

  const handleCopyEmail = async () => {
    const email = getProtectedEmail();
    try {
      await navigator.clipboard.writeText(email);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  const handleOpenMailto = () => {
    window.location.href = `mailto:${getProtectedEmail()}`;
  };

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--ink-primary)] transition-colors duration-300">
      <SiteHeader
        locale={locale}
        onLocaleChange={setLocale}
        onToggleTheme={handleToggleTheme}
        activePage="contact"
      />

      <main className="mx-auto max-w-4xl px-5 py-10 sm:px-8 sm:py-14">
        {/* Header */}
        <div className="space-y-3">
          <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--accent-cobalt)]">
            {c.eyebrow}
          </p>
          <h1 className="font-display max-w-2xl text-2xl font-bold leading-tight tracking-tight sm:text-4xl">
            {c.title}
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
            {c.subtitle}
          </p>
        </div>

        {/* Clean 2-Column Direct Contact + Socials & Resumes */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {/* Left: Direct Email Channels */}
          <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#111318] p-6 text-white sm:p-7">
            <div>
              <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-widest text-[#60a5fa]">
                {c.directTitle}
              </p>

              <div className="mt-4 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={handleOpenMailto}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#e85d3f] cursor-pointer"
                >
                  <Mail className="h-4 w-4" />
                  <span>{t.contact.emailCta}</span>
                </button>
                <button
                  type="button"
                  onClick={() => void handleCopyEmail()}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-xs font-semibold text-white transition-colors hover:bg-white/20 cursor-pointer"
                >
                  {emailCopied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-400" />
                      <span>{t.contact.emailCopied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>{t.contact.copyEmail}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="mt-6 space-y-1.5 border-t border-white/10 pt-4 text-xs text-white/75">
              <p className="inline-flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-[#60a5fa]" />
                <span>{PROFILE.location}</span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="h-3.5 w-3.5 text-[#60a5fa]" />
                <span>UTC-3 (Brasília / Fortaleza)</span>
              </p>
            </div>
          </div>

          {/* Right: Social Profiles & Resumes */}
          <div className="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-7">
            <div>
              <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-widest text-[var(--ink-secondary)]">
                {c.profilesTitle}
              </p>
              <div className="mt-3.5 flex flex-wrap gap-2">
                {[
                  { label: "LinkedIn", href: PROFILE.links.linkedin },
                  { label: "ArtStation", href: PROFILE.links.artstation },
                  { label: "Sketchfab", href: PROFILE.links.sketchfab },
                  { label: "Behance", href: PROFILE.links.behance },
                  { label: "Instagram", href: PROFILE.links.instagram },
                ].map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--accent-cobalt)]"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-6 border-t border-[var(--border-subtle)] pt-4">
              <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-widest text-[var(--ink-secondary)]">
                {c.resumesTitle}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <a
                  href={PROFILE.cv.pt}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--btn-primary-bg)] px-3.5 py-2 text-xs font-semibold text-[var(--btn-primary-ink)] transition-colors hover:bg-[#2563EB] hover:text-white"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>{t.contact.cvPt}</span>
                </a>
                <a
                  href={PROFILE.cv.en}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--ink-primary)]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>{t.contact.cvEn}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter locale={locale} />
    </div>
  );
}
