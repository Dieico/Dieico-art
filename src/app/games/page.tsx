import type { Metadata } from "next";
import { HubPage } from "@/components/HubPage";
import {
  loadExperienceTimeline,
  loadGames,
  loadPortfolioProjects,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "Jogos em que Trabalhei | Diego Linhares 3D",
  description:
    "Créditos e páginas oficiais dos jogos em que Diego Linhares atuou: QG Queer The Game, Sertania, Color Heroes e Fortal Step.",
};

export default function GamesRoute() {
  const projects = loadPortfolioProjects();
  const games = loadGames();
  const experiences = loadExperienceTimeline();

  return (
    <HubPage
      initialSection="games"
      projects={projects}
      games={games}
      experiences={experiences}
    />
  );
}
