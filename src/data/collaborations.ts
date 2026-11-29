import type { Collaboration } from '@/types';

/**
 * Editable placeholder entries. The source material does not include a final
 * list of collaborative projects, so nothing is claimed as real here.
 * Replace each object with a real project, or add new ones using the same shape.
 */
export const collaborations: Collaboration[] = [
  {
    id: 'placeholder-one',
    name: 'Project One',
    description:
      'A short description of the project, what it does, and the problem it solves.',
    role: 'Development / Technical contribution',
    technologies: ['Technology', 'Framework', 'Database'],
    url: 'https://example.com',
    thumbnail: '',
    placeholder: true,
  },
  {
    id: 'placeholder-two',
    name: 'Project Two',
    description:
      'A short description of the project, what it does, and the problem it solves.',
    role: 'Technical lead / Architecture',
    technologies: ['Technology', 'Framework', 'Database'],
    url: 'https://example.com',
    thumbnail: '',
    placeholder: true,
  },
  {
    id: 'placeholder-three',
    name: 'Project Three',
    description:
      'A short description of the project, what it does, and the problem it solves.',
    role: 'Collaborator / Developer',
    technologies: ['Technology', 'Framework', 'Database'],
    url: 'https://example.com',
    thumbnail: '',
    placeholder: true,
  },
];
