'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Mail } from 'lucide-react';
import { useAppState } from '@/lib/store';

export default function ForgotPasswordPage() {
  const { toast } = useAppState();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    toast('Tautan reset kata sandi disimulasikan terkirim (DEMO).', 'success');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-5">
        <div className="nb-card bg-white p-6 sm:p-8 space-y-4">
          <h1 className="font-display font-bold text-2xl">Reset Kata Sandi</h1>
          <p className="text-sm text-ink/75">
            Masukkan email akun Anda. Pada produksi, Supabase Auth akan mengirimkan tautan reset.
          </p>

          {sent ? (
            <div className="nb-card-sm bg-mint/60 p-4 text-sm space-y-2">
              <p className="font-bold">Permintaan reset terkirim (DEMO)</p>
              <p className="text-xs text-ink/80">
                Silakan periksa kotak masuk <strong>{email}</strong> untuk melanjutkan.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label htmlFor="forgot-email" className="text-xs font-display font-bold uppercase">
                  Email Terdaftar
                </label>
                <input
                  id="forgot-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@email.com"
                  className="nb-input"
                />
              </div>
              <button type="submit" className="nb-btn bg-butter text-ink py-2.5 w-full text-sm">
                <Mail className="w-4 h-4" />
                Kirim Tautan Reset
              </button>
            </form>
          )}

          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-ink/70 hover:text-tomato pt-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Kembali ke Halaman Masuk
          </Link>
        </div>
      </div>
    </div>
  );
}
