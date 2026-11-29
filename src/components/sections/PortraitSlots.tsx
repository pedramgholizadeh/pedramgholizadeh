'use client';

import { useI18n } from '@/i18n/LanguageProvider';
import { portraitImages } from '@/data/portraits.generated';

/** 1:1 slots fed from assets/images/me at build time; extras stay as placeholders. */
export function PortraitSlots() {
  const { t } = useI18n();
  const slots = Array.from({ length: Math.max(4, portraitImages.length) }, (_, index) => ({
    src: portraitImages[index],
    index,
  }));

  return (
    <div data-reveal className="mt-20">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ivory/10 pb-6">
        <h3 className="font-display text-2xl tracking-tight text-ivory md:text-3xl">
          {t.about.portraitsTitle}
        </h3>
        <p className="max-w-sm text-xs text-ivory/45">{t.about.portraitsNote}</p>
      </div>
      <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {slots.map(({ src, index }) =>
          src ? (
            <img
              key={src}
              src={src}
              alt={t.about.portraitAlt}
              loading="lazy"
              decoding="async"
              className="aspect-square h-full w-full border border-ivory/10 bg-ivory/[0.015] object-cover"
            />
          ) : (
            <div
              key={`slot-${index}`}
              className="flex aspect-square items-center justify-center border border-ivory/10 bg-ivory/[0.015]"
            >
              <span className="label-mono">{String(index + 1).padStart(2, '0')}</span>
            </div>
          ),
        )}
      </div>
    </div>
  );
}
