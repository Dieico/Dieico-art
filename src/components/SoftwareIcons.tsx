import type { ReactNode } from "react";

interface SoftwareBadgeIconProps {
  name: string;
  className?: string;
}

/**
 * Recognizable brand marks for 3D / Game Dev software displayed in AboutPage.
 * Returns null for non-software specialty items (e.g. "Retopologia", "UV Atlas").
 */
export function SoftwareIcon({
  name,
  className = "h-3.5 w-3.5 shrink-0",
}: SoftwareBadgeIconProps): ReactNode {
  const key = name.trim().toLowerCase();

  // Blender — iconic orange silhouette with inner blue dot
  if (key.includes("blender")) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path
          fill="#F5792A"
          d="M12.51 13.214c.046-.8.438-1.506 1.03-2.006a3.42 3.42 0 012.212-.81c.862 0 1.651.31 2.24.812.598.508.99 1.216 1.037 2.02.047.823-.265 1.594-.825 2.159-.57.575-1.368.932-2.256.932-.887 0-1.686-.357-2.255-.932-.556-.562-.868-1.334-.823-2.175zm-9.418 2.912a1.15 1.15 0 00-.262 1.61 1.16 1.16 0 001.622.259l3.733-2.79a6.68 6.68 0 00.16 1.612c.336 1.384 1.167 2.605 2.337 3.437 1.175.837 2.633 1.298 4.19 1.298 1.558 0 3.016-.461 4.19-1.298 1.171-.832 2.002-2.053 2.338-3.437.338-1.392.17-2.89-.492-4.185a6.88 6.88 0 00-1.57-2.026l.004-.004-6.375-4.888a1.16 1.16 0 00-1.628.22 1.15 1.15 0 00.22 1.616l2.632 2.018H5.758a1.15 1.15 0 00-1.156 1.15c0 .635.518 1.15 1.156 1.15h4.243l-6.91 5.158z"
        />
        <circle cx="15.75" cy="13.35" r="1.95" fill="#265787" />
      </svg>
    );
  }

  // Adobe Substance 3D Painter — iconic "Pt" green square tile
  if (key.includes("painter")) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect width="24" height="24" rx="4" fill="#1F2E08" stroke="#99E000" strokeWidth="2" />
        <text
          x="12"
          y="16.2"
          textAnchor="middle"
          fill="#99E000"
          fontSize="11.5"
          fontWeight="800"
          fontFamily="system-ui, sans-serif"
        >
          Pt
        </text>
      </svg>
    );
  }

  // Adobe Substance 3D Designer — iconic "Ds" green square tile
  if (key.includes("designer")) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect width="24" height="24" rx="4" fill="#1F2E08" stroke="#99E000" strokeWidth="2" />
        <text
          x="12"
          y="16.2"
          textAnchor="middle"
          fill="#99E000"
          fontSize="11"
          fontWeight="800"
          fontFamily="system-ui, sans-serif"
        >
          Ds
        </text>
      </svg>
    );
  }

  // Krita — iconic tricolor wheel + diagonal brush stroke
  if (key.includes("krita")) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="10" fill="#3BABFF" />
        <path d="M12 2a10 10 0 0110 10H12V2z" fill="#FF2A85" />
        <path d="M12 12h10a10 10 0 01-10 10V12z" fill="#FFE800" />
        <path
          d="M5 4l8.8 7.6c.8.7 1.3 1.7 1.2 2.8-.1 1-.9 1.8-1.9 1.9-1.1.1-2.1-.4-2.8-1.2L3.8 6.4 5 4z"
          fill="#1B1D24"
        />
      </svg>
    );
  }

  // Affinity — geometric faceted "A" prism
  if (key.includes("affinity")) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path
          fill="#38BDF8"
          d="M10.4 3L2 17.6 5.2 21h4.1l2.7-4.7 2.7 4.7h6.5L12.8 3h-2.4zm1.6 6.2l2.9 5.2H9.1l2.9-5.2z"
        />
      </svg>
    );
  }

  // ZBrush — sculpted "Z" orange emblem
  if (key.includes("zbrush")) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect width="24" height="24" rx="4" fill="#2A160C" stroke="#FF6B2B" strokeWidth="1.8" />
        <path
          fill="#FF6B2B"
          d="M6.5 6.5h11v2.6l-6.8 6.3h6.8v2.6h-11v-2.6l6.8-6.3H6.5V6.5z"
        />
      </svg>
    );
  }

  // Unity — classic 3D converging cube arrows
  if (key.includes("unity")) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M10.4 17.8l-3.2-5.5 3.2-5.5 6.3 1.7-3.2 3.8 3.2 3.8-6.3 1.7zm11.8-8.1L20.1 2l-7.7 2.1-1.1 2h-2.3L3.4 11.7l5.6 5.6h2.3l1.1 2 7.7 2.1 2.1-7.7-1.1-2 1.1-2zM13.5 5.4l4.7-1.2-1.2 4.7-3.5-3.5zm0 13.2l3.5-3.5 1.2 4.7-4.7-1.2zM5.6 11.7l3.5-3.5v7l-3.5-3.5z" />
      </svg>
    );
  }

  // Unreal Engine — classic circular "U" emblem
  if (key.includes("unreal")) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M12 1.5C6.2 1.5 1.5 6.2 1.5 12S6.2 22.5 12 22.5 22.5 17.8 22.5 12 17.8 1.5 12 1.5zm0 19.2c-4.8 0-8.7-3.9-8.7-8.7S7.2 3.3 12 3.3s8.7 3.9 8.7 8.7-3.9 8.7-8.7 8.7zm4.6-13.2c-1 .4-1.8 1.2-1.8 2.2v5.4c0 .5-.4.9-.9.9s-.7-.2-.9-.6V9.2c0-.5.2-.9.6-1.2-.8-.1-1.8.4-2.4 1.1v5.6c0 .9-.7 1.6-1.6 1.6-.6 0-1-.3-1.2-.8v-5.7c0-.7-.5-1.2-1.2-1.2-.5 0-1 .2-1.4.6.4-.8 1.4-1.7 2.7-1.7.8 0 1.4.5 1.4 1.3v4.4c0 .3.2.5.5.5s.5-.2.5-.5V8.6c0-.8.6-1.5 1.4-1.7-.4-.3-1-.5-1.6-.5 1.2-.6 2.8-.4 3.7.4.6-.4 1.4-.5 2.2-.3z" />
      </svg>
    );
  }

  // Roblox Studio — iconic tilted blue square-with-hole
  if (key.includes("roblox")) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path
          fill="#00A2FF"
          d="M5.6 2.2L2 16.4l16.4 5.4L22 7.6 5.6 2.2zm7.7 11.7l-3.6-1.1 1.1-3.6 3.6 1.1-1.1 3.6z"
        />
      </svg>
    );
  }

  // FlexSim — 3D industrial simulation cube
  if (key.includes("flexsim")) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path fill="#3B82F6" d="M12 2L3 7v10l9 5 9-5V7l-9-5z" opacity="0.25" />
        <path
          fill="none"
          stroke="#60A5FA"
          strokeWidth="1.8"
          strokeLinejoin="round"
          d="M12 2.5L3.5 7.2v9.6L12 21.5l8.5-4.7V7.2L12 2.5zM12 12l8.5-4.8M12 12L3.5 7.2M12 12v9.5"
        />
      </svg>
    );
  }

  return null;
}
