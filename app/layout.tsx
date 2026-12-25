import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import QuoteModal from '@/components/site/QuoteModal';
import ContactDock from '@/components/site/ContactDock';
import SettingsProvider from '@/components/site/SettingsContext';
import { readSettings } from '@/lib/settings';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
});

export async function generateMetadata(): Promise<Metadata> {
  const s = await readSettings();
  return {
    title: s.seoTitle,
    description: s.seoDescription,
    keywords: s.seoKeywords || undefined,
    icons: { icon: '/images/logo-sg.png' },
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <SettingsProvider value={await readSettings()}>
          {children}
          <ContactDock />
          <QuoteModal />
        </SettingsProvider>
      </body>
    </html>
  );
}
