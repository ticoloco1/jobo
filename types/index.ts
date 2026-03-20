// ─────────────────────────────────────────────────────────────
// JOBINLINK — Core Types
// ─────────────────────────────────────────────────────────────

export type LayoutColumns = 1 | 2 | 3;
export type ThemeStyle = "glass" | "dark" | "light" | "minimal";
export type AccentColor =
  | "#0ea5e9" | "#8b5cf6" | "#10b981" | "#f59e0b"
  | "#ef4444" | "#ec4899" | "#14b8a6" | "#f97316";

export type LockLevel = "public" | "free_account" | "paid";

export interface SocialLink {
  id: string;
  label: string;
  url: string;
  icon: "linkedin" | "github" | "instagram" | "twitter" | "youtube" | "tiktok" | "website" | "email" | "whatsapp" | "custom";
}

export interface ContentLink {
  id: string;
  title: string;
  description: string;
  url: string;
  thumbnail?: string;
  type: "link" | "article" | "video" | "download";
  locked: boolean;
  lockPrice?: number; // USD
}

export interface VideoItem {
  id: string;
  title: string;
  youtubeId: string;
  channelUrl: string;           // backlink proof
  verifiedChannel: boolean;
  locked: boolean;
  lockPrice?: number;
  description?: string;
}

export interface FeedPost {
  id: string;
  imageUrl: string;
  caption: string;
  createdAt: string;            // ISO — feed shows last 7 days only
  expiresAt: string;
}

export interface MapLocation {
  label: string;
  address: string;
  lat?: number;
  lng?: number;
  mapsUrl: string;
}

// ── CV Sections ───────────────────────────────────────────────

export interface CVContact {
  email: string;
  phone: string;
  whatsapp: string;
  linkedin: string;
  address: string;
}

export interface CVExperience {
  id: string;
  company: string;
  role: string;
  start: string;
  end: string;
  current: boolean;
  description: string;
  lockLevel: LockLevel;       // per-item lock
}

export interface CVEducation {
  id: string;
  institution: string;
  degree: string;
  field: string;
  start: string;
  end: string;
  current: boolean;
  lockLevel: LockLevel;
}

export interface CVCourse {
  id: string;
  name: string;
  institution: string;
  year: string;
  hours: string;
  certUrl: string;
  lockLevel: LockLevel;
}

export interface CVLanguage {
  id: string;
  language: string;
  level: "Básico" | "Intermediário" | "Avançado" | "Fluente" | "Nativo";
  stars: number;
}

export interface CVPublication {
  id: string;
  title: string;
  publisher: string;
  year: string;
  url: string;
  lockLevel: LockLevel;
}

export interface CVSkills {
  technical: string;    // comma separated
  tools: string;
  soft: string;
}

export interface CVData {
  // Personal
  name: string;
  headline: string;
  summary: string;
  objective: string;
  photo?: string;
  // Structured
  contact: CVContact;
  experiences: CVExperience[];
  education: CVEducation[];
  courses: CVCourse[];
  languages: CVLanguage[];
  publications: CVPublication[];
  skills: CVSkills;
  awards: string;
  volunteer: string;
  // Global lock
  contactLock: LockLevel;
  contactPrice: number;        // USD — employer pays to unlock contacts
  cvGlobalLock: LockLevel;     // lock entire CV except headline
  cvGlobalPrice: number;
}

// ── Profile (the mini-site) ───────────────────────────────────

export interface ProfileTheme {
  style: ThemeStyle;
  accent: AccentColor;
  columns: LayoutColumns;
  coverImage?: string;
  darkMode: boolean;
}

export interface ProfileData {
  // Identity
  username: string;
  displayName: string;
  tagline: string;
  bio: string;
  avatar?: string;
  verified: boolean;
  plan: "free" | "pro";

  // Theme
  theme: ProfileTheme;

  // Sections (ordered by user)
  sectionsOrder: ProfileSection[];

  // Content
  socialLinks: SocialLink[];
  contentLinks: ContentLink[];
  videos: VideoItem[];
  feedPosts: FeedPost[];
  location?: MapLocation;
  cv: CVData;

  // Monetization
  cvUnlockPrice: number;       // default $20 — split 50/50
  splitPercent: number;        // user's share (default 50)
}

export type ProfileSection =
  | "hero"
  | "cv"
  | "links"
  | "videos"
  | "feed"
  | "map"
  | "contact";
