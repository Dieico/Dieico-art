import type { SVGProps } from "react";

interface DieicoMarkProps extends SVGProps<SVGSVGElement> {
  size?: number;
}

/**
 * Minimalist geometric 3D monogram for "Dieico":
 * An isometric 3D cube/prism whose silhouette forms a bold, clean letter "D".
 */
export function DieicoMark({ size = 32, className = "", ...props }: DieicoMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {/* Left vertical spine of the "D" (solid dark/light foreground) */}
      <path
        d="M8 7L16.5 11.8V28.2L8 33V7Z"
        fill="currentColor"
      />
      {/* Top-right angled facet (Cobalt blue) */}
      <path
        d="M8 7L24.5 7C29.6 7 33 10.6 33 15.8V19.6L16.5 11.8L8 7Z"
        fill="#2563EB"
      />
      {/* Bottom-right angled facet (Terracotta accent) */}
      <path
        d="M8 33L16.5 28.2L33 20.4V24.2C33 29.4 29.6 33 24.5 33H8Z"
        fill="#E85D3F"
      />
      {/* Subtle inner negative-space bevel highlight */}
      <path
        d="M18.5 14.6L29.5 20L18.5 25.4V14.6Z"
        fill="currentColor"
        fillOpacity="0.14"
      />
    </svg>
  );
}

interface DieicoLogoProps {
  size?: "sm" | "md" | "lg";
  showWordmark?: boolean;
  className?: string;
}

export function DieicoLogo({
  size = "md",
  showWordmark = true,
  className = "",
}: DieicoLogoProps) {
  const iconSize = size === "sm" ? 26 : size === "lg" ? 44 : 32;
  const textClass =
    size === "sm"
      ? "text-base"
      : size === "lg"
        ? "text-2xl sm:text-3xl"
        : "text-lg";

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <DieicoMark size={iconSize} className="shrink-0" />
      {showWordmark && (
        <span
          className={`font-display font-bold tracking-[-0.04em] leading-none ${textClass}`}
        >
          Dieico
          <span className="text-[#E85D3F]">.</span>
        </span>
      )}
    </span>
  );
}
