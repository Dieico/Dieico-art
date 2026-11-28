import fs from "node:fs";
import path from "node:path";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";

interface ProjectFile extends Omit<ProjectItem, "id"> {
  id?: string;
  slug?: string;
  order?: number;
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
