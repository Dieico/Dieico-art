"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Box, Compass, Gamepad2, Sparkles, User } from "lucide-react";
import { UI_COPY, type Locale } from "@/data/portfolio";
import { getStoredLocale, saveLocale } from "./SiteHeader";
import { DieicoLogo, DieicoMark } from "./DieicoLogo";
import siteSettings from "@/../content/settings/general.json";

type GhostSide = "top" | "bottom" | "left" | "right";
type TransitionPhase = "idle" | "unfolding" | "morphing";

interface GhostTransitionState {
  side: GhostSide;
  label: string;
  href: string;
}

export function HubPage() {
  const router = useRouter();
  const [locale, setLocale] = useState<Locale>("pt");
  const [revealed, setRevealed] = useState(false);
  const [ghost, setGhost] = useState<GhostTransitionState | null>(null);
  const [phase, setPhase] = useState<TransitionPhase>("idle");
  const [selectedHref, setSelectedHref] = useState<string | null>(null);
  const [radius, setRadius] = useState(220);

  const targetRef = useRef({ x: 0.5, y: 0.5 });
  const currentRef = useRef({ x: 0.5, y: 0.5 });
  const bgSpotlightRef = useRef<HTMLDivElement>(null);
  const gridLayerRef = useRef<HTMLDivElement>(null);
  const orbOneRef = useRef<HTMLDivElement>(null);
  const orbTwoRef = useRef<HTMLDivElement>(null);
  const centerCardRef = useRef<HTMLDivElement>(null);
  const phaseRef = useRef<TransitionPhase>("idle");

  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  useEffect(() => {
    setLocale(getStoredLocale());
    const updateRadius = () => {
      setRadius(
        window.innerWidth < 640
          ? Math.max(128, Math.min(155, Math.floor(window.innerWidth / 2 - 52)))
          : 225
      );
    };
    updateRadius();
    window.addEventListener("resize", updateRadius);
    return () => window.removeEventListener("resize", updateRadius);
  }, []);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const onPointerMove = (e: PointerEvent) => {
      targetRef.current.x = e.clientX / window.innerWidth;
      targetRef.current.y = e.clientY / window.innerHeight;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });

    let rafId = 0;
    const tick = () => {
      const lerp = prefersReduced ? 1 : 0.08;
      currentRef.current.x +=
        (targetRef.current.x - currentRef.current.x) * lerp;
      currentRef.current.y +=
        (targetRef.current.y - currentRef.current.y) * lerp;

      const xPct = currentRef.current.x * 100;
      const yPct = currentRef.current.y * 100;
      const nx = (currentRef.current.x - 0.5) * 2;
      const ny = (currentRef.current.y - 0.5) * 2;

      if (bgSpotlightRef.current) {
        bgSpotlightRef.current.style.background = `radial-gradient(640px circle at ${xPct}% ${yPct}%, rgba(37, 99, 235, 0.26), rgba(232, 93, 63, 0.12) 42%, transparent 72%)`;
      }
      if (gridLayerRef.current && !prefersReduced) {
        gridLayerRef.current.style.transform = `translate3d(${-nx * 18}px, ${-ny * 18}px, 0)`;
      }
      if (orbOneRef.current && !prefersReduced) {
        orbOneRef.current.style.transform = `translate3d(${nx * 46}px, ${ny * 34}px, 0)`;
      }
      if (orbTwoRef.current && !prefersReduced) {
        orbTwoRef.current.style.transform = `translate3d(${-nx * 38}px, ${-ny * 42}px, 0)`;
      }
      // Pure 3D tilt only — centering is handled cleanly by flex wrapper so it never drifts!
      if (centerCardRef.current && !prefersReduced) {
        if (phaseRef.current === "idle") {
          centerCardRef.current.style.transform = `perspective(900px) rotateX(${-ny * 8}deg) rotateY(${nx * 8}deg)`;
        } else {
          centerCardRef.current.style.transform = "";
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  const navigateWithGhostUnfold = (
    href: string,
    label: string,
    side: GhostSide
  ) => {
    if (phase !== "idle") return;

    // Apply cases randomization BEFORE transition starts
    if (href === "/cases") {
      try {
        sessionStorage.removeItem("dieico-cases-aspect-order");
      } catch {
        // ignore
      }
    }

    setSelectedHref(href);
    const targetUrl = href === "/cases" ? `/cases?t=${Date.now()}` : href;
    setGhost({ side, label, href: targetUrl });

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setPhase("unfolding");
      });
    });

    setTimeout(() => {
      setPhase("morphing");
    }, 380);

    setTimeout(() => {
      router.push(href);
    }, 1050);
  };

  const t = UI_COPY[locale];

  const labels =
    locale === "zh"
      ? {
          hint: "悬停或点击中心展开",
          role: "3D 场景与角色美术师",
          portfolio: "作品集",
          games: t.nav.games,
          about: t.nav.about,
          studio: t.nav.studio,
          contact: t.nav.contact,
        }
      : locale === "en"
        ? {
            hint: "Hover or click the center",
            role: "3D Environment & Character Artist",
            portfolio: "Portfolio",
            games: t.nav.games,
            about: t.nav.about,
            studio: t.nav.studio,
            contact: t.nav.contact,
          }
        : {
            hint: "Passe o mouse ou clique no centro",
            role: "Artista 3D • Cenários & Personagens",
            portfolio: "Portfólio",
            games: t.nav.games,
            about: t.nav.about,
            studio: t.nav.studio,
            contact: t.nav.contact,
          };

  const rawNavigation = siteSettings.navigation ?? [];
  const hiddenRoutes = new Set(
    rawNavigation.filter((item: any) => item.hidden || item.enabled === false).map((item: any) => item.href)
  );

  const showStudio = !hiddenRoutes.has("/studio");

  // Exact diamond layout (4 items) when Studio is hidden:
  //          Portfólio
  //      Jogos   |   Sobre
  //           Contato
  // Falls back to 5-point pentagon if Studio is re-enabled in the CMS.
  const allRadialMenuItems: {
    href: string;
    label: string;
    side: GhostSide;
    angleDeg: number;
    icon: React.ReactNode;
    accent: string;
  }[] = showStudio
    ? [
        {
          href: "/cases",
          label: labels.portfolio,
          side: "top",
          angleDeg: -90, // Top
          icon: <Box className="h-4 w-4 text-[#60a5fa]" />,
          accent: "#60a5fa",
        },
        {
          href: "/about",
          label: labels.about,
          side: "right",
          angleDeg: -18, // Upper-right
          icon: <User className="h-4 w-4 text-[#fb923c]" />,
          accent: "#fb923c",
        },
        {
          href: "/studio",
          label: labels.studio,
          side: "right",
          angleDeg: 54, // Lower-right
          icon: <Compass className="h-4 w-4 text-[#c084fc]" />,
          accent: "#c084fc",
        },
        {
          href: "/contact",
          label: labels.contact,
          side: "bottom",
          angleDeg: 126, // Lower-left
          icon: <Sparkles className="h-4 w-4 text-[#f472b6]" />,
          accent: "#f472b6",
        },
        {
          href: "/games",
          label: labels.games,
          side: "left",
          angleDeg: 198, // Upper-left
          icon: <Gamepad2 className="h-4 w-4 text-[#34d399]" />,
          accent: "#34d399",
        },
      ]
    : [
        {
          href: "/cases",
          label: labels.portfolio,
          side: "top",
          angleDeg: -90, // Top
          icon: <Box className="h-4 w-4 text-[#60a5fa]" />,
          accent: "#60a5fa",
        },
        {
          href: "/games",
          label: labels.games,
          side: "left",
          angleDeg: 180, // Left
          icon: <Gamepad2 className="h-4 w-4 text-[#34d399]" />,
          accent: "#34d399",
        },
        {
          href: "/about",
          label: labels.about,
          side: "right",
          angleDeg: 0, // Right
          icon: <User className="h-4 w-4 text-[#fb923c]" />,
          accent: "#fb923c",
        },
        {
          href: "/contact",
          label: labels.contact,
          side: "bottom",
          angleDeg: 90, // Bottom
          icon: <Sparkles className="h-4 w-4 text-[#f472b6]" />,
          accent: "#f472b6",
        },
      ];

  const radialMenuItems = allRadialMenuItems.filter((item) => !hiddenRoutes.has(item.href));

  const isMorphing = phase === "morphing";
  const isUnfoldingOrLater = phase === "unfolding" || phase === "morphing";

  return (
    <div
      onMouseLeave={() => {
        if (phase === "idle") setRevealed(false);
      }}
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#0b0d12] text-white select-none"
    >
      {/* Interactive Mouse-Reactive Background Layers */}
      <div
        ref={gridLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-12 opacity-35 will-change-transform"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.22) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      <div
        ref={orbOneRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-[18%] left-[22%] h-72 w-72 rounded-full bg-[#2563EB]/20 blur-[110px] will-change-transform"
      />
      <div
        ref={orbTwoRef}
        aria-hidden="true"
        className="pointer-events-none absolute right-[20%] bottom-[16%] h-80 w-80 rounded-full bg-[#E85D3F]/20 blur-[120px] will-change-transform"
      />
      <div
        ref={bgSpotlightRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      />

      {/* CENTER STAGE WRAPPER — 100% mathematically centered */}
      <div className="relative z-20 flex items-center justify-center">
        {/* 5 Pentagon Orbital Buttons shooting outward from the exact center */}
        {radialMenuItems.map((item, idx) => {
          const rad = (item.angleDeg * Math.PI) / 180;
          const x = Math.round(Math.cos(rad) * radius);
          const y = Math.round(Math.sin(rad) * radius);
          const isSelected = selectedHref === item.href;
          const isNavigating = phase !== "idle";
          const show = (revealed && phase === "idle") || (isNavigating && isSelected);

          let transformStyle = "translate3d(0px, 0px, 0) scale(0.2)";
          let opacityVal = 0;
          let filterVal = "none";

          if (isNavigating) {
            if (isSelected) {
              transformStyle = `translate3d(${Math.round(x * 1.15)}px, ${Math.round(y * 1.15)}px, 0) scale(1.08)`;
              opacityVal = 1;
              filterVal = "none";
            } else {
              transformStyle = `translate3d(${x}px, ${y}px, 0) scale(0.85)`;
              opacityVal = 0;
              filterVal = "blur(4px)";
            }
          } else if (revealed) {
            transformStyle = `translate3d(${x}px, ${y}px, 0) scale(1)`;
            opacityVal = 1;
            filterVal = "none";
          }

          return (
            <button
              key={item.href}
              type="button"
              onClick={() =>
                navigateWithGhostUnfold(item.href, item.label, item.side)
              }
              style={{
                transform: transformStyle,
                opacity: opacityVal,
                filter: filterVal,
                pointerEvents: show && !isNavigating ? "auto" : "none",
                transitionDelay: show && !isNavigating ? `${idx * 45}ms` : "0ms",
              }}
              className={`absolute inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-5 py-3 text-sm font-semibold text-white shadow-lg backdrop-blur-md transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer ${
                isSelected
                  ? "border-white bg-[#2563EB] shadow-[0_0_40px_rgba(37,99,235,0.8)] scale-105"
                  : "border-white/15 bg-white/10 hover:border-white/50 hover:bg-[#2563EB] hover:shadow-[0_0_30px_rgba(37,99,235,0.55)]"
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          );
        })}

        {/* Subtle orbital ring connecting the 5 points when revealed */}
        <div
          aria-hidden="true"
          style={{
            width: radius * 2,
            height: radius * 2,
            opacity: revealed && phase === "idle" ? 0.25 : 0,
            transform: revealed && phase === "idle" ? "scale(1)" : "scale(0.45)",
          }}
          className="pointer-events-none absolute rounded-full border border-dashed border-white/30 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
        />
      </div>

      {/* UNFOLDING GHOST PAGE COPY ("cópia da página se desdobrando do lado clicado pro meio") */}
      {ghost && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
          style={{ perspective: "1600px" }}
        >
          <div
            className="relative h-full w-full overflow-hidden border border-white/20 bg-[var(--bg-canvas)] shadow-[0_30px_120px_rgba(37,99,235,0.45)] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transformOrigin:
                ghost.side === "top"
                  ? "center top"
                  : ghost.side === "bottom"
                    ? "center bottom"
                    : ghost.side === "left"
                      ? "left center"
                      : "right center",
              transform: isUnfoldingOrLater
                ? isMorphing
                  ? "translate(0%, 0%) rotateX(0deg) rotateY(0deg) scale(1)"
                  : "translate(0%, 0%) rotateX(0deg) rotateY(0deg) scale(0.92)"
                : ghost.side === "top"
                  ? "translateY(-18%) rotateX(-64deg) scaleY(0.35) scaleX(0.88)"
                  : ghost.side === "bottom"
                    ? "translateY(18%) rotateX(64deg) scaleY(0.35) scaleX(0.88)"
                    : ghost.side === "left"
                      ? "translateX(-18%) rotateY(68deg) scaleX(0.35) scaleY(0.86)"
                      : "translateX(18%) rotateY(-68deg) scaleX(0.35) scaleY(0.86)",
              opacity: isUnfoldingOrLater ? (isMorphing ? 1 : 0.78) : 0.15,
              borderRadius: isMorphing ? "0px" : "24px",
              filter: isMorphing ? "blur(0px)" : "blur(1.5px)",
            }}
          >
            <iframe
              src={ghost.href}
              title={`Preview ${ghost.label}`}
              className="pointer-events-none h-full w-full border-0"
            />
            <div
              className={`pointer-events-none absolute inset-0 bg-gradient-to-br from-[#2563EB]/20 via-transparent to-[#E85D3F]/15 backdrop-blur-[2px] transition-opacity duration-500 ${
                isMorphing ? "opacity-0" : "opacity-100"
              }`}
            />
          </div>
        </div>
      )}

      {/* CENTER ORB WRAPPER -> DEAD CENTER WHEN IDLE, RISES & MORPHS INTO TOP NAVBAR ON CLICK */}
      <div
        className={`pointer-events-none fixed inset-0 z-40 flex justify-center transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isMorphing ? "items-start" : "items-center"
        }`}
      >
        <div
          ref={centerCardRef}
          onMouseEnter={() => {
            if (phase === "idle") setRevealed(true);
          }}
          onClick={() => {
            if (phase === "idle") setRevealed((prev) => !prev);
          }}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (phase === "idle" && (e.key === "Enter" || e.key === " ")) {
              e.preventDefault();
              setRevealed((prev) => !prev);
            }
          }}
          aria-expanded={revealed}
          className={`pointer-events-auto flex items-center justify-center overflow-hidden border backdrop-blur-xl transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isMorphing
              ? "h-[61px] w-screen rounded-none border-x-0 border-t-0 border-b border-[var(--border-subtle)] bg-[var(--bg-header)] text-[var(--ink-primary)] shadow-sm"
              : phase === "unfolding"
                ? "h-24 w-24 -translate-y-16 rounded-full border-[#60a5fa]/70 bg-[#111318]/85 shadow-[0_0_80px_rgba(37,99,235,0.65)]"
                : `h-52 w-52 flex-col rounded-full cursor-pointer sm:h-64 sm:w-64 ${
                    revealed
                      ? "scale-105 border-[#60a5fa]/60 bg-white/10 shadow-[0_0_90px_-10px_rgba(37,99,235,0.55)]"
                      : "border-white/15 bg-white/5 shadow-[0_0_50px_-15px_rgba(37,99,235,0.3)] hover:border-white/35"
                  }`
          }`}
        >
          {isMorphing ? (
            <div className="mx-auto flex w-full max-w-[1600px] items-center justify-between gap-4 px-5 sm:px-8">
              <DieicoLogo size="md" />

              <div className="hidden items-center gap-7 text-sm font-medium text-[var(--ink-secondary)] md:flex">
                {radialMenuItems.map((item) => (
                  <span key={item.href}>{item.label}</span>
                ))}
              </div>

              <div className="font-mono-tech rounded-full bg-[var(--btn-primary-bg)] px-3.5 py-1.5 text-xs font-semibold text-[var(--btn-primary-ink)]">
                {ghost?.label}
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center">
              <DieicoMark size={phase === "idle" ? 54 : 44} className="text-white drop-shadow-[0_6px_24px_rgba(37,99,235,0.45)]" />
              {phase === "idle" && (
                <>
                  <h1 className="font-display mt-3 text-center text-2xl font-bold tracking-[-0.04em] text-white sm:text-3xl">
                    Dieico<span className="text-[#E85D3F]">.</span>
                  </h1>
                  <p className="mt-1 px-5 text-center font-mono-tech text-[10px] uppercase tracking-widest text-white/65">
                    {labels.role}
                  </p>
                  <span
                    className={`mt-3.5 rounded-full border border-white/15 bg-black/30 px-3 py-1 text-[10px] font-medium text-white/75 transition-opacity duration-300 ${
                      revealed ? "opacity-40" : "opacity-100"
                    }`}
                  >
                    {labels.hint}
                  </span>
                </>
              )}
            </div>
          )}
        </div>
      </div>
      {/* Bottom-Center Language Switcher (PT | EN | 中文) */}
      {phase === "idle" && (
        <div
          className="fixed bottom-6 left-1/2 z-30 inline-flex -translate-x-1/2 items-center gap-1 rounded-full border border-white/15 bg-white/8 p-1 backdrop-blur-md"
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
              className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                code !== "zh" ? "font-mono-tech uppercase" : ""
              } ${
                locale === code
                  ? "bg-white text-[#0b0d12]"
                  : "text-white/70 hover:text-white"
              }`}
            >
              {code === "zh" ? "中文" : code.toUpperCase()}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
