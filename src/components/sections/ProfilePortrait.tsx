'use client';

import { useI18n } from '@/i18n/LanguageProvider';
import { profileImage } from '@/data/portraits.generated';

/** 1:1 profile slot. Drop assets/images/me/profile.{webp,jpg,jpeg,png,avif} to fill it. */
export function ProfilePortrait() {
  const { t } = useI18n();

  return (
    <div data-reveal className="mt-12 w-full max-w-[220px] md:max-w-[260px]">
      <div className="relative aspect-square overflow-hidden border border-ivory/10 bg-ivory/[0.015]">
        {profileImage ? (
          <img
            src={profileImage}
            alt={t.about.portraitAlt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        ) : (
          <span className="flex h-full w-full items-center justify-center label-mono">
            {t.about.portraitAlt}
          </span>
        )}
      </div>
    </div>
  );
}
