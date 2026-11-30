import type { Metadata } from "next";
import { AboutPage } from "@/components/AboutPage";
import { loadExperienceTimeline } from "@/lib/content";

export const metadata: Metadata = {
  title: "Sobre & Pipeline 3D | Diego Linhares",
  description:
    "Sobre Diego Linhares, pipeline técnico game-ready (Blender, Substance 3D Painter, Unity, Unreal, Roblox), experiência profissional e formação na UFC.",
};

export default function AboutRoute() {
  const experiences = loadExperienceTimeline();
  return <AboutPage customExperiences={experiences} />;
}
