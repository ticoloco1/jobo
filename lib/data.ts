import type { ProfileData } from "@/types";

export const ACCENT_COLORS = [
  { label: "Sky", value: "#0ea5e9" },
  { label: "Violet", value: "#8b5cf6" },
  { label: "Emerald", value: "#10b981" },
  { label: "Amber", value: "#f59e0b" },
  { label: "Rose", value: "#ef4444" },
  { label: "Pink", value: "#ec4899" },
  { label: "Teal", value: "#14b8a6" },
  { label: "Orange", value: "#f97316" },
] as const;

export const DEMO_PROFILE: ProfileData = {
  username: "anacarvalho",
  displayName: "Ana Carvalho",
  tagline: "Senior Product Designer · UX Strategy · Speaker",
  bio: "Designing digital products that people actually love. 8 years bridging business goals and user needs. Based in Curitiba 🇧🇷",
  verified: true,
  plan: "pro",

  theme: {
    style: "glass",
    accent: "#8b5cf6",
    columns: 2,
    darkMode: true,
  },

  sectionsOrder: ["hero", "links", "videos", "feed", "cv", "map", "contact"],

  socialLinks: [
    { id: "1", label: "LinkedIn", url: "https://linkedin.com/in/anacarvalho", icon: "linkedin" },
    { id: "2", label: "GitHub", url: "https://github.com/anacarvalho", icon: "github" },
    { id: "3", label: "YouTube", url: "https://youtube.com/@anacarvalho", icon: "youtube" },
    { id: "4", label: "Instagram", url: "https://instagram.com/anacarvalho", icon: "instagram" },
    { id: "5", label: "Portfólio", url: "https://anacarvalho.design", icon: "website" },
  ],

  contentLinks: [
    { id: "1", title: "Como estruturei meu design system do zero", description: "Artigo completo com templates", url: "#", type: "article", locked: false },
    { id: "2", title: "Masterclass: UX Research Avançado", description: "4h de conteúdo + materiais", url: "#", type: "video", locked: true, lockPrice: 29 },
    { id: "3", title: "Template Figma — Design System Kit", description: "Download imediato", url: "#", type: "download", locked: true, lockPrice: 15 },
    { id: "4", title: "Case: Redesign app fintech 2M users", description: "Processo completo", url: "#", type: "article", locked: false },
  ],

  videos: [
    { id: "1", title: "UX Research do Zero ao Avançado", youtubeId: "dQw4w9WgXcQ", channelUrl: "https://youtube.com/@anacarvalho", verifiedChannel: true, locked: false, description: "Aula gratuita completa" },
    { id: "2", title: "Como Cobrar Mais Como Designer", youtubeId: "dQw4w9WgXcQ", channelUrl: "https://youtube.com/@anacarvalho", verifiedChannel: true, locked: true, lockPrice: 19, description: "Estratégias de precificação" },
  ],

  feedPosts: [
    { id: "1", imageUrl: "https://picsum.photos/seed/a1/400/400", caption: "Workshop de UX em São Paulo foi incrível! 🎨", createdAt: new Date(Date.now() - 1 * 86400000).toISOString(), expiresAt: new Date(Date.now() + 6 * 86400000).toISOString() },
    { id: "2", imageUrl: "https://picsum.photos/seed/a2/400/400", caption: "Novo case publicado no portfólio — fintech redesign", createdAt: new Date(Date.now() - 2 * 86400000).toISOString(), expiresAt: new Date(Date.now() + 5 * 86400000).toISOString() },
    { id: "3", imageUrl: "https://picsum.photos/seed/a3/400/400", caption: "Palestrando no Design Summit 2025", createdAt: new Date(Date.now() - 3 * 86400000).toISOString(), expiresAt: new Date(Date.now() + 4 * 86400000).toISOString() },
    { id: "4", imageUrl: "https://picsum.photos/seed/a4/400/400", caption: "Novo template disponível — link na bio", createdAt: new Date(Date.now() - 4 * 86400000).toISOString(), expiresAt: new Date(Date.now() + 3 * 86400000).toISOString() },
  ],

  location: {
    label: "Curitiba, PR — Brasil",
    address: "Curitiba, Paraná, Brasil",
    mapsUrl: "https://maps.google.com/?q=Curitiba,PR",
  },

  cv: {
    name: "Ana Carvalho",
    headline: "Senior Product Designer",
    summary: "<p>Designer com 8 anos de experiência em produtos digitais de alto impacto. Especialista em UX Strategy e Design Systems.</p>",
    objective: "<p>Busco posição de Lead Designer em empresa de tecnologia com cultura de produto forte.</p>",
    contact: {
      email: "ana@anacarvalho.design",
      phone: "+55 41 99999-0000",
      whatsapp: "+55 41 99999-0000",
      linkedin: "linkedin.com/in/anacarvalho",
      address: "Curitiba, PR",
    },
    experiences: [
      { id: "1", company: "Nubank", role: "Senior Product Designer", start: "03/2022", end: "", current: true, description: "<ul><li>Liderou redesign do app com 2M+ usuários</li><li>Criou design system adotado por 30 squads</li></ul>", lockLevel: "public" },
      { id: "2", company: "TOTVS", role: "Product Designer", start: "01/2020", end: "02/2022", current: false, description: "<ul><li>UX para plataforma B2B de ERP</li><li>Pesquisa com +200 usuários</li></ul>", lockLevel: "paid" },
      { id: "3", company: "Agência XYZ", role: "UI Designer", start: "06/2018", end: "12/2019", current: false, description: "<ul><li>Design de interfaces para clientes diversos</li></ul>", lockLevel: "paid" },
    ],
    education: [
      { id: "1", institution: "UFPR", degree: "Graduação", field: "Design Gráfico", start: "2014", end: "2018", current: false, lockLevel: "public" },
      { id: "2", institution: "Interaction Design Foundation", degree: "Especialização", field: "UX Design", start: "2019", end: "2020", current: false, lockLevel: "public" },
    ],
    courses: [
      { id: "1", name: "Figma Advanced", institution: "DesignCourse", year: "2023", hours: "20h", certUrl: "#", lockLevel: "public" },
      { id: "2", name: "Product Strategy", institution: "Reforge", year: "2024", hours: "40h", certUrl: "#", lockLevel: "public" },
    ],
    languages: [
      { id: "1", language: "Português", level: "Nativo", stars: 5 },
      { id: "2", language: "Inglês", level: "Fluente", stars: 5 },
      { id: "3", language: "Espanhol", level: "Intermediário", stars: 3 },
    ],
    publications: [
      { id: "1", title: "Design Systems at Scale", publisher: "UX Collective", year: "2024", url: "#", lockLevel: "public" },
    ],
    skills: {
      technical: "Figma, Sketch, Principle, Framer, Protopie, Adobe XD",
      tools: "Jira, Notion, Miro, Hotjar, FullStory, Amplitude",
      soft: "Liderança, Facilitação, Storytelling, Negociação",
    },
    awards: "🏆 Design Award 2024 — Melhor App Fintech BR\n🥇 1º lugar UX Challenge Nubank 2023",
    volunteer: "Mentora no programa She's Tech (2022–presente)",

    contactLock: "paid",
    contactPrice: 20,
    cvGlobalLock: "public",
    cvGlobalPrice: 20,
  },

  cvUnlockPrice: 20,
  splitPercent: 50,
};

export function isPostActive(post: { expiresAt: string }): boolean {
  return new Date(post.expiresAt) > new Date();
}

export function daysLeft(expiresAt: string): number {
  const diff = new Date(expiresAt).getTime() - Date.now();
  return Math.max(0, Math.ceil(diff / 86400000));
}

export function uid(): string {
  return Math.random().toString(36).slice(2, 9);
}
