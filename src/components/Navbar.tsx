'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MailOpen, Menu, X, LayoutDashboard } from 'lucide-react';

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '/', label: 'Beranda' },
    { href: '/katalog', label: 'Katalog Desain' },
    { href: '/#harga', label: 'Harga' },
    { href: '/#addon', label: 'Fitur & Add-on' },
    { href: '/#faq', label: 'FAQ' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-paper/95 backdrop-blur-sm border-b-2 border-ink">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 group shrink-0">
          <div className="w-9 h-9 rounded-lg border-2 border-ink bg-tomato text-white flex items-center justify-center shadow-[2px_2px_0_#20201E] group-hover:-translate-y-0.5 transition-transform">
            <MailOpen className="w-5 h-5" />
          </div>
          <div className="leading-tight">
            <span className="font-display font-bold text-lg tracking-tight block">
              JanjiKertas
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-widest text-ink/60 block -mt-0.5">
              Wedding Studio
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => {
            const active =
              link.href === '/'
                ? pathname === '/'
                : link.href === '/katalog' && pathname.startsWith('/katalog');
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-semibold transition-colors hover:text-tomato ${
                  active ? 'text-tomato underline decoration-2 underline-offset-4' : 'text-ink'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-2.5">
          <Link
            href="/dashboard"
            className="nb-btn-sm bg-white px-3 py-1.5 text-sm text-ink"
          >
            <LayoutDashboard className="w-4 h-4" />
            Dashboard
          </Link>
          <Link
            href="/login"
            className="nb-btn-sm bg-butter px-3.5 py-1.5 text-sm text-ink"
          >
            Masuk
          </Link>
          <Link
            href="/order"
            className="nb-btn-sm bg-tomato px-4 py-1.5 text-sm text-white"
          >
            Buat Undangan
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
          className="md:hidden nb-btn-sm bg-white p-2"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t-2 border-ink bg-paper px-4 py-4 space-y-3">
          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-semibold py-2 px-3 rounded-lg border-2 border-transparent hover:border-ink hover:bg-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="grid grid-cols-2 gap-2 pt-2 border-t-2 border-ink/15">
            <Link
              href="/dashboard"
              onClick={() => setMobileOpen(false)}
              className="nb-btn-sm bg-white py-2 text-sm"
            >
              Dashboard
            </Link>
            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="nb-btn-sm bg-butter py-2 text-sm"
            >
              Masuk
            </Link>
            <Link
              href="/order"
              onClick={() => setMobileOpen(false)}
              className="nb-btn-sm bg-tomato text-white py-2 text-sm col-span-2"
            >
              Buat Undangan Sekarang
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
