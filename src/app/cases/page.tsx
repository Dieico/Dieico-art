import type { Metadata } from "next";
import { HubPage } from "@/components/HubPage";
import {
  loadExperienceTimeline,
  loadGames,
  loadPortfolioProjects,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "Cases & Breakdowns 3D | Diego Linhares",
  description:
    "Galeria Bento em tela cheia com todos os cases 3D de Diego Linhares — cenários estilizados, personagens game-ready, visualizador Sketchfab 3D e vídeos.",
};

export default function CasesRoute() {
  const projects = loadPortfolioProjects();
  const games = loadGames();
  const experiences = loadExperienceTimeline();

  return (
    <HubPage
      initialSection="cases"
      projects={projects}
      games={games}
      experiences={experiences}
    />
  );
}
