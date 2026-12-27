'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { LogIn, MailOpen } from 'lucide-react';
import { useAppState } from '@/lib/store';

export default function LoginPage() {
  const router = useRouter();
  const { updateState, toast } = useAppState();
  const [email, setEmail] = useState('anisa@example.com');
  const [password, setPassword] = useState('••••••••');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      toast('Masukkan email terlebih dahulu', 'error');
      return;
    }
    updateState((prev) => ({
      ...prev,
      loggedInUser: { name: 'Anisa Larasati', email: email.trim() },
    }));
    toast('Masuk ke Dashboard (Mode DEMO)', 'success');
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-lg border-2 border-ink bg-tomato text-white flex items-center justify-center shadow-[3px_3px_0_#20201E]">
              <MailOpen className="w-5 h-5" />
            </div>
            <span className="font-display font-bold text-2xl">JanjiKertas</span>
          </Link>
          <p className="text-sm text-ink/70">Masuk ke Customer Workspace Anda.</p>
        </div>

        <form onSubmit={handleSubmit} className="nb-card bg-white p-6 sm:p-8 space-y-4">
          <div className="nb-card-sm bg-butter/60 p-3 text-xs font-medium">
            <strong>Mode DEMO:</strong> Halaman ini siap disambungkan ke{' '}
            <strong>Supabase Auth</strong>. Klik Masuk untuk mencoba Dashboard.
          </div>

          <div className="space-y-1.5">
            <label htmlFor="login-email" className="text-xs font-display font-bold uppercase">
              Email
            </label>
            <input
              id="login-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="nb-input"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label htmlFor="login-password" className="text-xs font-display font-bold uppercase">
                Kata Sandi
              </label>
              <Link href="/forgot" className="text-xs font-semibold text-tomato hover:underline">
                Lupa sandi?
              </Link>
            </div>
            <input
              id="login-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="nb-input"
            />
          </div>

          <button type="submit" className="nb-btn bg-tomato text-white py-3 w-full text-sm">
            <LogIn className="w-4 h-4" />
            Masuk ke Dashboard
          </button>

          <p className="text-center text-xs text-ink/70 pt-2">
            Belum punya undangan?{' '}
            <Link href="/order" className="font-bold text-tomato hover:underline">
              Buat Sekarang
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
