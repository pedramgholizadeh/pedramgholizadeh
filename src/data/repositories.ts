import type { Repository } from '@/types';

/**
 * Snapshot from the existing website (generated 2026-11-19).
 * Keep this file as the single source of truth for the GitHub section.
 * Refresh manually or with a small script hitting the GitHub API.
 */
export const githubProfileUrl = 'https://github.com/pedramgholizadeh';

export const repositories: Repository[] = [
  {
    name: 'curated-skills',
    url: 'https://github.com/pedramgholizadeh/curated-skills',
    description:
      'A curated collection of AI agent skills, tools, and workflows I personally use and recommend. Open source, practical, and continuously evolving.',
    language: 'Python',
    stars: 34,
    updated: '2026-11-03',
  },
  {
    name: 'PersianNationalCodeGenerator',
    url: 'https://github.com/pedramgholizadeh/PersianNationalCodeGenerator',
    description: 'Check Persian national codes and generate test national codes.',
    language: 'HTML',
    stars: 14,
    updated: '2023-07-01',
  },
  {
    name: 'ToshiMoshi-Bot',
    url: 'https://github.com/pedramgholizadeh/ToshiMoshi-Bot',
    description: 'A simple Telegram bot inspired by tap-to-earn games.',
    language: 'PHP',
    stars: 7,
    updated: '2024-07-07',
  },
  {
    name: 'chat-deepseek-rtl-fixer-chrome',
    url: 'https://github.com/pedramgholizadeh/chat-deepseek-rtl-fixer-chrome',
    description: 'Chrome extension: RTL Fixer.',
    language: 'JavaScript',
    stars: 1,
    updated: '2025-01-27',
  },
  {
    name: 'WordPress-AutoLogin-Service',
    url: 'https://github.com/pedramgholizadeh/WordPress-AutoLogin-Service',
    description: 'Entry point that logs a user in automatically.',
    language: 'PHP',
    stars: 1,
    updated: '2024-06-12',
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
    name: 'shabdiz-app',
    url: 'https://github.com/pedramgholizadeh/shabdiz-app',
    description: 'Flutter application for the Shabdiz service.',
    language: 'HTML',
    stars: 0,
    updated: '2026-11-11',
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
    description: 'Gateway Service for Payments.',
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
    name: 'webiro-laravel',
    url: 'https://github.com/pedramgholizadeh/webiro-laravel',
    description: 'Webiro services built on Laravel.',
    language: 'PHP',
    stars: 0,
    updated: '2026-08-14',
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
};
