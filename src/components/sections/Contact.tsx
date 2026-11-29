'use client';

import type { ReactNode } from 'react';
import {
  ArrowUpRight,
  Github,
  Globe,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  Send,
  Youtube,
} from 'lucide-react';
import { MagneticLink } from '@/components/interactions/MagneticLink';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { profile } from '@/data/profile';
import { useI18n } from '@/i18n/LanguageProvider';
import type { SocialIcon } from '@/types';

function XMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" className="h-[18px] w-[18px]">
      <path d="M18.9 2H22l-6.77 7.74L23.2 22h-6.25l-4.9-6.4L6.44 22H3.33l7.24-8.28L2.8 2h6.41l4.43 5.86L18.9 2Zm-1.1 18h1.73L7.38 3.89H5.53L17.8 20Z" />
    </svg>
  );
}

const glyphClass = 'h-[18px] w-[18px]';
const socialGlyphs: Record<SocialIcon, ReactNode> = {
  globe: <Globe aria-hidden="true" strokeWidth={1.4} className={glyphClass} />,
  telegram: <Send aria-hidden="true" strokeWidth={1.4} className={glyphClass} />,
  x: <XMark />,
  linkedin: <Linkedin aria-hidden="true" strokeWidth={1.4} className={glyphClass} />,
  instagram: <Instagram aria-hidden="true" strokeWidth={1.4} className={glyphClass} />,
  github: <Github aria-hidden="true" strokeWidth={1.4} className={glyphClass} />,
  youtube: <Youtube aria-hidden="true" strokeWidth={1.4} className={glyphClass} />,
  phone: <Phone aria-hidden="true" strokeWidth={1.4} className={glyphClass} />,
  mail: <Mail aria-hidden="true" strokeWidth={1.4} className={glyphClass} />,
};

interface ContactRowProps {
  href: string;
  label: string;
  value: string;
  icon: ReactNode;
  external?: boolean;
}

function ContactRow({ href, label, value, icon, external = false }: ContactRowProps) {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className="group flex items-center gap-4 border-b border-[rgba(234,231,223,0.1)] py-5 transition-colors duration-500 ease-silk hover:border-gold/35"
    >
      <span className="shrink-0 text-gold-muted transition-colors duration-500 ease-silk group-hover:text-gold">
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-mono text-[0.625rem] uppercase tracking-[0.2em] text-ash">
          {label}
        </span>
        <span className="mt-1 block break-words font-display text-lg font-light leading-tight text-ivory transition-colors duration-500 ease-silk group-hover:text-gold sm:text-xl">
          {value}
        </span>
      </span>
      <ArrowUpRight
        aria-hidden="true"
        strokeWidth={1.3}
        className="h-4 w-4 shrink-0 text-ivory/25 transition-all duration-500 ease-silk group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold"
      />
    </a>
  );
}

export function Contact() {
  const { t, data } = useI18n();

  return (
    <section
      id="contact"
      data-scene="contact"
      className="relative isolate overflow-hidden py-32 md:py-48"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 -z-10 -translate-x-1/2 select-none whitespace-nowrap font-display text-[20vw] font-light leading-none tracking-tightest text-ivory/[0.025]"
      >
        {t.contact.watermark}
      </div>
      <ArrowUpRight
        aria-hidden="true"
        strokeWidth={0.4}
        className="pointer-events-none absolute -top-16 right-[-4rem] -z-10 hidden h-[28rem] w-[28rem] text-gold/[0.07] lg:block"
      />

      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow={t.contact.eyebrow}
            title={
              <>
                {t.contact.titleOne}
                <br />
                {t.contact.titleTwo}
              </>
            }
            description={t.contact.description}
          />
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-14 lg:mt-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <Reveal delay={0.08} className="min-w-0">
            <p className="label-mono">{t.contact.directLines}</p>
            <div className="mt-6 border-t border-[rgba(234,231,223,0.1)]">
              <ContactRow
                href={profile.siteUrl}
                label={t.contact.website}
                value={profile.siteUrl.replace(/^https?:\/\//, '')}
                icon={socialGlyphs.globe}
                external
              />
              <ContactRow
                href={profile.phoneHref}
                label={t.contact.phone}
                value={profile.phone}
                icon={socialGlyphs.phone}
              />
              {profile.email ? (
                <ContactRow
                  href={`mailto:${profile.email}`}
                  label={t.contact.email}
                  value={profile.email}
                  icon={socialGlyphs.mail}
                />
              ) : null}
            </div>
          </Reveal>

          <Reveal delay={0.16} className="min-w-0">
            <p className="label-mono">{t.contact.elsewhere}</p>
            <div className="mt-6 grid grid-cols-2 gap-2 sm:gap-3">
              {data.social.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[112px] min-w-0 flex-col justify-between border border-[rgba(234,231,223,0.1)] bg-ink-deep/60 p-4 transition duration-500 ease-silk hover:-translate-y-1 hover:border-gold/40 hover:bg-ink-warm/60 hover:shadow-[0_24px_60px_-40px_rgba(212,175,55,0.6)] last:col-span-2 sm:p-5 sm:last:col-span-1"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-ivory/50 transition-colors duration-500 ease-silk group-hover:text-gold">
                      {socialGlyphs[link.icon]}
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      strokeWidth={1.3}
                      className="h-3.5 w-3.5 shrink-0 text-ivory/20 transition-all duration-500 ease-silk group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold"
                    />
                  </div>
                  <div className="min-w-0">
                    <span className="block font-display text-sm font-light text-ivory transition-colors duration-500 ease-silk group-hover:text-gold">
                      {link.label}
                    </span>
                    {link.note ? (
                      <span className="mt-0.5 block truncate font-mono text-[0.625rem] tracking-[0.04em] text-ash">
                        {link.note}
                      </span>
                    ) : null}
                  </div>
                </a>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal
          delay={0.24}
          className="mt-14 flex flex-col gap-5 border-t border-[rgba(234,231,223,0.1)] pt-8 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="font-mono text-[0.625rem] uppercase tracking-[0.2em] text-ash">
            {t.contact.preferDirect}
          </p>
          <MagneticLink
            href={profile.phoneHref}
            className="group inline-flex items-center gap-3 font-display text-sm font-light text-ivory transition-colors duration-500 ease-silk hover:text-gold"
          >
            {t.contact.startConversation}
            <ArrowUpRight
              aria-hidden="true"
              strokeWidth={1.3}
              className="h-4 w-4 transition-transform duration-500 ease-silk group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </MagneticLink>
        </Reveal>
      </div>
    </section>
  );
}
