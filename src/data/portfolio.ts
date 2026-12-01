export type Locale = "pt" | "en" | "zh";

export type ProjectCategory = "all" | "environments" | "characters" | "props";

export interface ProjectLocalizedContent {
  title: string;
  subtitle: string;
  role: string;
  contribution?: string;
  summary: string;
  details: string;
  pipeline: string[];
  specs: { label: string; value: string }[];
}

export interface ProjectItem {
  id: string;
  category: Exclude<ProjectCategory, "all">;
  year: string;
  accent: string;
  coverImage: string | null;
  coverPosition?: "center" | "top" | "top-center" | "bottom" | "contain" | null;
  gallery: string[];
  software: string[];
  engine: string;
  artstationUrl?: string;
  sketchfabUrl?: string;
  sketchfabEmbedId?: string;
  videoUrl?: string;
  techBadges?: string[];
  pt: ProjectLocalizedContent;
  en: ProjectLocalizedContent;
  zh?: ProjectLocalizedContent;
}

export interface ExperienceItem {
  period: { pt: string; en: string; zh: string };
  company: string;
  location: string;
  role: { pt: string; en: string; zh: string };
  highlights: { pt: string[]; en: string[]; zh: string[] };
}

export interface GameCreditItem {
  id: string;
  title: string;
  studio?: string;
  year: string;
  platform?: string;
  engine: string;
  accent: string;
  coverImage: string | null;
  coverPosition?: "center" | "top" | "top-center" | "bottom" | "contain" | null;
  gallery?: string[];
  videoUrl?: string;
  projectSlug?: string;
  externalUrl?: string;
  status: { pt: string; en: string; zh: string };
  role: { pt: string; en: string; zh: string };
  summary: { pt: string; en: string; zh: string };
  deliverables: { pt: string[]; en: string[]; zh: string[] };
}

export type GameItem = GameCreditItem;

export const PROFILE = {
  name: "Diego Linhares",
  fullName: "Diego Linhares Cruz Tabosa Barroso",
  location: "Fortaleza, CE — Brazil",
  // Obfuscated char codes so static HTML scrapers cannot harvest the raw email for spam
  emailCodes: [
    100, 105, 101, 103, 111, 108, 105, 109, 100, 51, 64, 103, 109, 97, 105,
    108, 46, 99, 111, 109,
  ] as readonly number[],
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

export function getProtectedEmail(): string {
  return String.fromCharCode(...PROFILE.emailCodes);
}

export const UI_COPY = {
  pt: {
    nav: {
      work: "Projetos",
      games: "Jogos",
      studio: "Estúdio",
      about: "Sobre",
      experience: "Experiência",
      contact: "Contato",
      cv: "Currículo PDF",
    },
    hero: {
      badge: "Disponível • Remoto (BR & Exterior) • CLT / PJ / Freela",
      availabilityMeta: "3D Environment & Character Artist (Stylized / Low-Poly) • Fuso UTC-3",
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
      modalSketchfab: "Abrir no Sketchfab",
      tab3dViewer: "Visualizador 3D (Sketchfab)",
      tabRenders: "Renders & Sculpt",
      contributionLabel: "Minha atuação",
      wipBadge: "Render em produção",
    },
    games: {
      eyebrow: "Créditos em Jogos",
      title: "Jogos em que Trabalhei",
      subtitle:
        "Produções comerciais, projetos autorais e experiências em tempo real onde atuei na criação de cenários, personagens, texturas PBR e otimização para engine.",
      roleLabel: "Atuação",
      viewAssets: "Ver case / assets",
      externalCta: "Ver projeto",
    },
    about: {
      eyebrow: "Sobre & Pipeline",
      title: "Do bloco cinza à engine, com foco em performance e identidade.",
      p1: "Sou graduado em Sistemas e Mídias Digitais pela Universidade Federal do Ceará (UFC) e atuo como Artista 3D Generalista, com foco especial em cenários modulares, props estilizados e personagens otimizados para jogos.",
      p2: "Já produzi assets e direção visual para estúdios independentes, experiências no ecossistema Roblox, Unity e Unreal, simuladores industriais no FlexSim e projetos autorais como Sertania.",
      stats: [
        { value: "4+", label: "Anos em produção 3D" },
        { value: "1+", label: "Simuladores" },
        { value: "100%", label: "Pipeline Game-Ready" },
      ],
      skillsTitle: "Stack Técnica",
      skillGroups: [
        {
          name: "3D & Texturização",
          items: ["Blender", "Substance 3D Painter", "Substance 3D Designer", "Krita", "Affinity", "Zbrush"],
        },
        {
          name: "Engines",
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
      copyEmail: "Copiar e-mail",
      emailCopied: "E-mail copiado!",
      whatsappCta: "WhatsApp",
      linkedinCta: "LinkedIn",
      cvPt: "Currículo (PT)",
      cvEn: "Resume (EN)",
      rights: "Feito com Next.js + React Three Fiber.",
    },
  },
  en: {
    nav: {
      work: "Work",
      games: "Games",
      studio: "Studio",
      about: "About",
      experience: "Experience",
      contact: "Contact",
      cv: "Resume PDF",
    },
    hero: {
      badge: "Available • Remote (Worldwide) • Full-time / Contract",
      availabilityMeta: "3D Environment & Character Artist (Stylized / Low-Poly) • UTC-3",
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
      modalSketchfab: "Open on Sketchfab",
      tab3dViewer: "3D Viewer (Sketchfab)",
      tabRenders: "Renders & Sculpt",
      contributionLabel: "My role",
      wipBadge: "Render in progress",
    },
    games: {
      eyebrow: "Game Credits",
      title: "Games I Worked On",
      subtitle:
        "Commercial releases, authorial titles, and real-time game productions where I delivered environments, characters, stylized PBR textures, and engine-ready optimization.",
      roleLabel: "Role",
      viewAssets: "View case / assets",
      externalCta: "View project",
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
          items: ["Blender", "Substance 3D Painter", "Substance 3D Designer", "Krita", "Affinity", "ZBrush"],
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
      copyEmail: "Copy email",
      emailCopied: "Email copied!",
      whatsappCta: "WhatsApp",
      linkedinCta: "LinkedIn",
      cvPt: "Resume (PT)",
      cvEn: "Resume (EN)",
      rights: "Built with Next.js + Tailwind CSS.",
    },
  },
  zh: {
    nav: {
      work: "作品集",
      games: "参与游戏",
      studio: "工作室",
      about: "关于",
      experience: "履历",
      contact: "联系",
      cv: "简历 PDF",
    },
    hero: {
      badge: "可接项目 • 远程合作（全球）• 全职 / 外包 / 项目制",
      availabilityMeta: "3D 场景与角色美术师（风格化 / 低模）• 巴西时区 UTC-3",
      eyebrow: "3D 全能美术师 • 场景与角色制作",
      headlineLine1: "风格化世界，",
      headlineLine2: "为引擎打造的",
      headlineAccent: "游戏级 3D 资产。",
      description:
        "专注于风格化 3D 建模、模块化场景套件、低模游戏角色、骨骼绑定与 PBR 贴图绘制，适配 Unity、Unreal Engine 与 Roblox Studio 实时管线。",
      ctaPrimary: "浏览作品集",
      ctaSecondary: "下载简历",
      viewportLabel: "交互式 3D 视口 — 移动鼠标查看",
      pauseMotion: "暂停动画",
      playMotion: "恢复动画",
      shaderLit: "PBR",
      shaderClay: "白模",
      shaderWire: "线框",
      avatarNote: "3D 工作室 • 支持实时模型展示",
      scrollHint: "向下滚动探索",
    },
    work: {
      eyebrow: "精选作品",
      title: "3D 案例与制作解析",
      subtitle:
        "每个项目都兼顾清晰剪影、规范拓扑结构与统一的美术风格，专为实时游戏引擎优化。",
      filters: {
        all: "全部",
        environments: "场景",
        characters: "角色",
        props: "道具与套件",
      },
      viewCase: "查看详情",
      modalClose: "关闭",
      modalPipeline: "制作流程",
      modalSpecs: "技术参数",
      modalSoftware: "使用软件",
      modalArtstation: "在 ArtStation 查看",
      modalSketchfab: "在 Sketchfab 打开",
      tab3dViewer: "3D 交互预览 (Sketchfab)",
      tabRenders: "渲染图与雕刻",
      contributionLabel: "负责内容",
      wipBadge: "渲染制作中",
    },
    games: {
      eyebrow: "游戏项目经历",
      title: "参与制作的游戏",
      subtitle:
        "涵盖商业上线项目、独立游戏原型与实时交互体验，负责场景资产、角色建模、PBR 贴图及引擎性能优化。",
      roleLabel: "担任职位",
      viewAssets: "查看案例 / 资产",
      externalCta: "访问项目页面",
    },
    about: {
      eyebrow: "关于与管线",
      title: "从灰盒搭建到引擎落地，兼顾美术辨识度与运行性能。",
      p1: "毕业于巴西塞阿拉联邦大学（UFC）数字媒体与系统专业，现担任 3D 全能美术师，擅长模块化风格化场景、道具资产以及面向实时游戏优化的角色制作。",
      p2: "曾为独立游戏工作室、Roblox 商业体验（辉柏嘉 Color Heroes）、FlexSim 工业仿真以及原创项目《Sertania》交付完整 3D 资产——始终在视觉表现与低 Draw Call / 干净拓扑之间取得平衡。",
      stats: [
        { value: "4+", label: "年 3D 制作经验" },
        { value: "5+", label: "主流引擎与工具" },
        { value: "100%", label: "Game-Ready 管线" },
      ],
      skillsTitle: "技术栈",
      skillGroups: [
        {
          name: "3D 建模与贴图",
          items: ["Blender", "Substance 3D Painter", "Substance 3D Designer", "Krita", "Affinity", "ZBrush"],
        },
        {
          name: "实时引擎与平台",
          items: ["Unity", "Unreal Engine", "Roblox Studio", "FlexSim"],
        },
        {
          name: "核心专长",
          items: [
            "模块化场景套件",
            "高低模制作",
            "规范重拓扑",
            "UV 拆分与烘焙",
            "PBR 与手绘风格贴图",
            "骨骼绑定与基础动画",
          ],
        },
      ],
    },
    experience: {
      eyebrow: "职业背景",
      title: "工作经历",
      educationLabel: "教育背景",
      educationDegree: "数字媒体与系统学士学位 (SMD)",
      educationSchool: "巴西塞阿拉联邦大学 (UFC) • 2017 – 2022",
    },
    contact: {
      eyebrow: "联系合作",
      title: "一起打造令人难忘的游戏世界？",
      subtitle:
        "开放远程全职、项目外包（3D 建模/贴图/角色）以及面向全球游戏工作室与品牌的长期合作。",
      emailCta: "发送邮件",
      copyEmail: "复制邮箱",
      emailCopied: "邮箱已复制！",
      whatsappCta: "WhatsApp",
      linkedinCta: "LinkedIn",
      cvPt: "简历 (葡语)",
      cvEn: "简历 (英语)",
      rights: "基于 Next.js + Tailwind CSS 构建。",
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
    period: { pt: "2023 – Atual", en: "2023 – Present", zh: "2023 – 至今" },
    company: "Freelancer",
    location: "Remoto / Fortaleza, CE",
    role: {
      pt: "Artista 3D Generalista",
      en: "Freelance 3D Generalist",
      zh: "自由职业 3D 全能美术师",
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
      zh: [
        "为独立游戏工作室制作低模模块化场景、道具及风格化角色资产。",
        "使用 Substance 3D Painter 绘制 PBR 与风格化贴图，并在 Unity、Unreal 与 Roblox 中完成实时验证。",
      ],
    },
  },
  {
    period: { pt: "Jun 2026 – Ago 2026", en: "Jun 2026 – Aug 2026", zh: "2026年6月 – 2026年8月" },
    company: "Red Twig Game Studio",
    location: "Fortaleza, CE",
    role: {
      pt: "Artista 3D de Cenários — Color Heroes (Faber-Castell)",
      en: "3D Environment Artist — Color Heroes (Faber-Castell)",
      zh: "3D 场景美术师 —《Color Heroes》",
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
      zh: [
        "为 Roblox 生态制作并绘制低模模块化场景套件与关卡资产。",
        "严格优化模型面数与贴图尺寸，保障移动端设备高帧率流畅运行。",
      ],
    },
  },
  {
    period: { pt: "2024", en: "2024", zh: "2024" },
    company: "ReBuild Studio",
    location: "Ceará, Brasil",
    role: {
      pt: "Generalista 3D & Produtor Criativo — Sertania",
      en: "3D Generalist & Creative Producer — Sertania",
      zh: "3D 全能美术与创意制作 —《Sertania》",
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
      zh: [
        "负责原创独立游戏《Sertania》的美术指导、角色与场景 PBR 全流程制作。",
        "撰写融合巴西东北部文化美学的视觉规范与游戏设计文档（GDD）。",
      ],
    },
  },
  {
    period: { pt: "Out 2023 – Mar 2024", en: "Oct 2023 – Mar 2024", zh: "2023年10月 – 2024年3月" },
    company: "LDI — Lab. de Desenvolvimento e Inovação",
    location: "Fortaleza, CE",
    role: {
      pt: "Generalista 3D & Modelador Técnico",
      en: "3D Generalist & Technical Modeler",
      zh: "3D 全能与技术建模师",
    },
    highlights: {
      pt: [
        "Modelagem técnica, abertura de UV e animação de equipamentos industriais para o simulador FlexSim.",
      ],
      en: [
        "Technical 3D modeling, UV mapping, and equipment workflow animation for FlexSim industrial simulations.",
      ],
      zh: [
        "为 FlexSim 工业物流仿真平台完成工业设备技术建模、UV 拆分与流程动画。",
      ],
    },
  },
  {
    period: { pt: "Fev 2022 – Abr 2023", en: "Feb 2022 – Apr 2023", zh: "2022年2月 – 2023年4月" },
    company: "GamePlan.GG",
    location: "Fortaleza, CE",
    role: {
      pt: "Generalista 3D",
      en: "3D Generalist",
      zh: "3D 全能美术师",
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
      zh: [
        "负责 Unity 与 Unreal Engine 项目的角色、场景、道具及绑定端到端资产制作。",
        "制定 Blender 到引擎的 FBX/OBJ 标准化导出流程。",
      ],
    },
  },
];

export const GAMES: GameCreditItem[] = [
  {
    id: "qg-queer-the-game",
    title: "QG Queer The Game",
    studio: "Rebuild! Studio",
    year: "2025 – 2026",
    platform: "PC (itch.io)",
    engine: "3D Retrô • Survival Horror",
    accent: "#EC4899",
    coverImage: "/images/games/qg-queer.png",
    externalUrl: "https://rebuild-studio.itch.io/qgqueer",
    status: { pt: "Lançado", en: "Released", zh: "已发布" },
    role: {
      pt: "Artista 3D (Cenários & Assets Retrô)",
      en: "3D Artist (Retro Environments & Assets)",
      zh: "3D 美术师（复古场景与资产）",
    },
    summary: {
      pt: "Jogo de survival horror com gráficos 3D retrô ambientado em cenários inspirados na cidade de Fortaleza, publicado pela Rebuild! Studio no itch.io.",
      en: "Retro 3D survival horror game set in environments inspired by Fortaleza, Brazil, published by Rebuild! Studio on itch.io.",
      zh: "以巴西福塔莱萨为灵感的复古 3D 生存恐怖游戏，由 Rebuild! Studio 在 itch.io 发行。",
    },
    deliverables: {
      pt: ["Cenários 3D Retrô", "Props Urbanos", "Ambientação Fortaleza"],
      en: ["Retro 3D Environments", "Urban Props", "Fortaleza Setting"],
      zh: ["复古 3D 场景", "城市道具", "氛围搭建"],
    },
  },
  {
    id: "sertania",
    title: "Sertania",
    studio: "Rebuild! Studio",
    year: "2024 – 2025",
    platform: "PC (itch.io)",
    engine: "Unity • Action",
    accent: "#E85D3F",
    coverImage: "/images/games/sertania.jpg",
    externalUrl: "https://rebuild-studio.itch.io/sertania",
    status: { pt: "Protótipo", en: "Prototype", zh: "独立原型" },
    role: {
      pt: "Generalista 3D, Character Artist & Direção Artística",
      en: "3D Generalist, Character Artist & Art Direction",
      zh: "3D 全能、角色美术与美术指导",
    },
    summary: {
      pt: "Jogo de ação autoral inspirado na cultura nordestina brasileira. Atuei na direção visual, modelagem e texturização PBR dos personagens (Andarilho, Jagunço e Francisca), props e GDD.",
      en: "Authorial action game rooted in Brazilian Northeast culture. Led art direction, PBR character production (Andarilho, Jagunço, Francisca), props, and visual GDD.",
      zh: "源自巴西东北部文化的原创动作游戏。负责整体美术方向、核心角色 PBR 全流程制作、道具及视觉设计文档。",
    },
    deliverables: {
      pt: ["Personagens Rigados", "Sculpt → Retopo → PBR", "Direção de Arte & GDD"],
      en: ["Rigged Characters", "Sculpt → Retopo → PBR", "Art Direction & GDD"],
      zh: ["骨骼绑定角色", "雕刻 → 重拓扑 → PBR", "美术指导与 GDD"],
    },
  },
  {
    id: "color-heroes-faber-castell",
    title: "Color Heroes — Faber-Castell",
    studio: "Red Twig Game Studio • Faber-Castell",
    year: "2024 – 2025",
    platform: "Roblox (PC & Mobile)",
    engine: "Roblox Studio",
    accent: "#2563EB",
    coverImage: "/images/projects/arena-estilizada.png",
    externalUrl: "https://www.artstation.com/artwork/AZlmyo",
    status: { pt: "Lançado", en: "Shipped", zh: "已上线" },
    role: {
      pt: "Artista 3D de Cenários & Texturas",
      en: "3D Environment & Texture Artist",
      zh: "3D 场景与贴图美术师",
    },
    summary: {
      pt: "Experiência oficial da Faber-Castell no Roblox. Produzi cenários modulares low-poly, arenas estilizadas e texturas vibrantes otimizadas para alta performance em celulares.",
      en: "Official Faber-Castell experience on Roblox. Built low-poly modular environments, stylized arenas, and high-contrast textures optimized for smooth mobile performance.",
      zh: "辉柏嘉（Faber-Castell）官方 Roblox 互动体验。负责模块化低模场景、风格化竞技场与移动端高对比度优化贴图。",
    },
    deliverables: {
      pt: ["Kits Modulares Low-Poly", "Texturização Estilizada", "Otimização Mobile"],
      en: ["Low-Poly Modular Kits", "Stylized Texturing", "Mobile Optimization"],
      zh: ["低模模块化套件", "风格化贴图", "移动端性能优化"],
    },
  },
  {
    id: "gatos-de-rua",
    title: "Gatos de Rua",
    studio: "Rebuild! Studio",
    year: "2024 – 2025",
    platform: "PC / Web (itch.io)",
    engine: "Visual Novel",
    accent: "#F59E0B",
    coverImage: "/images/games/gatos-de-rua.png",
    externalUrl: "https://rebuild-studio.itch.io/gatos-de-rua",
    status: { pt: "Protótipo", en: "Prototype", zh: "原型" },
    role: {
      pt: "Arte & Produção Criativa (Rebuild! Studio)",
      en: "Art & Creative Production (Rebuild! Studio)",
      zh: "美术与创意制作（Rebuild! Studio）",
    },
    summary: {
      pt: "Protótipo de Visual Novel desenvolvido com a equipe da Rebuild! Studio e publicado no itch.io.",
      en: "Visual Novel prototype created with the Rebuild! Studio team and published on itch.io.",
      zh: "与 Rebuild! Studio 团队合作开发的视觉小说原型，已上线 itch.io。",
    },
    deliverables: {
      pt: ["Produção de Arte", "Direção Visual", "Protótipo Jogável"],
      en: ["Art Production", "Visual Direction", "Playable Prototype"],
      zh: ["美术制作", "视觉方向", "可玩原型"],
    },
  },
  {
    id: "fortalstep",
    title: "FortalStep",
    studio: "Pedro Gustavo, Douglas Silva, Dieico & Matheus Serafim",
    year: "2024",
    platform: "PC / Web (itch.io)",
    engine: "Rhythm Game",
    accent: "#8B5CF6",
    coverImage: "/images/games/fortalstep.png",
    externalUrl: "https://pedro-gustavo-pgzim.itch.io/fortalstep",
    status: { pt: "Protótipo", en: "Prototype", zh: "原型" },
    role: {
      pt: "Artista 3D / Visual (Dieico)",
      en: "3D / Visual Artist (Dieico)",
      zh: "3D / 视觉美术（Dieico）",
    },
    summary: {
      pt: "Protótipo de jogo de ritmo ambientado em Fortaleza, desenvolvido em equipe colaborativa e disponível para jogar no itch.io.",
      en: "Rhythm game prototype set in Fortaleza, developed collaboratively and playable on itch.io.",
      zh: "以福塔莱萨为背景的节奏音乐游戏原型，团队协作开发并在 itch.io 开放试玩。",
    },
    deliverables: {
      pt: ["Assets 3D", "Direção Visual", "Protótipo de Ritmo"],
      en: ["3D Assets", "Visual Direction", "Rhythm Prototype"],
      zh: ["3D 资产", "视觉设计", "节奏玩法原型"],
    },
  },
];
