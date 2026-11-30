import type { Metadata } from "next";
import { GamesPage } from "@/components/GamesPage";
import { loadGames } from "@/lib/content";

export const metadata: Metadata = {
  title: "Jogos em que Trabalhei | Diego Linhares 3D",
  description:
    "Créditos e páginas oficiais dos jogos em que Diego Linhares atuou: QG Queer The Game, Sertania, Vereda dos Sonhos, Desafio dos Elementos e Abstratus.",
};

export default function GamesRoute() {
  const games = loadGames();
  return <GamesPage games={games} />;
}
