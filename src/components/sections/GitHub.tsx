'use client';

import { ArrowUpRight, Star } from 'lucide-react';
import { MagneticLink } from '@/components/interactions/MagneticLink';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { githubProfileUrl, languageColors } from '@/data/repositories';
import { useI18n } from '@/i18n/LanguageProvider';
import { cn } from '@/lib/utils';

const fallbackLanguageColor = '#77736D';
/** Wider cards break the grid into an editorial rhythm on large screens. */
const featuredIndexes = [0, 5, 10];

export function GitHub() {
  const { t, data } = useI18n();

  return (
    <section
      id="github"
      data-scene="github"
      className="relative isolate overflow-hidden py-28 md:py-40"
    >
      {/* Quiet constellation behind the repository index. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-70">
        <svg
          viewBox="0 0 1440 1200"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
          fill="none"
        >
          <g stroke="rgba(234, 231, 223, 0.055)" strokeWidth="1">
            <path d="M0 220 L240 300 L520 180 L820 260 L1120 130 L1440 210" />
            <path d="M120 0 L240 300 L360 620 L180 960 L420 1200" />
            <path d="M520 180 L720 520 L980 440 L1240 680 L1440 620" />
            <path d="M180 960 L560 840 L980 440 L1320 1020" />
            <path d="M720 520 L820 900 L1120 1080" />
          </g>
          <g fill="rgba(212, 175, 55, 0.18)">
            <circle cx="240" cy="300" r="2" />
            <circle cx="720" cy="520" r="2" />
            <circle cx="980" cy="440" r="2.5" />
            <circle cx="820" cy="900" r="2" />
          </g>
          <g fill="rgba(234, 231, 223, 0.1)">
            <circle cx="520" cy="180" r="1.5" />
            <circle cx="1120" cy="130" r="1.5" />
            <circle cx="360" cy="620" r="1.5" />
            <circle cx="180" cy="960" r="1.5" />
            <circle cx="560" cy="840" r="1.5" />
            <circle cx="1320" cy="1020" r="1.5" />
          </g>
        </svg>
      </div>

      <div className="shell">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between md:gap-16">
          <Reveal className="min-w-0">
            <SectionHeading
              eyebrow={t.github.eyebrow}
              title={
                <>
                  {t.github.titleOne}
                  <br />
                  {t.github.titleTwo}
                </>
              }
              description={t.github.description}
            />
          </Reveal>
          <Reveal delay={0.08} className="shrink-0">
            <p className="font-mono text-[0.6875rem] tracking-[0.14em] text-gold-muted">
              <span aria-hidden="true">$</span> {t.github.terminalLine}
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-3 md:mt-20 md:grid-cols-2 xl:grid-cols-3">
          {data.repositories.map((repo, index) => (
            <Reveal
              key={repo.name}
              delay={Math.min(index * 0.04, 0.4)}
              className={cn(
                'min-w-0',
                featuredIndexes.includes(index) && 'xl:col-span-2',
              )}
            >
              <a
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  'group relative flex h-full min-w-0 flex-col border border-[rgba(234,231,223,0.1)] bg-ink-deep/70 p-5 transition duration-500 ease-silk',
                  'hover:-translate-y-1 hover:border-gold/40 hover:bg-ink-warm/60 hover:shadow-[0_24px_60px_-40px_rgba(212,175,55,0.6)]',
                  featuredIndexes.includes(index) && 'xl:p-7',
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="font-mono text-[0.625rem] tracking-[0.18em] text-ash/70">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    strokeWidth={1.3}
                    className="h-3.5 w-3.5 shrink-0 text-ivory/25 transition-all duration-500 ease-silk group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold"
                  />
                </div>

                <div className="mt-8 min-w-0 md:mt-10">
                  <h3
                    className={cn(
                      'break-words font-display text-lg font-light leading-tight text-ivory transition-colors duration-500 ease-silk group-hover:text-gold',
                      featuredIndexes.includes(index) && 'xl:text-2xl',
                    )}
                  >
                    {repo.name}
                  </h3>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-ivory/55">
                    {repo.description}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[rgba(234,231,223,0.1)] pt-4 font-mono text-[0.625rem] tracking-[0.1em] text-ash md:mt-auto md:pt-5">
                  <span className="inline-flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{
                        backgroundColor: languageColors[repo.language] ?? fallbackLanguageColor,
                      }}
                    />
                    {repo.language}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Star aria-hidden="true" strokeWidth={1.5} className="h-3 w-3" />
                    {repo.stars}
                  </span>
                  {repo.updated ? (
                    <span className="ml-auto text-ash/70">{repo.updated}</span>
                  ) : null}
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal
          delay={0.12}
          className="mt-12 flex flex-col gap-6 border-t border-[rgba(234,231,223,0.1)] pt-8 md:mt-16 md:flex-row md:items-center md:justify-between md:gap-12"
        >
          <MagneticLink
            href={githubProfileUrl}
            external
            ariaLabel={t.github.ctaAria}
            className="group inline-flex w-full items-center justify-center gap-4 border border-gold/35 bg-gold/[0.04] px-6 py-4 font-display text-sm tracking-[0.02em] text-ivory transition-colors duration-500 ease-silk hover:border-gold/70 hover:bg-gold/[0.08] hover:text-gold sm:w-auto sm:justify-start"
          >
            {t.github.cta}
            <ArrowUpRight
              aria-hidden="true"
              strokeWidth={1.4}
              className="h-4 w-4 shrink-0 transition-transform duration-500 ease-silk group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </MagneticLink>
          <p className="max-w-sm font-mono text-[0.625rem] leading-relaxed tracking-[0.08em] text-ash md:text-end">
            {t.github.starNote}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
