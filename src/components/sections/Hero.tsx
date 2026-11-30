'use client';

import { ArrowDown, ArrowDownRight, ArrowUpRight, Download } from 'lucide-react';
import { profile } from '@/data/profile';
import { MagneticLink } from '@/components/interactions/MagneticLink';
import { useI18n } from '@/i18n/LanguageProvider';
import { cn } from '@/lib/utils';
import { ProfilePortrait } from '@/components/sections/ProfilePortrait';

export function Hero() {
  const { t, data, locale } = useI18n();

  return (
    <section
      id="hero"
      data-scene="hero"
      className="relative flex min-h-[100svh] items-center overflow-hidden"
    >
      <div className="shell relative z-10 pb-28 pt-28 md:pb-24 md:pt-32">
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_auto]">
          <div className="min-w-0">
            
            <div data-reveal className="eyebrow">
              {t.hero.eyebrow}
            </div>
            
            <h1
              className={cn(
                'display hero-name mt-8 text-[clamp(2.9rem,7.4vw,6.75rem)] uppercase',
                locale === 'fa' && 'text-[clamp(2.5rem,6.2vw,5.5rem)] leading-[1.12]',
              )}
            >
              {locale === 'fa' ? (
                <span data-reveal className="block">
                  {t.hero.name}
                </span>
              ) : (
                <>
                  <span data-reveal className="block">
                    {t.hero.nameFirst}
                  </span>
                  <span data-reveal className="block">
                    {t.hero.nameSecond}
                    <span className="text-gold">.</span>
                  </span>
                </>
              )}
            </h1>

            <div className="mt-10 grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-end">
              <p
                data-reveal
                className="font-display text-xl leading-snug tracking-tight text-ivory/90 md:text-2xl"
              >
                {t.hero.roleOne}
                 <span> , </span>  
                {t.hero.roleTwo}
              </p>
              {/* <p data-reveal className="max-w-lg text-sm leading-relaxed text-ivory/55 md:text-base">
                {data.profile.introduction}
              </p> */}
            </div>

            <div data-reveal className="mt-10 flex flex-wrap items-center gap-3 md:mt-12">
              <MagneticLink
                href="#about"
                className="group gap-3 border border-gold/55 bg-gold/[0.06] px-7 py-4 text-[11px] uppercase tracking-[0.16em] text-ivory transition-colors duration-300 hover:border-gold hover:bg-gold/15"
              >
                {t.hero.explore}
                <ArrowDownRight size={15} className="text-gold transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </MagneticLink>
              <MagneticLink
                href="/cv.pdf"
                download="pedram-gholizadeh-cv.pdf"
                ariaLabel={t.hero.cvAria}
                className="group gap-3 border border-ivory/15 px-7 py-4 text-[11px] uppercase tracking-[0.16em] text-ivory/75 transition-colors duration-300 hover:border-gold/50 hover:text-gold"
              >
                {t.hero.cv}
                <Download size={15} className="transition-transform duration-300 group-hover:translate-y-0.5" />
              </MagneticLink>
              <MagneticLink
                href={profile.githubUrl}
                external
                ariaLabel={t.hero.githubAria}
                className="group gap-3 border border-ivory/15 px-7 py-4 text-[11px] uppercase tracking-[0.16em] text-ivory/75 transition-colors duration-300 hover:border-ivory/40 hover:text-ivory"
              >
                GitHub
                <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticLink>
            </div>
          </div>

          <aside
            data-reveal
            className="hidden shrink-0 border-s border-ivory/15 ps-8 lg:block"
            aria-label={t.hero.atAGlance}
          >
            {/* <p className="label-mono">{t.hero.coordinates}</p> */}
            <ProfilePortrait />
            <dl className="mt-6 space-y-5 text-sm">
              <div>
                <dt className="text-ivory/45">{t.hero.basedIn}</dt>
                <dd className="mt-1 text-ivory">{data.profile.location}</dd>
              </div>
              <div>
                <dt className="text-ivory/45">{t.hero.born}</dt>
                <dd className="mt-1 text-ivory">{data.profile.birthDate}</dd>
              </div>
              {data.profile.stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="text-ivory/45">{stat.label}</dt>
                  <dd className="mt-1 font-display text-2xl tracking-tight text-gold">{stat.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 mb-6 max-w-[190px] text-[10px] uppercase tracking-[0.14em] text-ash">
              {t.hero.figuresNote}
            </p>
          </aside>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 text-ivory/40 md:bottom-9 hero-scroll-cue">
        <span className="text-[9px] uppercase tracking-[0.3em]">{t.hero.scroll}</span>
        <span className="relative h-12 w-px overflow-hidden bg-ivory/15">
          <span className="absolute inset-x-0 top-0 h-4 animate-[scrollcue_2.2s_cubic-bezier(0.22,1,0.36,1)_infinite] bg-gold" />
        </span>
        <ArrowDown size={12} className="text-gold/60" />
      </div>
    </section>
  );
}
