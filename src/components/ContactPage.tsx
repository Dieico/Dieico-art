"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Download,
  Loader2,
  Send,
} from "lucide-react";
import {
  getProtectedEmail,
  PROFILE,
  UI_COPY,
  type Locale,
} from "@/data/portfolio";
import { getStoredLocale, SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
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

const CONTACT_PAGE_COPY = {
  pt: {
    eyebrow: "Contato & Orçamentos",
    title: "Vamos conversar sobre o seu próximo projeto ou vaga.",
    subtitle:
      "Atendimento direto para estúdios de games, agências, marcas e recrutadores no Brasil e no exterior. Resposta rápida em horário comercial (UTC-3).",
    formTitle: "Enviar Mensagem Direta",
    nameLabel: "Nome",
    namePlaceholder: "Seu nome ou estúdio",
    emailLabel: "Seu e-mail",
    emailPlaceholder: "voce@estudio.com",
    subjectLabel: "Assunto",
    subjectPlaceholder: "Vaga, orçamento de assets 3D, parceria...",
    messageLabel: "Mensagem",
    messagePlaceholder:
      "Conte um pouco sobre o projeto, prazo ou oportunidade...",
    sendCta: "Enviar mensagem",
    sendingCta: "Enviando...",
    successTitle: "Mensagem enviada!",
    successBody:
      "Recebi sua mensagem no meu e-mail e responderei o quanto antes.",
    sendAnother: "Enviar outra mensagem",
    errorBody:
      "Não foi possível enviar automaticamente agora. Você pode tentar novamente ou abrir direto no seu app de e-mail.",
    cooldownNotice: (secs: number) =>
      `Aguarde ${secs}s antes de enviar outra mensagem.`,
    tooManyLinksNotice:
      "Por segurança anti-spam, limite sua mensagem a no máximo 2 links.",
    fallbackMailCta: "Abrir no app de e-mail",
    profilesTitle: "Portfólios & Redes",
    resumesTitle: "Currículos em PDF",
  },
  en: {
    eyebrow: "Contact & Inquiries",
    title: "Let’s talk about your next game, 3D project, or role.",
    subtitle:
      "Direct contact for game studios, brands, and recruiters worldwide. Fast replies during business hours (UTC-3).",
    formTitle: "Send a Direct Message",
    nameLabel: "Name",
    namePlaceholder: "Your name or studio",
    emailLabel: "Your email",
    emailPlaceholder: "you@studio.com",
    subjectLabel: "Subject",
    subjectPlaceholder: "Job role, 3D outsourcing, collaboration...",
    messageLabel: "Message",
    messagePlaceholder:
      "Tell me about your project, timeline, or opportunity...",
    sendCta: "Send message",
    sendingCta: "Sending...",
    successTitle: "Message sent!",
    successBody:
      "Your message landed straight in my inbox. I’ll reply shortly.",
    sendAnother: "Send another message",
    errorBody:
      "Could not deliver automatically right now. You can retry or send via your email app.",
    cooldownNotice: (secs: number) =>
      `Please wait ${secs}s before sending another message.`,
    tooManyLinksNotice:
      "For anti-spam protection, please include at most 2 links in your message.",
    fallbackMailCta: "Open email app",
    profilesTitle: "Portfolios & Socials",
    resumesTitle: "PDF Resumes",
  },
  zh: {
    eyebrow: "联系与项目咨询",
    title: "期待沟通您的下一个游戏项目或职位机会。",
    subtitle:
      "面向全球游戏工作室、品牌方与招聘团队的直接沟通渠道，巴西工作时间（UTC-3）内快速回复。",
    formTitle: "直接发送消息",
    nameLabel: "称呼",
    namePlaceholder: "您的姓名或工作室",
    emailLabel: "您的邮箱",
    emailPlaceholder: "you@studio.com",
    subjectLabel: "主题",
    subjectPlaceholder: "职位招聘、3D 外包、项目合作...",
    messageLabel: "留言内容",
    messagePlaceholder: "请简要介绍项目需求、周期或职位信息...",
    sendCta: "发送消息",
    sendingCta: "发送中...",
    successTitle: "消息已发送！",
    successBody: "您的留言已直达我的邮箱，我将尽快回复。",
    sendAnother: "再发一条消息",
    errorBody: "自动发送失败，您可以重试或使用本地邮件客户端发送。",
    cooldownNotice: (secs: number) => `请等待 ${secs} 秒后再发送下一条消息。`,
    tooManyLinksNotice: "为防止垃圾信息，消息中最多只能包含 2 个链接。",
    fallbackMailCta: "打开邮件应用",
    profilesTitle: "作品平台与社交主页",
    resumesTitle: "PDF 简历下载",
  },
} as const;

// Anonymous FormSubmit hash so the raw Gmail address never appears in HTML or network requests
const FORMSUBMIT_ENDPOINT =
  "https://formsubmit.co/ajax/019c43ab5015cc8b918162aa24aaaa37";
const COOLDOWN_STORAGE_KEY = "dieico-contact-last-sent";
const COOLDOWN_MS = 60_000;
const MIN_HUMAN_FILL_MS = 3_000;
const MAX_ALLOWED_LINKS = 2;

function countLinks(text: string): number {
  const matches = text.match(/(?:https?:\/\/|www\.)\S+/gi);
  return matches ? matches.length : 0;
}

type SubmitStatus = "idle" | "sending" | "success" | "error";

export function ContactPage({
  embedded = false,
  localeOverride,
}: {
  embedded?: boolean;
  localeOverride?: Locale;
} = {}) {
  const [internalLocale, setInternalLocale] = useState<Locale>("pt");
  const locale = localeOverride ?? internalLocale;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [validationNotice, setValidationNotice] = useState<string | null>(null);

  const mountedAtRef = useRef<number>(Date.now());

  useEffect(() => {
    mountedAtRef.current = Date.now();
    if (!localeOverride) {
      setInternalLocale(getStoredLocale());
    }
    syncMetaColorScheme(getStoredColorScheme());
  }, [localeOverride]);

  const handleToggleTheme = () => {
    toggleColorScheme();
  };

  const t = UI_COPY[locale];
  const c = CONTACT_PAGE_COPY[locale];

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    setValidationNotice(null);

    // 1. Silent drop for spam bots that fill hidden honeypot field or submit impossibly fast (< 3s)
    if (
      honeypot.trim().length > 0 ||
      Date.now() - mountedAtRef.current < MIN_HUMAN_FILL_MS
    ) {
      setStatus("success");
      return;
    }

    // 2. Cooldown guard (1 submission per 60s per browser)
    try {
      const lastSentRaw = localStorage.getItem(COOLDOWN_STORAGE_KEY);
      if (lastSentRaw) {
        const elapsed = Date.now() - Number(lastSentRaw);
        if (elapsed >= 0 && elapsed < COOLDOWN_MS) {
          const remainingSecs = Math.ceil((COOLDOWN_MS - elapsed) / 1000);
          setValidationNotice(c.cooldownNotice(remainingSecs));
          return;
        }
      }
    } catch {
      // ignore storage errors
    }

    // 3. Excessive-link spam filter (allows up to 2 links for studio/job URLs)
    if (countLinks(`${subject} ${message}`) > MAX_ALLOWED_LINKS) {
      setValidationNotice(c.tooManyLinksNotice);
      return;
    }

    setStatus("sending");
    try {
      const resolvedSubject = subject.trim()
        ? `[Portfólio Dieico] ${subject.trim()}`
        : `[Portfólio Dieico] Nova mensagem de ${name.trim()}`;

      const res = await fetch(FORMSUBMIT_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim() || "Contato via Portfólio",
          message: message.trim(),
          _subject: resolvedSubject,
          _replyto: email.trim(),
          _honey: honeypot,
          _template: "table",
          _captcha: "false",
        }),
      });

      if (!res.ok) {
        throw new Error(`FormSubmit returned ${res.status}`);
      }

      try {
        localStorage.setItem(COOLDOWN_STORAGE_KEY, String(Date.now()));
      } catch {
        // ignore storage errors
      }

      setStatus("success");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  };

  const handleFallbackMailto = () => {
    const target = getProtectedEmail();
    const subj = encodeURIComponent(subject.trim() || "Contato via Portfólio");
    const body = encodeURIComponent(
      `${name.trim() ? `Nome: ${name.trim()}\n` : ""}${email.trim() ? `E-mail: ${email.trim()}\n\n` : ""}${message.trim()}`
    );
    window.location.href = `mailto:${target}?subject=${subj}&body=${body}`;
  };

  const socialProfiles = [
    {
      label: "LinkedIn",
      href: PROFILE.links.linkedin,
      icon: LinkedInIcon,
    },
    {
      label: "ArtStation",
      href: PROFILE.links.artstation,
      icon: ArtStationIcon,
    },
    {
      label: "Sketchfab",
      href: PROFILE.links.sketchfab,
      icon: SketchfabIcon,
    },
    {
      label: "Behance",
      href: PROFILE.links.behance,
      icon: BehanceIcon,
    },
    {
      label: "Instagram",
      href: PROFILE.links.instagram,
      icon: InstagramIcon,
    },
  ];

  return (
    <div
      className={
        embedded
          ? "h-full w-full overflow-y-auto bg-[var(--bg-canvas)] text-[var(--ink-primary)] transition-colors duration-300"
          : "min-h-screen bg-[var(--bg-canvas)] text-[var(--ink-primary)] transition-colors duration-300"
      }
    >
      {!embedded && (
        <SiteHeader
          locale={locale}
          onLocaleChange={setInternalLocale}
          onToggleTheme={handleToggleTheme}
          activePage="contact"
        />
      )}

      <main
        className={`mx-auto max-w-5xl px-5 sm:px-8 ${
          embedded ? "pt-14 pb-12 sm:py-12" : "py-10 sm:py-14"
        }`}
      >
        {/* Header */}
        <div className="space-y-2.5">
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

        {/* 2-Column Grid: Direct Email Form + Social Profiles & Resumes */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* LEFT: Direct Message Form */}
          <div className="rounded-none border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-7 lg:col-span-7">
            <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-widest text-[var(--ink-secondary)]">
              {c.formTitle}
            </p>

            {status === "success" ? (
              <div className="mt-5 space-y-4 border border-emerald-500/30 bg-emerald-500/10 p-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                  <div className="space-y-1">
                    <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
                      {c.successTitle}
                    </h2>
                    <p className="text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
                      {c.successBody}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="inline-flex items-center gap-1.5 rounded-none border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--ink-primary)] cursor-pointer"
                >
                  {c.sendAnother}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
                {/* Hidden anti-spam honeypot */}
                <input
                  type="text"
                  name="_honey"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />

                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <label className="block space-y-1">
                    <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[var(--ink-secondary)]">
                      {c.nameLabel} *
                    </span>
                    <input
                      type="text"
                      name="name"
                      required
                      maxLength={120}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={c.namePlaceholder}
                      className="w-full rounded-none border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-sm text-[var(--ink-primary)] outline-none transition-colors placeholder:text-[var(--ink-secondary)]/60 focus:border-[#2563EB]"
                    />
                  </label>

                  <label className="block space-y-1">
                    <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[var(--ink-secondary)]">
                      {c.emailLabel} *
                    </span>
                    <input
                      type="email"
                      name="email"
                      required
                      maxLength={180}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={c.emailPlaceholder}
                      className="w-full rounded-none border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-sm text-[var(--ink-primary)] outline-none transition-colors placeholder:text-[var(--ink-secondary)]/60 focus:border-[#2563EB]"
                    />
                  </label>
                </div>

                <label className="block space-y-1">
                  <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[var(--ink-secondary)]">
                    {c.subjectLabel}
                  </span>
                  <input
                    type="text"
                    name="subject"
                    maxLength={180}
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder={c.subjectPlaceholder}
                    className="w-full rounded-none border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-sm text-[var(--ink-primary)] outline-none transition-colors placeholder:text-[var(--ink-secondary)]/60 focus:border-[#2563EB]"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[var(--ink-secondary)]">
                    {c.messageLabel} *
                  </span>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    maxLength={3000}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={c.messagePlaceholder}
                    className="w-full resize-y rounded-none border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-sm text-[var(--ink-primary)] outline-none transition-colors placeholder:text-[var(--ink-secondary)]/60 focus:border-[#2563EB]"
                  />
                </label>

                {validationNotice && (
                  <div className="flex items-center gap-2 border border-amber-500/35 bg-amber-500/10 p-3 text-xs text-amber-300">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{validationNotice}</span>
                  </div>
                )}

                {status === "error" && (
                  <div className="flex flex-wrap items-center justify-between gap-2 border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-300">
                    <span className="flex items-center gap-2">
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      <span>{c.errorBody}</span>
                    </span>
                    <button
                      type="button"
                      onClick={handleFallbackMailto}
                      className="rounded-none border border-red-400/50 px-2.5 py-1 font-semibold text-white hover:bg-red-500/20 cursor-pointer"
                    >
                      {c.fallbackMailCta}
                    </button>
                  </div>
                )}

                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-none bg-[#2563EB] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1d4ed8] disabled:opacity-60 cursor-pointer sm:w-auto"
                  >
                    {status === "sending" ? (
                      <>
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        <span>{c.sendingCta}</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-3.5 w-3.5" />
                        <span>{c.sendCta}</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* RIGHT: Social Profiles & Resumes */}
          <div className="flex flex-col justify-between rounded-none border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-7 lg:col-span-5">
            <div>
              <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-widest text-[var(--ink-secondary)]">
                {c.profilesTitle}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {socialProfiles.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-2 rounded-none border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--accent-cobalt)]"
                    >
                      <Icon className="h-4 w-4 shrink-0 opacity-85 transition-opacity group-hover:opacity-100" />
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-opacity group-hover:opacity-100" />
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 border-t border-[var(--border-subtle)] pt-6">
              <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-widest text-[var(--ink-secondary)]">
                {c.resumesTitle}
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <a
                  href={PROFILE.cv.pt}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-none bg-[var(--btn-primary-bg)] px-4 py-2.5 text-xs font-semibold text-[var(--btn-primary-ink)] transition-colors hover:bg-[#2563EB] hover:text-white"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>{t.contact.cvPt}</span>
                </a>
                <a
                  href={PROFILE.cv.en}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-none border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2.5 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--ink-primary)]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>{t.contact.cvEn}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>

      {!embedded && <SiteFooter locale={locale} />}
    </div>
  );
}
