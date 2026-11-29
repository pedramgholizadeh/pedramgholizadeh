export const profile = {
  name: 'Pedram Gholizadeh',
  nameFa: 'پدرام قلیزاده',
  birthDate: '4 December 1997',
  location: 'Iran',
  siteUrl: 'https://pedramgholizadeh.ir',
  roles: ['Creative Developer', 'Backend Architect', 'Technical Lead', 'Founder'],
  headline: 'Creative developer. Backend architect. Founder.',
  introduction:
    'I build systems, products, and ideas that turn complex problems into meaningful experiences.',
  about: [
    "I'm a creative developer with a passion for crafting innovative solutions that make a real impact on people's lives, always chasing new challenges and learning cutting-edge technologies to bring ideas to life.",
    "I'm a big believer in open source, dedicated to internet freedom, and committed to free expression.",
  ],
  stats: [
    { value: '10+', label: 'Years of experience', note: 'Portfolio claim' },
    { value: '50+', label: 'Clients worldwide', note: 'Portfolio claim' },
  ],
  philosophy: {
    title: 'Engineering with imagination.',
    body: 'The best work happens where rigorous systems thinking meets the freedom to experiment. I care about architecture that lasts, interfaces that feel considered, and technology that stays open.',
  },
  githubUrl: 'https://github.com/pedramgholizadeh',
  /** Set via NEXT_PUBLIC_CONTACT_EMAIL. Never invent an address. */
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || '',
  phone: '+98 912 089 44 04',
  phoneHref: 'tel:+989120894404',
} as const;

export const sectionIds = [
  'hero',
  'about',
  'experience',
  'businesses',
  'collaborations',
  'experiments',
  'github',
  'contact',
] as const;
