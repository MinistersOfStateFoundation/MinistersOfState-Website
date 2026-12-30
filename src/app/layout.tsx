import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import { SiteChrome } from '@/components/SiteChrome';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://dev.ministersofstate.com';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Ministers of State — Pure-Rust Parliamentary Governance Game',
    template: '%s | Ministers of State',
  },
  description:
    'Govern the fictionalized Republic of Samyukta in a 100% pure-Rust Bevy 0.20.1 parliamentary federalism game powered by offline Ava Core & MemKernel. Publishing on Steam, Apple App Store, Google Play Store, and Standalone.',
  manifest: '/manifest.json',
  icons: {
    icon: '/MinisterOfState.svg',
  },
  openGraph: {
    title: 'Ministers of State — Republic of Samyukta',
    description:
      'Pure-Rust Bevy 0.20.1 fiscal federalism, 540-seat parliament, trilingual EN/ML/HI shaping, and in-process MemKernel AI governance game for Steam, Apple App Store, Google Play Store, and Standalone.',
    type: 'website',
    url: siteUrl,
  },
};

const themeInitScript = `
(function(){
  try {
    var saved = window.localStorage.getItem('mos-theme');
    var mode = saved === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', mode);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
})();
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <ThemeProvider>
          <SiteChrome>{children}</SiteChrome>
        </ThemeProvider>
      </body>
    </html>
  );
}
