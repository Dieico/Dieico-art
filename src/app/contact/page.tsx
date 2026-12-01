import type { Metadata } from "next";
import { HubPage } from "@/components/HubPage";
import {
  loadExperienceTimeline,
  loadGames,
  loadPortfolioProjects,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "Contato & Orçamentos | Diego Linhares 3D",
  description:
    "Entre em contato para vagas remotas (CLT/PJ), outsourcing 3D, cenários modulares, personagens game-ready e parcerias com estúdios.",
};

export default function ContactRoute() {
  const projects = loadPortfolioProjects();
  const games = loadGames();
  const experiences = loadExperienceTimeline();

  return (
    <HubPage
      initialSection="contact"
      projects={projects}
      games={games}
      experiences={experiences}
    />
  );
}
