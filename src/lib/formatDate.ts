import type { Locale } from '@/i18n/types';

/** Persian locale renders Gregorian dates in the Solar Hijri calendar. */
export function formatPortraitDate(value: string, locale: Locale): string {
  if (locale !== 'fa') return value;

  const match = /^(\d{4})(?:-(\d{2})(?:-(\d{2}))?)?$/.exec(value.trim());
  if (!match) return value;

  const year = Number(match[1]);
  const month = match[2] ? Number(match[2]) : 1;
  const day = match[3] ? Number(match[3]) : 1;
  const date = new Date(Date.UTC(year, month - 1, day));

  const options: Intl.DateTimeFormatOptions = match[3]
    ? { year: 'numeric', month: 'long', day: 'numeric' }
    : match[2]
      ? { year: 'numeric', month: 'long' }
      : { year: 'numeric' };

  return new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
    ...options,
    timeZone: 'UTC',
  }).format(date);
}
