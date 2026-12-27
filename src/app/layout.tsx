import type { Metadata } from 'next';
import { DM_Sans, Fraunces, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { AppProvider } from '@/lib/store';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-space-grotesk',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
});

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-fraunces',
});

export const metadata: Metadata = {
  title: 'JanjiKertas — Platform Undangan Pernikahan Digital',
  description:
    'Illustrated Wedding Studio bergaya Modern Neobrutalism. Paket Silver Rp 50.000 & Gold Rp 80.000 dengan Privacy, Live Streaming, dan Split Undangan.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="id"
      className={`${spaceGrotesk.variable} ${dmSans.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-paper text-ink overflow-x-hidden">
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
