import type { NavItem } from '@/data/navigation';
import type {
  Business,
  Collaboration,
  ExperienceEntry,
  Experiment,
  Repository,
  SkillGroup,
  SocialLink,
} from '@/types';

export type Locale = 'en' | 'fa' | 'ar' | 'tr';

export type Direction = 'ltr' | 'rtl';

export interface Copy {
  nav: {
    primary: string;
    mobile: string;
    backToBeginning: string;
    openNavigation: string;
    closeNavigation: string;
    scrollCue: string;
    letsTalk: string;
    language: string;
    skipToContent: string;
    home: string;
    about: string;
    journey: string;
    built: string;
    together: string;
    beyond: string;
    openSource: string;
    contact: string;
  };
  hero: {
    eyebrow: string;
    name: string;
    nameFirst: string;
    nameSecond: string;
    roleOne: string;
    roleTwo: string;
    intro: string;
    explore: string;
    cv: string;
    cvAria: string;
    githubAria: string;
    atAGlance: string;
    coordinates: string;
    basedIn: string;
    born: string;
    figuresNote: string;
    scroll: string;
  };
  about: {
    eyebrow: string;
    titleOne: string;
    titleTwo: string;
    philosophy: string;
    portraitsTitle: string;
    portraitsNote: string;
    portraitAlt: string;
    toolkit: string;
    toolkitTitle: string;
    toolkitNote: string;
  };
  experience: {
    eyebrow: string;
    titleOne: string;
    titleTwo: string;
    note: string;
    positionsSuffix: string;
  };
  businesses: {
    eyebrow: string;
    title: string;
    description: string;
    productsSuffix: string;
    shipped: string;
    opensNewTab: string;
  };
  collaborations: {
    eyebrow: string;
    title: string;
    description: string;
    placeholderBadge: string;
    role: string;
    technologies: string;
    viewProject: string;
    replacementNote: string;
    linkDisabled: string;
  };
  experiments: {
    eyebrow: string;
    title: string;
    description: string;
    experimentLabel: string;
    visit: string;
    curiosity: string;
  };
  github: {
    eyebrow: string;
    titleOne: string;
    titleTwo: string;
    description: string;
    terminalLine: string;
    cta: string;
    ctaAria: string;
    starNote: string;
  };
  contact: {
    eyebrow: string;
    titleOne: string;
    titleTwo: string;
    description: string;
    watermark: string;
    directLines: string;
    elsewhere: string;
    website: string;
    phone: string;
    email: string;
    preferDirect: string;
    startConversation: string;
  };
  footer: { rights: string; tagline: string; hostedBy: string; top: string };
  common: { opensNewTab: string };
}

export interface LocalizedData {
  navigation: NavItem[];
  profile: {
    roles: string[];
    introduction: string;
    about: string[];
    philosophy: { title: string; body: string };
    stats: Array<{ value: string; label: string }>;
    location: string;
    birthDate: string;
  };
  experience: ExperienceEntry[];
  skillGroups: SkillGroup[];
  businesses: Business[];
  collaborations: Collaboration[];
  experiments: Experiment[];
  repositories: Repository[];
  social: SocialLink[];
}
