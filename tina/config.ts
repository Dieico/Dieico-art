import { defineConfig, type TinaField } from "tinacms";

const branch =
  process.env.GITHUB_BRANCH ||
  process.env.VERCEL_GIT_COMMIT_REF ||
  process.env.HEAD ||
  "main";

const localizedFields: TinaField[] = [
  {
    type: "string" as const,
    name: "title",
    label: "Título",
    required: true,
  },
  {
    type: "string" as const,
    name: "subtitle",
    label: "Subtítulo",
  },
  {
    type: "string" as const,
    name: "role",
    label: "Cargo / Função",
  },
  {
    type: "string" as const,
    name: "contribution",
    label: "Minha Atuação (ex.: Modelagem + Retopo + Textura)",
  },
  {
    type: "string" as const,
    name: "summary",
    label: "Resumo",
    ui: { component: "textarea" },
  },
  {
    type: "string" as const,
    name: "details",
    label: "Descrição Completa",
    ui: { component: "textarea" },
  },
  {
    type: "string" as const,
    name: "pipeline",
    label: "Etapas do Pipeline",
    list: true,
  },
  {
    type: "object" as const,
    name: "specs",
    label: "Ficha Técnica",
    list: true,
    ui: {
      itemProps: (item: Record<string, string>) => ({
        label: item?.label ? `${item.label}: ${item.value ?? ""}` : "Item",
      }),
    },
    fields: [
      { type: "string" as const, name: "label", label: "Rótulo" },
      { type: "string" as const, name: "value", label: "Valor" },
    ],
  },
];

export default defineConfig({
  branch,
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID || null,
  token: process.env.TINA_TOKEN || null,
  client: {
    skip: true,
  },
  build: {
    outputFolder: "admin",
    publicFolder: "public",
  },
  media: {
    tina: {
      mediaRoot: "images",
      publicFolder: "public",
    },
  },
  schema: {
    collections: [
      // 1. CASES / PROJETOS 3D
      {
        name: "project",
        label: "Projetos 3D (Portfólio)",
        path: "content/projects",
        format: "json",
        fields: [
          {
            type: "number",
            name: "order",
            label: "Ordem na Lista",
          },
          {
            type: "string",
            name: "slug",
            label: "Slug / ID único",
            required: true,
          },
          {
            type: "string",
            name: "category",
            label: "Categoria",
            options: [
              { value: "environments", label: "Cenários / Environments" },
              { value: "characters", label: "Personagens / Characters" },
              { value: "props", label: "Props & Kits" },
            ],
            required: true,
          },
          {
            type: "string",
            name: "year",
            label: "Ano",
          },
          {
            type: "string",
            name: "accent",
            label: "Cor de Destaque",
            ui: { component: "color" },
          },
          {
            type: "image",
            name: "coverImage",
            label: "Imagem de Capa",
          },
          {
            type: "string",
            name: "coverPosition",
            label: "📐 Enquadramento da Capa (Evitar Cortes)",
            description: "Ajuste para não cortar a cabeça ou os pés do personagem",
            options: [
              { value: "center", label: "Centro (Padrão)" },
              { value: "top", label: "Topo (Foco na cabeça / rosto)" },
              { value: "top-center", label: "Topo Médio (Cabeça & Tronco)" },
              { value: "bottom", label: "Base (Foco nos pés / chão)" },
              { value: "contain", label: "Inteiro sem corte (com fundo suave)" },
            ],
          },
          {
            type: "image",
            name: "gallery",
            label: "Galeria do Breakdown",
            list: true,
          },
          {
            type: "string",
            name: "software",
            label: "Softwares Utilizados",
            list: true,
          },
          {
            type: "string",
            name: "engine",
            label: "Engine / Plataforma",
          },
          {
            type: "string",
            name: "artstationUrl",
            label: "Link do ArtStation",
          },
          {
            type: "string",
            name: "sketchfabUrl",
            label: "Link do Sketchfab 3D",
          },
          {
            type: "string",
            name: "sketchfabEmbedId",
            label: "ID de Embed do Sketchfab (32 caracteres)",
          },
          {
            type: "string",
            name: "videoUrl",
            label: "Vídeo MP4 da Animação (opcional)",
          },
          {
            type: "string",
            name: "techBadges",
            label: "Tags Técnicas (ex.: High → Low Poly, Rigged + Idle)",
            list: true,
          },
          {
            type: "object",
            name: "pt",
            label: "Conteúdo em Português (PT)",
            fields: localizedFields,
          },
          {
            type: "object",
            name: "en",
            label: "Conteúdo em Inglês (EN)",
            fields: localizedFields,
          },
        ],
      },

      // 2. JOGOS (GAMES)
      {
        name: "game",
        label: "Jogos & Produções",
        path: "content/games",
        format: "json",
        fields: [
          { type: "number", name: "order", label: "Ordem" },
          { type: "string", name: "slug", label: "Slug / ID", required: true },
          { type: "string", name: "title", label: "Título do Jogo", required: true },
          { type: "string", name: "year", label: "Ano" },
          { type: "string", name: "engine", label: "Motor / Engine" },
          { type: "string", name: "accent", label: "Cor de Destaque", ui: { component: "color" } },
          { type: "image", name: "coverImage", label: "Capa do Jogo" },
          {
            type: "string",
            name: "coverPosition",
            label: "📐 Enquadramento da Capa (Evitar Cortes)",
            description: "Ajuste para não cortar partes importantes da capa",
            options: [
              { value: "center", label: "Centro (Padrão)" },
              { value: "top", label: "Topo (Foco no topo)" },
              { value: "top-center", label: "Topo Médio" },
              { value: "bottom", label: "Base" },
              { value: "contain", label: "Inteiro sem corte (com fundo suave)" },
            ],
          },
          { type: "image", name: "gallery", label: "Galeria / Prints", list: true },
          { type: "string", name: "externalUrl", label: "Link Externo (Itch.io / Steam / Web)" },
          {
            type: "object",
            name: "status",
            label: "Status de Produção",
            fields: [
              { type: "string", name: "pt", label: "PT (ex: Lançado / Em Produção)" },
              { type: "string", name: "en", label: "EN" },
              { type: "string", name: "zh", label: "ZH" },
            ],
          },
          {
            type: "object",
            name: "role",
            label: "Papel / Função",
            fields: [
              { type: "string", name: "pt", label: "PT (ex: 3D Environment & Prop Artist)" },
              { type: "string", name: "en", label: "EN" },
              { type: "string", name: "zh", label: "ZH" },
            ],
          },
          {
            type: "object",
            name: "summary",
            label: "Resumo do Jogo",
            fields: [
              { type: "string", name: "pt", label: "PT", ui: { component: "textarea" } },
              { type: "string", name: "en", label: "EN", ui: { component: "textarea" } },
              { type: "string", name: "zh", label: "ZH", ui: { component: "textarea" } },
            ],
          },
          {
            type: "object",
            name: "deliverables",
            label: "Entregas Realizadas",
            fields: [
              { type: "string", name: "pt", label: "Entregas em PT", list: true },
              { type: "string", name: "en", label: "Entregas em EN", list: true },
              { type: "string", name: "zh", label: "Entregas em ZH", list: true },
            ],
          },
        ],
      },

      // 3. CONFIGURAÇÕES DO SITE (Menu, Logos, Ícones, Redes, Currículo)
      {
        name: "siteSettings",
        label: "Configurações Gerais (Menu, Logos & Redes)",
        path: "content/settings",
        format: "json",
        match: {
          include: "general",
        },
        ui: {
          allowedActions: {
            create: false,
            delete: false,
          },
        },
        fields: [
          {
            type: "object",
            name: "branding",
            label: "Identidade Visual & Logo",
            fields: [
              { type: "string", name: "brandName", label: "Nome da Marca (ex: Dieico)" },
              { type: "string", name: "brandDotColor", label: "Cor do Ponto (. )", ui: { component: "color" } },
              { type: "string", name: "taglinePt", label: "Slogan / Especialidade (PT)" },
              { type: "string", name: "taglineEn", label: "Slogan / Especialidade (EN)" },
              { type: "string", name: "taglineZh", label: "Slogan / Especialidade (ZH)" },
              { type: "image", name: "customLogoSvg", label: "Logo SVG / Imagem Personalizada (Opcional)" },
            ],
          },
          {
            type: "object",
            name: "navigation",
            label: "Menu de Navegação",
            list: true,
            ui: {
              itemProps: (item: Record<string, any>) => ({
                label: `${item?.hidden ? "🚫 [OCULTO] " : "✓ "}${item?.labelPt || item?.href || "Item de Menu"} (${item?.href || ""})`,
              }),
            },
            fields: [
              { type: "string", name: "href", label: "Link / Rota (ex: /cases, /games, /about)" },
              { type: "string", name: "labelPt", label: "Rótulo PT" },
              { type: "string", name: "labelEn", label: "Rótulo EN" },
              { type: "string", name: "labelZh", label: "Rótulo ZH" },
              { type: "boolean", name: "hidden", label: "🚫 Ocultar / Esconder este botão do Menu" },
              { type: "boolean", name: "enabled", label: "Ativo no Menu" },
            ],
          },
          {
            type: "object",
            name: "socials",
            label: "Links de Redes & Contato",
            fields: [
              { type: "string", name: "artstation", label: "ArtStation URL" },
              { type: "string", name: "sketchfab", label: "Sketchfab URL" },
              { type: "string", name: "linkedin", label: "LinkedIn URL" },
              { type: "string", name: "github", label: "GitHub URL" },
              { type: "string", name: "instagram", label: "Instagram URL" },
              { type: "string", name: "itchio", label: "Itch.io URL" },
              { type: "string", name: "cvPt", label: "Link do Currículo (PT)" },
              { type: "string", name: "cvEn", label: "Link do Currículo (EN)" },
            ],
          },
        ],
      },

      // 4. TIMELINE DE EXPERIÊNCIA & SOBRE
      {
        name: "experienceSettings",
        label: "Experiência Profissional (Timeline)",
        path: "content/settings",
        format: "json",
        match: {
          include: "experience",
        },
        ui: {
          allowedActions: {
            create: false,
            delete: false,
          },
        },
        fields: [
          {
            type: "object",
            name: "experiences",
            label: "Linha do Tempo de Cargos",
            list: true,
            ui: {
              itemProps: (item: Record<string, any>) => ({
                label: `${item?.company || "Empresa"} — ${item?.periodPt || ""}`,
              }),
            },
            fields: [
              { type: "string", name: "company", label: "Empresa / Estúdio", required: true },
              { type: "string", name: "location", label: "Localização (ex: Fortaleza, CE • Remoto)" },
              { type: "string", name: "periodPt", label: "Período (PT)" },
              { type: "string", name: "periodEn", label: "Período (EN)" },
              { type: "string", name: "periodZh", label: "Período (ZH)" },
              {
                type: "object",
                name: "role",
                label: "Cargo / Função",
                fields: [
                  { type: "string", name: "pt", label: "Cargo PT" },
                  { type: "string", name: "en", label: "Cargo EN" },
                  { type: "string", name: "zh", label: "Cargo ZH" },
                ],
              },
              {
                type: "object",
                name: "highlights",
                label: "Conquistas / Realizações",
                fields: [
                  { type: "string", name: "pt", label: "Bullets em PT", list: true },
                  { type: "string", name: "en", label: "Bullets em EN", list: true },
                  { type: "string", name: "zh", label: "Bullets em ZH", list: true },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
});
