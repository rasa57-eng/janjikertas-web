'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CalendarHeart,
  Check,
  ChevronDown,
  Eye,
  Heart,
  Languages,
  LayoutDashboard,
  MessageCircle,
  Palette,
  QrCode,
  ShieldCheck,
  Sparkles,
  Split,
  Users,
  Video,
  Gift,
  Minus,
} from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import {
  ADDONS,
  ASSETS,
  COMPARISON_ROWS,
  FAQS,
  PACKAGES,
  TEMPLATES,
  formatIDR,
} from '@/lib/data';

const ADDON_ICONS: Record<string, React.ReactNode> = {
  privacy: <ShieldCheck className="w-5 h-5" />,
  livestream: <Video className="w-5 h-5" />,
  split: <Split className="w-5 h-5" />,
  bilingual: <Languages className="w-5 h-5" />,
  registry: <Gift className="w-5 h-5" />,
  dresscode: <Palette className="w-5 h-5" />,
  qrcheckin: <QrCode className="w-5 h-5" />,
};

export default function HomePage() {
  const [simGuest, setSimGuest] = useState('Budi Santoso');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [homeDashTab, setHomeDashTab] = useState<'ringkasan' | 'tamu' | 'split'>('ringkasan');

  const featured = TEMPLATES.slice(0, 6);
  const safeGuestParam = encodeURIComponent(simGuest.trim() || 'Tamu Spesial');

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* HERO */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-16 lg:pt-16 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 nb-sticker bg-butter -rotate-1">
                <Sparkles className="w-3.5 h-3.5" />
                Illustrated Wedding Studio · 2 Paket Transparan
              </div>

              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.06] tracking-tight">
                Undangan nikah digital yang{' '}
                <span className="font-serif-accent italic text-tomato">hangat</span>,{' '}
                playful, dan siap dibagikan.
              </h1>

              <p className="text-base sm:text-lg text-ink/80 leading-relaxed max-w-xl">
                Pilih desain ilustrasi modern, atur profil &amp; orang tua mempelai, bagikan tautan
                personal lewat tombol <span className="font-semibold text-ink">Buka WhatsApp</span>,
                hingga kelola <span className="font-semibold text-ink">Privacy</span>,{' '}
                <span className="font-semibold text-ink">Live Streaming</span>, dan{' '}
                <span className="font-semibold text-ink">Split Undangan</span> dari satu dashboard.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link href="/order" className="nb-btn bg-tomato text-white px-6 py-3 text-base">
                  Buat Undangan — Mulai Rp 50rb
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/katalog" className="nb-btn bg-white text-ink px-5 py-3 text-base">
                  <Eye className="w-4 h-4" />
                  Jelajahi 12 Desain
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-sm font-medium text-ink/75">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-ink bg-mint rounded-full p-0.5 border border-ink" />
                  Masa aktif 6 bulan
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-ink bg-mint rounded-full p-0.5 border border-ink" />
                  Privacy &amp; Live Streaming aktif
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-ink bg-mint rounded-full p-0.5 border border-ink" />
                  Edit kapan saja dari ponsel
                </span>
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <div className="nb-card bg-white p-3 rotate-1 hover:rotate-0 transition-transform">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border-2 border-ink bg-softpaper">
                  <img
                    src={ASSETS.hero}
                    alt="Ilustrasi pasangan pernikahan dan amplop JanjiKertas"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 nb-sticker bg-butter text-ink">
                    Live Preview Tersedia
                  </div>
                  <div className="absolute bottom-3 right-3 nb-card-sm bg-paper px-3 py-2 text-xs">
                    <div className="font-display font-bold">Anisa &amp; Raka</div>
                    <div className="text-ink/70">20 Maret 2027 · Malang</div>
                  </div>
                </div>
              </div>

              <div className="hidden sm:flex items-center gap-2 nb-card-sm bg-mint px-3.5 py-2 absolute -bottom-4 -left-4 -rotate-2">
                <Heart className="w-4 h-4 fill-tomato text-ink" />
                <span className="text-xs font-display font-bold">RSVP &amp; Ucapan real-time</span>
              </div>
            </div>
          </div>
        </section>

        {/* VALUE STRIP */}
        <section className="border-y-2 border-ink bg-butter">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4 font-display font-bold text-sm sm:text-base">
            <span>✦ Silver Rp 50.000 (6 Bulan)</span>
            <span>✦ Gold Rp 80.000 (+ Split Undangan)</span>
            <span>✦ 12+ Template Editorial</span>
            <span>✦ Tanpa Biaya Tersembunyi</span>
          </div>
        </section>

        {/* CARA KERJA */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
          <div className="max-w-2xl mb-10">
            <span className="nb-sticker bg-sky mb-3">Cara Kerja</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl mt-2">
              Tiga langkah santai sampai undangan siap sebar.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                step: '01',
                title: 'Pilih Paket & Desain',
                desc: 'Tentukan Silver (Rp 50rb) atau Gold (Rp 80rb), lalu pilih 1 dari 12 template ilustrasi favorit Anda.',
                bg: 'bg-white',
              },
              {
                step: '02',
                title: 'Isi Detail di Dashboard',
                desc: 'Lengkapi nama mempelai, orang tua, jadwal akad/resepsi, galeri foto, Live Streaming, dan Privacy.',
                bg: 'bg-softpaper',
              },
              {
                step: '03',
                title: 'Bagikan Link Personal',
                desc: 'Tambahkan daftar tamu, atur versi Split (khusus Gold), lalu kirim lewat tombol Buka WhatsApp.',
                bg: 'bg-mint/40',
              },
            ].map((item) => (
              <div key={item.step} className={`nb-card ${item.bg} p-6 space-y-3`}>
                <span className="inline-block font-display font-bold text-xs px-2.5 py-1 border-2 border-ink rounded-md bg-butter">
                  LANGKAH {item.step}
                </span>
                <h3 className="font-display font-bold text-xl">{item.title}</h3>
                <p className="text-sm text-ink/75 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FEATURED TEMPLATES */}
        <section className="bg-softpaper border-y-2 border-ink py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="nb-sticker bg-lilac">Katalog Pilihan</span>
                <h2 className="font-display font-bold text-3xl sm:text-4xl mt-3">
                  Desain orisinal, bukan template pasaran.
                </h2>
              </div>
              <Link href="/katalog" className="nb-btn-sm bg-white px-4 py-2 text-sm shrink-0">
                Lihat Semua 12 Desain
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featured.map((tpl) => (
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
                        <h3 className="font-display font-bold text-lg">{tpl.name}</h3>
                        <span className="text-xs font-semibold px-2 py-0.5 rounded border border-ink bg-softpaper">
                          {tpl.category}
                        </span>
                      </div>
                      <p className="text-sm text-ink/70 mt-1">{tpl.tagline}</p>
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
          </div>
        </section>

        {/* BENTO FITUR & SIMULASI LINK PERSONAL */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 nb-card bg-white p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <span className="nb-sticker bg-mint">Fitur Inti</span>
                <h2 className="font-display font-bold text-2xl sm:text-3xl mt-3">
                  Dibangun untuk kebutuhan acara di Indonesia.
                </h2>
                <p className="text-sm text-ink/75 mt-2">
                  Mulai dari nama orang tua kedua mempelai yang terpisah rapi, jadwal akad &amp;
                  resepsi, hingga salin nomor rekening hadiah digital.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    icon: <ShieldCheck className="w-5 h-5" />,
                    title: 'Privacy Fleksibel',
                    desc: 'Pilih mode Publik, Link-only, atau Kode Akses (verifikasi server di produksi).',
                    bg: 'bg-sky/35',
                  },
                  {
                    icon: <Video className="w-5 h-5" />,
                    title: 'Live Streaming',
                    desc: 'Jadwal siaran & validasi tautan YouTube/Zoom/IG Live langsung di undangan.',
                    bg: 'bg-mint/45',
                  },
                  {
                    icon: <Split className="w-5 h-5" />,
                    title: 'Split Undangan (Gold)',
                    desc: 'Pisahkan sapaan & sesi Akad/Resepsi untuk keluarga inti dan rekan kantor.',
                    bg: 'bg-butter/60',
                  },
                  {
                    icon: <CalendarHeart className="w-5 h-5" />,
                    title: 'Countdown & File .ics',
                    desc: 'Hitung mundur langsung dan tombol simpan pengingat ke kalender tamu.',
                    bg: 'bg-lilac/35',
                  },
                ].map((f) => (
                  <div key={f.title} className={`nb-card-sm ${f.bg} p-4 space-y-1.5`}>
                    <div className="w-9 h-9 rounded-lg border-2 border-ink bg-white flex items-center justify-center">
                      {f.icon}
                    </div>
                    <h3 className="font-display font-bold text-base">{f.title}</h3>
                    <p className="text-xs text-ink/75 leading-relaxed">{f.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 nb-card bg-lilac/35 p-6 sm:p-8 flex flex-col justify-between gap-5">
              <div>
                <span className="nb-sticker bg-white">Simulasi Personal</span>
                <h3 className="font-display font-bold text-2xl mt-3">
                  Coba sapaan tamu langsung
                </h3>
                <p className="text-sm text-ink/80 mt-1.5">
                  Ketik nama tamu untuk melihat bagaimana tautan personal akan menampilkan nama
                  penerima di halaman cover undangan.
                </p>
              </div>

              <div className="space-y-3">
                <label htmlFor="sim-guest" className="block text-xs font-display font-bold uppercase">
                  Nama Tamu Undangan
                </label>
                <input
                  id="sim-guest"
                  type="text"
                  value={simGuest}
                  onChange={(e) => setSimGuest(e.target.value)}
                  placeholder="Contoh: Budi Santoso"
                  className="nb-input"
                />
                <div className="nb-card-sm bg-white p-3.5 text-xs space-y-1.5">
                  <div className="text-ink/60 font-semibold">Contoh Tautan Personal:</div>
                  <div className="font-mono text-[11px] bg-softpaper p-2 rounded border border-ink break-all">
                    /preview/senja-kencana?to={safeGuestParam}
                  </div>
                  <div className="pt-1 text-ink/80">
                    Kepada Yth. <strong className="text-ink">{simGuest.trim() || 'Tamu Spesial'}</strong>
                  </div>
                </div>
              </div>

              <Link
                href={`/preview/senja-kencana?to=${safeGuestParam}`}
                className="nb-btn bg-tomato text-white py-2.5 px-4 text-sm w-full"
              >
                <MessageCircle className="w-4 h-4" />
                Buka Preview dengan Nama Ini
              </Link>
            </div>
          </div>
        </section>

        {/* PRICING (HANYA 2 PAKET: SILVER & GOLD) */}
        <section id="harga" className="bg-softpaper border-y-2 border-ink py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="nb-sticker bg-butter">Harga Transparan</span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl mt-3">
                Cukup dua paket, tanpa bingung.
              </h2>
              <p className="text-sm sm:text-base text-ink/75 mt-2">
                Tidak ada biaya perpanjangan tersembunyi. Kedua paket sudah termasuk masa aktif{' '}
                <strong>6 bulan</strong>, Privacy, dan Live Streaming.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-12">
              {PACKAGES.map((pkg) => (
                <div
                  key={pkg.id}
                  className={`nb-card ${pkg.color} p-6 sm:p-8 flex flex-col justify-between gap-6`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display font-bold text-2xl">Paket {pkg.name}</h3>
                      <span
                        className={`nb-sticker ${
                          pkg.id === 'gold' ? 'bg-tomato text-white' : 'bg-mint text-ink'
                        }`}
                      >
                        {pkg.badge}
                      </span>
                    </div>
                    <p className="text-sm text-ink/80 mt-2">{pkg.tagline}</p>

                    <div className="mt-5 pb-5 border-b-2 border-ink/15">
                      <span className="font-display font-bold text-4xl">
                        {formatIDR(pkg.price)}
                      </span>
                      <span className="text-sm font-semibold text-ink/65"> / 6 bulan</span>
                    </div>

                    <ul className="mt-5 space-y-2.5 text-sm">
                      {pkg.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5">
                          <span className="mt-0.5 w-5 h-5 rounded-full bg-white border-2 border-ink flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3" />
                          </span>
                          <span className="font-medium">{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={`/order?package=${pkg.id}`}
                    className={`nb-btn py-3 text-sm w-full ${
                      pkg.id === 'gold' ? 'bg-tomato text-white' : 'bg-white text-ink'
                    }`}
                  >
                    Pilih Paket {pkg.name}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              ))}
            </div>

            {/* Tabel Perbandingan */}
            <div className="max-w-4xl mx-auto nb-card bg-white overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse min-w-[540px]">
                  <thead>
                    <tr className="border-b-2 border-ink bg-paper">
                      <th className="text-left p-4 font-display font-bold">Fitur</th>
                      <th className="text-center p-4 font-display font-bold w-40">
                        Silver (Rp 50rb)
                      </th>
                      <th className="text-center p-4 font-display font-bold w-40 bg-butter/50">
                        Gold (Rp 80rb)
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {COMPARISON_ROWS.map((row, idx) => {
                      const prevGroup = idx > 0 ? COMPARISON_ROWS[idx - 1].group : null;
                      const showGroup = row.group !== prevGroup;
                      return (
                        <React.Fragment key={row.label}>
                          {showGroup && (
                            <tr className="bg-softpaper/70 border-b border-ink/20">
                              <td
                                colSpan={3}
                                className="px-4 py-2 text-xs font-display font-bold uppercase tracking-wider text-ink/70"
                              >
                                {row.group}
                              </td>
                            </tr>
                          )}
                          <tr className="border-b border-ink/10 last:border-b-0">
                            <td className="px-4 py-3 font-medium">{row.label}</td>
                            <td className="px-4 py-3 text-center">
                              {row.silver === true ? (
                                <span className="inline-flex w-6 h-6 items-center justify-center rounded-full bg-mint border border-ink">
                                  <Check className="w-3.5 h-3.5" />
                                </span>
                              ) : row.silver === '—' ? (
                                <Minus className="w-4 h-4 mx-auto text-ink/40" />
                              ) : (
                                <span
                                  className={`text-xs font-semibold px-2 py-0.5 rounded border border-ink/30 ${
                                    row.silver === 'Coming Soon'
                                      ? 'bg-softpaper text-ink/60'
                                      : 'bg-paper text-ink'
                                  }`}
                                >
                                  {row.silver}
                                </span>
                              )}
                            </td>
                            <td className="px-4 py-3 text-center bg-butter/20">
                              {row.gold === true ? (
                                <span className="inline-flex w-6 h-6 items-center justify-center rounded-full bg-mint border border-ink">
                                  <Check className="w-3.5 h-3.5" />
                                </span>
                              ) : (
                                <span
                                  className={`text-xs font-semibold px-2 py-0.5 rounded border border-ink/30 ${
                                    row.gold === 'Coming Soon'
                                      ? 'bg-softpaper text-ink/60'
                                      : 'bg-paper text-ink'
                                  }`}
                                >
                                  {row.gold}
                                </span>
                              )}
                            </td>
                          </tr>
                        </React.Fragment>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* ADD-ONS SHOWCASE */}
        <section id="addon" className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
          <div className="max-w-2xl mb-10">
            <span className="nb-sticker bg-sky">Fitur &amp; Add-on</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl mt-3">
              Status transparan: mana yang aktif &amp; segera hadir.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {ADDONS.map((addon) => (
              <div
                key={addon.id}
                className={`nb-card p-5 flex flex-col justify-between gap-4 ${
                  addon.comingSoon ? 'bg-softpaper/80 opacity-90' : 'bg-white'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`w-10 h-10 rounded-lg border-2 border-ink flex items-center justify-center ${addon.color}`}
                    >
                      {ADDON_ICONS[addon.id]}
                    </div>
                    {addon.comingSoon ? (
                      <span className="nb-sticker bg-white text-ink/70">Coming Soon</span>
                    ) : (
                      <span className="nb-sticker bg-mint text-ink">
                        Tersedia · {addon.includedIn}
                      </span>
                    )}
                  </div>
                  <h3 className="font-display font-bold text-lg">{addon.name}</h3>
                  <p className="text-sm text-ink/75 leading-relaxed">{addon.desc}</p>
                </div>
                {!addon.comingSoon && (
                  <Link
                    href="/dashboard"
                    className="text-xs font-display font-bold text-tomato hover:underline inline-flex items-center gap-1"
                  >
                    Kelola di Dashboard
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* PREVIEW DASHBOARD DEMO */}
        <section className="bg-ink text-paper border-y-2 border-ink py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-5">
              <span className="nb-sticker bg-butter text-ink">Customer Workspace</span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
                Satu meja kerja rapi untuk semua urusan tamu.
              </h2>
              <p className="text-sm text-paper/80 leading-relaxed">
                Pantau RSVP, edit cerita &amp; galeri, atur mode Privacy, dan kelola versi Split
                Undangan tanpa perlu kontak admin berulang kali.
              </p>
              <Link href="/dashboard" className="nb-btn bg-tomato text-white px-5 py-2.5 text-sm">
                <LayoutDashboard className="w-4 h-4" />
                Coba Dashboard Demo
              </Link>
            </div>

            <div className="lg:col-span-7 nb-card bg-paper text-ink p-5">
              <div className="flex flex-wrap gap-2 mb-4 pb-3 border-b-2 border-ink">
                {[
                  { id: 'ringkasan', label: 'Ringkasan KPI' },
                  { id: 'tamu', label: 'Daftar Tamu' },
                  { id: 'split', label: 'Split Undangan' },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setHomeDashTab(t.id as 'ringkasan' | 'tamu' | 'split')}
                    className={`nb-btn-sm px-3 py-1.5 text-xs ${
                      homeDashTab === t.id ? 'bg-butter' : 'bg-white'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {homeDashTab === 'ringkasan' && (
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: 'Total Tamu', value: '5', bg: 'bg-sky/40' },
                    { label: 'Hadir', value: '2', bg: 'bg-mint/60' },
                    { label: 'Total Ucapan', value: '3', bg: 'bg-butter/60' },
                  ].map((k) => (
                    <div key={k.label} className={`nb-card-sm ${k.bg} p-4`}>
                      <div className="text-xs font-semibold text-ink/70">{k.label}</div>
                      <div className="font-display font-bold text-3xl mt-1">{k.value}</div>
                    </div>
                  ))}
                </div>
              )}

              {homeDashTab === 'tamu' && (
                <div className="space-y-2 text-xs">
                  {['Budi Santoso · Hadir (2)', 'Nadia Putri · Hadir (2)', 'Dimas Saputra · Ragu (1)'].map(
                    (row) => (
                      <div
                        key={row}
                        className="nb-card-sm bg-white px-3.5 py-2.5 flex items-center justify-between"
                      >
                        <span className="font-semibold inline-flex items-center gap-2">
                          <Users className="w-3.5 h-3.5" />
                          {row}
                        </span>
                        <span className="px-2 py-0.5 bg-mint border border-ink rounded font-bold">
                          Buka WhatsApp
                        </span>
                      </div>
                    )
                  )}
                </div>
              )}

              {homeDashTab === 'split' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="nb-card-sm bg-white p-3.5 space-y-1">
                    <div className="font-display font-bold">Keluarga Inti (akad_first)</div>
                    <p className="text-ink/70">Mohon hadir 30 menit sebelum akad untuk foto keluarga.</p>
                  </div>
                  <div className="nb-card-sm bg-butter/40 p-3.5 space-y-1">
                    <div className="font-display font-bold">Rekan Kantor (resepsi_only)</div>
                    <p className="text-ink/70">Silakan langsung menuju Pendopo mulai 11.00 WIB.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* FAQ ACCORDION */}
        <section id="faq" className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
          <div className="text-center mb-10">
            <span className="nb-sticker bg-lilac">Tanya Jawab</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl mt-3">
              Pertanyaan yang sering ditanyakan
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="nb-card-sm bg-white overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left font-display font-bold text-base hover:bg-paper/60"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 pt-1 text-sm text-ink/80 leading-relaxed border-t-2 border-ink/10">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* CTA BOTTOM */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
          <div className="nb-card bg-tomato text-white p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-xl space-y-2">
              <h2 className="font-display font-bold text-3xl sm:text-4xl">
                Siap merancang undangan impian Anda?
              </h2>
              <p className="text-sm sm:text-base text-white/90">
                Coba langsung alur pemesanan DEMO dengan kode promo{' '}
                <strong className="underline">NIKAHHEMAT</strong> untuk potongan Rp 10.000.
              </p>
            </div>
            <Link href="/order" className="nb-btn bg-butter text-ink px-6 py-3.5 text-base shrink-0">
              Mulai Buat Undangan
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
