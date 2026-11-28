import { PortfolioApp } from "@/components/PortfolioApp";
import { loadPortfolioProjects } from "@/lib/content";

export default function Home() {
  const projects = loadPortfolioProjects();
  return <PortfolioApp projects={projects} />;
}
