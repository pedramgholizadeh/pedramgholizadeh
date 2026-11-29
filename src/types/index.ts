export type SectionId =
  | 'hero'
  | 'about'
  | 'experience'
  | 'businesses'
  | 'collaborations'
  | 'github'
  | 'contact';

export interface ExperienceEntry {
  id: string;
  organization: string;
  role: string;
  period: string;
  /** Nothing is invented: only the fields supplied by the source are shown. */
  location?: string;
}

export interface Skill {
  name: string;
  url: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  skills: Skill[];
}

export type ProductVisual =
  | 'studio'
  | 'terminal'
  | 'chat'
  | 'player'
  | 'assistant'
  | 'nutrition'
  | 'calendar'
  | 'medical'
  | 'transfer'
  | 'wallet';

export interface Business {
  id: string;
  name: string;
  url: string;
  description: string;
  visual: ProductVisual;
  accent: string;
  /** 1:1 logo slot fed from assets/images/logos at build time. */
  logo?: string;
  /** Grid emphasis on large screens. */
  feature?: boolean;
}

export interface Collaboration {
  id: string;
  name: string;
  description: string;
  role: string;
  technologies: string[];
  url: string;
  thumbnail?: string;
  placeholder: boolean;
}

export interface Repository {
  name: string;
  url: string;
  description: string;
  language: string;
  stars: number;
  updated?: string;
}

export type SocialIcon =
  | 'globe'
  | 'telegram'
  | 'x'
  | 'linkedin'
  | 'instagram'
  | 'github'
  | 'youtube'
  | 'phone'
  | 'mail';

export interface SocialLink {
  id: string;
  label: string;
  url: string;
  icon: SocialIcon;
  note?: string;
}
