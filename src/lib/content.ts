import fs from "node:fs";
import path from "node:path";
import {
  EXPERIENCES,
  GAMES,
  PROFILE,
  PROJECTS,
  type ExperienceItem,
  type GameItem,
  type ProjectItem,
} from "@/data/portfolio";

interface ProjectFile extends Omit<ProjectItem, "id"> {
  id?: string;
  slug?: string;
  order?: number;
}

export interface SiteSettingsData {
  branding: {
    brandName: string;
    brandDotColor: string;
    taglinePt: string;
    taglineEn: string;
    taglineZh: string;
    customLogoSvg?: string;
  };
  navigation: Array<{
    href: string;
    labelPt: string;
    labelEn: string;
    labelZh: string;
    enabled: boolean;
  }>;
  socials: {
    artstation: string;
    sketchfab: string;
    linkedin: string;
    github: string;
    instagram: string;
    itchio: string;
    cvPt: string;
    cvEn: string;
  };
}

export function loadPortfolioProjects(): ProjectItem[] {
  const dir = path.join(process.cwd(), "content", "projects");

  if (!fs.existsSync(dir)) {
    return PROJECTS;
  }

  const files = fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .sort();

  const parsed: Array<ProjectItem & { order?: number }> = [];

  for (const file of files) {
    try {
      const raw = fs.readFileSync(path.join(dir, file), "utf-8");
      const data = JSON.parse(raw) as ProjectFile;
      const resolvedId = data?.slug || data?.id || file.replace(/\.json$/, "");
      if (resolvedId && data?.pt && data?.en) {
        parsed.push({
          ...data,
          id: resolvedId,
          coverImage: data.coverImage ?? null,
          gallery: Array.isArray(data.gallery) ? data.gallery.filter(Boolean) : [],
          software: Array.isArray(data.software) ? data.software.filter(Boolean) : [],
          pt: {
            ...data.pt,
            pipeline: Array.isArray(data.pt.pipeline) ? data.pt.pipeline : [],
            specs: Array.isArray(data.pt.specs) ? data.pt.specs : [],
          },
          en: {
            ...data.en,
            pipeline: Array.isArray(data.en.pipeline) ? data.en.pipeline : [],
            specs: Array.isArray(data.en.specs) ? data.en.specs : [],
          },
        });
      }
    } catch {
      // Ignore malformed JSON while editing
    }
  }

  if (parsed.length === 0) {
    return PROJECTS;
  }

  return parsed.sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
}

export function loadGames(): GameItem[] {
  const dir = path.join(process.cwd(), "content", "games");

  if (!fs.existsSync(dir)) {
    return GAMES;
  }

  const files = fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .sort();

  const parsed: Array<GameItem & { order?: number }> = [];

  for (const file of files) {
    try {
      const raw = fs.readFileSync(path.join(dir, file), "utf-8");
      const data = JSON.parse(raw) as GameItem & { slug?: string; order?: number };
      const resolvedId = data?.slug || data?.id || file.replace(/\.json$/, "");
      if (resolvedId && data?.title) {
        parsed.push({
          ...data,
          id: resolvedId,
          coverImage: data.coverImage ?? null,
          gallery: Array.isArray(data.gallery) ? data.gallery.filter(Boolean) : [],
        });
      }
    } catch {
      // Ignore error
    }
  }

  if (parsed.length === 0) {
    return GAMES;
  }

  return parsed.sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
}

export function loadSiteSettings(): SiteSettingsData {
  const filePath = path.join(process.cwd(), "content", "settings", "general.json");
  const defaults: SiteSettingsData = {
    branding: {
      brandName: "Dieico",
      brandDotColor: "#E85D3F",
      taglinePt: "Artista 3D • Cenários & Personagens",
      taglineEn: "3D Artist • Environments & Characters",
      taglineZh: "3D 场景与角色美术师",
      customLogoSvg: "/images/dieico-logo.svg",
    },
    navigation: [
      { href: "/cases", labelPt: "Portfólio", labelEn: "Portfolio", labelZh: "作品集", enabled: true },
      { href: "/games", labelPt: "Jogos", labelEn: "Games", labelZh: "游戏", enabled: true },
      { href: "/about", labelPt: "Sobre", labelEn: "About", labelZh: "关于", enabled: true },
      { href: "/studio", labelPt: "Estúdio", labelEn: "Studio", labelZh: "工作室", enabled: true },
      { href: "/contact", labelPt: "Contato", labelEn: "Contact", labelZh: "联系", enabled: true },
    ],
    socials: {
      artstation: PROFILE.links.artstation,
      sketchfab: PROFILE.links.sketchfab,
      linkedin: PROFILE.links.linkedin,
      github: "https://github.com/Dieico",
      instagram: PROFILE.links.instagram,
      itchio: "https://dieico.itch.io",
      cvPt: PROFILE.cv.pt,
      cvEn: PROFILE.cv.en,
    },
  };

  if (!fs.existsSync(filePath)) {
    return defaults;
  }

  try {
    const raw = fs.readFileSync(filePath, "utf-8");
    const data = JSON.parse(raw);
    return {
      branding: { ...defaults.branding, ...(data.branding || {}) },
      navigation: Array.isArray(data.navigation) ? data.navigation : defaults.navigation,
      socials: { ...defaults.socials, ...(data.socials || {}) },
    };
  } catch {
    return defaults;
  }
}

export function loadExperienceTimeline(): ExperienceItem[] {
  const filePath = path.join(process.cwd(), "content", "settings", "experience.json");
  if (!fs.existsSync(filePath)) {
    return EXPERIENCES;
  }

  try {
    const raw = fs.readFileSync(filePath, "utf-8");
    const data = JSON.parse(raw);
    if (Array.isArray(data?.experiences) && data.experiences.length > 0) {
      return data.experiences.map((exp: any) => ({
        company: exp.company,
        location: exp.location,
        period: {
          pt: exp.periodPt || exp.period?.pt || "",
          en: exp.periodEn || exp.period?.en || "",
          zh: exp.periodZh || exp.period?.zh || "",
        },
        role: exp.role || { pt: "", en: "", zh: "" },
        highlights: exp.highlights || { pt: [], en: [], zh: [] },
      }));
    }
  } catch {
    // fallback
  }

  return EXPERIENCES;
}
