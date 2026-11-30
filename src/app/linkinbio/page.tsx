'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  Github,
  Globe,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  Send,
  Youtube,
} from 'lucide-react';
import { LanguageSwitcher } from '@/components/navigation/LanguageSwitcher';
import { MagneticLink } from '@/components/interactions/MagneticLink';
import { profile } from '@/data/profile';
import { useI18n } from '@/i18n/LanguageProvider';
import type { SocialIcon } from '@/types';
import { cn } from '@/lib/utils';

function XMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" className="h-5 w-5">
      <path d="M18.9 2H22l-6.77 7.74L23.2 22h-6.25l-4.9-6.4L6.44 22H3.33l7.24-8.28L2.8 2h6.41l4.43 5.86L18.9 2Zm-1.1 18h1.73L7.38 3.89H5.53L17.8 20Z" />
    </svg>
  );
}

const socialGlyphs: Record<SocialIcon, ReactNode> = {
  globe: <Globe aria-hidden="true" strokeWidth={1.4} className="h-5 w-5" />,
  telegram: <Send aria-hidden="true" strokeWidth={1.4} className="h-5 w-5" />,
  x: <XMark />,
  linkedin: <Linkedin aria-hidden="true" strokeWidth={1.4} className="h-5 w-5" />,
  instagram: <Instagram aria-hidden="true" strokeWidth={1.4} className="h-5 w-5" />,
  github: <Github aria-hidden="true" strokeWidth={1.4} className="h-5 w-5" />,
  youtube: <Youtube aria-hidden="true" strokeWidth={1.4} className="h-5 w-5" />,
  phone: <Phone aria-hidden="true" strokeWidth={1.4} className="h-5 w-5" />,
  mail: <Mail aria-hidden="true" strokeWidth={1.4} className="h-5 w-5" />,
};

const linkinbioSections = {
  fa: {
    kicker: 'لینک‌این‌بیو',
    back: 'بازگشت به وب‌سایت',
    phoneLabel: 'تماس تلفنی',
    consultLabel: 'رزرو مشاوره',
  },
  ar: {
    kicker: 'روابط التواصل',
    back: 'العودة إلى الموقع',
    phoneLabel: 'هاتف',
    consultLabel: 'حجز استشارة',
  },
  tr: {
    kicker: 'Link in bio',
    back: 'Siteye dön',
    phoneLabel: 'Telefon',
    consultLabel: 'Danışma randevusu',
  },
  en: {
    kicker: 'Link in bio',
    back: 'Back to website',
    phoneLabel: 'Phone',
    consultLabel: 'Schedule consultation',
  },
};

export default function LinkinBio() {
  const { t, data, locale, dir } = useI18n();
  const section = linkinbioSections[locale];

  return (
    <div
      dir={dir}
      className="relative min-h-[100svh] overflow-hidden bg-ink-deep text-ivory"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_45%_at_50%_0%,rgba(185,162,125,0.16),transparent_70%),radial-gradient(ellipse_55%_40%_at_90%_65%,rgba(212,175,55,0.06),transparent_72%)]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
      </div>

      <header className="absolute inset-x-0 top-0 z-20 border-b border-ivory/10 bg-ink-deep/75 backdrop-blur-xl">
        <div className="shell flex h-[76px] items-center justify-between gap-3">
          <Link
            href="/"
            aria-label={section.back}
            className="group inline-flex min-h-11 min-w-11 items-baseline justify-center font-display text-lg font-medium tracking-tight text-ivory"
          >
            PG<span className="text-gold transition-colors group-hover:text-ivory">.</span>
          </Link>

          <div className="flex items-center gap-2 sm:gap-4">
            <LanguageSwitcher className="[&_button]:flex [&_button]:h-11 [&_button]:min-w-10 [&_button]:items-center [&_button]:justify-center [&_button]:px-1.5" />
            <Link
              href="/"
              aria-label={section.back}
              className="group inline-flex min-h-11 min-w-11 items-center justify-center gap-2 border-s border-ivory/15 ps-3 text-[10px] uppercase tracking-[0.14em] text-ivory/55 transition-colors hover:text-gold sm:min-w-0 sm:justify-start"
            >
              <ArrowLeft
                aria-hidden="true"
                strokeWidth={1.4}
                className={cn(
                  'h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5',
                  dir === 'rtl' && 'rotate-180 group-hover:translate-x-0.5',
                )}
              />
              <span className="hidden sm:inline">{section.back}</span>
            </Link>
          </div>
        </div>
      </header>

      <main
        id="main"
        className="relative mx-auto w-full max-w-[620px] px-5 pb-10 pt-32 sm:px-8 md:pt-36"
      >
        <section aria-labelledby="profile-heading" className="text-center">
          <div className="mx-auto mb-7 w-fit">
            <div className="relative rounded-full border border-gold/30 p-1.5">
              <div className="absolute inset-[-7px] rounded-full border border-ivory/[0.06]" />
              <img
                src="/images/pedram.jpg"
                alt={t.about.portraitAlt}
                width={1600}
                height={1600}
                fetchPriority="high"
                decoding="async"
                className="aspect-square w-36 rounded-full object-cover sm:w-40"
              />
            </div>
          </div>

          <div className="inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.26em] text-gold">
            <span aria-hidden="true" className="h-px w-7 bg-gold/50" />
            {section.kicker}
            <span aria-hidden="true" className="h-px w-7 bg-gold/50" />
          </div>

          <h1
            id="profile-heading"
            className="display hero-name mx-auto mt-6 max-w-[560px] text-[clamp(2.75rem,11vw,4.75rem)] uppercase"
          >
            {t.hero.name}
            <span className="text-gold">.</span>
          </h1>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[10px] uppercase tracking-[0.16em] text-ivory/55 sm:text-[11px]">
            {data.profile.roles.map((role, index) => (
              <span key={role} className="inline-flex items-center gap-3">
                {index > 0 ? <span aria-hidden="true" className="text-gold/60">/</span> : null}
                {role}
              </span>
            ))}
          </div>

          <p className="mx-auto mt-6 max-w-[480px] text-sm leading-7 text-ivory/60 sm:text-base">
            {data.profile.introduction}
          </p>
        </section>

        <section aria-labelledby="social-heading" className="panel mt-12 p-4 sm:mt-14 sm:p-6">
          <div className="flex items-end justify-between gap-4 border-b border-ivory/10 pb-5">
            <div>
              <p className="label-mono text-ivory/55">{section.kicker}</p>
              <h2 id="social-heading" className="mt-2 font-display text-xl font-light tracking-tight sm:text-2xl">
                {t.contact.elsewhere}
              </h2>
            </div>
            <span className="font-mono text-[10px] tracking-[0.16em] text-gold/70">
              {String(data.social.length).padStart(2, '0')}
            </span>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            {data.social.map((link, index) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  'group flex min-h-[116px] min-w-0 flex-col justify-between border border-ivory/10 bg-ink-deep/60 p-4 transition-[background-color,border-color,transform] duration-300 ease-silk hover:-translate-y-0.5 hover:border-gold/45 hover:bg-ink-warm/70 active:translate-y-0 sm:p-5',
                  index === 0 && 'col-span-2 min-h-[94px] flex-row items-center gap-4',
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="text-ivory/55 transition-colors duration-300 group-hover:text-gold">
                    {socialGlyphs[link.icon]}
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    strokeWidth={1.3}
                    className="h-4 w-4 shrink-0 text-ivory/20 transition-[color,transform] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold"
                  />
                </div>
                <div className="min-w-0">
                  <span className="block font-display text-sm font-light text-ivory transition-colors duration-300 group-hover:text-gold sm:text-base">
                    {link.label}
                  </span>
                  {link.note ? (
                    <span className="mt-1 block break-words font-mono text-[10px] leading-4 tracking-[0.02em] text-ivory/55">
                      {link.note}
                    </span>
                  ) : null}
                </div>
              </a>
            ))}
          </div>
        </section>

        <section aria-labelledby="contact-heading" className="mt-10">
          <div className="flex items-center gap-4">
            <h2 id="contact-heading" className="label-mono shrink-0 text-ivory/55">
              {t.contact.directLines}
            </h2>
            <span aria-hidden="true" className="h-px flex-1 bg-ivory/10" />
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <a
              href={profile.phoneHref}
              className="group flex min-h-[108px] min-w-0 flex-col justify-between border border-ivory/10 bg-ink-deep/45 p-5 transition-[background-color,border-color,transform] duration-300 ease-silk hover:-translate-y-0.5 hover:border-gold/40 hover:bg-ink-warm/60 active:translate-y-0"
            >
              <div className="flex items-center justify-between gap-3 text-gold-muted transition-colors group-hover:text-gold">
                <Phone aria-hidden="true" strokeWidth={1.4} className="h-5 w-5" />
                <ArrowUpRight
                  aria-hidden="true"
                  strokeWidth={1.3}
                  className="h-4 w-4 text-ivory/25 transition-[color,transform] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold"
                />
              </div>
              <div className="mt-5 min-w-0">
                <span className="label-mono block text-ivory/55">{section.phoneLabel}</span>
                <span dir="ltr" className="mt-1 block font-display text-base font-light tracking-tight text-ivory sm:text-lg">
                  {profile.phone}
                </span>
              </div>
            </a>

            <MagneticLink
              href="https://webiro.ir/request"
              external
              className="group min-h-[108px] min-w-0 flex-col items-start justify-between border border-gold/45 bg-gold/[0.07] p-5 text-ivory transition-[background-color,border-color] duration-300 ease-silk hover:border-gold/75 hover:bg-gold/[0.12] sm:flex"
            >
              <div className="flex w-full items-center justify-between gap-3 text-gold">
                <CalendarDays aria-hidden="true" strokeWidth={1.4} className="h-5 w-5" />
                <ArrowUpRight
                  aria-hidden="true"
                  strokeWidth={1.3}
                  className="h-4 w-4 text-gold/55 transition-[color,transform] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold"
                />
              </div>
              <div className="mt-5 min-w-0">
                <span className="label-mono block text-ivory/55">{section.consultLabel}</span>
                <span className="mt-1 block font-display text-base font-light leading-snug tracking-tight text-ivory sm:text-lg">
                  {t.contact.startConversation}
                </span>
              </div>
            </MagneticLink>
          </div>
        </section>

        <footer className="mt-12 flex flex-col items-center gap-3 border-t border-ivory/10 py-8 text-center">
          <p className="font-mono text-[10px] tracking-[0.1em] text-ivory/55">{t.footer.rights}</p>
          <a
            href="https://webiro.ir"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-11 items-center gap-1.5 font-mono text-[10px] tracking-[0.1em] text-ivory/55 transition-colors hover:text-gold"
          >
            {t.footer.hostedBy}
            <ArrowUpRight
              aria-hidden="true"
              strokeWidth={1.3}
              className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </footer>
      </main>
    </div>
  );
}
