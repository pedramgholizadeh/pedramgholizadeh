'use client';

import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Pause, Play, ScanLine } from 'lucide-react';
import { frameProjects } from '@/data/frameProjects.generated';
import { useI18n } from '@/i18n/LanguageProvider';
import { cn } from '@/lib/utils';

const galleryCopy = {
  en: {
    note: 'A selection of interfaces, products, and ideas brought to life.',
    gallery: 'Project screenshots',
    previous: 'Previous project',
    next: 'Next project',
    play: 'Start slideshow',
    pause: 'Pause slideshow',
    choose: 'Choose a project',
    project: 'Project',
    screenshot: 'Project screenshot',
    drag: 'Drag to explore',
    emptyTitle: 'The next frames are on their way.',
    emptyBody: 'Add 16:10 screenshots to this folder:',
    emptyHint: '2560 × 1600 · WebP, PNG, or JPG',
  },
  fa: {
    note: 'گزیده‌ای از رابط‌ها، محصول‌ها و ایده‌هایی که به زندگی تبدیل کرده‌ام.',
    gallery: 'اسکرین‌شات پروژه‌ها',
    previous: 'پروژه قبلی',
    next: 'پروژه بعدی',
    play: 'شروع پخش خودکار',
    pause: 'توقف پخش خودکار',
    choose: 'انتخاب پروژه',
    project: 'پروژه',
    screenshot: 'اسکرین‌شات پروژه',
    drag: 'برای مرور بکشید',
    emptyTitle: 'قاب‌های تازه در راهند.',
    emptyBody: 'اسکرین‌شات‌های ۱۶:۱۰ را در این پوشه قرار دهید:',
    emptyHint: '۲۵۶۰ × ۱۶۰۰ · WebP، PNG یا JPG',
  },
  ar: {
    note: 'مجموعة من الواجهات والمنتجات والأفكار التي تحولت إلى واقع.',
    gallery: 'لقطات المشاريع',
    previous: 'المشروع السابق',
    next: 'المشروع التالي',
    play: 'بدء العرض التلقائي',
    pause: 'إيقاف العرض التلقائي',
    choose: 'اختر مشروعًا',
    project: 'مشروع',
    screenshot: 'لقطة مشروع',
    drag: 'اسحب للاستكشاف',
    emptyTitle: 'الإطارات القادمة في الطريق.',
    emptyBody: 'أضف لقطات بنسبة 16:10 إلى هذا المجلد:',
    emptyHint: '2560 × 1600 · WebP أو PNG أو JPG',
  },
  tr: {
    note: 'Hayata geçirdiğim arayüzlerden, ürünlerden ve fikirlerden bir seçki.',
    gallery: 'Proje ekran görüntüleri',
    previous: 'Önceki proje',
    next: 'Sonraki proje',
    play: 'Slayt gösterisini başlat',
    pause: 'Slayt gösterisini duraklat',
    choose: 'Bir proje seçin',
    project: 'Proje',
    screenshot: 'Proje ekran görüntüsü',
    drag: 'Keşfetmek için sürükleyin',
    emptyTitle: 'Yeni kareler yolda.',
    emptyBody: '16:10 ekran görüntülerini bu klasöre ekleyin:',
    emptyHint: '2560 × 1600 · WebP, PNG veya JPG',
  },
};

export function InFrameGallery() {
  const { t, locale, dir } = useI18n();
  const copy = galleryCopy[locale];
  const reduced = useReducedMotion();
  const count = frameProjects.length;
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const safeActive = count > 0 ? active % count : 0;
  const current = frameProjects[safeActive];
  const direction = dir === 'rtl' ? -1 : 1;

  const goTo = useCallback(
    (index: number) => {
      if (count === 0) return;
      setActive(((index % count) + count) % count);
    },
    [count],
  );

  const step = useCallback(
    (amount: number) => {
      if (count === 0) return;
      setActive((value) => ((value + amount) % count + count) % count);
    },
    [count],
  );

  const stepRandom = useCallback(() => {
    if (count <= 1) return;
    const offset = 1 + Math.floor(Math.random() * (count - 1));
    setActive((value) => ((value + offset) % count + count) % count);
  }, [count]);

  useEffect(() => {
    if (count <= 1 || !playing || hovered || focused || reduced) return;
    const timer = window.setInterval(stepRandom, 3000);
    return () => window.clearInterval(timer);
  }, [count, focused, hovered, playing, reduced, stepRandom]);

  const offsetFor = (index: number) => {
    if (count <= 2) return index - safeActive;
    if (count === 3) {
      if (index === safeActive) return 0;
      return index === (safeActive + 1) % count ? 1 : -1;
    }

    let offset = index - safeActive;
    if (offset > count / 2) offset -= count;
    if (offset < -count / 2) offset += count;
    return offset;
  };

  return (
    <section data-reveal aria-labelledby="frame-heading" className="mt-20 md:mt-28">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ivory/10 pb-6">
        <h3 id="frame-heading" className="font-display text-2xl tracking-tight text-ivory md:text-3xl">
          {t.about.portraitsTitle}
        </h3>
        <p className="max-w-sm text-xs leading-6 text-ivory/55">{copy.note}</p>
      </div>

      {count === 0 ? (
        <div className="relative mt-10 aspect-[16/10] overflow-hidden border border-ivory/10 bg-ink-deep/55">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.08),transparent_58%)]"
          />
          <div className="absolute inset-5 flex flex-col items-center justify-center border border-dashed border-ivory/10 text-center sm:inset-8">
            <ScanLine aria-hidden="true" strokeWidth={1.2} className="h-8 w-8 text-gold/70" />
            <h4 className="mt-5 font-display text-lg font-light text-ivory sm:text-xl">
              {copy.emptyTitle}
            </h4>
            <p className="mt-3 max-w-md px-4 text-xs leading-6 text-ivory/55">
              {copy.emptyBody}
            </p>
            <code
              dir="ltr"
              className="mt-2 border border-ivory/10 bg-ink-warm/70 px-3 py-1.5 font-mono text-[10px] text-gold-muted"
            >
              public/projects/
            </code>
            <p className="mt-4 font-mono text-[9px] tracking-[0.08em] text-ivory/45">
              {copy.emptyHint}
            </p>
          </div>
        </div>
      ) : (
        <div
          className="relative mt-12 select-none"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocusCapture={() => setFocused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false);
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[70%] w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/[0.07] blur-[100px]"
          />

          <motion.div
            drag={count > 1 ? 'x' : false}
            dragConstraints={{ left: -64, right: 64 }}
            dragElastic={0.28}
            dragMomentum={false}
            dragSnapToOrigin
            onDragEnd={(_, info) => {
              if (count <= 1) return;
              const distance = info.offset.x * direction;
              const velocity = info.velocity.x * direction;
              if (distance < -55 || velocity < -450) step(1);
              else if (distance > 55 || velocity > 450) step(-1);
            }}
            onKeyDown={(event) => {
              if (count <= 1) return;
              if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
                event.preventDefault();
                const amount = event.key === 'ArrowRight' ? 1 : -1;
                step(amount * direction);
              } else if (event.key === 'Home') {
                event.preventDefault();
                goTo(0);
              } else if (event.key === 'End') {
                event.preventDefault();
                goTo(count - 1);
              }
            }}
            role="region"
            aria-roledescription="carousel"
            aria-label={copy.gallery}
            tabIndex={0}
            className="relative mx-auto aspect-[16/10] w-[88vw] max-w-[960px] cursor-grab touch-pan-y [perspective:1600px] active:cursor-grabbing"
          >
            {frameProjects.map((project, index) => {
              const offset = offsetFor(index);
              const distance = Math.abs(offset);
              const isActive = distance === 0;

              return (
                <motion.div
                  key={project.id}
                  initial={false}
                  animate={{
                    x: `${offset * 74 * direction}%`,
                    rotateY: offset * -16 * direction,
                    scale: isActive ? 1 : 0.84,
                    opacity: isActive ? 1 : distance === 1 ? 0.42 : 0,
                    filter: isActive ? 'blur(0px)' : distance === 1 ? 'blur(2px)' : 'blur(7px)',
                  }}
                  transition={
                    reduced
                      ? { duration: 0 }
                      : { type: 'spring', stiffness: 175, damping: 26, mass: 0.82 }
                  }
                  style={{
                    zIndex: 20 - distance,
                    transformStyle: 'preserve-3d',
                    pointerEvents: isActive ? 'auto' : 'none',
                  }}
                  aria-hidden={!isActive}
                  role={isActive ? 'group' : undefined}
                  aria-label={isActive ? `${index + 1} / ${count}: ${project.title}` : undefined}
                  className="absolute inset-0"
                >
                  <div
                    className={cn(
                      'relative h-full w-full overflow-hidden border bg-ink-warm shadow-[0_40px_120px_-45px_rgba(0,0,0,0.95)]',
                      isActive ? 'border-gold/40' : 'border-ivory/15',
                    )}
                  >
                    <img
                      src={project.src}
                      alt={`${copy.screenshot}: ${project.title}`}
                      width={2560}
                      height={1600}
                      loading={distance <= 1 ? 'eager' : 'lazy'}
                      fetchPriority={isActive ? 'high' : 'auto'}
                      decoding="async"
                      draggable={false}
                      sizes="(max-width: 768px) 88vw, 960px"
                      className="h-full w-full object-cover"
                    />
                    <motion.div
                      aria-hidden="true"
                      animate={{ opacity: isActive ? 0 : 0.58 }}
                      transition={{ duration: reduced ? 0 : 0.35 }}
                      className="absolute inset-0 bg-ink-deep"
                    />
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          <div aria-hidden="true" className="mx-auto mt-8 h-px max-w-[960px] overflow-hidden bg-ivory/10">
            <motion.div
              initial={false}
              animate={{ scaleX: (safeActive + 1) / count }}
              transition={{ duration: reduced ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="h-full origin-left bg-gold/70 rtl:origin-right"
            />
          </div>

          <div className="mx-auto mt-5 flex max-w-[960px] items-center justify-between gap-5">
            <div
              className="min-w-0"
              aria-live={playing && !hovered && !focused && !reduced ? 'off' : 'polite'}
            >
              <p className="font-mono text-[10px] tracking-[0.16em] text-gold/75">
                {String(safeActive + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
              </p>
              <AnimatePresence mode="wait" initial={false}>
                <motion.h4
                  key={current.id}
                  initial={reduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: reduced ? 0 : 0.25 }}
                  className="mt-1 truncate font-display text-lg font-light tracking-tight text-ivory sm:text-xl"
                >
                  {current.title}
                </motion.h4>
              </AnimatePresence>
            </div>
            <p className="hidden shrink-0 font-mono text-[9px] uppercase tracking-[0.16em] text-ivory/40 md:block">
              {copy.drag}
            </p>
          </div>

          <div className="mx-auto mt-6 flex max-w-[960px] flex-wrap items-center justify-between gap-4 border-t border-ivory/10 pt-5">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label={copy.previous}
                className="grid h-11 w-11 place-items-center border border-ivory/15 text-ivory/65 transition-colors duration-300 hover:border-gold/50 hover:text-gold"
              >
                <ArrowLeft
                  aria-hidden="true"
                  strokeWidth={1.4}
                  className={cn('h-4 w-4', dir === 'rtl' && 'rotate-180')}
                />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label={copy.next}
                className="grid h-11 w-11 place-items-center border border-ivory/15 text-ivory/65 transition-colors duration-300 hover:border-gold/50 hover:text-gold"
              >
                <ArrowRight
                  aria-hidden="true"
                  strokeWidth={1.4}
                  className={cn('h-4 w-4', dir === 'rtl' && 'rotate-180')}
                />
              </button>
              {count > 1 && !reduced ? (
                <button
                  type="button"
                  onClick={() => setPlaying((value) => !value)}
                  aria-label={playing ? copy.pause : copy.play}
                  className="grid h-11 w-11 place-items-center border border-ivory/15 text-ivory/45 transition-colors duration-300 hover:border-gold/50 hover:text-gold"
                >
                  {playing ? (
                    <Pause aria-hidden="true" strokeWidth={1.4} className="h-4 w-4" />
                  ) : (
                    <Play aria-hidden="true" strokeWidth={1.4} className="h-4 w-4" />
                  )}
                </button>
              ) : null}
            </div>

            <div role="group" aria-label={copy.choose} className="flex items-center">
              {frameProjects.map((project, index) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => goTo(index)}
                  aria-label={`${copy.project} ${index + 1}: ${project.title}`}
                  aria-current={index === safeActive ? 'true' : undefined}
                  className="group grid h-11 w-6 place-items-center"
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      'h-px w-full transition-[height,background-color] duration-300',
                      index === safeActive
                        ? 'h-[2px] bg-gold'
                        : 'bg-ivory/20 group-hover:bg-ivory/50',
                    )}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
