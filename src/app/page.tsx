import { HubPage } from "@/components/HubPage";
import { EXPERIENCES, PROFILE } from "@/data/portfolio";
import {
  loadExperienceTimeline,
  loadGames,
  loadPortfolioProjects,
} from "@/lib/content";

export default function Home() {
  const projects = loadPortfolioProjects();
  const games = loadGames();
  const experiences = loadExperienceTimeline();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: {
      "@type": "Person",
      name: PROFILE.fullName,
      alternateName: [PROFILE.name, "Dieico"],
      jobTitle: "3D Generalist | Environment & Character Artist",
      description:
        "3D Generalist specializing in stylized environments, modular kits, game-ready low-poly characters, rigging, and PBR texturing for Unity, Godot, and Roblox Studio.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Fortaleza",
        addressRegion: "CE",
        addressCountry: "BR",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Universidade Federal do Ceará (UFC) — Sistemas e Mídias Digitais",
      },
      knowsAbout: [
        "3D Modeling",
        "Stylized Environments",
        "3D Character Art",
        "Low-Poly Game-Ready Assets",
        "High-to-Low Poly Baking",
        "Retopology",
        "UV Unwrapping",
        "PBR Texturing",
        "Rigging & Animation",
        "Blender",
        "Substance 3D Painter",
        "Unity",
        "Godot",
        "Roblox Studio",
      ],
      sameAs: [
        PROFILE.links.artstation,
        PROFILE.links.sketchfab,
        PROFILE.links.linkedin,
        PROFILE.links.behance,
        PROFILE.links.instagram,
      ],
      worksFor: EXPERIENCES.map((exp) => ({
        "@type": "Organization",
        name: exp.company,
      })),
    },
    hasPart: {
      "@type": "ItemList",
      name: "3D Portfolio Projects",
      numberOfItems: projects.length,
      itemListElement: projects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "CreativeWork",
          name: project.en.title,
          alternateName: project.pt.title,
          headline: project.en.subtitle,
          description: `${project.en.summary} ${project.en.details}`,
          datePublished: project.year,
          creator: {
            "@type": "Person",
            name: PROFILE.name,
          },
          genre: project.category,
          keywords: [
            ...project.software,
            project.engine,
            ...(project.techBadges ?? []),
          ].join(", "),
          image: project.coverImage ?? undefined,
          url: project.artstationUrl ?? project.sketchfabUrl ?? undefined,
          sameAs: [project.artstationUrl, project.sketchfabUrl].filter(Boolean),
        },
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HubPage
        projects={projects}
        games={games}
        experiences={experiences}
      />
    </>
  );
}
