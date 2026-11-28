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
    name: "summary",
    label: "Resumo (card)",
    ui: { component: "textarea" },
  },
  {
    type: "string" as const,
    name: "details",
    label: "Descrição Completa (modal)",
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
      mediaRoot: "images/projects",
      publicFolder: "public",
    },
  },
  schema: {
    collections: [
      {
        name: "project",
        label: "Projetos 3D",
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
    ],
  },
});
