import type { Metadata } from "next";
import { CasesPage } from "@/components/CasesPage";
import { loadPortfolioProjects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Cases & Breakdowns 3D | Diego Linhares",
  description:
    "Galeria Bento em tela cheia com todos os 10 cases 3D de Diego Linhares — cenários estilizados, personagens game-ready, visualizador Sketchfab 3D e vídeos.",
};

export default function CasesRoute() {
  const projects = loadPortfolioProjects();
  return <CasesPage projects={projects} />;
}
