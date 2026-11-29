import type { Repository } from '@/types';

/**
 * Curated open-source repositories. This file is the single source of truth
 * for the Open Source section; refresh manually when the list changes.
 */
export const githubProfileUrl = 'https://github.com/pedramgholizadeh';

export const repositories: Repository[] = [
  {
    name: 'curated-skills',
    url: 'https://github.com/pedramgholizadeh/curated-skills',
    description:
      'A curated collection of AI agent skills, tools, and workflows I personally use and recommend.',
    language: 'Python',
    stars: 34,
    updated: '2026-11-03',
  },
  {
    name: 'borogame-macos',
    url: 'https://github.com/pedramgholizadeh/borogame-macos',
    description:
      'Native Apple Silicon macOS client for the Borogame game-streaming service, built on Moonlight.',
    language: 'Java',
    stars: 0,
    updated: '2026-11-19',
  },
  {
    name: 'ai-agentic-video-studio',
    url: 'https://github.com/pedramgholizadeh/ai-agentic-video-studio',
    description:
      'Local AI video-editing studio that learns the style of a reference video, with word-by-word Persian subtitles.',
    language: 'JavaScript',
    stars: 0,
    updated: '2026-11-09',
  },
  {
    name: 'build123d',
    url: 'https://github.com/pedramgholizadeh/build123d',
    description: 'Parametric CAD scripting and modeling experiments with build123d.',
    language: 'Python',
    stars: 0,
    updated: '2026-11-30',
  },
  {
    name: 'vibefarsiui-plus',
    url: 'https://github.com/pedramgholizadeh/vibefarsiui-plus',
    description: 'Persian-first UI components and tooling for faster interfaces.',
    language: 'TypeScript',
    stars: 0,
    updated: '2026-11-30',
  },
  {
    name: 'himym-rewatch',
    url: 'https://github.com/pedramgholizadeh/himym-rewatch',
    description: 'Episode guide for rewatching How I Met Your Mother.',
    language: 'HTML',
    stars: 0,
    updated: '2026-10-28',
  },
  {
    name: 'PayViro',
    url: 'https://github.com/pedramgholizadeh/PayViro',
    description: 'Gateway service for payments.',
    language: 'PHP',
    stars: 0,
    updated: '2026-10-27',
  },
  {
    name: 'hamkar-chrome',
    url: 'https://github.com/pedramgholizadeh/hamkar-chrome',
    description: 'Chrome extension: Hamkar assistant.',
    language: 'JavaScript',
    stars: 0,
    updated: '2026-10-25',
  },
  {
    name: 'cf-tunnel-wizard-script',
    url: 'https://github.com/pedramgholizadeh/cf-tunnel-wizard-script',
    description: 'Wizard script for setting up Cloudflare tunnels.',
    language: 'Shell',
    stars: 0,
    updated: '2026-11-30',
  },
];

/** GitHub's official language colours, used as tiny dots on repository cards. */
export const languageColors: Record<string, string> = {
  Python: '#3572A5',
  HTML: '#E34C26',
  PHP: '#4F5D95',
  JavaScript: '#F1E05A',
  Java: '#B07219',
  TypeScript: '#3178C6',
  Shell: '#89E051',
};
