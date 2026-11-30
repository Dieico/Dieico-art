import type { Metadata } from "next";
import { StudioPage } from "@/components/StudioPage";

export const metadata: Metadata = {
  title: "Estúdio — Princípios, Metas & Visão | Diego Linhares 3D",
  description:
    "Missão, visão, princípios de produção, metas e serviços 3D estilizados (cenários modulares, personagens, rigging e PBR) para estúdios de games e marcas.",
};

export default function StudioRoute() {
  return <StudioPage />;
}
