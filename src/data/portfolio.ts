export type Locale = "pt" | "en";

export type ProjectCategory = "all" | "environments" | "characters" | "props";

export interface ProjectItem {
  id: string;
  category: Exclude<ProjectCategory, "all">;
  year: string;
  accent: string;
  coverImage: string | null;
  gallery: string[];
  software: string[];
  engine: string;
  artstationUrl?: string;
  pt: {
    title: string;
    subtitle: string;
    role: string;
    summary: string;
    details: string;
    pipeline: string[];
    specs: { label: string; value: string }[];
  };
  en: {
    title: string;
    subtitle: string;
    role: string;
    summary: string;
    details: string;
    pipeline: string[];
    specs: { label: string; value: string }[];
  };
}

export interface ExperienceItem {
  period: { pt: string; en: string };
  company: string;
  location: string;
  role: { pt: string; en: string };
  highlights: { pt: string[]; en: string[] };
}

export const PROFILE = {
  name: "Diego Linhares",
  fullName: "Diego Linhares Cruz Tabosa Barroso",
  location: "Fortaleza, CE — Brazil",
  email: "diegolimd3@gmail.com",
  phone: "+55 (85) 99855-8385",
  links: {
    artstation: "https://www.artstation.com/dieico",
    sketchfab: "https://sketchfab.com/Dieico",
    linkedin: "https://linkedin.com/in/diegolinhares3d",
    behance: "https://behance.net/dieico",
    instagram: "https://instagram.com/dieicoart",
  },
  cv: {
    pt: "/cv/Diego_Linhares_3D_Artist_PT.pdf",
    en: "/cv/Diego_Linhares_3D_Artist_EN.pdf",
  },
};

export const UI_COPY = {
  pt: {
    nav: {
      work: "Projetos",
      about: "Sobre",
      experience: "Experiência",
      contact: "Contato",
      cv: "Currículo PDF",
    },
    hero: {
      badge: "Disponível para projetos & vagas 3D",
      eyebrow: "Artista 3D Generalista • Cenários & Personagens",
      headlineLine1: "Mundos estilizados,",
      headlineLine2: "assets prontos",
      headlineAccent: "para jogar.",
      description:
        "Modelagem 3D, kits modulares para cenários, personagens low-poly e texturização PBR para jogos e experiências interativas em tempo real.",
      ctaPrimary: "Explorar Projetos",
      ctaSecondary: "Baixar Currículo",
      viewportLabel: "Viewport 3D Interativo — mova o cursor",
      pauseMotion: "Pausar animação",
      playMotion: "Retomar animação",
      shaderLit: "PBR",
      shaderClay: "Clay",
      shaderWire: "Wireframe",
      avatarNote: "Estúdio 3D • Pronto para importar seu .glb",
      scrollHint: "Role para explorar",
    },
    work: {
      eyebrow: "Trabalhos Selecionados",
      title: "Cases & Breakdowns 3D",
      subtitle:
        "Cada projeto combina silhueta legível, topologia otimizada e direção de arte pensada para engines em tempo real.",
      filters: {
        all: "Todos",
        environments: "Cenários",
        characters: "Personagens",
        props: "Props & Kits",
      },
      viewCase: "Ver breakdown",
      modalClose: "Fechar",
      modalPipeline: "Pipeline Aplicado",
      modalSpecs: "Ficha Técnica",
      modalSoftware: "Ferramentas",
      modalArtstation: "Ver no ArtStation",
      wipBadge: "Render em produção",
    },
    about: {
      eyebrow: "Sobre & Pipeline",
      title: "Do bloco cinza à engine, com foco em performance e identidade.",
      p1: "Sou graduado em Sistemas e Mídias Digitais pela Universidade Federal do Ceará (UFC) e atuo como Artista 3D Generalista, com foco especial em cenários modulares, props estilizados e personagens otimizados para jogos.",
      p2: "Já produzi assets e direção visual para estúdios independentes, experiências no ecossistema Roblox, simuladores industriais no FlexSim e projetos autorais como Sertania — sempre equilibrando estética marcante com draw calls e malhas limpas.",
      stats: [
        { value: "4+", label: "Anos em produção 3D" },
        { value: "5+", label: "Engines & simuladores" },
        { value: "100%", label: "Pipeline Game-Ready" },
      ],
      skillsTitle: "Stack Técnica",
      skillGroups: [
        {
          name: "3D & Texturização",
          items: ["Blender", "Substance 3D Painter", "Substance 3D Designer", "Krita"],
        },
        {
          name: "Engines & Tempo Real",
          items: ["Unity", "Unreal Engine", "Roblox Studio", "FlexSim"],
        },
        {
          name: "Especialidades",
          items: [
            "Kits Modulares",
            "Low & High Poly",
            "Retopologia",
            "UV Atlas & Bake",
            "Textura PBR & Hand-Painted",
            "Rigging & Animação",
          ],
        },
      ],
    },
    experience: {
      eyebrow: "Trajetória",
      title: "Experiência Profissional",
      educationLabel: "Formação Acadêmica",
      educationDegree: "Bacharelado em Sistemas e Mídias Digitais (SMD)",
      educationSchool: "Universidade Federal do Ceará (UFC) • 2017 – 2022",
    },
    contact: {
      eyebrow: "Contato",
      title: "Vamos construir mundos juntos?",
      subtitle:
        "Aberto a vagas CLT/PJ, freelas de modelagem e texturização, e parcerias com estúdios de games no Brasil e no exterior.",
      emailCta: "Enviar e-mail",
      cvPt: "Currículo (PT)",
      cvEn: "Resume (EN)",
      rights: "Feito com Next.js + React Three Fiber.",
    },
  },
  en: {
    nav: {
      work: "Work",
      about: "About",
      experience: "Experience",
      contact: "Contact",
      cv: "Resume PDF",
    },
    hero: {
      badge: "Available for 3D roles & freelance",
      eyebrow: "3D Generalist • Environments & Characters",
      headlineLine1: "Stylized worlds,",
      headlineLine2: "game-ready",
      headlineAccent: "3D assets.",
      description:
        "3D modeling, modular environment kits, stylized low-poly characters, and PBR texturing crafted for games and real-time interactive experiences.",
      ctaPrimary: "Explore Projects",
      ctaSecondary: "Download Resume",
      viewportLabel: "Interactive 3D Viewport — move cursor",
      pauseMotion: "Pause motion",
      playMotion: "Resume motion",
      shaderLit: "PBR",
      shaderClay: "Clay",
      shaderWire: "Wireframe",
      avatarNote: "3D Studio • Ready for custom .glb swap",
      scrollHint: "Scroll to explore",
    },
    work: {
      eyebrow: "Selected Works",
      title: "3D Cases & Breakdowns",
      subtitle:
        "Each project balances readable silhouettes, clean topology, and cohesive art direction built for real-time engines.",
      filters: {
        all: "All",
        environments: "Environments",
        characters: "Characters",
        props: "Props & Kits",
      },
      viewCase: "View breakdown",
      modalClose: "Close",
      modalPipeline: "Production Pipeline",
      modalSpecs: "Technical Specs",
      modalSoftware: "Software",
      modalArtstation: "View on ArtStation",
      wipBadge: "Render in progress",
    },
    about: {
      eyebrow: "About & Pipeline",
      title: "From greybox to engine, built for performance and identity.",
      p1: "I hold a B.S. in Digital Media and Systems (SMD) from the Federal University of Ceará (UFC) and work as a 3D Generalist focused on modular environments, stylized props, and optimized game characters.",
      p2: "I have delivered assets and art direction for indie studios, Roblox experiences, FlexSim industrial simulations, and authorial titles like Sertania — always combining bold visual identity with clean, lightweight meshes.",
      stats: [
        { value: "4+", label: "Years in 3D production" },
        { value: "5+", label: "Engines & simulators" },
        { value: "100%", label: "Game-Ready pipeline" },
      ],
      skillsTitle: "Technical Stack",
      skillGroups: [
        {
          name: "3D & Texturing",
          items: ["Blender", "Substance 3D Painter", "Substance 3D Designer", "Krita"],
        },
        {
          name: "Engines & Real-Time",
          items: ["Unity", "Unreal Engine", "Roblox Studio", "FlexSim"],
        },
        {
          name: "Core Pipeline",
          items: [
            "Modular Kits",
            "Low & High Poly",
            "Retopology",
            "UV Atlas & Baking",
            "PBR & Hand-Painted",
            "Rigging & Animation",
          ],
        },
      ],
    },
    experience: {
      eyebrow: "Background",
      title: "Professional Experience",
      educationLabel: "Education",
      educationDegree: "B.S. in Digital Media and Systems (SMD)",
      educationSchool: "Federal University of Ceará (UFC) • 2017 – 2022",
    },
    contact: {
      eyebrow: "Contact",
      title: "Let’s build worlds together?",
      subtitle:
        "Open to full-time remote roles, contract work, and collaborations with game studios in Brazil and worldwide.",
      emailCta: "Send email",
      cvPt: "Resume (PT)",
      cvEn: "Resume (EN)",
      rights: "Built with Next.js + React Three Fiber.",
    },
  },
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: "color-heroes-faber-castell",
    category: "environments",
    year: "2024",
    accent: "#2563EB",
    coverImage: "/images/projects/arena-estilizada.png",
    gallery: ["/images/projects/arena-estilizada.png"],
    software: ["Blender", "Substance 3D Painter", "Krita", "Roblox"],
    engine: "Roblox Studio",
    artstationUrl: "https://www.artstation.com/artwork/AZlmyo",
    pt: {
      title: "Color Heroes — Faber-Castell (Roblox)",
      subtitle: "Planejamento & Texturização de Cenário e Assets para Roblox",
      role: "3D Texture & Environment Artist (Red Twig Game Studio)",
      summary:
        "Responsável pelo planejamento e texturização de assets do jogo Color Heroes (Faber-Castell) no Roblox, usando atlas de texturas e padrões seamless para máxima performance.",
      details:
        "Projeto oficial da Faber-Castell no ecossistema Roblox. Diante das restrições de memória e draw calls da plataforma, estruturei atlas de texturas compartilhados entre múltiplos assets e técnicas de texturas seamless, entregando um visual vibrante, limpo e fluido em dispositivos mobile.",
      pipeline: [
        "Planejamento visual e padronização de paleta vibrante da marca Faber-Castell",
        "Criação de texture atlases reutilizáveis entre vários assets do cenário",
        "Pintura de texturas seamless (sem emendas) no Substance 3D Painter e Krita",
        "Validação de leveza, leitura e performance dentro do Roblox Studio",
      ],
      specs: [
        { label: "Cliente / Marca", value: "Faber-Castell (Color Heroes)" },
        { label: "Plataforma", value: "Roblox (Mobile & Desktop)" },
        { label: "Foco", value: "Texture Atlas & Seamless Texturing" },
        { label: "Ferramentas", value: "Blender, Substance Painter, Krita" },
      ],
    },
    en: {
      title: "Color Heroes — Faber-Castell (Roblox)",
      subtitle: "Asset Planning & Stylized Texturing for Roblox",
      role: "3D Texture & Environment Artist (Red Twig Game Studio)",
      summary:
        "Led texture planning and asset texturing for Color Heroes by Faber-Castell on Roblox, utilizing shared texture atlases and seamless textures for optimal performance.",
      details:
        "Official Faber-Castell experience on Roblox. Working within engine performance constraints, I designed shared texture atlases applied across multiple assets along with seamless texturing techniques to achieve a vibrant, smooth, and polished mobile-friendly experience.",
      pipeline: [
        "Visual planning aligned with Faber-Castell’s vibrant art direction",
        "Shared texture atlases reused across environment and prop assets",
        "Seamless stylized texture painting in Substance 3D Painter and Krita",
        "Real-time optimization and lookdev validation inside Roblox Studio",
      ],
      specs: [
        { label: "Client / Brand", value: "Faber-Castell (Color Heroes)" },
        { label: "Platform", value: "Roblox (Mobile & Desktop)" },
        { label: "Focus", value: "Texture Atlas & Seamless Texturing" },
        { label: "Tools", value: "Blender, Substance Painter, Krita" },
      ],
    },
  },
  {
    id: "sertania-jagunco",
    category: "characters",
    year: "2025",
    accent: "#E85D3F",
    coverImage: "/images/projects/sertania-canju.png",
    gallery: [
      "/images/projects/sertania-canju.png",
      "/images/projects/sertania-anda-capa.png",
      "/images/projects/sertania-jacu-high.png",
    ],
    software: ["Blender", "Substance 3D Painter"],
    engine: "Unity / Sketchfab 3D",
    artstationUrl: "https://www.artstation.com/artwork/x342RO",
    pt: {
      title: "Sertania — Jagunço",
      subtitle: "Personagem 3D Estilizado • Protótipo do Jogo Sertania",
      role: "Character Artist 3D (ReBuild Studio)",
      summary:
        "Personagem criado para o protótipo do jogo Sertania, unindo chapéu de cangaceiro, máscara de crânio, acessórios próprios e pintura estilizada.",
      details:
        "Produção completa do personagem Jagunço no Blender e Substance 3D Painter — da escultura high-poly em clay à versão final game-ready texturizada com props dedicados (espada/peixeira e bússola) e visualização interativa em 3D no Sketchfab/ArtStation.",
      pipeline: [
        "Escultura High-Poly estilizada focada em silhueta marcante",
        "Retopologia limpa pronta para rigging e animação em tempo real",
        "UV unwrapping, bake de mapas e pintura estilizada no Substance 3D Painter",
        "Exportação game-ready com visualização interativa no Sketchfab",
      ],
      specs: [
        { label: "Projeto", value: "Sertania (Protótipo Indie)" },
        { label: "Pipeline", value: "Sculpt High-Poly → Retopo → Substance" },
        { label: "Visualizador", value: "Sketchfab 3D / ArtStation" },
        { label: "Tags", value: "Stylized Character • NoAI" },
      ],
    },
    en: {
      title: "Sertania — Jagunço",
      subtitle: "Stylized 3D Character • Sertania Game Prototype",
      role: "3D Character Artist (ReBuild Studio)",
      summary:
        "Stylized character created for the Sertania game prototype, combining a cangaceiro hat, skull mask, bespoke props, and hand-painted PBR textures.",
      details:
        "Full character pipeline in Blender and Substance 3D Painter — from high-poly clay sculpting to the final textured game-ready character with props (blade and compass) and an interactive Sketchfab 3D viewer on ArtStation.",
      pipeline: [
        "Stylized High-Poly sculpting emphasizing readable silhouette",
        "Clean animation-ready retopology with deformation edge loops",
        "UV unwrapping, map baking, and stylized texturing in Substance 3D Painter",
        "Game-ready export with live Sketchfab 3D inspection",
      ],
      specs: [
        { label: "Project", value: "Sertania (Indie Prototype)" },
        { label: "Pipeline", value: "High-Poly Sculpt → Retopo → Substance" },
        { label: "Viewer", value: "Sketchfab 3D / ArtStation" },
        { label: "Tags", value: "Stylized Character • NoAI" },
      ],
    },
  },
  {
    id: "sertania-francisca",
    category: "characters",
    year: "2025",
    accent: "#3B82F6",
    coverImage: "/images/projects/sertania-fran.png",
    gallery: [
      "/images/projects/sertania-fran.png",
      "/images/projects/sertania-fran-high.png",
    ],
    software: ["Blender", "Substance 3D Painter"],
    engine: "Unity / Sketchfab 3D",
    artstationUrl: "https://www.artstation.com/artwork/OvVXAy",
    pt: {
      title: "Sertania — Francisca",
      subtitle: "Character Design & Modelagem 3D • Protótipo Sertania",
      role: "Character Artist 3D (ReBuild Studio)",
      summary:
        "Personagem estilizada de Sertania com capuz, máscara de ave pintada à mão, capa em tecido esculpido e bolsa lateral — do High-Poly ao texturizado.",
      details:
        "Modelagem e texturização completa de Francisca no Blender e Substance 3D Painter, combinando dobras de roupa esculpidas em High-Poly com malha otimizada e pintura de padrões geométricos na máscara e vestes.",
      pipeline: [
        "Escultura High-Poly de capuz, capa, botas e dobras de tecido",
        "Retopologia low-poly otimizada para deformação em engine",
        "Pintura estilizada de máscara e detalhes têxteis no Substance 3D Painter",
      ],
      specs: [
        { label: "Projeto", value: "Sertania (Protótipo Indie)" },
        { label: "Foco", value: "Character Design & Modeling" },
        { label: "Visualizador", value: "Sketchfab 3D / ArtStation" },
        { label: "Softwares", value: "Blender + Substance 3D Painter" },
      ],
    },
    en: {
      title: "Sertania — Francisca",
      subtitle: "Character Design & 3D Modeling • Sertania Prototype",
      role: "3D Character Artist (ReBuild Studio)",
      summary:
        "Stylized Sertania character featuring a sculpted hood, hand-painted bird mask, cloak, and satchel — showcased from High-Poly clay to final texture.",
      details:
        "End-to-end modeling and texturing of Francisca in Blender and Substance 3D Painter, pairing sculpted High-Poly cloth folds with a lightweight game-ready mesh and crisp geometric hand-painted accents.",
      pipeline: [
        "High-Poly sculpting of hood, cloak, boots, and cloth folds",
        "Optimized low-poly retopology built for engine deformation",
        "Stylized mask and fabric detailing in Substance 3D Painter",
      ],
      specs: [
        { label: "Project", value: "Sertania (Indie Prototype)" },
        { label: "Focus", value: "Character Design & Modeling" },
        { label: "Viewer", value: "Sketchfab 3D / ArtStation" },
        { label: "Software", value: "Blender + Substance 3D Painter" },
      ],
    },
  },
  {
    id: "andarilho-das-memorias",
    category: "characters",
    year: "2025",
    accent: "#F59E0B",
    coverImage: "/images/projects/sertania-anda-color.png",
    gallery: [
      "/images/projects/sertania-anda-color.png",
      "/images/projects/sertania-andas-high.png",
    ],
    software: ["Blender", "Substance 3D Painter"],
    engine: "Unity / Sketchfab 3D",
    artstationUrl: "https://www.artstation.com/artwork/YGV4wb",
    pt: {
      title: "Andarilho das Memórias",
      subtitle: "Escultura High-Poly & Personagem 3D • Protótipo Sertania",
      role: "Character Artist 3D (ReBuild Studio)",
      summary:
        "Personagem protagonista do protótipo de Sertania com cabelo estilizado em mechas volumosas, lenço esculpido e proporções expressivas.",
      details:
        "Criado para o protótipo de Sertania com foco em formas limpas, ritmo de cabelo estilizado e leitura rápida em câmera de jogo, finalizado em Blender e Substance 3D Painter com versão interativa no Sketchfab.",
      pipeline: [
        "Escultura estilizada de mechas de cabelo, lenço e vestimenta",
        "Retopologia limpa e preparação de UV para texturização",
        "Lookdev e publicação interativa no ArtStation / Sketchfab",
      ],
      specs: [
        { label: "Projeto", value: "Sertania (Protótipo Indie)" },
        { label: "Foco", value: "Stylized Sculpt & Character Modeling" },
        { label: "Visualizador", value: "Sketchfab 3D / ArtStation" },
        { label: "Softwares", value: "Blender + Substance 3D Painter" },
      ],
    },
    en: {
      title: "Andarilho das Memórias",
      subtitle: "High-Poly Sculpt & 3D Character • Sertania Prototype",
      role: "3D Character Artist (ReBuild Studio)",
      summary:
        "Protagonist character for the Sertania prototype featuring sculpted stylized hair locks, scarf, and expressive silhouette proportions.",
      details:
        "Developed for the Sertania prototype with clean stylized forms, appealing hair rhythm, and strong gameplay readability, completed in Blender and Substance 3D Painter with an interactive Sketchfab viewer.",
      pipeline: [
        "Stylized sculpting of hair locks, scarf, and outfit silhouette",
        "Clean retopology and UV layout for texturing",
        "Lookdev and interactive Sketchfab / ArtStation showcase",
      ],
      specs: [
        { label: "Project", value: "Sertania (Indie Prototype)" },
        { label: "Focus", value: "Stylized Sculpt & Character Modeling" },
        { label: "Viewer", value: "Sketchfab 3D / ArtStation" },
        { label: "Software", value: "Blender + Substance 3D Painter" },
      ],
    },
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    period: { pt: "2023 – Atual", en: "2023 – Present" },
    company: "Freelancer",
    location: "Remoto / Fortaleza, CE",
    role: {
      pt: "Artista 3D Generalista",
      en: "Freelance 3D Generalist",
    },
    highlights: {
      pt: [
        "Modelagem de cenários modulares low-poly, props e personagens para estúdios independentes.",
        "Texturização PBR e estilizada no Substance 3D Painter com validação técnica em Unity, Unreal e Roblox.",
      ],
      en: [
        "Low-poly modular environments, props, and characters for indie game studios.",
        "PBR and stylized texturing in Substance 3D Painter with real-time validation in Unity, Unreal, and Roblox.",
      ],
    },
  },
  {
    period: { pt: "Jun 2026 – Ago 2026", en: "Jun 2026 – Aug 2026" },
    company: "Red Twig Game Studio",
    location: "Fortaleza, CE",
    role: {
      pt: "Artista 3D de Cenários (Modelagem & Textura)",
      en: "3D Environment Artist (Modeling & Texturing)",
    },
    highlights: {
      pt: [
        "Criação e texturização de kits modulares low-poly para composição de cenários no ecossistema Roblox.",
        "Otimização rigorosa de malhas e texturas voltada para alta fluidez em dispositivos mobile.",
      ],
      en: [
        "Built and textured low-poly modular environment kits for Roblox world-building.",
        "Optimized meshes and textures for smooth framerates on mobile devices.",
      ],
    },
  },
  {
    period: { pt: "2024", en: "2024" },
    company: "ReBuild Studio",
    location: "Ceará, Brasil",
    role: {
      pt: "Generalista 3D & Produtor Criativo — Sertania",
      en: "3D Generalist & Creative Producer — Sertania",
    },
    highlights: {
      pt: [
        "Direção artística e produção de cenários, props e texturas PBR para o jogo autoral Sertania.",
        "Documentação visual e Game Design Document (GDD) inspirados na cultura nordestina.",
      ],
      en: [
        "Art direction, environments, props, and full PBR pipeline for the indie game Sertania.",
        "Authored visual guidelines and Game Design Document rooted in Brazilian Northeast aesthetics.",
      ],
    },
  },
  {
    period: { pt: "Out 2023 – Mar 2024", en: "Oct 2023 – Mar 2024" },
    company: "LDI — Lab. de Desenvolvimento e Inovação",
    location: "Fortaleza, CE",
    role: {
      pt: "Generalista 3D & Modelador Técnico",
      en: "3D Generalist & Technical Modeler",
    },
    highlights: {
      pt: [
        "Modelagem técnica, abertura de UV e animação de equipamentos industriais para o simulador FlexSim.",
      ],
      en: [
        "Technical 3D modeling, UV mapping, and equipment workflow animation for FlexSim industrial simulations.",
      ],
    },
  },
  {
    period: { pt: "Fev 2022 – Abr 2023", en: "Feb 2022 – Apr 2023" },
    company: "GamePlan.GG",
    location: "Fortaleza, CE",
    role: {
      pt: "Generalista 3D",
      en: "3D Generalist",
    },
    highlights: {
      pt: [
        "Produção ponta a ponta de personagens, cenários, props e rigging para jogos em Unity e Unreal Engine.",
        "Padronização do pipeline técnico de exportação FBX/OBJ entre Blender e engines.",
      ],
      en: [
        "End-to-end production of characters, environments, props, and rigging for Unity and Unreal Engine titles.",
        "Standardized the Blender-to-engine FBX/OBJ export pipeline.",
      ],
    },
  },
];
