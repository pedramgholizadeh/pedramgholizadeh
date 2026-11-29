'use client';

import { useI18n } from '@/i18n/LanguageProvider';
import { portraitDates } from '@/data/portraitDates';
import { portraitImages } from '@/data/portraits.generated';
import { formatPortraitDate } from '@/lib/formatDate';

/** 1:1 frames fed from assets/images/me at build time; extras stay as placeholders. */
export function PortraitSlots() {
  const { t, locale } = useI18n();
  const slots = Array.from({ length: Math.max(4, portraitImages.length) }, (_, index) => ({
    src: portraitImages[index],
    date: portraitDates[index],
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
        {slots.map(({ src, date, index }) => (
          <figure
            key={src ?? `slot-${index}`}
            className="group relative aspect-square overflow-hidden border border-ivory/10 bg-ivory/[0.015]"
          >
            {src ? (
              <img
                src={src}
                alt={`${t.about.portraitAlt} — ${formatPortraitDate(date ?? '', locale)}`}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 ease-silk group-hover:scale-[1.03]"
              />
            ) : (
              <span className="flex h-full w-full items-center justify-center label-mono">
                {String(index + 1).padStart(2, '0')}
              </span>
            )}

            {date ? (
              <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-deep/95 via-ink-deep/55 to-transparent px-3 pb-3 pt-8 text-start">
                <span className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-ivory/85">
                  {formatPortraitDate(date, locale)}
                </span>
              </figcaption>
            ) : null}
          </figure>
        ))}
      </div>
    </div>
  );
}
