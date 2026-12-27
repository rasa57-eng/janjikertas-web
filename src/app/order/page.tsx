'use client';

import React, { Suspense, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowLeft, ArrowRight, Check, ShieldCheck, Tag } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { PACKAGES, PROMO_CODES, TEMPLATES, formatIDR } from '@/lib/data';
import { useAppState } from '@/lib/store';
import type { PackageId } from '@/lib/types';

function OrderContent() {
  const searchParams = useSearchParams();
  const { updateState, toast } = useAppState();

  const initialPkg = (searchParams.get('package') === 'silver' ? 'silver' : 'gold') as PackageId;
  const initialTpl =
    TEMPLATES.find((t) => t.id === searchParams.get('template'))?.id ?? TEMPLATES[0].id;

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [packageId, setPackageId] = useState<PackageId>(initialPkg);
  const [templateId, setTemplateId] = useState(initialTpl);
  const [tplSearch, setTplSearch] = useState('');
  const [customer, setCustomer] = useState({
    name: '',
    email: '',
    phone: '',
    promo: '',
  });
  const [paymentMethod, setPaymentMethod] = useState<'qris' | 'va_bca' | 'ewallet'>('qris');
  const [submitting, setSubmitting] = useState(false);
  const [doneOrder, setDoneOrder] = useState<string | null>(null);

  const pkg = PACKAGES.find((p) => p.id === packageId) ?? PACKAGES[1];
  const tpl = TEMPLATES.find((t) => t.id === templateId) ?? TEMPLATES[0];

  const promoInfo = PROMO_CODES[customer.promo.trim().toUpperCase()] ?? null;
  const discount = promoInfo ? promoInfo.discount : 0;
  const total = Math.max(0, pkg.price - discount);

  const filteredTemplates = useMemo(() => {
    const q = tplSearch.trim().toLowerCase();
    if (!q) return TEMPLATES;
    return TEMPLATES.filter((t) => `${t.name} ${t.code} ${t.category}`.toLowerCase().includes(q));
  }, [tplSearch]);

  const handleConfirm = async () => {
    if (!customer.name.trim() || !customer.email.trim() || !customer.phone.trim()) {
      toast('Mohon lengkapi nama, email, dan nomor WhatsApp.', 'error');
      setStep(2);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          packageId,
          templateId,
          customerName: customer.name.trim(),
          customerEmail: customer.email.trim(),
          customerPhone: customer.phone.trim(),
          paymentMethod,
          promoCode: customer.promo.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.order) {
        toast(data.error || 'Gagal memproses pesanan.', 'error');
        return;
      }

      updateState((prev) => ({
        ...prev,
        activePackageId: packageId,
        activeTemplateSlug: tpl.slug,
        orders: [data.order, ...prev.orders],
        loggedInUser: { name: customer.name.trim(), email: customer.email.trim() },
      }));
      setDoneOrder(data.order.orderNumber);
      toast('Pesanan DEMO berhasil dibuat!', 'success');
    } catch {
      toast('Terjadi kesalahan jaringan.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <span className="nb-sticker bg-butter">Checkout DEMO · 3 Tahap</span>
        <h1 className="font-display font-bold text-3xl sm:text-4xl mt-3">
          Pesan Undangan JanjiKertas
        </h1>
      </div>

      {doneOrder ? (
        <div className="nb-card bg-mint/45 p-8 text-center space-y-4">
          <div className="w-14 h-14 mx-auto rounded-full border-2 border-ink bg-white flex items-center justify-center">
            <Check className="w-8 h-8" />
          </div>
          <h2 className="font-display font-bold text-2xl">Pesanan DEMO Berhasil!</h2>
          <p className="text-sm text-ink/80">
            Nomor Pesanan: <strong className="font-mono">{doneOrder}</strong>
          </p>
          <p className="text-sm text-ink/75 max-w-md mx-auto">
            Paket <strong>{pkg.name}</strong> dengan desain <strong>{tpl.name}</strong> sudah aktif
            di Customer Workspace DEMO Anda. Nominal akhir diverifikasi oleh API server{' '}
            <code>/api/orders</code>.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link href="/dashboard" className="nb-btn bg-tomato text-white px-6 py-3 text-sm">
              Buka Dashboard
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href={`/preview/${tpl.slug}`} className="nb-btn bg-white px-5 py-3 text-sm">
              Lihat Preview
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 space-y-6">
            {/* Stepper */}
            <div className="grid grid-cols-3 gap-2">
              {[
                { num: 1, label: 'Paket & Desain' },
                { num: 2, label: 'Data Pemesan' },
                { num: 3, label: 'Pembayaran' },
              ].map((s) => (
                <button
                  key={s.num}
                  type="button"
                  onClick={() => setStep(s.num as 1 | 2 | 3)}
                  className={`nb-btn-sm py-2.5 px-3 text-xs ${
                    step === s.num ? 'bg-butter' : step > s.num ? 'bg-mint' : 'bg-white'
                  }`}
                >
                  <span className="font-bold">{s.num}.</span> {s.label}
                </button>
              ))}
            </div>

            {step === 1 && (
              <div className="nb-card bg-white p-6 space-y-6">
                <div>
                  <h2 className="font-display font-bold text-xl mb-3">1. Pilih Paket (Hanya 2)</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {PACKAGES.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setPackageId(p.id)}
                        className={`text-left nb-card-sm p-4 transition-colors ${
                          packageId === p.id ? 'bg-butter' : 'bg-paper hover:bg-softpaper'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-display font-bold text-lg">{p.name}</span>
                          <span className="font-display font-bold text-sm">{formatIDR(p.price)}</span>
                        </div>
                        <p className="text-xs text-ink/75 mt-1">{p.tagline}</p>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                    <h2 className="font-display font-bold text-xl">2. Pilih Desain Katalog</h2>
                    <input
                      type="search"
                      value={tplSearch}
                      onChange={(e) => setTplSearch(e.target.value)}
                      placeholder="Cari desain..."
                      className="nb-input sm:w-52 py-1.5 text-xs"
                    />
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-72 overflow-y-auto pr-1">
                    {filteredTemplates.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setTemplateId(t.id)}
                        className={`nb-card-sm p-2 text-left transition-colors ${
                          templateId === t.id ? 'bg-mint' : 'bg-white'
                        }`}
                      >
                        <img
                          src={t.image}
                          alt={t.name}
                          className="w-full aspect-[4/3] object-cover rounded border border-ink mb-2"
                        />
                        <div className="font-display font-bold text-xs truncate">{t.name}</div>
                        <div className="text-[10px] text-ink/60">{t.code}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="nb-btn bg-tomato text-white px-5 py-2.5 text-sm"
                  >
                    Lanjut Data Pemesan
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="nb-card bg-white p-6 space-y-4">
                <h2 className="font-display font-bold text-xl">Data Pemesan</h2>
                <div className="space-y-1.5">
                  <label htmlFor="ord-name" className="text-xs font-display font-bold uppercase">
                    Nama Lengkap
                  </label>
                  <input
                    id="ord-name"
                    type="text"
                    required
                    value={customer.name}
                    onChange={(e) => setCustomer((c) => ({ ...c, name: e.target.value }))}
                    placeholder="Contoh: Anisa Larasati"
                    className="nb-input"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="ord-email" className="text-xs font-display font-bold uppercase">
                      Email
                    </label>
                    <input
                      id="ord-email"
                      type="email"
                      required
                      value={customer.email}
                      onChange={(e) => setCustomer((c) => ({ ...c, email: e.target.value }))}
                      placeholder="anisa@email.com"
                      className="nb-input"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="ord-phone" className="text-xs font-display font-bold uppercase">
                      No. WhatsApp
                    </label>
                    <input
                      id="ord-phone"
                      type="tel"
                      required
                      value={customer.phone}
                      onChange={(e) => setCustomer((c) => ({ ...c, phone: e.target.value }))}
                      placeholder="081234567890"
                      className="nb-input"
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="ord-promo" className="text-xs font-display font-bold uppercase">
                    Kode Promo (opsional — coba: NIKAHHEMAT)
                  </label>
                  <input
                    id="ord-promo"
                    type="text"
                    value={customer.promo}
                    onChange={(e) => setCustomer((c) => ({ ...c, promo: e.target.value }))}
                    placeholder="NIKAHHEMAT"
                    className="nb-input uppercase font-display"
                  />
                  {promoInfo && (
                    <p className="text-xs font-bold text-ink inline-flex items-center gap-1 bg-mint px-2 py-1 rounded border border-ink mt-1">
                      <Tag className="w-3 h-3" />
                      {promoInfo.label}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="nb-btn-sm bg-white px-4 py-2 text-xs"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Kembali
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (!customer.name.trim() || !customer.email.trim() || !customer.phone.trim()) {
                        toast('Mohon lengkapi seluruh data pemesan.', 'error');
                        return;
                      }
                      setStep(3);
                    }}
                    className="nb-btn bg-tomato text-white px-5 py-2.5 text-sm"
                  >
                    Lanjut Pembayaran
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="nb-card bg-white p-6 space-y-5">
                <h2 className="font-display font-bold text-xl">Metode Pembayaran (DEMO)</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { id: 'qris', label: 'QRIS Instan' },
                    { id: 'va_bca', label: 'Virtual Account BCA' },
                    { id: 'ewallet', label: 'GoPay / OVO / ShopeePay' },
                  ].map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setPaymentMethod(m.id as 'qris' | 'va_bca' | 'ewallet')}
                      className={`nb-card-sm p-3 text-xs font-display font-bold ${
                        paymentMethod === m.id ? 'bg-butter' : 'bg-paper'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>

                <div className="nb-card-sm bg-sky/30 p-3.5 text-xs flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>
                    Harga dihitung ulang di server (<code>/api/orders</code>). Webhook produksi
                    tersedia di <code>/api/webhooks/midtrans</code> dengan verifikasi SHA-512.
                  </span>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="nb-btn-sm bg-white px-4 py-2 text-xs"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Kembali
                  </button>
                  <button
                    type="button"
                    disabled={submitting}
                    onClick={handleConfirm}
                    className="nb-btn bg-tomato text-white px-6 py-3 text-sm"
                  >
                    {submitting ? 'Memproses...' : `Konfirmasi Pesanan (${formatIDR(total)})`}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Summary Sidebar */}
          <aside className="lg:col-span-4 nb-card bg-white p-5 space-y-4">
            <h2 className="font-display font-bold text-lg pb-2 border-b-2 border-ink">
              Ringkasan Pesanan
            </h2>
            <div className="flex items-center gap-3">
              <img
                src={tpl.image}
                alt={tpl.name}
                className="w-16 h-12 object-cover rounded border-2 border-ink"
              />
              <div className="text-xs">
                <div className="font-display font-bold text-sm">{tpl.name}</div>
                <div className="text-ink/70">{tpl.code} · {tpl.category}</div>
              </div>
            </div>
            <div className="space-y-2 text-xs pt-2 border-t-2 border-ink/10">
              <div className="flex justify-between">
                <span>Paket {pkg.name} (6 bulan)</span>
                <span className="font-semibold">{formatIDR(pkg.price)}</span>
              </div>
              <div className="flex justify-between text-ink/70">
                <span>Fitur termasuk</span>
                <span className="font-semibold">
                  {pkg.id === 'gold' ? 'Privacy, Live, Split' : 'Privacy, Live'}
                </span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-tomato font-bold">
                  <span>Diskon NIKAHHEMAT</span>
                  <span>-{formatIDR(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-base font-display font-bold pt-2 border-t-2 border-ink">
                <span>Total</span>
                <span>{formatIDR(total)}</span>
              </div>
            </div>
          </aside>
        </div>
      )}
    </main>
  );
}

export default function OrderPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <Suspense fallback={<div className="flex-1 flex items-center justify-center font-display font-bold">Memuat checkout...</div>}>
        <OrderContent />
      </Suspense>
      <Footer />
    </div>
  );
}
