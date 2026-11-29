'use client';

import { useEffect } from 'react';
import { useI18n } from '@/i18n/LanguageProvider';
import { socialLinks } from '@/data/social';
import { profile } from '@/data/profile';

export default function LinkinBio() {
  const { t, locale, setLocale } = useI18n();

  useEffect(() => {
    // Set direction based on locale
    const dir = locale === 'fa' || locale === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.dir = dir;
    document.documentElement.lang = locale;
  }, [locale]);

  // Define the linkinbio sections content multilingually
  const linkinbioSections = {
    fa: {
      title: 'پربینگی من',
      intro: 'پیوندها و راه‌های ارتباطی',
      phoneLabel: 'تماس تلفنی',
      consultLabel: 'رزوی مشاوره',
      websiteLabel: 'وب‌سایت',
      convLabel: 'کانال ارتباطی',
      social: {
        instagram: 'اینستاگرام',
        linkedin: 'linkedin',
        twitter: 'X',
        telegram: ' تلگرام',
        youtube: 'یوتیوب',
        github: 'گیت‌هاب',
      },
    },
    ar: {
      title: 'نبذة عني',
      intro: 'روابطي و وسائل التواصل',
      phoneLabel: 'هاتف',
      consultLabel: 'حجز استشاره',
      websiteLabel: 'موقع ويب',
      convLabel: 'قنوات الاتصال',
      social: {
        instagram: 'إنستجرام',
        linkedin: 'linkedin',
        twitter: 'تويتر',
        telegram: 'تلغرام',
        youtube: 'يوتيوب',
        github: 'جيثب',
      },
    },
    tr: {
      title: 'Benim Linkim',
      intro: 'Bağlantılarım ve iletişim yolları',
      phoneLabel: 'Telefon',
      consultLabel: 'Danışma randevusu',
      websiteLabel: 'Web sitesi',
      convLabel: 'İletişim kanalları',
      social: {
        instagram: 'Instagram',
        linkedin: 'linkedin',
        twitter: 'X',
        telegram: 'Telegram',
        youtube: 'YouTube',
        github: 'GitHub',
      },
    },
    en: {
      title: 'My LinkinBio',
      intro: 'Links and contact',
      phoneLabel: 'Phone',
      consultLabel: 'Schedule Consultation',
      websiteLabel: 'Website',
      convLabel: 'Communication channels',
      social: {
        instagram: 'Instagram',
        linkedin: 'LinkedIn',
        twitter: 'X',
        telegram: 'Telegram',
        youtube: 'YouTube',
        github: 'GitHub',
      },
    },
  };

  const section = linkinbioSections[locale] || linkinbioSections.en;

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: '#08090b',
        color: '#ea e7 df',
        fontFamily: `'Inter', 'Vazirmatn', sans-serif`,
        direction: locale === 'fa' || locale === 'ar' ? 'rtl' : 'ltr',
      }}
    >
      <div className="min-h-screen px-4 py-12 md:px-6">
        <div className="max-w-3xl mx-auto">
          {/* Header with back button and title */}
          <div className="mb-8 text-center">
            <a
              href="/"
              className="inline-flex items-center gap-2 text-[0.875rem] font-medium tracking-wider text-[var(--gold)] hover:text-[var(--ivory)] transition-colors"
              style={{ color: '#d4af37' }}
            >
              ← {t.nav.home}
            </a>
            <h1 className="mt-4 text-2xl md:text-3xl font-bold tracking-tight">
              {section.title}
            </h1>
          </div>

          {/* Introduction */}
          <p className="mb-8 text-lg md:text-xl text-[var(--ivory]/70 leading-relaxed">
            {section.intro}
          </p>

          {/* Profile section */}
          <div className="mb-8 text-center border-2 border-[rgba(212,175,55,0.1)] backdrop-blur-lg border-yellow-500/5 bg-black/30 rounded-lg p-6 md:p-8">
            <img
              src="/assets/imgs/header/profile.webp"
              alt={profile.name}
              className="w-24 h-24 object-cover rounded-full mx-auto mb-4"
              style={{ width: '100%', height: '200px', borderRadius: '50%' }}
            />
            <h2 className="text-[var(--gold)] text-xl md:text-2xl font-bold tracking-tight">
              {profile.name}
            </h2>
            <p className="mt-2 text-[var(--ivory]/60 text-base md:text-lg">
              {profile.headline}
            </p>
          </div>

          {/* Language Switcher */}
          <div className="mb-8 flex justify-center gap-4">
            <div>
              <label className="text-[var(--ivory]/50 text-xs uppercase tracking-wider mb-1 block display">
                {t.nav.language}
              </label>
              <div className="flex gap-2">
                <button
                  onClick={() => setLocale('en')}
                  className={`px-3 py-1 rounded text-sm font-medium ${locale === 'en' ? 'bg-gold text-[var(--ink)]' : 'text-[var(--ivory]/50 hover:text-[var(--gold)] transition-colors'}`}
                  style={{ background: locale === 'en' ? '#d4af37' : 'transparent', color: locale === 'en' ? '#101113' : '#ea e7 df' }}
                >
                  EN
                </button>
                <button
                  onClick={() => setLocale('fa')}
                  className={`px-3 py-1 rounded text-sm font-medium ${locale === 'fa' ? 'bg-gold text-[var(--ink)]' : 'text-[var(--ivory]/50 hover:text-[var(--gold)] transition-colors'}`}
                  style={{ background: locale === 'fa' ? '#d4af37' : 'transparent', color: locale === 'fa' ? '#101113' : '#ea e7 df' }}
                >
                  FA
                </button>
                <button
                  onClick={() => setLocale('ar')}
                  className={`px-3 py-1 rounded text-sm font-medium ${locale === 'ar' ? 'bg-gold text-[var(--ink)]' : 'text-[var(--ivory]/50 hover:text-[var(--gold)] transition-colors'}`}
                  style={{ background: locale === 'ar' ? '#d4af37' : 'transparent', color: locale === 'ar' ? '#101113' : '#ea e7 df' }}
                >
                  AR
                </button>
                <button
                  onClick={() => setLocale('tr')}
                  className={`px-3 py-1 rounded text-sm font-medium ${locale === 'tr' ? 'bg-gold text-[var(--ink)]' : 'text-[var(--ivory]/50 hover:text-[var(--gold)] transition-colors'}`}
                  style={{ background: locale === 'tr' ? '#d4af37' : 'transparent', color: locale === 'tr' ? '#101113' : '#ea e7 df' }}
                >
                  TR
                </button>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="mb-8">
            <h3 className="text-[var(--gold)] text-base font-medium mb-6 uppercase tracking-wider">
              {section.social.instagram}
            </h3>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {socialLinks.map((link) => {
                const iconMap: any = {
                  instagram: 'Instagram',
                  linkedin: 'LinkedIn',
                  twitter: 'X',
                  telegram: 'Telegram',
                  youtube: 'YouTube',
                  github: 'GitHub',
                };
                const iconKey = Object.keys(iconMap).find((k) => iconMap[k] === link.id);
                if (iconKey) {
                  return (
                    <a
                      key={link.id}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-col items-center py-3 rounded-lg border border-[rgba(212,175,55,0.1)] backdrop-blur hover:bg-[var(--gold)] transition-colors"
                      style={{ color: '#d4af37' }}
                    >
                      <div className="text-2xl mb-1">
                        {link.id === 'instagram'
                          ? '📷'
                          : link.id === 'linkedin'
                          ? '💼'
                          : link.id === 'twitter'
                          ? '🐦'
                          : link.id === 'telegram'
                          ? '✈️'
                          : link.id === 'youtube'
                          ? '▶️'
                          : ' oct '}
                      </div>
                      <span className="text-[var(--ivory]/60 text-xs">{link.label}</span>
                    </a>
                  );
                }
                return null;
              })}
            </div>
          </div>

          {/* Contact & CTA Section */}
          <div className="mb-8 pt-8 border-t border-[rgba(212,175,55,0.1)]">
            <div className="grid grid-cols-2 gap-6 md:grid-cols-3">
              {/* Phone */}
              <div>
                <h4 className="text-[var(--gold)] text-sm font-medium uppercase tracking-wider mb-2">
                  {section.phoneLabel}
                </h4>
                <p className="text-[var(--ivory]/70 text-base">
                  <a
                    href={profile.phoneHref}
                    className="underline underline-offset-2 hover:text-[var(--gold)] transition-colors"
                  >
                    {profile.phone}
                  </a>
                </p>
              </div>

              {/* Consultation */}
              <div>
                <h4 className="text-[var(--gold)] text-sm font-medium uppercase tracking-wider mb-2">
                  {section.consultLabel}
                </h4>
                <p className="text-[var(--ivory]/70 text-base">
                  <a
                    href="https://webiro.ir/request"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-2 hover:text-[var(--gold)] transition-colors"
                  >
                    {t.contact.startConversation}
                  </a>
                </p>
              </div>

              {/* Website */}
              <div>
                <h4 className="text-[var(--gold)] text-sm font-medium uppercase tracking-wider mb-2">
                  {section.websiteLabel}
                </h4>
                <p className="text-[var(--ivory]/70 text-base">
                  <a
                    href="https://pedramgholizadeh.ir"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-2 hover:text-[var(--gold)] transition-colors"
                  >
                    pedramgholizadeh.ir
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-8 pt-8 border-t border-[rgba(212,175,55,0.1)] text-center">
            <p className="text-[var(--ivory]/50 text-xs uppercase tracking-wider">
              © {new Date().getFullYear()} Pedram Gholizadeh
            </p>
            <p className="mt-1 text-[var(--ivory]/40 text-xs">
              {t.nav.contact}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}