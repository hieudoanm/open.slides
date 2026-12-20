import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import type { FC, ReactNode } from 'react';
import Footer from '@/components/molecules/Footer';
import Navbar from '@/components/molecules/Navbar';
import { BASE } from '@/lib/paths';
import './globals.css';

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('open-slides-theme');if(!t){t='open-slides-light';}document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`;

const inter = Inter({ subsets: ['latin'] });

const GITHUB = 'https://github.com/hieudoanm/open.slides';

const DESCRIPTION =
  'Open Slides — ready-to-use wide presentation and vertical social template systems for PowerPoint and Google Slides. Preview, customize, and export polished 16:9 decks or 9:16 social slides locally in your browser.';

export const metadata: Metadata = {
  metadataBase: new URL('https://hieudoanm.github.io/open.slides/'),
  title: {
    default: 'Open Slides — ready-to-use presentation templates',
    template: '%s — Open Slides',
  },
  description: DESCRIPTION,
  keywords: [
    'presentation templates',
    'PowerPoint templates',
    'Google Slides templates',
    'pitch deck',
    'vertical slides',
    'Instagram templates',
    'TikTok templates',
    'slides',
    'pptx',
  ],
  authors: [{ name: 'Hieu Doan', url: 'https://hieudoanm.github.io' }],
  category: 'productivity',
  openGraph: {
    siteName: 'Open Slides',
    type: 'website',
    title: 'Open Slides — ready-to-use presentation templates',
    description: DESCRIPTION,
    url: 'https://hieudoanm.github.io/open.slides/',
    images: [`${BASE}/og.png`],
  },
  twitter: { card: 'summary_large_image', images: [`${BASE}/og.png`] },
  icons: {
    icon: [
      { url: `${BASE}/favicon.ico`, sizes: 'any' },
      { url: `${BASE}/favicon.svg`, type: 'image/svg+xml' },
    ],
  },
};

const JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Open Slides',
  applicationCategory: 'ProductivityApplication',
  operatingSystem: 'Any',
  description: DESCRIPTION,
  codeRepository: GITHUB,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
};

const RootLayout: FC<{ children: ReactNode }> = ({ children }) => (
  <html lang="en" data-theme="open-slides-light" suppressHydrationWarning>
    <head>
      <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
    </head>
    <body className={inter.className}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
      <Navbar />
      {children}
      <Footer />
    </body>
  </html>
);

export default RootLayout;
