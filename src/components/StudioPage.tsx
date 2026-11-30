"use client";

import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Compass,
  Copy,
  Layers,
  Mail,
  ShieldCheck,
  Sparkles,
  Target,
} from "lucide-react";
import {
  getProtectedEmail,
  PROFILE,
  type Locale,
} from "@/data/portfolio";
import { getStoredLocale, SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

const STUDIO_COPY = {
  pt: {
    back: "Voltar ao Portfólio",
    eyebrow: "Manifesto & Visão do Estúdio",
    title: "Construindo mundos estilizados com rigor técnico e identidade autoral.",
    subtitle:
      "Nascemos da prática real em produção de jogos — unindo direção de arte marcante, malhas otimizadas para engines em tempo real e parceria transparente com estúdios e marcas no Brasil e no exterior.",
    missionLabel: "Missão",
    missionText:
      "Entregar assets 3D estilizados (cenários modulares, props e personagens) que elevem a identidade visual de jogos e experiências interativas sem sacrificar performance.",
    visionLabel: "Visão",
    visionText:
      "Tornar-se um estúdio boutique brasileiro de referência global em arte 3D estilizada, co-desenvolvimento e propriedade intelectual autoral.",
    principlesEyebrow: "Princípios",
    principlesTitle: "Como trabalhamos em cada entrega",
    principles: [
      {
        title: "Silhueta & Identidade Primeiro",
        desc: "Antes de qualquer detalhe, garantimos leitura clara de câmera, proporção estilizada e personalidade visual reconhecível em segundos.",
      },
      {
        title: "Performance Game-Ready",
        desc: "Topologia limpa, UVs bem aproveitadas, texturas PBR otimizadas e atenção a draw calls — assets feitos para rodar liso do PC ao mobile.",
      },
      {
        title: "Processo Transparente",
        desc: "Comunicação direta em cada marco (Blockout → Sculpt → Retopo → Textura → Engine), sem surpresas de prazo ou de integração.",
      },
      {
        title: "Arte Autoral (#NoAI)",
        desc: "Modelagem, escultura, pintura e direção artística feitas por humanos, com respeito à propriedade intelectual e identidade cultural.",
      },
    ],
    goalsEyebrow: "Metas & Objetivos",
    goalsTitle: "Para onde estamos indo",
    goals: [
      {
        horizon: "Curto Prazo",
        title: "Parcerias Globais de Arte 3D",
        items: [
          "Expandir entregas de co-desenvolvimento e outsourcing 3D para estúdios na América Latina, EUA, Europa e Ásia.",
          "Manter pipeline padronizado e ágil para Unity, Unreal Engine, Godot e Roblox Studio.",
        ],
      },
      {
        horizon: "Médio Prazo",
        title: "Escala Boutique & Qualidade Consistente",
        items: [
          "Estruturar rede enxuta de artistas colaboradores sob a mesma direção técnica e visual.",
          "Construir kits modulares e ferramentas internas de aceleração de produção no Blender.",
        ],
      },
      {
        horizon: "Longo Prazo",
        title: "IPs Autorais Brasileiras no Mundo",
        items: [
          "Impulsionar jogos autorais com estética brasileira e nordestina (como Sertania) para o mercado internacional.",
          "Consolidar a marca como estúdio criativo reconhecido pela combinação de carisma visual e excelência técnica.",
        ],
      },
    ],
    servicesEyebrow: "Frentes de Atuação",
    servicesTitle: "O que entregamos para empresas e estúdios",
    services: [
      {
        title: "Cenários & Kits Modulares",
        desc: "Blocagem, peças modulares low-poly, props de ambientação e composição de níveis prontos para Unity, Unreal e Roblox.",
      },
      {
        title: "Personagens & Rigging",
        desc: "Escultura estilizada, retopologia limpa para deformação, rigging funcional e ciclos básicos de animação (idle/run).",
      },
      {
        title: "Texturização PBR & Lookdev",
        desc: "UV unwrapping, bake de mapas e pintura estilizada/PBR no Substance 3D Painter com foco em leveza e contraste.",
      },
    ],
    ctaEyebrow: "Vamos conversar",
    ctaTitle: "Tem um jogo, experiência ou campanha 3D em mente?",
    ctaSubtitle:
      "Envie o escopo do seu projeto ou agende uma conversa para alinharmos prazo, direção visual e pipeline.",
    emailCta: "Solicitar orçamento por e-mail",
    copyEmail: "Copiar e-mail",
    emailCopied: "E-mail copiado!",
    linkedinCta: "Conectar no LinkedIn",
    founderNote: "Liderança criativa & técnica por Diego Linhares — Fortaleza, CE (UTC-3).",
  },
  en: {
    back: "Back to Portfolio",
    eyebrow: "Studio Manifesto & Vision",
    title: "Crafting stylized 3D worlds with technical rigor and unmistakable identity.",
    subtitle:
      "Born from hands-on game production — uniting expressive art direction, lightweight engine-ready geometry, and transparent collaboration for studios and brands worldwide.",
    missionLabel: "Mission",
    missionText:
      "Deliver stylized 3D assets (modular environments, props, and characters) that elevate visual identity in games and interactive experiences without compromising performance.",
    visionLabel: "Vision",
    visionText:
      "Grow into a globally recognized Brazilian boutique studio for stylized 3D game art, co-development, and original IP.",
    principlesEyebrow: "Core Principles",
    principlesTitle: "How we approach every deliverable",
    principles: [
      {
        title: "Silhouette & Identity First",
        desc: "Before fine detail, we lock in camera readability, appealing proportions, and a distinct visual voice recognizable at a glance.",
      },
      {
        title: "Real Game-Ready Performance",
        desc: "Clean topology, efficient UVs, optimized PBR textures, and draw-call awareness — built to run smoothly from PC to mobile.",
      },
      {
        title: "Transparent Production",
        desc: "Clear milestones (Blockout → Sculpt → Retopo → Texturing → Engine) with direct communication and predictable delivery.",
      },
      {
        title: "Human-Crafted Art (#NoAI)",
        desc: "Sculpting, modeling, texturing, and art direction made by real artists — honoring IP ownership and cultural authenticity.",
      },
    ],
    goalsEyebrow: "Goals & Roadmap",
    goalsTitle: "Where we are heading",
    goals: [
      {
        horizon: "Short Term",
        title: "Global 3D Art Partnerships",
        items: [
          "Expand 3D co-development and outsourcing partnerships with game studios across the Americas, Europe, and Asia.",
          "Maintain fast, standardized real-time pipelines for Unity, Unreal Engine, Godot, and Roblox Studio.",
        ],
      },
      {
        horizon: "Mid Term",
        title: "Boutique Scale & Consistency",
        items: [
          "Build a curated network of collaborator artists working under unified technical and artistic standards.",
          "Develop internal modular kits and Blender workflow tooling to speed up production.",
        ],
      },
      {
        horizon: "Long Term",
        title: "Original Brazilian IPs Worldwide",
        items: [
          "Bring original games rooted in Brazilian and Northeastern culture (like Sertania) to international players.",
          "Establish the studio as a trusted creative partner known for visual charm and technical craft.",
        ],
      },
    ],
    servicesEyebrow: "Capabilities",
    servicesTitle: "What we deliver for studios & brands",
    services: [
      {
        title: "Environments & Modular Kits",
        desc: "Greyboxing, low-poly modular kits, hero props, and world-building assets ready for Unity, Unreal, and Roblox.",
      },
      {
        title: "Characters & Rigging",
        desc: "Stylized sculpting, deformation-ready retopology, clean rigging, and real-time animation cycles (idle/run).",
      },
      {
        title: "PBR Texturing & Lookdev",
        desc: "UV unwrapping, map baking, and stylized PBR painting in Substance 3D Painter tuned for readability and performance.",
      },
    ],
    ctaEyebrow: "Start a Conversation",
    ctaTitle: "Planning a game, Roblox experience, or 3D campaign?",
    ctaSubtitle:
      "Share your project scope or reach out to align on art direction, pipeline requirements, and schedule.",
    emailCta: "Request a quote via email",
    copyEmail: "Copy email",
    emailCopied: "Email copied!",
    linkedinCta: "Connect on LinkedIn",
    founderNote: "Creative & technical leadership by Diego Linhares — Fortaleza, Brazil (UTC-3).",
  },
  zh: {
    back: "返回作品集",
    eyebrow: "工作室理念与愿景",
    title: "以严谨的技术管线与鲜明的美术辨识度，构建风格化 3D 世界。",
    subtitle:
      "源于真实游戏项目制作实践——将富有辨识度的美术指导、面向实时引擎优化的轻量化模型以及透明高效的协作流程带给全球游戏工作室与品牌客户。",
    missionLabel: "使命",
    missionText:
      "交付高质量风格化 3D 资产（模块化场景、道具与角色），在不牺牲运行性能的前提下显著提升游戏与互动体验的视觉表现力。",
    visionLabel: "愿景",
    visionText:
      "成长为具有国际影响力的巴西精品风格化 3D 美术工作室，深耕外包联合开发与原创游戏 IP。",
    principlesEyebrow: "核心原则",
    principlesTitle: "我们在每次交付中坚持的标准",
    principles: [
      {
        title: "剪影与辨识度优先",
        desc: "在深入细节前优先锁定镜头可读性、风格化比例与鲜明的视觉记忆点。",
      },
      {
        title: "真正的 Game-Ready 性能",
        desc: "规范拓扑、高效 UV 排布、轻量化 PBR 贴图与 Draw Call 控制，从 PC 到移动端均流畅运行。",
      },
      {
        title: "透明可控的制作流程",
        desc: "按阶段节点（灰盒 → 雕刻 → 重拓扑 → 贴图 → 引擎验证）清晰同步，确保进度与落地效果可预期。",
      },
      {
        title: "纯人工原创美术 (#NoAI)",
        desc: "所有建模、雕刻、贴图与美术指导均由真实美术师手工完成，尊重知识产权与文化原创性。",
      },
    ],
    goalsEyebrow: "目标与规划",
    goalsTitle: "我们的发展路线",
    goals: [
      {
        horizon: "短期目标",
        title: "拓展全球 3D 美术合作",
        items: [
          "面向美洲、欧洲与亚洲的游戏工作室拓展 3D 外包与联合开发合作。",
          "持续完善适配 Unity、Unreal Engine、Godot 与 Roblox Studio 的标准化实时管线。",
        ],
      },
      {
        horizon: "中期目标",
        title: "精品化团队协作与品控",
        items: [
          "组建精干的协作美术师网络，在同一技术与视觉标准下稳定扩充产能。",
          "沉淀内部模块化资产套件与 Blender 提效工具。",
        ],
      },
      {
        horizon: "长期目标",
        title: "打造走向世界的原创游戏 IP",
        items: [
          "推动融入巴西本土文化美学的原创作品（如《Sertania》）走向全球玩家。",
          "确立工作室在风格化魅力与工程规范并重方面的长期口碑。",
        ],
      },
    ],
    servicesEyebrow: "核心服务",
    servicesTitle: "我们可以为企业与工作室交付",
    services: [
      {
        title: "场景与模块化套件",
        desc: "灰盒搭建、低模模块化建筑/植被套件与核心道具，适配 Unity、Unreal 与 Roblox。",
      },
      {
        title: "角色制作与绑定",
        desc: "风格化雕刻、面向变形优化的规范重拓扑、骨骼绑定及实时待机/奔跑循环动画。",
      },
      {
        title: "PBR 贴图与材质表现",
        desc: "规范 UV、贴图烘焙及 Substance 3D Painter 风格化 PBR 绘制，兼顾视觉对比与性能。",
      },
    ],
    ctaEyebrow: "商务与项目咨询",
    ctaTitle: "正在筹备游戏、Roblox 体验或 3D 视觉项目？",
    ctaSubtitle:
      "欢迎发送项目需求，我们将与您沟通美术方向、技术管线与排期报价。",
    emailCta: "邮件咨询报价",
    copyEmail: "复制邮箱",
    emailCopied: "邮箱已复制！",
    linkedinCta: "访问 LinkedIn",
    founderNote: "创始人与首席 3D 美术：Diego Linhares — 巴西福塔莱萨 (UTC-3)。",
  },
} as const;

function getSystemPrefersDark(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function getStoredColorScheme(): "light" | "dark" | null {
  try {
    const val = localStorage.getItem("color-scheme");
    return val === "light" || val === "dark" ? val : null;
  } catch {
    return null;
  }
}

function syncMetaColorScheme(scheme: "light" | "dark" | null) {
  const meta = document.querySelector<HTMLMetaElement>(
    'meta[name="color-scheme"]'
  );
  if (meta) {
    meta.content = scheme ?? "light dark";
  }
}

export function StudioPage() {
  const [locale, setLocale] = useState<Locale>("pt");
  const [emailCopied, setEmailCopied] = useState(false);

  const t = STUDIO_COPY[locale];

  useEffect(() => {
    setLocale(getStoredLocale());
    const stored = getStoredColorScheme();
    syncMetaColorScheme(stored);
  }, []);

  const handleToggleTheme = () => {
    const systemScheme: "light" | "dark" = getSystemPrefersDark() ? "dark" : "light";
    const stored = getStoredColorScheme();
    const rendered: "light" | "dark" = stored ?? systemScheme;
    const target: "light" | "dark" = rendered === "dark" ? "light" : "dark";
    const nextStored = target === systemScheme ? null : target;
    try {
      if (nextStored === null) localStorage.removeItem("color-scheme");
      else localStorage.setItem("color-scheme", nextStored);
    } catch {
      // ignore storage restrictions
    }
    syncMetaColorScheme(nextStored);
  };

  const handleCopyEmail = async () => {
    const email = getProtectedEmail();
    try {
      await navigator.clipboard.writeText(email);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  const handleOpenMailto = () => {
    window.location.href = `mailto:${getProtectedEmail()}`;
  };

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--ink-primary)] transition-colors duration-300">
      <SiteHeader
        locale={locale}
        onLocaleChange={setLocale}
        onToggleTheme={handleToggleTheme}
        activePage="studio"
      />

      <main className="mx-auto max-w-4xl space-y-12 px-5 py-10 sm:px-8 sm:py-14">
        {/* Hero Manifesto */}
        <section className="space-y-5">
          <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--accent-cobalt)]">
            {t.eyebrow}
          </p>
          <h1 className="font-display max-w-3xl text-2xl font-bold leading-tight tracking-tight sm:text-4xl">
            {t.title}
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
            {t.subtitle}
          </p>

          {/* Mission & Vision Split Cards */}
          <div className="grid grid-cols-1 gap-4 pt-3 md:grid-cols-2">
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--bg-muted)] text-[var(--accent-cobalt)]">
                  <Compass className="h-4 w-4" />
                </span>
                <h2 className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--accent-cobalt)]">
                  {t.missionLabel}
                </h2>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[var(--ink-primary)] sm:text-sm">
                {t.missionText}
              </p>
            </div>

            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--bg-muted)] text-[var(--accent-terracotta)]">
                  <Target className="h-4 w-4" />
                </span>
                <h2 className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
                  {t.visionLabel}
                </h2>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[var(--ink-primary)] sm:text-sm">
                {t.visionText}
              </p>
            </div>
          </div>
        </section>

        {/* Principles */}
        <section className="space-y-5">
          <div className="space-y-1">
            <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
              {t.principlesEyebrow}
            </p>
            <h2 className="font-display text-xl font-bold tracking-tight sm:text-2xl">
              {t.principlesTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {t.principles.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-xs font-semibold text-[var(--accent-cobalt)]">
                    0{idx + 1}
                  </span>
                  <ShieldCheck className="h-4 w-4 text-[var(--ink-secondary)] opacity-60" />
                </div>
                <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
                  {item.title}
                </h3>
                <p className="text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Goals & Roadmap */}
        <section className="space-y-5">
          <div className="space-y-1">
            <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--accent-cobalt)]">
              {t.goalsEyebrow}
            </p>
            <h2 className="font-display text-xl font-bold tracking-tight sm:text-2xl">
              {t.goalsTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {t.goals.map((goal) => (
              <div
                key={goal.horizon}
                className="flex flex-col gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
              >
                <span className="inline-flex w-fit rounded-md bg-[var(--bg-muted)] px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-cobalt)]">
                  {goal.horizon}
                </span>
                <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
                  {goal.title}
                </h3>
                <ul className="space-y-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {goal.items.map((bullet) => (
                    <li key={bullet}>• {bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Services / Capabilities */}
        <section className="space-y-5">
          <div className="space-y-1">
            <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
              {t.servicesEyebrow}
            </p>
            <h2 className="font-display text-xl font-bold tracking-tight sm:text-2xl">
              {t.servicesTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {t.services.map((srv, idx) => (
              <div
                key={srv.title}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 space-y-2"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--bg-muted)] text-[var(--ink-primary)]">
                  {idx === 0 ? (
                    <Layers className="h-4 w-4" />
                  ) : idx === 1 ? (
                    <Sparkles className="h-4 w-4" />
                  ) : (
                    <Compass className="h-4 w-4" />
                  )}
                </span>
                <h3 className="font-display text-sm font-bold text-[var(--ink-primary)]">
                  {srv.title}
                </h3>
                <p className="text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {srv.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* B2B Contact CTA */}
        <section className="rounded-xl border border-white/10 bg-[#111318] p-6 text-white sm:p-8">
          <div className="space-y-3.5">
            <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#60a5fa]">
              {t.ctaEyebrow}
            </p>
            <h2 className="font-display text-xl font-bold tracking-tight sm:text-2xl">
              {t.ctaTitle}
            </h2>
            <p className="max-w-2xl text-xs leading-relaxed text-white/70 sm:text-sm">
              {t.ctaSubtitle}
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1.5">
              <button
                type="button"
                onClick={handleOpenMailto}
                className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#e85d3f] cursor-pointer"
              >
                <Mail className="h-4 w-4" />
                <span>{t.emailCta}</span>
              </button>
              <button
                type="button"
                onClick={() => void handleCopyEmail()}
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-3.5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white/20 cursor-pointer"
              >
                {emailCopied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" />
                    <span>{t.emailCopied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>{t.copyEmail}</span>
                  </>
                )}
              </button>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/15"
              >
                <span>{t.linkedinCta}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <p className="pt-4 text-xs text-white/50">{t.founderNote}</p>
          </div>
        </section>
      </main>

      <SiteFooter locale={locale} />
    </div>
  );
}
