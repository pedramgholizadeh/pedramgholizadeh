'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { cn, scrollToSection } from '@/lib/utils';
import { useI18n } from '@/i18n/LanguageProvider';
import { MagneticLink } from '@/components/interactions/MagneticLink';
import { LanguageSwitcher } from './LanguageSwitcher';

export function SiteNav() {
  const { t, data } = useI18n();
  const [active, setActive] = useState<string>('hero');
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-scene]'));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive((entry.target as HTMLElement).dataset.scene ?? 'hero');
          }
        });
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    sections.forEach((section) => observer.observe(section));

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    scrollToSection(id, !reduced);
  };

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300',
          scrolled && 'site-nav-scrolled',
        )}
      >
        <div className="shell flex h-[72px] items-center justify-between md:h-[84px]">
          <button
            type="button"
            onClick={() => go('hero')}
            className="group flex items-baseline gap-1 font-display text-lg font-medium tracking-tight text-ivory"
            aria-label={t.nav.backToBeginning}
          >
            PG<span className="text-gold transition-colors group-hover:text-ivory">.</span>
          </button>

          <nav aria-label={t.nav.primary} className="hidden items-center gap-7 lg:flex">
            {data.navigation.slice(1).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => go(item.id)}
                className={cn(
                  'group flex items-center gap-1.5 text-[11px] uppercase tracking-[0.17em] transition-colors duration-300',
                  active === item.id ? 'text-gold' : 'text-ivory/55 hover:text-ivory',
                )}
              >
                <span className="font-mono text-[9px] opacity-45">{item.index}</span>
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3 sm:gap-4">
            <LanguageSwitcher className="hidden md:inline-flex" />
            <MagneticLink
              href="#contact"
              className="hidden border border-ivory/20 px-5 py-2.5 text-[11px] uppercase tracking-[0.16em] text-ivory transition-colors hover:border-gold hover:text-gold md:inline-flex"
            >
              {t.nav.letsTalk}
            </MagneticLink>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              className="flex h-11 w-11 items-center justify-center border border-ivory/15 text-ivory transition-colors hover:border-gold lg:hidden"
              aria-label={open ? t.nav.closeNavigation : t.nav.openNavigation}
              aria-expanded={open}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
        <div className="h-px w-full bg-ivory/10">
          <div
            className="h-full bg-gold/70 transition-[width] duration-150"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-40 flex flex-col justify-center bg-ink-deep/97 px-6 pt-20 backdrop-blur-xl lg:hidden"
          >
            <div className="shell mb-6">
              <LanguageSwitcher />
            </div>
            <nav aria-label={t.nav.mobile} className="shell flex flex-col">
              {data.navigation.map((item, index) => (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => go(item.id)}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 * index, duration: 0.4 }}
                  className={cn(
                    'flex items-baseline justify-between border-b border-ivory/10 py-4 text-left font-display text-3xl tracking-tight',
                    active === item.id ? 'text-gold' : 'text-ivory',
                  )}
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-ash">{item.index}</span>
                </motion.button>
              ))}
            </nav>
            <div className="shell mt-8 flex items-center gap-2 text-sm text-ash">
              <ArrowUpRight size={15} className="text-gold" />
              {t.nav.scrollCue}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
