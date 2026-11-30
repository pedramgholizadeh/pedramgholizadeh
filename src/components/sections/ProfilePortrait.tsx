'use client';

import { useI18n } from '@/i18n/LanguageProvider';

export function ProfilePortrait() {
  const { t } = useI18n();

  return (
    <div data-reveal className="mt-12 w-full max-w-[220px] md:max-w-[260px]">
      <div className="relative aspect-square overflow-hidden border border-ivory/10 bg-ivory/[0.015]">
        <img
          src="/images/pedram.jpg"
          alt={t.about.portraitAlt}
          width={1600}
          height={1600}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </div>
    </div>
  );
}
