'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { sceneState } from '@/lib/sceneState';
import { useMotionPreference } from '@/hooks/useMotionPreference';
import type { SectionId } from '@/types';

/**
 * Connects DOM sections to the 3D narrative. IntersectionObserver handles the
 * chapter (robust and cheap); GSAP ScrollTrigger handles the editorial reveals.
 */
export function ScrollExperience() {
  const { reducedMotion } = useMotionPreference();

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-scene]'));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const section = entry.target as HTMLElement;
            sceneState.chapter = (section.dataset.scene ?? 'hero') as SectionId;
          }
        });
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    sections.forEach((section) => observer.observe(section));

    if (reducedMotion) {
      gsap.set('[data-reveal], [data-drift]', { clearProps: 'all' });
      return () => observer.disconnect();
    }

    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((element) => {
        gsap.fromTo(
          element,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: { trigger: element, start: 'top 90%', once: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-drift]').forEach((element) => {
        gsap.to(element, {
          yPercent: -6,
          ease: 'none',
          scrollTrigger: {
            trigger: element,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        });
      });
    });

    return () => {
      observer.disconnect();
      context.revert();
    };
  }, [reducedMotion]);

  return null;
}
