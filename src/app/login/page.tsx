'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { LogIn, MailOpen, UserPlus } from 'lucide-react';
import { useAppState } from '@/lib/store';
import { createClient, isSupabaseConfigured } from '@/lib/supabase/client';

export default function LoginPage() {
  const router = useRouter();
  const { updateState, toast } = useAppState();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const supabaseReady = isSupabaseConfigured();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      toast('Masukkan email dan kata sandi terlebih dahulu.', 'error');
      return;
    }

    if (!supabaseReady) {
      updateState((prev) => ({
        ...prev,
        loggedInUser: {
          name: name.trim() || email.trim().split('@')[0],
          email: email.trim(),
        },
      }));
      toast('Masuk ke Dashboard (Mode DEMO).', 'success');
      router.push('/dashboard');
      return;
    }

    setLoading(true);
    try {
      const supabase = createClient();
      if (mode === 'register') {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: { full_name: name.trim() || email.trim().split('@')[0] },
          },
        });
        if (error) throw error;
        if (data.user) {
          updateState((prev) => ({
            ...prev,
            loggedInUser: {
              name: name.trim() || email.trim().split('@')[0],
              email: email.trim(),
            },
          }));
          toast(
            data.session
              ? 'Akun berhasil dibuat! Mengalihkan ke Dashboard...'
              : 'Akun dibuat! Cek email untuk konfirmasi sebelum masuk.',
            'success'
          );
          if (data.session) router.push('/dashboard');
        }
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (error) throw error;
        const displayName =
          (data.user?.user_metadata?.full_name as string | undefined) ||
          email.trim().split('@')[0];
        updateState((prev) => ({
          ...prev,
          loggedInUser: { name: displayName, email: email.trim() },
        }));
        toast('Berhasil masuk!', 'success');
        router.push('/dashboard');
      }
    } catch (err) {
      toast(err instanceof Error ? err.message : 'Autentikasi gagal.', 'error');
    } finally {
      setLoading(false);
    }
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
          <p className="text-sm text-ink/70">
            {mode === 'login'
              ? 'Masuk ke Customer Workspace Anda.'
              : 'Buat akun JanjiKertas baru.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="nb-card bg-white p-6 sm:p-8 space-y-4">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setMode('login')}
              className={`nb-btn-sm py-2 text-xs ${
                mode === 'login' ? 'bg-butter' : 'bg-paper'
              }`}
            >
              Masuk
            </button>
            <button
              type="button"
              onClick={() => setMode('register')}
              className={`nb-btn-sm py-2 text-xs ${
                mode === 'register' ? 'bg-butter' : 'bg-paper'
              }`}
            >
              Daftar Akun
            </button>
          </div>

          <div
            className={`nb-card-sm p-3 text-xs font-medium ${
              supabaseReady ? 'bg-mint/45' : 'bg-butter/60'
            }`}
          >
            {supabaseReady ? (
              <span>
                <strong>Supabase Auth Aktif:</strong> Login &amp; pendaftaran terhubung langsung ke
                database <code>janjikertas</code>.
              </span>
            ) : (
              <span>
                <strong>Mode DEMO:</strong> Variabel environment Supabase belum diset di lokal.
              </span>
            )}
          </div>

          {mode === 'register' && (
            <div className="space-y-1.5">
              <label htmlFor="auth-name" className="text-xs font-display font-bold uppercase">
                Nama Lengkap
              </label>
              <input
                id="auth-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Contoh: Anisa Larasati"
                className="nb-input"
              />
            </div>
          )}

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
              placeholder="nama@email.com"
              className="nb-input"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label htmlFor="login-password" className="text-xs font-display font-bold uppercase">
                Kata Sandi
              </label>
              {mode === 'login' && (
                <Link href="/forgot" className="text-xs font-semibold text-tomato hover:underline">
                  Lupa sandi?
                </Link>
              )}
            </div>
            <input
              id="login-password"
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimal 6 karakter"
              className="nb-input"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="nb-btn bg-tomato text-white py-3 w-full text-sm"
          >
            {mode === 'login' ? <LogIn className="w-4 h-4" /> : <UserPlus className="w-4 h-4" />}
            {loading
              ? 'Memproses...'
              : mode === 'login'
                ? 'Masuk ke Dashboard'
                : 'Buat Akun Sekarang'}
          </button>

          <p className="text-center text-xs text-ink/70 pt-2">
            Ingin langsung coba tanpa akun?{' '}
            <Link href="/dashboard" className="font-bold text-tomato hover:underline">
              Buka Demo Dashboard
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
