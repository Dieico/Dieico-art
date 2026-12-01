"use client";

import { useEffect, useId, useRef, useState, useCallback } from "react";
import { ArrowUpRight, Box, CheckCircle2, Image as ImageIcon, Layers, Play, X } from "lucide-react";
import { type Locale, type ProjectItem, UI_COPY } from "@/data/portfolio";

interface ProjectDialogProps {
  project: ProjectItem | null;
  locale: Locale;
  onClose: () => void;
}

let cachedDisplayTransitionSupport: boolean | undefined;

function canTransitionDisplay(): boolean {
  if (cachedDisplayTransitionSupport !== undefined) {
    return cachedDisplayTransitionSupport;
  }
  if (
    typeof window === "undefined" ||
    !window.CSS?.supports?.("transition-behavior", "allow-discrete") ||
    !document.body
  ) {
    return false;
  }
  const probe = document.createElement("div");
  probe.style.cssText =
    "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = "none";
  cachedDisplayTransitionSupport = getComputedStyle(probe).display === "block";
  probe.remove();
  return cachedDisplayTransitionSupport;
}

function supportsTopLayerExit(): boolean {
  if (typeof window === "undefined") return false;
  return Boolean(window.CSS?.supports?.("overlay", "auto") && canTransitionDisplay());
}

export function ProjectDialog({ project, locale, onClose }: ProjectDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [mediaTab, setMediaTab] = useState<"3d" | "video" | "renders">("renders");

  const t = UI_COPY[locale].work;

  const closeWithAnimation = useCallback(async () => {
    const dialog = dialogRef.current;
    if (!dialog || !dialog.open) {
      onClose();
      return;
    }

    if (!supportsTopLayerExit()) {
      dialog.setAttribute("data-closing", "");
      const animations = dialog.getAnimations({ subtree: true });
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((resolve) => setTimeout(resolve, 600)),
        ]);
      }
      if (!dialog.hasAttribute("data-closing")) return;
      dialog.removeAttribute("data-closing");
    }

    dialog.close();
  }, [onClose]);

  useEffect(() => {
    setActiveImageIndex(0);
    setMediaTab(
      project?.sketchfabEmbedId
        ? "3d"
        : project?.videoUrl
          ? "video"
          : "renders"
    );
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project && !dialog.open) {
      dialog.removeAttribute("data-closing");
      dialog.showModal();
    } else if (!project && dialog.open) {
      dialog.close();
    }
  }, [project]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleNativeClose = () => {
      dialog.removeAttribute("data-closing");
      onClose();
    };

    const handleCancel = (event: Event) => {
      if (!supportsTopLayerExit()) {
        event.preventDefault();
        void closeWithAnimation();
      }
    };

    // Fallback for browsers without closedby="any" support (e.g. Safari)
    const needsClosedByFallback =
      typeof HTMLDialogElement !== "undefined" &&
      !("closedBy" in HTMLDialogElement.prototype);

    const handleBackdropClick = (event: MouseEvent) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const isInsideContent =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;

      if (isInsideContent) return;
      void closeWithAnimation();
    };

    dialog.addEventListener("close", handleNativeClose);
    dialog.addEventListener("cancel", handleCancel);
    if (needsClosedByFallback) {
      dialog.addEventListener("click", handleBackdropClick);
    }

    return () => {
      dialog.removeEventListener("close", handleNativeClose);
      dialog.removeEventListener("cancel", handleCancel);
      if (needsClosedByFallback) {
        dialog.removeEventListener("click", handleBackdropClick);
      }
    };
  }, [closeWithAnimation, onClose]);

  const content = project ? (project[locale] ?? project.en) : null;
  const activeImage = project?.gallery[activeImageIndex] ?? project?.coverImage ?? null;

  return (
    <dialog
      ref={dialogRef}
      data-lenis-prevent
      className="case-dialog"
      aria-labelledby={titleId}
      {...({ closedby: "any" } as Record<string, string>)}
    >
      {project && content && (
        <div className="relative flex flex-col">
          {/* Top sticky header */}
          <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] bg-[var(--bg-pill)] px-6 py-4 backdrop-blur-md sm:px-8">
            <div className="flex items-center gap-3 min-w-0">
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: project.accent }}
              />
              <span className="font-mono-tech truncate text-xs uppercase tracking-wider text-[var(--ink-secondary)]">
                {project.year} • {project.engine}
              </span>
            </div>
            <button
              type="button"
              onClick={() => void closeWithAnimation()}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:bg-[var(--btn-primary-bg)] hover:text-[var(--btn-primary-ink)] cursor-pointer"
              aria-label={t.modalClose}
            >
              <span>{t.modalClose}</span>
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="space-y-8 p-6 sm:p-8">
            {/* Title & role */}
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-mono-tech text-xs font-medium uppercase tracking-widest text-[var(--accent-cobalt)]">
                  {content.role}
                </p>
                {content.contribution && (
                  <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-2.5 py-0.5 font-mono-tech text-[11px] font-semibold text-[var(--ink-primary)]">
                    {t.contributionLabel}: {content.contribution}
                  </span>
                )}
              </div>
              <h2
                id={titleId}
                className="font-display text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl"
              >
                {content.title}
              </h2>
              <p className="text-base text-[var(--ink-secondary)] sm:text-lg">
                {content.subtitle}
              </p>
              {project.techBadges && project.techBadges.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.techBadges.map((badge) => (
                    <span
                      key={badge}
                      className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-2.5 py-0.5 font-mono-tech text-[11px] font-medium text-[var(--ink-primary)]"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Hero Media: Interactive Sketchfab 3D Embed / Video / Renders Gallery Switcher */}
            <div className="space-y-3">
              {(project.sketchfabEmbedId || (project.videoUrl && project.gallery.length > 1)) && (
                <div className="inline-flex flex-wrap rounded-full border border-[var(--border-subtle)] bg-[var(--bg-muted)] p-1">
                  {project.sketchfabEmbedId && (
                    <button
                      type="button"
                      onClick={() => setMediaTab("3d")}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                        mediaTab === "3d"
                          ? "bg-[#2563EB] text-white"
                          : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                      }`}
                    >
                      <Box className="h-3.5 w-3.5" />
                      <span>{t.tab3dViewer}</span>
                    </button>
                  )}
                  {project.videoUrl && (
                    <button
                      type="button"
                      onClick={() => setMediaTab("video")}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                        mediaTab === "video"
                          ? "bg-[#DC2626] text-white"
                          : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                      }`}
                    >
                      <Play className="h-3.5 w-3.5 fill-current" />
                      <span>
                        {locale === "pt"
                          ? "Vídeo / Animação"
                          : locale === "zh"
                            ? "视频 / 动画"
                            : "Video / Animation"}
                      </span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setMediaTab("renders")}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      mediaTab === "renders"
                        ? "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-ink)]"
                        : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                    }`}
                  >
                    <ImageIcon className="h-3.5 w-3.5" />
                    <span>{t.tabRenders}</span>
                  </button>
                </div>
              )}

              {project.sketchfabEmbedId && mediaTab === "3d" ? (
                <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#111318]">
                  <iframe
                    title={`${content.title} — Sketchfab 3D Viewer`}
                    src={`https://sketchfab.com/models/${project.sketchfabEmbedId}/embed?autostart=1&ui_theme=dark&ui_hint=2&dnt=1`}
                    className="h-[380px] w-full sm:h-[460px]"
                    allow="autoplay; fullscreen; xr-spatial-tracking"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
              ) : project.videoUrl && mediaTab === "video" ? (
                <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#111318]">
                  <video
                    src={project.videoUrl}
                    poster={project.coverImage ?? undefined}
                    autoPlay
                    loop
                    muted
                    playsInline
                    disablePictureInPicture
                    className="max-h-[460px] w-full object-contain"
                  />
                </div>
              ) : activeImage ? (
                <>
                  <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#111318]">
                    <img
                      src={activeImage}
                      alt={`${content.title} — render ${activeImageIndex + 1}`}
                      className="max-h-[440px] w-full object-contain"
                    />
                  </div>
                  {project.gallery.length > 1 && (
                    <div className="flex flex-wrap gap-2.5">
                      {project.gallery.map((src, idx) => (
                        <button
                          key={src}
                          type="button"
                          onClick={() => setActiveImageIndex(idx)}
                          className={`overflow-hidden rounded-xl border-2 transition-colors cursor-pointer ${
                            idx === activeImageIndex
                              ? "border-[var(--accent-cobalt)]"
                              : "border-transparent opacity-70 hover:opacity-100"
                          }`}
                        >
                          <img
                            src={src}
                            alt={`${content.title} thumb ${idx + 1}`}
                            className="h-16 w-24 object-cover bg-[#111318]"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <div className="studio-grid-bg flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-muted)] px-6 py-14 text-center">
                  <Layers className="h-9 w-9 text-[var(--ink-secondary)]" />
                  <p className="font-mono-tech text-xs uppercase tracking-widest text-[var(--ink-secondary)]">
                    {t.wipBadge}
                  </p>
                </div>
              )}
            </div>

            {/* Description + Specs grid */}
            <div className="grid gap-8 md:grid-cols-5">
              <div className="space-y-6 md:col-span-3">
                <p className="leading-relaxed text-[var(--ink-body)]">{content.details}</p>

                <div className="space-y-3">
                  <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--ink-secondary)]">
                    {t.modalPipeline}
                  </h3>
                  <ul className="space-y-2.5">
                    {content.pipeline.map((step) => (
                      <li
                        key={step}
                        className="flex items-start gap-2.5 text-sm text-[var(--ink-body)]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-cobalt)]" />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <aside className="space-y-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-muted)] p-5 md:col-span-2">
                <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--ink-secondary)]">
                  {t.modalSpecs}
                </h3>
                <dl className="space-y-3">
                  {content.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="border-b border-[var(--border-subtle)] pb-2.5 last:border-b-0 last:pb-0"
                    >
                      <dt className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--ink-secondary)]">
                        {spec.label}
                      </dt>
                      <dd className="mt-0.5 text-sm font-semibold text-[var(--ink-primary)]">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="pt-2">
                  <p className="font-mono-tech mb-2 text-[11px] uppercase tracking-wider text-[var(--ink-secondary)]">
                    {t.modalSoftware}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.software.map((sw) => (
                      <span
                        key={sw}
                        className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs font-medium text-[var(--ink-primary)]"
                      >
                        {sw}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 pt-1">
                  {project.artstationUrl && (
                    <a
                      href={project.artstationUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--btn-primary-bg)] px-4 py-2.5 text-sm font-semibold text-[var(--btn-primary-ink)] transition-colors hover:bg-[#2563EB] hover:text-white"
                    >
                      <span>{t.modalArtstation}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                  {project.sketchfabUrl && (
                    <a
                      href={project.sketchfabUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-cobalt)] hover:text-[var(--accent-cobalt)]"
                    >
                      <Box className="h-4 w-4" />
                      <span>{t.modalSketchfab}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </aside>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
