'use client';

import { SectionHeading } from '@/components/ui/SectionHeading';
import { useI18n } from '@/i18n/LanguageProvider';

export function Experience() {
  const { t, data } = useI18n();

  return (
    <section
      id="experience"
      data-scene="experience"
      className="relative overflow-hidden py-28 md:py-40"
      aria-labelledby="experience-heading"
    >
      <div className="shell relative z-10">
        <div className="scrim pointer-events-none absolute -inset-x-8 -inset-y-10 -z-10 md:-inset-x-16" />

        <div id="experience-heading" className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.7fr)] lg:items-end">
          <SectionHeading
            eyebrow={t.experience.eyebrow}
            title={
              <>
                {t.experience.titleOne}
                <br />
                {t.experience.titleTwo}
              </>
            }
          />
          <p data-reveal className="max-w-md text-sm leading-relaxed text-ivory/55 lg:pb-3 lg:text-end">
            {t.experience.note}
          </p>
        </div>

        <ol className="relative mt-20 md:mt-24">
          {/* Timeline spine */}
          <span className="timeline-spine absolute start-[5px] top-2 hidden h-[calc(100%-1rem)] w-px bg-gradient-to-b from-gold/60 via-ivory/10 to-transparent md:block" aria-hidden="true" />

          {data.experience.map((entry, index) => (
            <li
              key={entry.id}
              data-reveal
              className="group relative grid gap-3 border-b border-ivory/[0.08] py-7 transition-colors duration-500 hover:border-gold/25 md:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] md:gap-10 md:py-8 md:ps-10"
            >
              <span
                className="timeline-dot absolute start-0 top-10 hidden h-[11px] w-[11px] rounded-full border border-gold/70 bg-ink-deep transition-all duration-500 group-hover:scale-150 group-hover:bg-gold md:block"
                aria-hidden="true"
              />
              <div className="flex items-start gap-5">
                <span className="mt-1.5 font-mono text-[10px] text-ash md:hidden">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="font-display text-2xl tracking-tight text-ivory transition-colors duration-300 group-hover:text-gold md:text-3xl">
                    {entry.organization}
                  </h3>
                  <p className="mt-2 text-sm text-ivory/60 md:text-base">{entry.role}</p>
                </div>
              </div>
              <div className="flex items-baseline justify-between gap-4 md:justify-end">
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ivory/45">
                  {entry.period}
                </span>
                <span className="hidden font-mono text-[10px] text-ash md:inline">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
            </li>
          ))}
        </ol>

        <p data-reveal className="mt-10 font-mono text-[11px] uppercase tracking-[0.16em] text-ash">
          {data.experience.length}
          {t.experience.positionsSuffix}
        </p>
      </div>
    </section>
  );
}
