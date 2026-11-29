import type { SectionId } from '@/types';

export interface NavItem {
  id: SectionId;
  label: string;
  index: string;
}

export const navigation: NavItem[] = [
  { id: 'hero', label: 'Home', index: '01' },
  { id: 'about', label: 'About', index: '02' },
  { id: 'experience', label: 'Journey', index: '03' },
  { id: 'businesses', label: 'Built', index: '04' },
  { id: 'collaborations', label: 'Together', index: '05' },
  { id: 'experiments', label: 'Beyond', index: '06' },
  { id: 'github', label: 'Open Source', index: '07' },
  { id: 'contact', label: 'Contact', index: '08' },
];
