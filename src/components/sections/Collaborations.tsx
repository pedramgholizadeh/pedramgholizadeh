'use client';

import { ArrowUpRight, PenLine } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useI18n } from '@/i18n/LanguageProvider';
import { cn } from '@/lib/utils';

export function Collaborations() {
  const { t, data } = useI18n();

  return (
    <section id="collaborations" data-scene="collaborations" className="relative isolate overflow-hidden py-24 md:py-36 lg:py-44">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-ink-deep/85 via-ink-deep/60 to-ink-deep/85"
      />

      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow={t.collaborations.eyebrow}
            title={t.collaborations.title}
            description={t.collaborations.description}
          />
        </Reveal>

        <div className="mt-14">
          {data.collaborations.map((collaboration, index) => {
            const number = String(index + 1).padStart(2, '0');
            const reversed = index % 2 === 1;

            return (
              <Reveal key={collaboration.id} delay={index * 0.07}>
                <article className="group relative border-t border-[rgba(234,231,223,0.1)] bg-ink-deep/70 px-4 py-9 transition-colors duration-500 hover:bg-ink-deep/80 md:px-8 md:py-11">
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 h-px w-12 bg-gold/30 transition-[width] duration-700 ease-silk group-hover:w-24"
                  />

                  <div className="grid grid-cols-1 gap-x-6 gap-y-6 md:grid-cols-12 md:items-start">
                    <div className="md:col-span-1">
                      <span className="block font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-none tracking-tightest text-ivory/10">
                        {number}
                      </span>
                    </div>

                    <div className={cn('min-w-0 md:col-span-6', reversed && 'md:order-last')}>
                      <h3 className="font-display text-[clamp(1.6rem,3.4vw,2.8rem)] leading-tight tracking-tightest text-ivory">
                        {collaboration.name}
                      </h3>

                      <span className="mt-4 inline-block max-w-full break-words border border-gold/25 bg-gold/[0.045] px-3 py-2 font-mono text-[clamp(0.55rem,2.3vw,0.6875rem)] uppercase leading-relaxed tracking-[0.13em] text-gold/85">
                        <PenLine aria-hidden="true" className="mr-2 inline-block h-3 w-3 align-[-2px]" />
                        {t.collaborations.placeholderBadge}
                      </span>

                      <p className="mt-5 max-w-xl text-sm leading-relaxed text-ivory/55 md:text-base">
                        {collaboration.description}
                      </p>
                    </div>

                    <div className="md:col-span-3">
                      <span className="label-mono">{t.collaborations.role}</span>
                      <p className="mt-3 text-sm leading-relaxed text-ivory/70">{collaboration.role}</p>

                      <span className="label-mono mt-6 block">{t.collaborations.technologies}</span>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {collaboration.technologies.map((technology) => (
                          <li
                            key={technology}
                            className="border border-[rgba(234,231,223,0.1)] px-2.5 py-1 font-mono text-[0.625rem] tracking-[0.08em] text-ivory/45"
                          >
                            {technology}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="md:col-span-2 md:pt-9">
                      <span className="inline-flex cursor-not-allowed" title={t.collaborations.linkDisabled}>
                        <a
                          href={collaboration.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-disabled="true"
                          tabIndex={-1}
                          className="pointer-events-none inline-flex items-center gap-2 border-b border-[rgba(234,231,223,0.1)] pb-1.5 font-mono text-[0.625rem] uppercase tracking-[0.16em] text-ivory/35"
                        >
                          {t.collaborations.viewProject}
                          <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                        </a>
                      </span>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}

          <div aria-hidden="true" className="h-px w-full bg-[rgba(234,231,223,0.1)]" />
        </div>

        <Reveal delay={0.12}>
          <p className="mt-10 flex items-start gap-3 text-sm leading-relaxed text-ivory/45">
            <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 bg-gold/70" />
            {t.collaborations.replacementNote}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
