'use client';

import { useI18n } from '@/i18n/LanguageProvider';
import type { Locale } from '@/i18n/types';
import { cn } from '@/lib/utils';

interface LocaleOption {
  code: Locale;
  label: string;
  name: string;
}

const options: readonly LocaleOption[] = [
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'fa', label: 'FA', name: 'فارسی' },
  { code: 'ar', label: 'AR', name: 'العربية' },
  { code: 'tr', label: 'TR', name: 'Türkçe' },
];

export function LanguageSwitcher({ className }: { className?: string }) {
  const { locale, t, setLocale } = useI18n();

  return (
    <div
      role="group"
      aria-label={t.nav.language}
      className={cn(
        'inline-flex shrink-0 items-center gap-px border border-ivory/15 bg-ink-deep/70 p-[3px] backdrop-blur-sm',
        className,
      )}
    >
      {options.map((option) => {
        const selected = locale === option.code;
        return (
          <button
            key={option.code}
            type="button"
            onClick={() => setLocale(option.code)}
            aria-label={option.name}
            aria-pressed={selected}
            title={option.name}
            className={cn(
              'min-w-[25px] px-1.5 py-[3px] font-mono text-[9px] font-medium uppercase leading-none tracking-[0.12em] transition-colors duration-300',
              selected
                ? 'bg-gold/15 text-gold'
                : 'text-ivory/45 hover:bg-ivory/[0.06] hover:text-ivory',
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
