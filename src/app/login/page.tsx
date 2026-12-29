'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  LogIn,
  MailCheck,
  MailOpen,
  RefreshCw,
  UserPlus,
} from 'lucide-react';
import { useAppState } from '@/lib/store';
import { createClient, isSupabaseConfigured } from '@/lib/supabase/client';

function mapAuthError(raw: string): string {
  const msg = raw.toLowerCase();
  if (msg.includes('invalid login credentials')) {
    return 'Email atau kata sandi salah. Silakan periksa kembali.';
  }
  if (msg.includes('email not confirmed')) {
    return 'Email Anda belum dikonfirmasi. Cek kotak masuk atau kirim ulang tautan konfirmasi.';
  }
  if (msg.includes('user already registered') || msg.includes('already been registered')) {
    return 'Email ini sudah terdaftar. Silakan gunakan tab Masuk.';
  }
  if (msg.includes('password should be at least')) {
    return 'Kata sandi minimal 6 karakter.';
  }
  if (msg.includes('rate limit')) {
    return 'Terlalu banyak percobaan. Tunggu sebentar lalu coba lagi.';
  }
  return raw;
}

export default function LoginPage() {
  const router = useRouter();
  const { updateState, toast } = useAppState();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [pendingConfirmEmail, setPendingConfirmEmail] = useState<string | null>(null);

  const supabaseReady = isSupabaseConfigured();

  const switchMode = (next: 'login' | 'register') => {
    setMode(next);
    setFormError(null);
    setPendingConfirmEmail(null);
  };

  const handleResendConfirmation = async () => {
    if (!pendingConfirmEmail || !supabaseReady) return;
    setResending(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.resend({
        type: 'signup',
        email: pendingConfirmEmail,
      });
      if (error) throw error;
      toast('Email konfirmasi dikirim ulang. Silakan cek kotak masuk/spam.', 'success');
    } catch (err) {
      toast(
        err instanceof Error ? mapAuthError(err.message) : 'Gagal mengirim ulang email.',
        'error'
      );
    } finally {
      setResending(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      setFormError('Masukkan email dan kata sandi terlebih dahulu.');
      return;
    }

    if (mode === 'register') {
      if (name.trim().length < 2) {
        setFormError('Nama lengkap minimal 2 karakter.');
        return;
      }
      if (password.length < 6) {
        setFormError('Kata sandi minimal 6 karakter.');
        return;
      }
      if (password !== confirmPassword) {
        setFormError('Konfirmasi kata sandi tidak cocok.');
        return;
      }
    }

    if (!supabaseReady) {
      updateState((prev) => ({
        ...prev,
        loggedInUser: {
          name: name.trim() || trimmedEmail.split('@')[0],
          email: trimmedEmail,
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
        const emailRedirectTo =
          typeof window !== 'undefined' ? `${window.location.origin}/login` : undefined;

        const { data, error } = await supabase.auth.signUp({
          email: trimmedEmail,
          password,
          options: {
            emailRedirectTo,
            data: { full_name: name.trim() },
          },
        });
        if (error) throw error;

        if (data.session) {
          updateState((prev) => ({
            ...prev,
            loggedInUser: { name: name.trim(), email: trimmedEmail },
          }));
          toast('Akun berhasil dibuat! Mengalihkan ke Dashboard...', 'success');
          router.push('/dashboard');
        } else {
          setPendingConfirmEmail(trimmedEmail);
          toast('Pendaftaran berhasil! Cek email Anda untuk konfirmasi.', 'success');
        }
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: trimmedEmail,
          password,
        });
        if (error) throw error;
        const displayName =
          (data.user?.user_metadata?.full_name as string | undefined) ||
          trimmedEmail.split('@')[0];
        updateState((prev) => ({
          ...prev,
          loggedInUser: { name: displayName, email: trimmedEmail },
        }));
        toast('Berhasil masuk!', 'success');
        router.push('/dashboard');
      }
    } catch (err) {
      const message = err instanceof Error ? mapAuthError(err.message) : 'Autentikasi gagal.';
      setFormError(message);
      toast(message, 'error');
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
              : 'Buat akun JanjiKertas untuk mulai merancang undangan.'}
          </p>
        </div>

        {pendingConfirmEmail ? (
          <div className="nb-card bg-white p-6 sm:p-8 text-center space-y-4">
            <div className="w-14 h-14 mx-auto rounded-full border-2 border-ink bg-mint flex items-center justify-center">
              <MailCheck className="w-7 h-7" />
            </div>
            <h1 className="font-display font-bold text-2xl">Cek Email Anda</h1>
            <p className="text-sm text-ink/80 leading-relaxed">
              Kami sudah mengirim tautan konfirmasi ke{' '}
              <strong className="text-ink">{pendingConfirmEmail}</strong>. Klik tautan tersebut
              untuk mengaktifkan akun, lalu kembali masuk.
            </p>
            <div className="nb-card-sm bg-butter/50 p-3 text-xs text-ink/80 text-left flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <span>Tidak menemukan email? Periksa folder Spam atau Promosi.</span>
            </div>
            <div className="space-y-2 pt-2">
              <button
                type="button"
                disabled={resending}
                onClick={handleResendConfirmation}
                className="nb-btn-sm bg-paper py-2.5 px-4 w-full text-xs"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${resending ? 'animate-spin' : ''}`} />
                {resending ? 'Mengirim ulang...' : 'Kirim Ulang Email Konfirmasi'}
              </button>
              <button
                type="button"
                onClick={() => switchMode('login')}
                className="nb-btn bg-tomato text-white py-2.5 px-4 w-full text-sm"
              >
                Kembali ke Halaman Masuk
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="nb-card bg-white p-6 sm:p-8 space-y-4">
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => switchMode('login')}
                className={`nb-btn-sm py-2 text-xs ${
                  mode === 'login' ? 'bg-butter' : 'bg-paper'
                }`}
              >
                Masuk
              </button>
              <button
                type="button"
                onClick={() => switchMode('register')}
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
                  <strong>Supabase Auth Aktif:</strong> Data akun tersimpan aman di database{' '}
                  <code>janjikertas</code>.
                </span>
              ) : (
                <span>
                  <strong>Mode DEMO:</strong> Variabel environment Supabase belum diset di lokal.
                </span>
              )}
            </div>

            {formError && (
              <div
                role="alert"
                className="nb-card-sm bg-tomato/15 border-tomato p-3 text-xs font-semibold text-ink flex items-start gap-2"
              >
                <AlertCircle className="w-4 h-4 text-tomato shrink-0 mt-0.5" />
                <span>{formError}</span>
              </div>
            )}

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
                autoComplete="email"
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
              <div className="relative">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={6}
                  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimal 6 karakter"
                  className="nb-input pr-11"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-ink/60 hover:text-ink"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {mode === 'register' && (
              <div className="space-y-1.5">
                <label
                  htmlFor="confirm-password"
                  className="text-xs font-display font-bold uppercase"
                >
                  Konfirmasi Kata Sandi
                </label>
                <input
                  id="confirm-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={6}
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Ulangi kata sandi"
                  className="nb-input"
                />
              </div>
            )}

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
        )}
      </div>
    </div>
  );
}
