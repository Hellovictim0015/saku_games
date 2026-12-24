import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import QuoteModal from '@/components/site/QuoteModal';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Saku Gums Industries – Textile Printing Chemicals Manufacturer, Ahmedabad',
  description:
    'Leading manufacturer of textile printing chemicals, auxiliaries & binders in Ahmedabad. Eco-friendly thickeners, inks, emulsions and softeners for vibrant, durable prints. Order samples and bulk supply.',
  icons: { icon: '/images/logo-sg.png' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body>
        {children}
        <QuoteModal />
      </body>
    </html>
  );
}
