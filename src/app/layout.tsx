import type { Metadata, Viewport } from 'next';
import './globals.css';
import { socialLinks } from '@/data/social';
import { profile } from '@/data/profile';
import { LanguageProvider } from '@/i18n/LanguageProvider';
import { SkipLink } from '@/components/navigation/SkipLink';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://pedramgholizadeh.ir';
const title = 'Pedram Gholizadeh | Creative Developer & Backend Architect';
const description =
  'Pedram Gholizadeh — Creative Developer, Backend Architect, and Technical Lead building scalable software, digital products, and creative technology.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    'Pedram Gholizadeh',
    'Creative Developer',
    'Backend Architect',
    'Laravel',
    'PHP',
    'Technical Lead',
    'Open Source',
  ],
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  icons: {
    icon: ['/icon.svg', '/favicon-64.png'],
    shortcut: '/favicon.ico',
    apple: '/apple-icon.png',
  },
  alternates: { canonical: '/' },
  openGraph: {
    type: 'profile',
    url: '/',
    siteName: profile.name,
    title,
    description,
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    creator: '@pedramgholizade',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#08090B',
};

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  alternateName: profile.nameFa,
  url: siteUrl,
  birthDate: '1997-12-04',
  jobTitle: ['Creative Developer', 'Technical Lead', 'Backend Architect'],
  description,
  address: { '@type': 'PostalAddress', addressCountry: 'IR' },
  sameAs: socialLinks.map((link) => link.url),
  knowsAbout: ['PHP', 'Laravel', 'Backend Architecture', 'WordPress', 'Technical SEO'],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" dir="ltr">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <LanguageProvider>
          <SkipLink />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
