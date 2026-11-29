'use client';

import { useI18n } from '@/i18n/LanguageProvider';

export function SkipLink() {
  const { t } = useI18n();

  return (
    <a
      href="#main"
      className="sr-only fixed left-4 top-4 z-[80] border border-gold bg-ink-deep px-4 py-2 text-sm text-ivory focus:not-sr-only rtl:left-auto rtl:right-4"
    >
      {t.nav.skipToContent}
    </a>
  );
}
