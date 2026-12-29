import type { Metadata } from 'next';
import { Caveat, Nunito_Sans, Playfair_Display } from 'next/font/google';
import './scrapbook.css';

const caveat = Caveat({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-caveat',
});

const nunitoSans = Nunito_Sans({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-nunito-sans',
});

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-playfair-display',
});

export const metadata: Metadata = {
  title: 'Undangan Pernikahan — Playful Vintage Scrapbook | JanjiKertas',
  description: 'Desain undangan pernikahan digital Playful Vintage Scrapbook termigrasi ke Next.js App Router.',
};

export default function ScrapbookLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${caveat.variable} ${nunitoSans.variable} ${playfairDisplay.variable}`}>
      {children}
    </div>
  );
}
