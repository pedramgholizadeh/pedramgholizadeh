export type SectionId =
  | 'hero'
  | 'about'
  | 'experience'
  | 'businesses'
  | 'collaborations'
  | 'experiments'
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

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  skills: string[];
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
  /** TRUE = clearly marked editable placeholder, not a claimed real project. */
  placeholder: boolean;
}

export interface Experiment {
  id: string;
  name: string;
  url: string;
  description: string;
  year?: string;
  accent: string;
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
