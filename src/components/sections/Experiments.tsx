'use client';

import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useI18n } from '@/i18n/LanguageProvider';
import { cn } from '@/lib/utils';

type GlyphProps = {
  /** 0 = saved moments, 1 = audio, 2 = dreams. */
  variant: number;
  accent: string;
  maskId: string;
};

function ExperimentGlyph({ variant, accent, maskId }: GlyphProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-[clamp(88px,18vw,168px)] w-[clamp(88px,18vw,168px)] text-ivory/25"
    >
      {variant === 0 ? (
        <>
          <rect x="20" y="26" width="62" height="62" rx="2" className="text-ivory/15" transform="rotate(-8 51 57)" />
          <rect x="38" y="34" width="62" height="62" rx="2" className="text-ivory/45" transform="rotate(7 69 65)" />
          <circle cx="70" cy="62" r="7" stroke={accent} />
          <circle cx="70" cy="62" r="2" fill={accent} stroke="none" />
          <path d="M26 102h44" className="text-ivory/20" strokeWidth="1" />
        </>
      ) : null}

      {variant === 1 ? (
        <>
          <path d="M22 60h6M38 46v28M54 28v64M70 44v32M86 34v52M102 55v10" />
          <path d="M54 28v64" stroke={accent} strokeWidth="2.5" />
          <circle cx="22" cy="60" r="2" fill={accent} stroke="none" />
          <path d="M22 104h76" className="text-ivory/20" strokeWidth="1" />
        </>
      ) : null}

      {variant === 2 ? (
        <>
          <mask id={maskId}>
            <rect x="0" y="0" width="120" height="120" fill="white" />
            <circle cx="72" cy="42" r="27" fill="black" />
          </mask>
          <circle cx="56" cy="60" r="35" fill="currentColor" fillOpacity="0.06" mask={`url(#${maskId})`} />
          <circle cx="56" cy="60" r="35" mask={`url(#${maskId})`} />
          <circle cx="92" cy="26" r="2" fill={accent} stroke="none" />
          <path d="M20 100h32" stroke={accent} />
        </>
      ) : null}
    </svg>
  );
}

const tilts = ['-rotate-3', 'rotate-2', 'rotate-1'];

export function Experiments() {
  const { t, data } = useI18n();

  return (
    <section id="experiments" data-scene="experiments" className="relative isolate overflow-hidden py-24 md:py-36 lg:py-44">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-ink-deep/75 via-ink-deep/50 to-ink-deep/85"
      />

      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow={t.experiments.eyebrow}
            title={t.experiments.title}
            description={t.experiments.description}
          />
        </Reveal>

        <div className="mt-14 md:mt-20">
          {data.experiments.map((experiment, index) => {
            const number = String(index + 1).padStart(2, '0');
            const reversed = index % 2 === 1;

            return (
              <Reveal key={experiment.id} delay={index * 0.08}>
                <a
                  href={experiment.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${experiment.name} ${t.common.opensNewTab}`}
                  className={cn(
                    'group relative block overflow-hidden border-t border-[rgba(234,231,223,0.1)] py-12 md:py-20',
                    'focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold/60 focus-visible:ring-offset-4 focus-visible:ring-offset-ink-deep',
                  )}
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-6 left-0 font-display text-[clamp(5rem,15vw,12rem)] leading-none tracking-tightest text-ivory/[0.045] md:-left-2 md:-top-10"
                  >
                    {number}
                  </span>

                  <div className="relative grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-8">
                    <div className={cn('relative z-10 min-w-0 md:col-span-7', reversed && 'md:col-span-6 md:col-start-7')}>
                      <div className="flex items-center gap-3">
                        <span aria-hidden="true" className="h-px w-10 shrink-0 md:w-16" style={{ backgroundColor: experiment.accent }} />
                        <span className="label-mono">{t.experiments.experimentLabel} {number}</span>
                      </div>

                      <h3 className="mt-5 font-display text-[clamp(2.25rem,6vw,5rem)] leading-[1.02] tracking-tightest text-ivory transition-colors duration-500 group-hover:text-gold/90">
                        {experiment.name}
                      </h3>

                      <p className="mt-4 max-w-md text-sm leading-relaxed text-ivory/55 md:max-h-0 md:overflow-hidden md:opacity-0 md:transition-all md:duration-500 md:ease-silk md:group-hover:max-h-40 md:group-hover:opacity-100 md:group-focus-visible:max-h-40 md:group-focus-visible:opacity-100">
                        {experiment.description}
                      </p>

                      <span className="mt-6 inline-flex items-center gap-2 font-mono text-[0.625rem] uppercase tracking-[0.18em] text-ivory/45 transition-all duration-500 md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-hover:text-gold/80 md:group-focus-visible:translate-y-0 md:group-focus-visible:opacity-100">
                        {t.experiments.visit}
                        <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                      </span>
                    </div>

                    <div
                      className={cn(
                        'relative flex md:col-span-4',
                        reversed ? 'md:col-start-1 md:justify-start' : 'md:col-start-9 md:justify-end',
                      )}
                    >
                      <div
                        className={cn(
                          'relative border border-[rgba(234,231,223,0.1)] bg-ink-deep/70 p-5 transition-transform duration-700 ease-silk group-hover:rotate-0',
                          tilts[index % tilts.length],
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className="absolute -top-px left-0 h-px w-12"
                          style={{ backgroundColor: experiment.accent }}
                        />
                        <ExperimentGlyph
                          variant={index % 3}
                          accent={experiment.accent}
                          maskId={`experiment-moon-${experiment.id}`}
                        />
                        <span
                          aria-hidden="true"
                          className="absolute bottom-4 right-4 h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: experiment.accent }}
                        />
                      </div>
                    </div>
                  </div>
                </a>
              </Reveal>
            );
          })}

          <div aria-hidden="true" className="h-px w-full bg-[rgba(234,231,223,0.1)]" />
        </div>

        <Reveal delay={0.16}>
          <p className="mt-14 flex items-center gap-3 font-display text-[clamp(1.1rem,2.6vw,1.6rem)] italic text-ivory/35">
            <span aria-hidden="true" className="h-1 w-1 shrink-0 bg-gold/70" />
            {t.experiments.curiosity}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
