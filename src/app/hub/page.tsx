import { HubPage } from "@/components/HubPage";
import {
  loadExperienceTimeline,
  loadGames,
  loadPortfolioProjects,
} from "@/lib/content";

export default function HubRoute() {
  const projects = loadPortfolioProjects();
  const games = loadGames();
  const experiences = loadExperienceTimeline();

  return (
    <HubPage
      projects={projects}
      games={games}
      experiences={experiences}
    />
  );
}
