'use client';

import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useParams, useSearchParams } from 'next/navigation';
import {
  ArrowLeft,
  CalendarPlus,
  Check,
  Copy,
  Heart,
  Lock,
  MailOpen,
  MapPin,
  Send,
  ShieldAlert,
  Video,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { DEFAULT_STATE, TEMPLATES, formatDateID, sanitizeHttpUrl } from '@/lib/data';
import { useAppState } from '@/lib/store';
import { Modal } from '@/components/Modal';

function PreviewContent() {
  const params = useParams<{ slug: string }>();
  const searchParams = useSearchParams();
  const { state: userState, updateState, toast } = useAppState();

  const isUserMode = searchParams.get('mode') === 'user';
  const state = isUserMode ? userState : DEFAULT_STATE;

  const template =
    TEMPLATES.find((t) => t.slug === params.slug) ?? TEMPLATES[0];

  const guestName = searchParams.get('to')?.trim() || 'Budi Santoso';
  const variantParam = searchParams.get('v') || 'var-main';

  const [selectedVariantId, setSelectedVariantId] = useState(variantParam);
  const [opened, setOpened] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);
  const [copiedBank, setCopiedBank] = useState(false);

  // Privacy Passcode Gate (Demo simulation; production uses server API + HttpOnly cookie)
  const [gateInput, setGateInput] = useState('');
  const [gateUnlocked, setGateUnlocked] = useState(false);
  const [gateError, setGateError] = useState('');
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [lockUntil, setLockUntil] = useState(0);
  const [lockRemaining, setLockRemaining] = useState(0);

  // RSVP form
  const [rsvpName, setRsvpName] = useState(guestName);
  const [rsvpStatus, setRsvpStatus] = useState<'Hadir' | 'Ragu' | 'Tidak Hadir'>('Hadir');
  const [rsvpCount, setRsvpCount] = useState(1);
  const [rsvpMessage, setRsvpMessage] = useState('');

  // Countdown
  const [countdown, setCountdown] = useState({ d: 0, h: 0, m: 0, s: 0 });

  // Simple Web Audio soft chord toggle
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscRef = useRef<OscillatorNode | null>(null);

  const activeVariant = useMemo(
    () => state.variants.find((v) => v.id === selectedVariantId) ?? state.variants[0],
    [state.variants, selectedVariantId]
  );

  useEffect(() => {
    const target = new Date(`${state.invitation.dateISO}T08:00:00+07:00`).getTime();
    const tick = () => {
      const diff = Math.max(0, target - Date.now());
      setCountdown({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff % 86400000) / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
      });
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [state.invitation.dateISO]);

  useEffect(() => {
    if (!lockUntil) return;
    const id = window.setInterval(() => {
      const rem = Math.max(0, Math.ceil((lockUntil - Date.now()) / 1000));
      setLockRemaining(rem);
      if (rem === 0) {
        setLockUntil(0);
        setGateError('');
      }
    }, 250);
    return () => window.clearInterval(id);
  }, [lockUntil]);

  useEffect(() => {
    return () => {
      try {
        oscRef.current?.stop();
        audioCtxRef.current?.close();
      } catch {
        // Ignore cleanup errors
      }
    };
  }, []);

  const toggleMusic = () => {
    if (musicOn) {
      try {
        oscRef.current?.stop();
        audioCtxRef.current?.close();
      } catch {
        // Ignore
      }
      audioCtxRef.current = null;
      oscRef.current = null;
      setMusicOn(false);
    } else {
      try {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = 261.63;
        gain.gain.value = 0.025;
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        audioCtxRef.current = ctx;
        oscRef.current = osc;
        setMusicOn(true);
      } catch {
        toast('Audio tidak tersedia di browser ini.', 'error');
      }
    }
  };

  const requiresGate =
    state.privacy.accessMode === 'passcode' && !gateUnlocked;

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (lockUntil > Date.now()) return;
    if (gateInput.trim() === state.privacy.demoPasscode) {
      setGateUnlocked(true);
      setFailedAttempts(0);
      setGateError('');
      toast('Akses dibuka (Simulasi DEMO).', 'success');
    } else {
      const nextFail = failedAttempts + 1;
      setFailedAttempts(nextFail);
      if (nextFail >= 3) {
        const until = Date.now() + 10000;
        setLockUntil(until);
        setLockRemaining(10);
        setFailedAttempts(0);
        setGateError('Terlalu banyak percobaan salah. Tunggu 10 detik.');
      } else {
        setGateError(`Kode akses salah (${nextFail}/3). Coba kode demo: ${state.privacy.demoPasscode}`);
      }
    }
  };

  const handleDownloadIcs = () => {
    const dt = state.invitation.dateISO.replaceAll('-', '');
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//JanjiKertas//Wedding Invitation//ID',
      'BEGIN:VEVENT',
      `SUMMARY:Pernikahan ${state.invitation.brideNick} & ${state.invitation.groomNick}`,
      `DTSTART:${dt}T010000Z`,
      `DTEND:${dt}T070000Z`,
      `LOCATION:${state.invitation.resepsiVenue}, ${state.invitation.address}`,
      `DESCRIPTION:Undangan digital dari JanjiKertas`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pernikahan-${state.invitation.brideNick.toLowerCase()}-${state.invitation.groomNick.toLowerCase()}.ics`;
    a.click();
    URL.revokeObjectURL(url);
    toast('File kalender (.ics) diunduh.', 'success');
  };

  const handleCopyBank = async () => {
    try {
      await navigator.clipboard.writeText(state.invitation.bankNumber.replace(/\s+/g, ''));
      setCopiedBank(true);
      toast('Nomor rekening disalin!', 'success');
      window.setTimeout(() => setCopiedBank(false), 2000);
    } catch {
      toast('Gagal menyalin otomatis. Salin secara manual.', 'error');
    }
  };

  const handleSubmitRsvp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rsvpName.trim() || !rsvpMessage.trim()) {
      toast('Mohon lengkapi nama dan ucapan.', 'error');
      return;
    }
    updateState((prev) => ({
      ...prev,
      wishes: [
        {
          id: `w-${Date.now()}`,
          name: rsvpName.trim(),
          status: rsvpStatus,
          text: rsvpMessage.trim(),
          time: 'Baru saja',
          read: false,
        },
        ...prev.wishes,
      ],
      notifications: [
        {
          id: `n-${Date.now()}`,
          title: 'RSVP Baru dari Preview',
          desc: `${rsvpName.trim()} (${rsvpStatus}${rsvpStatus === 'Hadir' ? `, ${rsvpCount} tamu` : ''}).`,
          time: 'Baru saja',
          read: false,
        },
        ...prev.notifications,
      ],
      guests: prev.guests.some((g) => g.name.toLowerCase() === rsvpName.trim().toLowerCase())
        ? prev.guests.map((g) =>
            g.name.toLowerCase() === rsvpName.trim().toLowerCase()
              ? {
                  ...g,
                  rsvp: rsvpStatus,
                  linkStatus: 'RSVP',
                  count: rsvpStatus === 'Tidak Hadir' ? 0 : rsvpCount,
                }
              : g
          )
        : [
            {
              id: `g-${Date.now()}`,
              name: rsvpName.trim(),
              category: 'RSVP Online',
              vip: false,
              code: `JK-${Math.floor(200 + Math.random() * 799)}`,
              variantId: activeVariant.id,
              linkStatus: 'RSVP',
              rsvp: rsvpStatus,
              count: rsvpStatus === 'Tidak Hadir' ? 0 : rsvpCount,
            },
            ...prev.guests,
          ],
    }));
    setRsvpMessage('');
    toast('RSVP & ucapan tersimpan dan tersinkron ke Dashboard!', 'success');
  };

  const safeLiveUrl = sanitizeHttpUrl(state.livestream.url);
  const coverImage = state.media.coverPhoto || template.image;
  const sessionMode = activeVariant.overrides.sessionMode;
  const showAkad = sessionMode === 'all' || sessionMode === 'akad_first';
  const showResepsi = true;

  return (
    <div className="min-h-screen bg-softpaper pb-16">
      {/* Top Preview Control Bar */}
      <div className="sticky top-0 z-30 border-b-2 border-ink bg-paper/95 backdrop-blur-sm px-4 py-2.5">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Link
              href={isUserMode ? '/dashboard' : '/katalog'}
              className="nb-btn-sm bg-white px-3 py-1.5 text-xs"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              {isUserMode ? 'Dashboard' : 'Katalog'}
            </Link>
            <span className={`nb-sticker text-[10px] ${isUserMode ? 'bg-mint' : 'bg-butter'}`}>
              {isUserMode ? 'Undangan Anda' : 'Preview Template'}
            </span>
            <span className="text-xs font-display font-bold hidden sm:inline">
              {template.name} ({template.code})
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Pilih versi Split Undangan"
              value={selectedVariantId}
              onChange={(e) => setSelectedVariantId(e.target.value)}
              className="border-2 border-ink rounded-lg bg-butter px-2.5 py-1 text-xs font-bold"
            >
              {state.variants.map((v) => (
                <option key={v.id} value={v.id}>
                  Split: {v.internalName}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={toggleMusic}
              className="nb-btn-sm bg-white px-2.5 py-1.5 text-xs"
              aria-label={musicOn ? 'Matikan musik' : 'Nyalakan musik'}
            >
              {musicOn ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            </button>
            <Link href="/dashboard" className="nb-btn-sm bg-mint px-3 py-1.5 text-xs">
              Edit Data
            </Link>
          </div>
        </div>
      </div>

      {/* Invitation Card Container */}
      <div className="max-w-xl mx-auto px-4 pt-6 space-y-6">
        {requiresGate ? (
          <div className="nb-card bg-white p-6 sm:p-8 text-center space-y-4 mt-8">
            <div className="w-12 h-12 mx-auto rounded-xl border-2 border-ink bg-butter flex items-center justify-center">
              <Lock className="w-6 h-6" />
            </div>
            <h1 className="font-display font-bold text-2xl">Undangan Terlindungi Kode Akses</h1>
            <p className="text-sm text-ink/75">
              Mode <strong>Privacy: Kode Akses</strong> aktif. Di produksi, kode diverifikasi server
              dengan hash &amp; session cookie HttpOnly (bukan jaminan anti-screenshot).
            </p>
            <form onSubmit={handleUnlock} className="space-y-3 text-left max-w-xs mx-auto">
              <input
                type="password"
                value={gateInput}
                onChange={(e) => setGateInput(e.target.value)}
                placeholder="Masukkan kode akses"
                disabled={lockRemaining > 0}
                className="nb-input text-center tracking-widest font-display font-bold"
              />
              {gateError && (
                <div className="flex items-start gap-2 text-xs font-semibold text-tomato">
                  <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>
                    {gateError} {lockRemaining > 0 ? `(${lockRemaining}d)` : ''}
                  </span>
                </div>
              )}
              <button
                type="submit"
                disabled={lockRemaining > 0}
                className="nb-btn bg-tomato text-white py-2.5 w-full text-sm"
              >
                {lockRemaining > 0 ? `Terkunci (${lockRemaining}d)` : 'Buka Undangan'}
              </button>
              <p className="text-[11px] text-center text-ink/60">
                Kode demo saat ini: <strong>{state.privacy.demoPasscode}</strong>
              </p>
            </form>
          </div>
        ) : !opened ? (
          /* COVER AMPLOP */
          <div className="nb-card overflow-hidden bg-paper mt-4">
            <div
              className="relative aspect-[4/3] border-b-2 border-ink"
              style={{ backgroundColor: template.bg }}
            >
              <img
                src={coverImage}
                alt={`Cover ${template.name}`}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-3 left-3 nb-sticker bg-butter">
                The Wedding of
              </span>
            </div>

            <div className="p-6 sm:p-8 text-center space-y-5">
              <div>
                <h1 className="font-serif-accent italic text-4xl font-bold text-ink">
                  {state.invitation.brideNick} &amp; {state.invitation.groomNick}
                </h1>
                <p className="text-sm font-semibold text-ink/70 mt-1">
                  {formatDateID(state.invitation.dateISO)}
                </p>
              </div>

              <div className="nb-card-sm bg-white p-4 space-y-1">
                <p className="text-xs uppercase tracking-wider font-display font-bold text-ink/60">
                  Kepada Yth. Bapak/Ibu/Saudara/i
                </p>
                <p className="font-display font-bold text-xl">{guestName}</p>
                {activeVariant.overrides.greeting && (
                  <p className="text-xs text-ink/75 pt-1">{activeVariant.overrides.greeting}</p>
                )}
              </div>

              <button
                type="button"
                onClick={() => setOpened(true)}
                className="nb-btn bg-tomato text-white px-6 py-3 text-sm w-full"
              >
                <MailOpen className="w-4 h-4" />
                Buka Undangan
              </button>
            </div>
          </div>
        ) : (
          /* ISI UNDANGAN */
          <>
            {/* Hero Pasangan */}
            <section className="nb-card bg-white overflow-hidden">
              <div
                className="relative aspect-[4/3] border-b-2 border-ink"
                style={{ backgroundColor: template.bg }}
              >
                <img
                  src={coverImage}
                  alt={`${state.invitation.brideNick} & ${state.invitation.groomNick}`}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 text-center space-y-4">
                <span className="nb-sticker bg-mint">{activeVariant.internalName}</span>
                <h1 className="font-serif-accent italic text-4xl font-bold">
                  {state.invitation.brideNick} &amp; {state.invitation.groomNick}
                </h1>
                <p className="text-sm font-semibold text-ink/75">
                  {formatDateID(state.invitation.dateISO)}
                </p>

                {/* Countdown */}
                <div className="grid grid-cols-4 gap-2 pt-2">
                  {[
                    { label: 'Hari', val: countdown.d },
                    { label: 'Jam', val: countdown.h },
                    { label: 'Menit', val: countdown.m },
                    { label: 'Detik', val: countdown.s },
                  ].map((c) => (
                    <div key={c.label} className="nb-card-sm bg-butter/60 py-2.5 px-1">
                      <div className="font-display font-bold text-xl">{c.val}</div>
                      <div className="text-[10px] font-bold uppercase text-ink/70">{c.label}</div>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleDownloadIcs}
                  className="nb-btn-sm bg-paper px-4 py-2 text-xs mx-auto"
                >
                  <CalendarPlus className="w-3.5 h-3.5" />
                  Simpan ke Kalender (.ics)
                </button>
              </div>
            </section>

            {/* Kutipan */}
            {state.sectionVisibility.quote && (
              <section className="nb-card bg-lilac/30 p-6 text-center">
                <p className="font-serif-accent italic text-base leading-relaxed text-ink">
                  {state.invitation.quote}
                </p>
              </section>
            )}

            {/* Profil Mempelai & Orang Tua */}
            <section className="nb-card bg-white p-6 space-y-5 text-center">
              <h2 className="font-display font-bold text-2xl">Mempelai</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="nb-card-sm bg-paper p-4 space-y-1.5">
                  <div className="font-serif-accent italic font-bold text-xl">
                    {state.invitation.brideName}
                  </div>
                  {state.invitation.showParents && (
                    <p className="text-xs text-ink/75">
                      {state.invitation.brideChildOrder} dari {state.invitation.brideFather} &amp;{' '}
                      {state.invitation.brideMother}
                    </p>
                  )}
                </div>
                <div className="nb-card-sm bg-paper p-4 space-y-1.5">
                  <div className="font-serif-accent italic font-bold text-xl">
                    {state.invitation.groomName}
                  </div>
                  {state.invitation.showParents && (
                    <p className="text-xs text-ink/75">
                      {state.invitation.groomChildOrder} dari {state.invitation.groomFather} &amp;{' '}
                      {state.invitation.groomMother}
                    </p>
                  )}
                </div>
              </div>
            </section>

            {/* Jadwal Acara */}
            <section className="nb-card bg-white p-6 space-y-4">
              <h2 className="font-display font-bold text-2xl text-center">Rangkaian Acara</h2>

              {activeVariant.overrides.eventNote && (
                <div className="nb-card-sm bg-butter/60 p-3 text-xs font-semibold text-center">
                  Catatan Khusus ({activeVariant.internalName}): {activeVariant.overrides.eventNote}
                </div>
              )}

              <div className="space-y-3">
                {showAkad && (
                  <div className="nb-card-sm bg-mint/35 p-4 space-y-1">
                    <div className="font-display font-bold text-base">Akad Nikah</div>
                    <div className="text-sm font-semibold">{state.invitation.akadTime}</div>
                    <div className="text-xs text-ink/75">{state.invitation.akadVenue}</div>
                  </div>
                )}
                {showResepsi && (
                  <div className="nb-card-sm bg-sky/30 p-4 space-y-1">
                    <div className="font-display font-bold text-base">Resepsi Pernikahan</div>
                    <div className="text-sm font-semibold">{state.invitation.resepsiTime}</div>
                    <div className="text-xs text-ink/75">{state.invitation.resepsiVenue}</div>
                  </div>
                )}
              </div>

              <div className="flex items-start gap-2 text-xs text-ink/80 bg-softpaper p-3 rounded-lg border-2 border-ink">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-tomato" />
                <span>{state.invitation.address}</span>
              </div>
            </section>

            {/* Our Story */}
            {state.sectionVisibility.story && state.invitation.story.length > 0 && (
              <section className="nb-card bg-white p-6 space-y-4">
                <h2 className="font-display font-bold text-2xl text-center">Cerita Kami</h2>
                <div className="space-y-3">
                  {state.invitation.story.map((s) => (
                    <div key={s.id} className="nb-card-sm bg-paper p-4 space-y-1">
                      <span className="nb-sticker bg-butter text-[10px]">{s.year}</span>
                      <h3 className="font-display font-bold text-base pt-1">{s.title}</h3>
                      <p className="text-xs text-ink/75 leading-relaxed">{s.desc}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Galeri */}
            {state.sectionVisibility.gallery && state.media.gallery.length > 0 && (
              <section className="nb-card bg-white p-6 space-y-4">
                <h2 className="font-display font-bold text-2xl text-center">Galeri</h2>
                <div className="grid grid-cols-2 gap-3">
                  {state.media.gallery.map((g) => (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => setLightboxSrc(g.src)}
                      className="nb-card-sm overflow-hidden aspect-square bg-softpaper group cursor-pointer"
                    >
                      <img
                        src={g.src}
                        alt={g.caption}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                    </button>
                  ))}
                </div>
              </section>
            )}

            {/* Live Streaming */}
            {state.sectionVisibility.livestream && state.livestream.enabled && (
              <section className="nb-card bg-mint/45 p-6 text-center space-y-3">
                <div className="w-10 h-10 mx-auto rounded-lg border-2 border-ink bg-white flex items-center justify-center">
                  <Video className="w-5 h-5" />
                </div>
                <h2 className="font-display font-bold text-2xl">Live Streaming</h2>
                <p className="text-xs font-semibold text-ink/80">
                  {state.livestream.platform} · {state.livestream.schedule}
                </p>
                {safeLiveUrl ? (
                  <a
                    href={safeLiveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="nb-btn-sm bg-white px-4 py-2 text-xs inline-flex"
                  >
                    Tonton Siaran Langsung
                  </a>
                ) : (
                  <p className="text-xs text-tomato font-semibold">
                    URL siaran langsung belum valid (harus https:// atau http://).
                  </p>
                )}
              </section>
            )}

            {/* Amplop Digital */}
            {state.sectionVisibility.gift && (
              <section className="nb-card bg-butter/60 p-6 text-center space-y-3">
                <Heart className="w-6 h-6 mx-auto text-tomato fill-tomato" />
                <h2 className="font-display font-bold text-2xl">Amplop Digital</h2>
                <div className="nb-card-sm bg-white p-4 space-y-1">
                  <div className="text-xs font-bold uppercase text-ink/60">
                    Bank {state.invitation.bankName}
                  </div>
                  <div className="font-display font-bold text-xl tracking-wide">
                    {state.invitation.bankNumber}
                  </div>
                  <div className="text-xs font-semibold">a.n. {state.invitation.bankHolder}</div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyBank}
                  className="nb-btn-sm bg-white px-4 py-2 text-xs"
                >
                  {copiedBank ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedBank ? 'Disalin!' : 'Salin Nomor Rekening'}
                </button>
              </section>
            )}

            {/* RSVP & Ucapan */}
            <section className="nb-card bg-white p-6 space-y-5">
              <h2 className="font-display font-bold text-2xl text-center">RSVP &amp; Ucapan</h2>
              <form onSubmit={handleSubmitRsvp} className="space-y-3">
                <input
                  type="text"
                  value={rsvpName}
                  onChange={(e) => setRsvpName(e.target.value)}
                  placeholder="Nama Anda"
                  required
                  className="nb-input"
                />
                <div className="grid grid-cols-2 gap-3">
                  <select
                    aria-label="Status kehadiran"
                    value={rsvpStatus}
                    onChange={(e) =>
                      setRsvpStatus(e.target.value as 'Hadir' | 'Ragu' | 'Tidak Hadir')
                    }
                    className="nb-input"
                  >
                    <option value="Hadir">Hadir</option>
                    <option value="Ragu">Ragu</option>
                    <option value="Tidak Hadir">Tidak Hadir</option>
                  </select>
                  <input
                    type="number"
                    min={1}
                    max={5}
                    value={rsvpCount}
                    onChange={(e) => setRsvpCount(Number(e.target.value))}
                    disabled={rsvpStatus === 'Tidak Hadir'}
                    aria-label="Jumlah tamu"
                    className="nb-input"
                  />
                </div>
                <textarea
                  rows={3}
                  value={rsvpMessage}
                  onChange={(e) => setRsvpMessage(e.target.value)}
                  placeholder="Tulis doa dan ucapan hangat untuk kedua mempelai..."
                  required
                  className="nb-input"
                />
                <button type="submit" className="nb-btn bg-tomato text-white py-2.5 w-full text-sm">
                  <Send className="w-4 h-4" />
                  Kirim RSVP &amp; Ucapan
                </button>
              </form>

              <div className="space-y-2.5 pt-2 border-t-2 border-ink/10 max-h-72 overflow-y-auto pr-1">
                {state.wishes.map((w) => (
                  <div key={w.id} className="nb-card-sm bg-paper p-3 space-y-1">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-display font-bold">{w.name}</span>
                      <span className="px-2 py-0.5 rounded bg-mint border border-ink font-semibold text-[10px]">
                        {w.status}
                      </span>
                    </div>
                    <p className="text-xs text-ink/80 leading-relaxed">{w.text}</p>
                    <div className="text-[10px] text-ink/50">{w.time}</div>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}
      </div>

      {/* Lightbox Dialog */}
      <Modal
        open={Boolean(lightboxSrc)}
        onClose={() => setLightboxSrc(null)}
        titleId="lightbox-title"
        title="Pratinjau Foto Galeri"
        maxWidthClass="max-w-2xl"
      >
        {lightboxSrc && (
          <img
            src={lightboxSrc}
            alt="Foto galeri diperbesar"
            className="w-full max-h-[70vh] object-contain rounded-lg border-2 border-ink bg-white"
          />
        )}
      </Modal>
    </div>
  );
}

export default function PreviewPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center font-display font-bold">Memuat preview...</div>}>
      <PreviewContent />
    </Suspense>
  );
}
