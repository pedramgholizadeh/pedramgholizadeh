'use client';

import { ArrowUpRight } from 'lucide-react';
import { TiltCard } from '@/components/interactions/TiltCard';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useI18n } from '@/i18n/LanguageProvider';
import { cn } from '@/lib/utils';
import type { Business } from '@/types';

type MotifProps = {
  visual: Business['visual'];
  accent: string;
  featured: boolean;
  className?: string;
};

/** A distinct, hand-drawn motif for every product — used until a logo is added. */
function ProductMotif({ visual, accent, featured, className }: MotifProps) {
  const dimensions =
    className ??
    (featured
      ? 'h-[clamp(104px,17vw,180px)] w-[clamp(104px,17vw,180px)]'
      : 'h-[clamp(64px,8vw,96px)] w-[clamp(64px,8vw,96px)]');

  return (
    <svg
      viewBox="0 0 120 120"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn('shrink-0 text-ivory/25', dimensions)}
    >
      {visual === 'studio' ? (
        <>
          <rect x="18" y="30" width="56" height="62" rx="2" className="text-ivory/15" transform="rotate(-9 46 61)" />
          <rect x="44" y="20" width="58" height="68" rx="2" className="text-ivory/40" transform="rotate(6 73 54)" />
          <path d="M55 51h28M55 61h20" stroke={accent} strokeWidth="2" />
          <circle cx="87" cy="75" r="2.5" fill={accent} stroke="none" />
        </>
      ) : null}

      {visual === 'terminal' ? (
        <>
          <rect x="14" y="24" width="92" height="72" rx="2" />
          <path d="M26 45l8 9-8 9" stroke={accent} strokeWidth="2" />
          <path d="M43 63h35M26 80h24" className="text-ivory/40" />
          <circle cx="21" cy="32" r="1.5" fill={accent} stroke="none" />
        </>
      ) : null}

      {visual === 'chat' ? (
        <>
          <path d="M18 28h54a8 8 0 0 1 8 8v20a8 8 0 0 1-8 8H42l-12 10V64h-12a8 8 0 0 1-8-8V36a8 8 0 0 1 8-8Z" />
          <path d="M48 52h48a8 8 0 0 1 8 8v16a8 8 0 0 1-8 8H74l-12 10V84h-14" className="text-ivory/40" />
          <circle cx="86" cy="68" r="2" fill={accent} stroke="none" />
        </>
      ) : null}

      {visual === 'player' ? (
        <>
          <rect x="14" y="28" width="92" height="64" rx="2" />
          <path d="M22 28v64M98 28v64" className="text-ivory/20" />
          <path d="M28 36h5M28 48h5M28 60h5M28 72h5M28 84h5M87 36h5M87 48h5M87 60h5M87 72h5M87 84h5"
            className="text-ivory/15" strokeWidth="1" />
          <path d="M54 48l20 12-20 12V48Z" fill={accent} fillOpacity="0.14" stroke={accent} />
        </>
      ) : null}

      {visual === 'assistant' ? (
        <>
          <circle cx="60" cy="60" r="38" />
          <circle cx="60" cy="60" r="26" className="text-ivory/40" />
          <circle cx="60" cy="60" r="12" stroke={accent} />
          <circle cx="60" cy="60" r="3" fill={accent} stroke="none" />
          <path d="M60 12v8M60 100v8M12 60h8M100 60h8" className="text-ivory/20" />
        </>
      ) : null}

      {visual === 'nutrition' ? (
        <>
          <circle cx="60" cy="60" r="36" />
          <path d="M60 94V42" />
          <path d="M60 64c-18 0-26-12-26-30 18 0 26 11 26 30Z" stroke={accent} />
          <path d="M60 52c0-17 8-27 24-30 0 17-8 27-24 30Z" className="text-ivory/40" />
        </>
      ) : null}

      {visual === 'calendar' ? (
        <>
          <rect x="18" y="26" width="84" height="72" rx="2" />
          <path d="M18 46h84M18 68h84M46 26v72M74 26v72" className="text-ivory/15" strokeWidth="1" />
          <rect x="26" y="55" width="12" height="5" fill={accent} stroke="none" />
          <circle cx="87" cy="36" r="2.5" fill={accent} stroke="none" />
        </>
      ) : null}

      {visual === 'medical' ? (
        <>
          <path d="M48 20h24v28h28v24H72v28H48V72H20V48h28V20Z" />
          <path d="M20 84h18l6-14 10 28 8-18h38" stroke={accent} strokeWidth="2" />
        </>
      ) : null}

      {visual === 'transfer' ? (
        <>
          <rect x="12" y="30" width="46" height="32" rx="2" />
          <rect x="28" y="60" width="46" height="32" rx="2" className="text-ivory/40" />
          <path d="M62 46h38m0 0-9-8m9 8-9 8" stroke={accent} strokeWidth="2" />
          <circle cx="20" cy="42" r="2" fill={accent} stroke="none" />
        </>
      ) : null}

      {visual === 'wallet' ? (
        <>
          <rect x="26" y="22" width="74" height="46" rx="2" className="text-ivory/15" transform="rotate(7 63 45)" />
          <rect x="20" y="32" width="74" height="46" rx="2" className="text-ivory/35" transform="rotate(-4 57 55)" />
          <rect x="16" y="44" width="76" height="48" rx="2" />
          <path d="M16 60h76" className="text-ivory/20" />
          <circle cx="78" cy="76" r="3" fill={accent} stroke="none" />
        </>
      ) : null}
    </svg>
  );
}

/** Four products: 7+5 / 5+7 on large screens, 3+3 on tablets. */
const columnSpans = [
  'sm:col-span-2 md:col-span-3 lg:col-span-7',
  'sm:col-span-1 md:col-span-3 lg:col-span-5',
  'sm:col-span-1 md:col-span-3 lg:col-span-5',
  'sm:col-span-2 md:col-span-3 lg:col-span-7',
];

export function Businesses() {
  const { t, data } = useI18n();

  return (
    <section id="businesses" data-scene="businesses" className="relative isolate overflow-hidden py-24 md:py-36 lg:py-44">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-ink-deep/80 via-ink-deep/55 to-ink-deep/85"
      />

      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow={t.businesses.eyebrow}
            title={t.businesses.title}
            description={t.businesses.description}
          />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-[rgba(234,231,223,0.1)] pt-5">
            <span className="label-mono !text-gold/80">
              {data.businesses.length}
              {t.businesses.productsSuffix}
            </span>
            <span aria-hidden="true" className="h-px min-w-8 flex-1 bg-[rgba(234,231,223,0.1)]" />
            <span className="label-mono">{t.businesses.shipped}</span>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-6 lg:grid-cols-12 lg:gap-4">
          {data.businesses.map((business, index) => {
            const featured = business.feature === true;
            const number = String(index + 1).padStart(2, '0');

            return (
              <Reveal
                key={business.id}
                delay={Math.min(index, 6) * 0.05}
                className={cn('h-full', columnSpans[index % columnSpans.length])}
              >
                <TiltCard className="h-full" intensity={featured ? 3 : 5}>
                  <a
                    href={business.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${business.name} — ${business.description} ${t.businesses.opensNewTab}`}
                    className={cn(
                      'panel group relative flex h-full flex-col justify-between overflow-hidden transition-[border-color,box-shadow] duration-500',
                      'hover:border-gold/30 hover:shadow-[0_18px_60px_-40px_rgba(212,175,55,0.45)]',
                      'focus-visible:outline-none focus-visible:border-gold/70 focus-visible:ring-1 focus-visible:ring-gold/60 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-deep',
                      featured ? 'min-h-[296px] p-6 md:min-h-[380px] md:p-10' : 'min-h-[190px] p-5 md:p-6',
                    )}
                  >
                    <div className={cn('relative z-10 flex items-start justify-between gap-4', featured && 'md:max-w-[44%]')}>
                      <span className={cn('label-mono', featured && '!text-gold/70')}>{number}</span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className={cn(
                          'shrink-0 text-ivory/35 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold',
                          featured ? 'h-5 w-5' : 'h-4 w-4',
                        )}
                      />
                    </div>

                    <div
                      aria-hidden="true"
                      className={cn(
                        'pointer-events-none absolute',
                        featured ? 'end-5 top-6 md:end-10 md:top-8' : 'end-4 top-8 md:end-5',
                      )}
                    >
                      <div
                        className={cn(
                          'flex aspect-square items-center justify-center overflow-hidden border border-ivory/10 bg-ivory/[0.015] p-3',
                          featured ? 'w-[clamp(88px,13vw,140px)]' : 'w-[clamp(72px,10vw,104px)]',
                        )}
                      >
                        {business.logo ? (
                          <img
                            src={business.logo}
                            alt=""
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-contain"
                          />
                        ) : (
                          <ProductMotif
                            visual={business.visual}
                            accent={business.accent}
                            featured={featured}
                            className="h-full w-full"
                          />
                        )}
                      </div>
                    </div>

                    <div className={cn('relative z-10', featured ? 'mt-16 max-w-full md:mt-24 md:max-w-[56%]' : 'mt-12 pr-12')}>
                      <h3
                        className={cn(
                          'font-display leading-none tracking-tightest text-ivory transition-colors duration-500 group-hover:text-[#F3EFE4]',
                          featured
                            ? 'text-[clamp(1.9rem,4.4vw,3.5rem)]'
                            : 'text-[clamp(1.15rem,2vw,1.65rem)]',
                        )}
                      >
                        {business.name}
                      </h3>
                      <p className={cn('mt-3 leading-relaxed text-ivory/55', featured ? 'text-sm md:text-base' : 'text-[0.8125rem]')}>
                        {business.description}
                      </p>
                    </div>

                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 h-px w-0 transition-[width] duration-700 ease-silk group-hover:w-full group-focus-visible:w-full"
                      style={{ backgroundColor: business.accent }}
                    />
                  </a>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
