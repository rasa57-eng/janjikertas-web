'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { Eye, Search, RotateCcw } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { TEMPLATES } from '@/lib/data';

const CATEGORIES = ['Semua', 'Traditional', 'Floral', 'Illustrated', 'Creative', 'Minimalist', 'Elegant', 'Video Background'];
const COLORS = ['Semua', 'Tomato', 'Sky', 'Butter', 'Mint', 'Lilac', 'Ivory', 'Gelap'];
const BADGES = ['Semua', 'Best Seller', 'New', 'Tanpa Foto'];

export default function CatalogPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Semua');
  const [color, setColor] = useState('Semua');
  const [badge, setBadge] = useState('Semua');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TEMPLATES.filter((t) => {
      if (q && !`${t.name} ${t.code} ${t.category} ${t.tagline}`.toLowerCase().includes(q)) {
        return false;
      }
      if (category !== 'Semua' && t.category !== category) return false;
      if (color !== 'Semua' && t.color !== color) return false;
      if (badge !== 'Semua' && !t.badges.includes(badge)) return false;
      return true;
    });
  }, [query, category, color, badge]);

  const resetFilters = () => {
    setQuery('');
    setCategory('Semua');
    setColor('Semua');
    setBadge('Semua');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="max-w-2xl mb-8">
          <span className="nb-sticker bg-lilac">Katalog Desain</span>
          <h1 className="font-display font-bold text-3xl sm:text-4xl mt-3">
            12 Template Undangan Ilustrasi
          </h1>
          <p className="text-sm sm:text-base text-ink/75 mt-2">
            Semua desain bebas dipilih oleh pengguna paket <strong>Silver (Rp 50rb)</strong> maupun{' '}
            <strong>Gold (Rp 80rb)</strong>.
          </p>
        </div>

        {/* Migrated Original Scrapbook Template */}
        <div className="nb-card bg-butter p-4 sm:p-5 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <img
              src="/templates/scrapbook/img-01.webp"
              alt="Playful Vintage Scrapbook"
              className="w-20 h-16 object-cover rounded-lg border-2 border-ink bg-white shrink-0"
            />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-display font-bold text-lg">Playful Vintage Scrapbook</h2>
                <span className="nb-sticker bg-mint text-[10px]">Baru Dimigrasi</span>
              </div>
              <p className="text-xs text-ink/80 mt-0.5">
                UI asli dipertahankan 100%, gambar dikonversi ke WebP, &amp; RSVP terhubung ke API Next.js (tanpa Google Sheets).
              </p>
            </div>
          </div>
          <Link href="/scrapbook" className="nb-btn bg-tomato text-white px-5 py-2.5 text-sm shrink-0">
            <Eye className="w-4 h-4" />
            Buka Undangan
          </Link>
        </div>

        {/* Filters */}
        <div className="nb-card bg-white p-4 sm:p-5 mb-8 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-5 relative">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-ink/50" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari nama desain, kode (JK-01), atau gaya..."
                className="nb-input pl-10"
              />
            </div>

            <div className="md:col-span-2">
              <select
                aria-label="Filter kategori"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="nb-input"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c === 'Semua' ? 'Semua Kategori' : c}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <select
                aria-label="Filter warna"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="nb-input"
              >
                {COLORS.map((c) => (
                  <option key={c} value={c}>
                    {c === 'Semua' ? 'Semua Warna' : c}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <select
                aria-label="Filter label"
                value={badge}
                onChange={(e) => setBadge(e.target.value)}
                className="nb-input"
              >
                {BADGES.map((b) => (
                  <option key={b} value={b}>
                    {b === 'Semua' ? 'Semua Label' : b}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-1 flex">
              <button
                type="button"
                onClick={resetFilters}
                title="Reset filter"
                className="nb-btn-sm bg-softpaper px-3 py-2 w-full text-xs"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="text-xs font-semibold text-ink/70">
            Menampilkan <strong>{filtered.length}</strong> dari {TEMPLATES.length} desain.
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="nb-card bg-softpaper p-10 text-center space-y-3">
            <h2 className="font-display font-bold text-xl">Tidak ada desain yang cocok</h2>
            <p className="text-sm text-ink/70">
              Coba ubah kata kunci pencarian atau reset filter yang sedang aktif.
            </p>
            <button type="button" onClick={resetFilters} className="nb-btn bg-butter px-4 py-2 text-sm">
              Reset Semua Filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((tpl) => (
              <article
                key={tpl.id}
                className="nb-card nb-card-hover bg-white overflow-hidden flex flex-col"
              >
                <div
                  className="relative aspect-[4/3] border-b-2 border-ink overflow-hidden"
                  style={{ backgroundColor: tpl.bg }}
                >
                  <img
                    src={tpl.image}
                    alt={tpl.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    {tpl.badges.map((b) => (
                      <span
                        key={b}
                        className={`nb-sticker ${
                          b === 'Best Seller' ? 'bg-butter' : b === 'New' ? 'bg-mint' : 'bg-white'
                        }`}
                      >
                        {b}
                      </span>
                    ))}
                  </div>
                  <span className="absolute bottom-2.5 right-2.5 text-[11px] font-display font-bold px-2 py-0.5 bg-paper border-2 border-ink rounded">
                    {tpl.code}
                  </span>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="font-display font-bold text-lg">{tpl.name}</h2>
                      <span className="text-xs font-semibold px-2 py-0.5 rounded border border-ink bg-softpaper">
                        {tpl.color}
                      </span>
                    </div>
                    <p className="text-xs font-medium text-ink/60 mt-0.5">{tpl.styleNote}</p>
                    <p className="text-sm text-ink/80 mt-1.5">{tpl.tagline}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      href={`/preview/${tpl.slug}`}
                      className="nb-btn-sm bg-paper py-2 text-xs"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      Preview
                    </Link>
                    <Link
                      href={`/order?template=${tpl.id}`}
                      className="nb-btn-sm bg-tomato text-white py-2 text-xs"
                    >
                      Pilih Desain
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
