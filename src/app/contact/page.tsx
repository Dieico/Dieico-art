import type { Metadata } from "next";
import { ContactPage } from "@/components/ContactPage";

export const metadata: Metadata = {
  title: "Contato & Orçamentos | Diego Linhares 3D",
  description:
    "Entre em contato para vagas remotas (CLT/PJ), outsourcing 3D, cenários modulares, personagens game-ready e parcerias com estúdios.",
};

export default function ContactRoute() {
  return <ContactPage />;
}
