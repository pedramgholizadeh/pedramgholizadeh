'use client';

import { SectionHeading } from '@/components/ui/SectionHeading';
import { InFrameGallery } from '@/components/sections/InFrameGallery';
import { ProfilePortrait } from '@/components/sections/ProfilePortrait';
import { useI18n } from '@/i18n/LanguageProvider';

export function About() {
  const { t, data } = useI18n();

  return (
    <section
      id="about"
      data-scene="about"
      className="relative overflow-hidden py-28 md:py-40"
      aria-labelledby="about-heading"
    >
      <div className="shell relative z-10">
        <div className="scrim pointer-events-none absolute -inset-x-8 -inset-y-10 -z-10 md:-inset-x-16" />

        <div className="grid gap-16 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] lg:gap-24">
          <div id="about-heading">
            
            <SectionHeading
              eyebrow={t.about.eyebrow}
              title={
                <>
                  {t.about.titleOne}
                  <br />
                  
                  {t.about.titleTwo}
                </>
              }
            />
            
            
            
            <div data-reveal className="mt-10 flex flex-wrap gap-x-8 gap-y-2 text-[11px] uppercase tracking-[0.16em] text-ash">
              {data.profile.roles.map((role) => (
                <span key={role}>{role}</span>
              ))}
            </div>

            
            
          </div>

          <div className="space-y-8 pt-2">
            
            {data.profile.about.map((paragraph, index) => (
              <p
                key={paragraph}
                data-reveal
                className={
                  index === 0
                    ? 'font-display text-xl leading-[1.55] tracking-tight text-ivory/90 md:text-[1.7rem]'
                    : 'max-w-xl text-base leading-relaxed text-ivory/60 md:text-lg'
                }
              >
                {paragraph}
              </p>
            ))}

            <div data-reveal className="panel mt-10 p-7 md:p-10">
              <p className="label-mono">{t.about.philosophy}</p>
              <h3 className="mt-5 font-display text-2xl tracking-tight text-ivory md:text-3xl">
                {data.profile.philosophy.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-ivory/60 md:text-base">
                {data.profile.philosophy.body}
              </p>
            </div>
          </div>
        </div>

        <InFrameGallery />

        {/* Technology ecosystem — groupings instead of artificial percentages. */}
        <div className="mt-28 md:mt-36">
          <div data-reveal className="flex flex-wrap items-end justify-between gap-6 border-b border-ivory/10 pb-8">
            <div>
              <p className="eyebrow">{t.about.toolkit}</p>
              <h3 className="mt-5 font-display text-3xl tracking-tight text-ivory md:text-4xl">
                {t.about.toolkitTitle}
              </h3>
            </div>
            <p className="max-w-sm text-sm text-ivory/45">{t.about.toolkitNote}</p>
          </div>

          <div className="grid gap-12 pt-12 lg:grid-cols-2 lg:gap-20">
            {data.skillGroups.map((group, groupIndex) => (
              <div key={group.id} data-reveal>
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-xs text-gold">0{groupIndex + 1}</span>
                  <h4 className="font-display text-xl tracking-tight text-ivory md:text-2xl">
                    {group.title}
                  </h4>
                </div>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-ivory/50">{group.description}</p>
                <ul className="mt-8 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li key={skill.name}>
                      <a
                        href={skill.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group block border border-ivory/10 bg-ivory/[0.015] px-3 py-2 text-[11px] tracking-[0.03em] text-ivory/60 transition-all duration-300 hover:border-gold/40 hover:bg-gold/[0.06] hover:text-ivory focus-visible:border-gold/70 focus-visible:text-ivory focus-visible:outline-none"
                      >
                        {skill.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
