import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Instrument_Serif, JetBrains_Mono } from 'next/font/google';
import ThemeProvider from '@/components/ThemeProvider';
import { ThemeConfig } from '@/types';
import LenisProvider from '@/components/LenisProvider';
import { settingsService } from '@/services/settingsService';
import BackgroundLayer from '@/components/BackgroundLayer';
import Header from '@/components/Header';
import AntiCopy from '@/components/AntiCopy';
import Footer from '@/components/Footer';
import './globals.css';

const fontSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

const fontSerif = Instrument_Serif({
  subsets: ['latin'],
  variable: '--font-serif',
  weight: ['400'],
  style: ['normal', 'italic'],
  display: 'swap',
});

const fontMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  weight: ['400', '500'],
  display: 'swap',
});


export async function generateMetadata(): Promise<Metadata> {
  // Query SEO parameters from database dynamically
  const settings = await settingsService.getSettings();
  
  const title = settings.name || 'Dhruv Dobariya';
  const titleSuffix = settings.title || 'AI Engineering & Cybersecurity';
  const description = settings.metaDescription || 'Portfolio of Dhruvkumar Dobariya: AI engineering, generative AI, intelligent automation and cybersecurity.';

  return {
    title: `${title} | ${titleSuffix}`,
    description,
    metadataBase: new URL('https://dhruvkumar.tech'),
    openGraph: {
      title: `${title} — ${titleSuffix}`,
      description,
      type: 'website',
      siteName: 'Dhruvkumar Dobariya',
      url: 'https://dhruvkumar.tech',
      images: ['/uploads/hero_visual.png'],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} — ${titleSuffix}`,
      description,
      images: ['/uploads/hero_visual.png'],
    },
    icons: {
      icon: [
        { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
        { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
        { url: '/favicon.ico', sizes: 'any' }
      ],
      apple: [
        { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }
      ],
      other: [
        { rel: 'icon', url: '/favicon.ico' }
      ]
    },
    manifest: '/site.webmanifest',
  };
}

export const viewport = {
  themeColor: '#0B1220',
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // 1. Fetch Dynamic Configuration Settings
  const initialSettings = await settingsService.getSettings();
  
  const defaultThemeConfig = {
    themeMode: 'dark',
    colorBg: '#0B1220',
    colorSurface: '#182235',
    colorText: '#F1F5F9',
    colorTextMuted: '#A0AEC0',
    colorAccent: '#7096C4',
    colorAccentRgb: '112, 150, 196',
    radius: '8px',
    showNoise: '1',
    reduceMotion: '0',
    cursorAura: '1',
    thoughtWave: '1',
  };

  const mergedSettings = { ...defaultThemeConfig, ...initialSettings } as unknown as ThemeConfig & { name?: string; contactEmail?: string };

  return (
    <html
      lang="en"
      className={`${fontSans.variable} ${fontSerif.variable} ${fontMono.variable} scroll-smooth`}
    >
      <head>
        <link rel="preconnect" href="https://wayngkrsvlygkmktracr.supabase.co" />
        <link rel="dns-prefetch" href="https://wayngkrsvlygkmktracr.supabase.co" />
      </head>
      <body className="bg-[#0B1220] text-[var(--text)] font-sans antialiased relative min-h-screen">

        <ThemeProvider initialSettings={mergedSettings}>
          <LenisProvider>
            <BackgroundLayer />

            {/* Platform Main Header */}
            <Header name={mergedSettings.name || 'Dhruv Dobariya'} />

            {/* Premium Global Anti-Copy Protection */}
            <AntiCopy />

            {/* Central Children Page Wrapper */}
            <main className="w-full relative z-10 bg-transparent">{children}</main>

            {/* Platform Main Footer */}
            <Footer
              name={mergedSettings.name || 'Dhruvkumar Dobariya'}
              email={mergedSettings.contactEmail || 'dhruv.dobariya0641@gmail.com'}
            />
          </LenisProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
