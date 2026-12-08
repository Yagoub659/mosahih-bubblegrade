import type { Metadata } from 'next';
import { IBM_Plex_Sans_Arabic } from 'next/font/google';
import { getLang } from '@/lib/i18n';
import './globals.css';

const font = IBM_Plex_Sans_Arabic({ subsets: ['arabic', 'latin'], weight: ['400', '500', '600'], display: 'swap' });

export const metadata: Metadata = { title: 'BubbleGrade AI', description: 'Grade bubble sheets from a phone photo.' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const lang = getLang();
  return (
    <html lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <body className={font.className} style={{ ['--font' as string]: font.style.fontFamily }}>{children}</body>
    </html>
  );
}
