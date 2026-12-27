import React from 'react';
import Link from 'next/link';
import { MailOpen } from 'lucide-react';

export function Footer() {
  return (
    <footer className="mt-auto border-t-2 border-ink bg-softpaper">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-2 space-y-3">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg border-2 border-ink bg-tomato text-white flex items-center justify-center shadow-[2px_2px_0_#20201E]">
              <MailOpen className="w-5 h-5" />
            </div>
            <span className="font-display font-bold text-xl">JanjiKertas</span>
          </Link>
          <p className="text-sm text-ink/75 max-w-md leading-relaxed">
            Platform undangan pernikahan digital orisinal bergaya{' '}
            <span className="font-semibold text-ink">Illustrated Wedding Studio</span>. Hangat,
            editorial, mudah diedit dari ponsel, dan siap dibagikan secara personal.
          </p>
          <div className="inline-block nb-sticker bg-mint text-ink">
            Paket Transparan: Silver Rp 50rb · Gold Rp 80rb
          </div>
        </div>

        <div className="space-y-2.5">
          <h3 className="font-display font-bold text-sm uppercase tracking-wider">Navigasi</h3>
          <ul className="space-y-2 text-sm text-ink/80">
            <li>
              <Link href="/" className="hover:text-tomato font-medium">
                Beranda
              </Link>
            </li>
            <li>
              <Link href="/katalog" className="hover:text-tomato font-medium">
                Katalog 12 Desain
              </Link>
            </li>
            <li>
              <Link href="/preview/senja-kencana" className="hover:text-tomato font-medium">
                Preview Undangan Demo
              </Link>
            </li>
            <li>
              <Link href="/order" className="hover:text-tomato font-medium">
                Pesan / Checkout
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-2.5">
          <h3 className="font-display font-bold text-sm uppercase tracking-wider">Akun & Studio</h3>
          <ul className="space-y-2 text-sm text-ink/80">
            <li>
              <Link href="/dashboard" className="hover:text-tomato font-medium">
                Customer Workspace
              </Link>
            </li>
            <li>
              <Link href="/login" className="hover:text-tomato font-medium">
                Masuk Akun
              </Link>
            </li>
            <li>
              <Link href="/#harga" className="hover:text-tomato font-medium">
                Perbandingan Paket
              </Link>
            </li>
            <li>
              <Link href="/#faq" className="hover:text-tomato font-medium">
                Tanya Jawab (FAQ)
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t-2 border-ink/15 py-4 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-ink/65">
          <p>© {new Date().getFullYear()} JanjiKertas — Illustrated Wedding Studio. All rights reserved.</p>
          <p>Lingkungan Demo Interaktif · Siap Integrasi Supabase &amp; Midtrans</p>
        </div>
      </div>
    </footer>
  );
}
