'use client';

import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { useI18n } from '@/i18n/LanguageProvider';

export function Footer() {
  const { t } = useI18n();

  return (
    <footer className="relative border-t border-[rgba(234,231,223,0.1)] bg-ink-deep/70">
      <div className="shell flex flex-col gap-5 py-10 md:flex-row md:items-center md:gap-8 md:py-12">
        <p className="font-mono text-[0.6875rem] tracking-[0.12em] text-ivory/45 md:flex-1">
          {t.footer.rights}
        </p>

        <p className="font-display text-xs font-light tracking-[0.02em] text-ivory/35 md:shrink-0 md:text-center">
          {t.footer.tagline}
        </p>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 md:flex-1 md:justify-end">
          <a
            href="https://webiro.ir"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 font-mono text-[0.6875rem] tracking-[0.12em] text-ivory/45 transition-colors duration-500 ease-silk hover:text-gold"
          >
            {t.footer.hostedBy}
            <ArrowUpRight
              aria-hidden="true"
              strokeWidth={1.3}
              className="h-3 w-3 shrink-0 transition-transform duration-500 ease-silk group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
          <a
            href="#hero"
            aria-label={t.nav.backToBeginning}
            className="group inline-flex items-center gap-2 font-mono text-[0.625rem] uppercase tracking-[0.2em] text-ivory/40 transition-colors duration-500 ease-silk hover:text-gold"
          >
            <ArrowUp
              aria-hidden="true"
              strokeWidth={1.3}
              className="h-3.5 w-3.5 transition-transform duration-500 ease-silk group-hover:-translate-y-0.5"
            />
            {t.footer.top}
          </a>
        </div>
      </div>
    </footer>
  );
}
