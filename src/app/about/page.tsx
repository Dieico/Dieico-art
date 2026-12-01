import type { Metadata } from "next";
import { HubPage } from "@/components/HubPage";
import {
  loadExperienceTimeline,
  loadGames,
  loadPortfolioProjects,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "Sobre & Pipeline 3D | Diego Linhares",
  description:
    "Sobre Diego Linhares, pipeline técnico game-ready (Blender, Substance 3D Painter, Unity, Unreal, Roblox), experiência profissional e formação na UFC.",
};

export default function AboutRoute() {
  const projects = loadPortfolioProjects();
  const games = loadGames();
  const experiences = loadExperienceTimeline();

  return (
    <HubPage
      initialSection="about"
      projects={projects}
      games={games}
      experiences={experiences}
    />
  );
}
