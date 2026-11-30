import type { Metadata } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { RouteTransition } from "@/components/RouteTransition";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Diego Linhares — 3D Generalist | Environment & Character Artist",
  description:
    "3D portfolio of Diego Linhares (Fortaleza, Brazil): stylized environments, modular kits, game-ready low-poly characters, rigging, and PBR texturing for Unity, Godot, and Roblox Studio.",
  keywords: [
    "Diego Linhares",
    "3D Generalist",
    "3D Environment Artist",
    "3D Character Artist",
    "Stylized 3D",
    "Game-Ready Assets",
    "Low-Poly",
    "Blender",
    "Substance 3D Painter",
    "Unity",
    "Godot",
    "Roblox Studio",
    "Artista 3D Brasil",
  ],
  authors: [{ name: "Diego Linhares Cruz Tabosa Barroso", url: "https://www.artstation.com/dieico" }],
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    alternateLocale: ["en_US"],
    title: "Diego Linhares — 3D Generalist | Environment & Character Artist",
    description:
      "Stylized environments, modular kits, game-ready characters, and PBR texturing for games and real-time experiences.",
    images: [
      {
        url: "/images/projects/arena-estilizada.png",
        width: 1200,
        height: 675,
        alt: "Diego Linhares — 3D Portfolio Showcase (Color Heroes — Faber-Castell)",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Diego Linhares — 3D Generalist | Environment & Character Artist",
    description:
      "Stylized environments, modular kits, game-ready characters, and PBR texturing.",
    images: ["/images/projects/arena-estilizada.png"],
  },
};

const THEME_INIT_SCRIPT = `
try {
  var m = document.querySelector('meta[name="color-scheme"]');
  if (m) m.content = localStorage.getItem("color-scheme") ?? "light dark";
} catch (e) {}
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <meta name="color-scheme" content="light dark" />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="antialiased selection:bg-[#2563EB] selection:text-white">
        <RouteTransition>{children}</RouteTransition>
      </body>
    </html>
  );
}
