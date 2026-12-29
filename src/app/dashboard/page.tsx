'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowDown,
  ArrowUp,
  Bell,
  Check,
  Download,
  Edit3,
  ExternalLink,
  Eye,
  FileText,
  Image as ImageIcon,
  LayoutDashboard,
  MailOpen,
  MessageCircle,
  Palette,
  Plus,
  Receipt,
  RotateCcw,
  Save,
  ShieldCheck,
  Split,
  Trash2,
  Upload,
  Users,
  Video,
  Heart,
} from 'lucide-react';
import { ADDONS, PACKAGES, TEMPLATES, formatIDR, sanitizeHttpUrl } from '@/lib/data';
import { compressImageForUpload, formatBytes } from '@/lib/image-compression';
import { useAppState } from '@/lib/store';
import type { AccessMode, GuestItem, RsvpStatus, SessionMode } from '@/lib/types';
import { Modal } from '@/components/Modal';

type DashTab =
  | 'ringkasan'
  | 'editor'
  | 'media'
  | 'tema'
  | 'tamu'
  | 'ucapan'
  | 'split'
  | 'privacy'
  | 'addons'
  | 'pesanan';

const NAV_ITEMS: { id: DashTab; label: string; icon: React.ReactNode }[] = [
  { id: 'ringkasan', label: 'Ringkasan', icon: <LayoutDashboard className="w-4 h-4" /> },
  { id: 'editor', label: 'Editor Undangan', icon: <Edit3 className="w-4 h-4" /> },
  { id: 'media', label: 'Media & Galeri', icon: <ImageIcon className="w-4 h-4" /> },
  { id: 'tema', label: 'Tema & Desain', icon: <Palette className="w-4 h-4" /> },
  { id: 'tamu', label: 'Tamu & WA', icon: <Users className="w-4 h-4" /> },
  { id: 'ucapan', label: 'RSVP & Ucapan', icon: <Heart className="w-4 h-4" /> },
  { id: 'split', label: 'Split Undangan', icon: <Split className="w-4 h-4" /> },
  { id: 'privacy', label: 'Privacy & Log', icon: <ShieldCheck className="w-4 h-4" /> },
  { id: 'addons', label: 'Add-ons Hub', icon: <Video className="w-4 h-4" /> },
  { id: 'pesanan', label: 'Pesanan & Notif', icon: <Receipt className="w-4 h-4" /> },
];

export default function DashboardPage() {
  const { state, updateState, addAuditLog, resetDemoState, toast } = useAppState();
  const [tab, setTab] = useState<DashTab>('ringkasan');
  const [editorDirty, setEditorDirty] = useState(false);
  const [isCompressing, setIsCompressing] = useState(false);

  // Guest CRM filters & modals
  const [guestQuery, setGuestQuery] = useState('');
  const [guestRsvpFilter, setGuestRsvpFilter] = useState('Semua');
  const [guestVariantFilter, setGuestVariantFilter] = useState('Semua');
  const [newGuestName, setNewGuestName] = useState('');
  const [newGuestCategory, setNewGuestCategory] = useState('Keluarga');
  const [editingGuest, setEditingGuest] = useState<GuestItem | null>(null);
  const [deletingGuest, setDeletingGuest] = useState<GuestItem | null>(null);

  // Story draft
  const [newStory, setNewStory] = useState({ year: '2027', title: '', desc: '' });

  // Unsaved changes guard for editor
  useEffect(() => {
    const handler = (e: BeforeUnloadEvent) => {
      if (editorDirty) {
        e.preventDefault();
      }
    };
    window.addEventListener('beforeunload', handler);
    return () => window.removeEventListener('beforeunload', handler);
  }, [editorDirty]);

  const activeTemplate =
    TEMPLATES.find((t) => t.slug === state.activeTemplateSlug) ?? TEMPLATES[0];
  const activePackage =
    PACKAGES.find((p) => p.id === state.activePackageId) ?? PACKAGES[1];

  const stats = useMemo(() => {
    const total = state.guests.length;
    const hadir = state.guests.filter((g) => g.rsvp === 'Hadir').length;
    const ragu = state.guests.filter((g) => g.rsvp === 'Ragu').length;
    const tidak = state.guests.filter((g) => g.rsvp === 'Tidak Hadir').length;
    const belum = state.guests.filter((g) => g.rsvp === 'Belum').length;
    const pax = state.guests
      .filter((g) => g.rsvp === 'Hadir')
      .reduce((acc, g) => acc + g.count, 0);
    return { total, hadir, ragu, tidak, belum, pax };
  }, [state.guests]);

  const filteredGuests = useMemo(() => {
    const q = guestQuery.trim().toLowerCase();
    return state.guests.filter((g) => {
      if (q && !`${g.name} ${g.category} ${g.code}`.toLowerCase().includes(q)) return false;
      if (guestRsvpFilter !== 'Semua' && g.rsvp !== guestRsvpFilter) return false;
      if (guestVariantFilter !== 'Semua' && g.variantId !== guestVariantFilter) return false;
      return true;
    });
  }, [state.guests, guestQuery, guestRsvpFilter, guestVariantFilter]);

  const unreadNotifCount = state.notifications.filter((n) => !n.read).length;

  const markEditorChange = (fn: (prev: typeof state) => typeof state) => {
    setEditorDirty(true);
    updateState(fn);
  };

  const handleSaveEditor = () => {
    if (state.livestream.url.trim() && !sanitizeHttpUrl(state.livestream.url)) {
      toast('URL Live Streaming harus diawali https:// atau http://', 'error');
      return;
    }
    setEditorDirty(false);
    addAuditLog('Perubahan konten undangan disimpan');
    toast('Perubahan undangan tersimpan!', 'success');
  };

  const handleMediaUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setIsCompressing(true);
    try {
      const result = await compressImageForUpload(file, {
        maxDimension: 1400,
        targetMaxBytes: 250 * 1024,
        hardMaxBytes: 2 * 1024 * 1024,
        maxInputBytes: 10 * 1024 * 1024,
        preferredMime: 'image/webp',
      });

      updateState((prev) => ({
        ...prev,
        media: {
          ...prev.media,
          gallery: [
            ...prev.media.gallery,
            {
              id: `gal-${Date.now()}`,
              src: result.dataUrl,
              caption: result.file.name,
              mimeType: result.mimeType,
              originalSizeBytes: result.originalSizeBytes,
              compressedSizeBytes: result.compressedSizeBytes,
              width: result.width,
              height: result.height,
            },
          ],
        },
      }));

      addAuditLog(
        `Upload foto terkompresi: ${result.file.name} (${formatBytes(result.originalSizeBytes)} → ${formatBytes(result.compressedSizeBytes)}, -${result.savedPercent}%)`
      );
      toast(
        `Berhasil dikompres ke ${result.mimeType === 'image/webp' ? 'WebP' : 'JPEG'}: ${formatBytes(result.originalSizeBytes)} → ${formatBytes(result.compressedSizeBytes)} (hemat ${result.savedPercent}%)`,
        'success'
      );
    } catch (err) {
      toast(err instanceof Error ? err.message : 'Gagal mengompresi foto.', 'error');
    } finally {
      setIsCompressing(false);
    }
  };

  const handleAddGuest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGuestName.trim()) return;
    const guest: GuestItem = {
      id: `g-${Date.now()}`,
      name: newGuestName.trim(),
      category: newGuestCategory,
      vip: false,
      code: `JK-${Math.floor(200 + Math.random() * 799)}`,
      variantId: 'var-main',
      linkStatus: 'Belum Dibagikan',
      rsvp: 'Belum',
      count: 1,
    };
    updateState((prev) => ({ ...prev, guests: [guest, ...prev.guests] }));
    setNewGuestName('');
    toast('Tamu berhasil ditambahkan.', 'success');
  };

  const handleExportCsv = () => {
    const header = ['Nama', 'Kategori', 'Kode', 'Versi Split', 'Status Link', 'RSVP', 'Jumlah'];
    const rows = state.guests.map((g) => {
      const vName = state.variants.find((v) => v.id === g.variantId)?.internalName ?? 'Utama';
      return [g.name, g.category, g.code, vName, g.linkStatus, g.rsvp, String(g.count)];
    });
    const csv = [header, ...rows]
      .map((r) => r.map((cell) => `"${cell.replaceAll('"', '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'daftar-tamu-janjikertas.csv';
    a.click();
    URL.revokeObjectURL(url);
    toast('Daftar tamu diekspor ke CSV.', 'success');
  };

  const buildWaLink = (guest: GuestItem) => {
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://janjikertas.demo';
    const basePath = activeTemplate.slug === 'scrapbook' ? '/scrapbook' : `/preview/${activeTemplate.slug}`;
    const personalLink = `${origin}${basePath}?mode=user&to=${encodeURIComponent(guest.name)}&v=${encodeURIComponent(guest.variantId)}`;
    const text = state.waTemplate
      .replaceAll('{nama}', guest.name)
      .replaceAll('{link}', personalLink);
    return `https://wa.me/?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="min-h-screen flex flex-col bg-paper">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b-2 border-ink bg-white px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="w-8 h-8 rounded-lg border-2 border-ink bg-tomato text-white flex items-center justify-center">
              <MailOpen className="w-4 h-4" />
            </div>
            <span className="font-display font-bold text-lg hidden sm:inline">JanjiKertas</span>
          </Link>
          <span className="nb-sticker bg-butter hidden md:inline-flex">
            Paket {activePackage.name}
          </span>
          {editorDirty && (
            <span className="nb-sticker bg-tomato text-white">Belum Disimpan</span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <Link
            href={activeTemplate.slug === 'scrapbook' ? '/scrapbook?mode=user' : `/preview/${activeTemplate.slug}?mode=user`}
            className="nb-btn-sm bg-mint px-3 py-1.5 text-xs"
          >
            <Eye className="w-3.5 h-3.5" />
            Preview Undangan
          </Link>
          <button
            type="button"
            onClick={() => setTab('pesanan')}
            className="nb-btn-sm bg-white px-2.5 py-1.5 text-xs relative"
            aria-label="Notifikasi"
          >
            <Bell className="w-3.5 h-3.5" />
            {unreadNotifCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-tomato text-white text-[10px] font-bold border border-ink flex items-center justify-center">
                {unreadNotifCount}
              </span>
            )}
          </button>
        </div>
      </header>

      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Sidebar Navigation */}
        <aside className="lg:col-span-3 nb-card bg-white p-3 space-y-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-display font-bold transition-colors text-left ${
                tab === item.id
                  ? 'bg-butter border-2 border-ink shadow-[2px_2px_0_#20201E]'
                  : 'border-2 border-transparent hover:bg-softpaper'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
          <div className="pt-3 mt-2 border-t-2 border-ink/10">
            <button
              type="button"
              onClick={() => {
                resetDemoState();
                setEditorDirty(false);
                toast('Data demo direset ke awal.', 'default');
              }}
              className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-ink/60 hover:text-tomato"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Data Demo
            </button>
          </div>
        </aside>

        {/* Main Panel */}
        <main className="lg:col-span-9 space-y-6">
          {/* 1. RINGKASAN */}
          {tab === 'ringkasan' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h1 className="font-display font-bold text-2xl sm:text-3xl">
                    Halo, {state.invitation.brideNick} &amp; {state.invitation.groomNick}
                  </h1>
                  <p className="text-sm text-ink/70 mt-1">
                    Desain aktif: <strong>{activeTemplate.name}</strong> · Paket{' '}
                    <strong>{activePackage.name}</strong> ({formatIDR(activePackage.price)})
                  </p>
                </div>
                <span className="nb-sticker bg-mint">Status: {state.invitation.status}</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { label: 'Total Tamu', value: stats.total, bg: 'bg-sky/40' },
                  { label: 'Hadir', value: `${stats.hadir} (${stats.pax} pax)`, bg: 'bg-mint/60' },
                  { label: 'Ragu / Belum', value: stats.ragu + stats.belum, bg: 'bg-butter/60' },
                  { label: 'Ucapan Masuk', value: state.wishes.length, bg: 'bg-lilac/40' },
                ].map((kpi) => (
                  <div key={kpi.label} className={`nb-card-sm ${kpi.bg} p-4`}>
                    <div className="text-xs font-semibold text-ink/70">{kpi.label}</div>
                    <div className="font-display font-bold text-2xl mt-1">{kpi.value}</div>
                  </div>
                ))}
              </div>

              {/* Checklist Onboarding */}
              <div className="nb-card bg-white p-5 space-y-3">
                <h2 className="font-display font-bold text-lg">Checklist Persiapan Undangan</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm">
                  {[
                    { done: Boolean(state.invitation.brideFather && state.invitation.groomFather), text: 'Nama orang tua kedua mempelai lengkap' },
                    { done: state.media.gallery.length >= 2, text: 'Minimal 2 foto / ilustrasi galeri' },
                    { done: state.guests.length > 0, text: 'Daftar tamu personal siap dibagikan' },
                    { done: state.privacy.accessMode !== 'public', text: 'Mode Privacy diatur (Link-only / Kode Akses)' },
                  ].map((c) => (
                    <div key={c.text} className="flex items-center gap-2.5 p-2.5 rounded-lg border-2 border-ink bg-paper">
                      <span
                        className={`w-5 h-5 rounded-full border-2 border-ink flex items-center justify-center shrink-0 ${
                          c.done ? 'bg-mint' : 'bg-white'
                        }`}
                      >
                        {c.done && <Check className="w-3 h-3" />}
                      </span>
                      <span className="font-medium text-xs">{c.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 2. EDITOR UNDANGAN */}
          {tab === 'editor' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h1 className="font-display font-bold text-2xl">Editor Konten Undangan</h1>
                <button
                  type="button"
                  onClick={handleSaveEditor}
                  className="nb-btn bg-tomato text-white px-5 py-2 text-sm"
                >
                  <Save className="w-4 h-4" />
                  Simpan Perubahan
                </button>
              </div>

              {/* Profil Mempelai & Orang Tua Terpisah */}
              <div className="nb-card bg-white p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b-2 border-ink/10">
                  <h2 className="font-display font-bold text-lg">Profil Mempelai &amp; Orang Tua</h2>
                  <label className="inline-flex items-center gap-2 text-xs font-bold cursor-pointer">
                    <input
                      type="checkbox"
                      checked={state.invitation.showParents}
                      onChange={(e) =>
                        markEditorChange((prev) => ({
                          ...prev,
                          invitation: { ...prev.invitation, showParents: e.target.checked },
                        }))
                      }
                      className="w-4 h-4 accent-tomato"
                    />
                    Tampilkan Nama Orang Tua
                  </label>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Mempelai Wanita */}
                  <div className="nb-card-sm bg-paper p-4 space-y-2.5">
                    <div className="text-xs font-display font-bold uppercase text-tomato">Mempelai Wanita</div>
                    <input
                      type="text"
                      placeholder="Nama Lengkap"
                      value={state.invitation.brideName}
                      onChange={(e) =>
                        markEditorChange((prev) => ({
                          ...prev,
                          invitation: { ...prev.invitation, brideName: e.target.value },
                        }))
                      }
                      className="nb-input text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Nama Panggilan"
                      value={state.invitation.brideNick}
                      onChange={(e) =>
                        markEditorChange((prev) => ({
                          ...prev,
                          invitation: { ...prev.invitation, brideNick: e.target.value },
                        }))
                      }
                      className="nb-input text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Urutan Anak (mis. Putri pertama)"
                      value={state.invitation.brideChildOrder}
                      onChange={(e) =>
                        markEditorChange((prev) => ({
                          ...prev,
                          invitation: { ...prev.invitation, brideChildOrder: e.target.value },
                        }))
                      }
                      className="nb-input text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Nama Ayah"
                      value={state.invitation.brideFather}
                      onChange={(e) =>
                        markEditorChange((prev) => ({
                          ...prev,
                          invitation: { ...prev.invitation, brideFather: e.target.value },
                        }))
                      }
                      className="nb-input text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Nama Ibu"
                      value={state.invitation.brideMother}
                      onChange={(e) =>
                        markEditorChange((prev) => ({
                          ...prev,
                          invitation: { ...prev.invitation, brideMother: e.target.value },
                        }))
                      }
                      className="nb-input text-sm"
                    />
                  </div>

                  {/* Mempelai Pria */}
                  <div className="nb-card-sm bg-paper p-4 space-y-2.5">
                    <div className="text-xs font-display font-bold uppercase text-ink">Mempelai Pria</div>
                    <input
                      type="text"
                      placeholder="Nama Lengkap"
                      value={state.invitation.groomName}
                      onChange={(e) =>
                        markEditorChange((prev) => ({
                          ...prev,
                          invitation: { ...prev.invitation, groomName: e.target.value },
                        }))
                      }
                      className="nb-input text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Nama Panggilan"
                      value={state.invitation.groomNick}
                      onChange={(e) =>
                        markEditorChange((prev) => ({
                          ...prev,
                          invitation: { ...prev.invitation, groomNick: e.target.value },
                        }))
                      }
                      className="nb-input text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Urutan Anak (mis. Putra kedua)"
                      value={state.invitation.groomChildOrder}
                      onChange={(e) =>
                        markEditorChange((prev) => ({
                          ...prev,
                          invitation: { ...prev.invitation, groomChildOrder: e.target.value },
                        }))
                      }
                      className="nb-input text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Nama Ayah"
                      value={state.invitation.groomFather}
                      onChange={(e) =>
                        markEditorChange((prev) => ({
                          ...prev,
                          invitation: { ...prev.invitation, groomFather: e.target.value },
                        }))
                      }
                      className="nb-input text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Nama Ibu"
                      value={state.invitation.groomMother}
                      onChange={(e) =>
                        markEditorChange((prev) => ({
                          ...prev,
                          invitation: { ...prev.invitation, groomMother: e.target.value },
                        }))
                      }
                      className="nb-input text-sm"
                    />
                  </div>
                </div>
              </div>

              {/* Detail Acara & Hadiah */}
              <div className="nb-card bg-white p-5 space-y-4">
                <h2 className="font-display font-bold text-lg pb-2 border-b-2 border-ink/10">
                  Jadwal Acara &amp; Amplop Digital
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="date"
                    value={state.invitation.dateISO}
                    onChange={(e) =>
                      markEditorChange((prev) => ({
                        ...prev,
                        invitation: { ...prev.invitation, dateISO: e.target.value },
                      }))
                    }
                    className="nb-input text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Jam Akad"
                    value={state.invitation.akadTime}
                    onChange={(e) =>
                      markEditorChange((prev) => ({
                        ...prev,
                        invitation: { ...prev.invitation, akadTime: e.target.value },
                      }))
                    }
                    className="nb-input text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Jam Resepsi"
                    value={state.invitation.resepsiTime}
                    onChange={(e) =>
                      markEditorChange((prev) => ({
                        ...prev,
                        invitation: { ...prev.invitation, resepsiTime: e.target.value },
                      }))
                    }
                    className="nb-input text-sm"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Lokasi Akad"
                    value={state.invitation.akadVenue}
                    onChange={(e) =>
                      markEditorChange((prev) => ({
                        ...prev,
                        invitation: { ...prev.invitation, akadVenue: e.target.value },
                      }))
                    }
                    className="nb-input text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Lokasi Resepsi"
                    value={state.invitation.resepsiVenue}
                    onChange={(e) =>
                      markEditorChange((prev) => ({
                        ...prev,
                        invitation: { ...prev.invitation, resepsiVenue: e.target.value },
                      }))
                    }
                    className="nb-input text-sm"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Alamat Lengkap"
                  value={state.invitation.address}
                  onChange={(e) =>
                    markEditorChange((prev) => ({
                      ...prev,
                      invitation: { ...prev.invitation, address: e.target.value },
                    }))
                  }
                  className="nb-input text-sm"
                />
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-ink/10">
                  <input
                    type="text"
                    placeholder="Bank"
                    value={state.invitation.bankName}
                    onChange={(e) =>
                      markEditorChange((prev) => ({
                        ...prev,
                        invitation: { ...prev.invitation, bankName: e.target.value },
                      }))
                    }
                    className="nb-input text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Nomor Rekening"
                    value={state.invitation.bankNumber}
                    onChange={(e) =>
                      markEditorChange((prev) => ({
                        ...prev,
                        invitation: { ...prev.invitation, bankNumber: e.target.value },
                      }))
                    }
                    className="nb-input text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Atas Nama"
                    value={state.invitation.bankHolder}
                    onChange={(e) =>
                      markEditorChange((prev) => ({
                        ...prev,
                        invitation: { ...prev.invitation, bankHolder: e.target.value },
                      }))
                    }
                    className="nb-input text-sm"
                  />
                </div>
              </div>

              {/* Visibilitas 5 Section & Live Streaming */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="nb-card bg-white p-5 space-y-3">
                  <h2 className="font-display font-bold text-lg">Visibilitas Section</h2>
                  {([
                    ['quote', 'Kutipan'],
                    ['story', 'Cerita Kami (Our Story)'],
                    ['gallery', 'Galeri Foto'],
                    ['livestream', 'Live Streaming'],
                    ['gift', 'Amplop Digital'],
                  ] as const).map(([key, label]) => (
                    <label
                      key={key}
                      className="flex items-center justify-between p-2.5 rounded-lg border-2 border-ink bg-paper text-sm font-semibold cursor-pointer"
                    >
                      <span>{label}</span>
                      <input
                        type="checkbox"
                        checked={state.sectionVisibility[key]}
                        onChange={(e) =>
                          markEditorChange((prev) => ({
                            ...prev,
                            sectionVisibility: {
                              ...prev.sectionVisibility,
                              [key]: e.target.checked,
                            },
                          }))
                        }
                        className="w-4 h-4 accent-tomato"
                      />
                    </label>
                  ))}
                </div>

                <div className="nb-card bg-white p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display font-bold text-lg">Live Streaming</h2>
                    <input
                      type="checkbox"
                      aria-label="Aktifkan Live Streaming"
                      checked={state.livestream.enabled}
                      onChange={(e) =>
                        markEditorChange((prev) => ({
                          ...prev,
                          livestream: { ...prev.livestream, enabled: e.target.checked },
                        }))
                      }
                      className="w-4 h-4 accent-tomato"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="Platform (YouTube Live / Zoom / IG Live)"
                    value={state.livestream.platform}
                    onChange={(e) =>
                      markEditorChange((prev) => ({
                        ...prev,
                        livestream: { ...prev.livestream, platform: e.target.value },
                      }))
                    }
                    className="nb-input text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Jadwal Siaran"
                    value={state.livestream.schedule}
                    onChange={(e) =>
                      markEditorChange((prev) => ({
                        ...prev,
                        livestream: { ...prev.livestream, schedule: e.target.value },
                      }))
                    }
                    className="nb-input text-sm"
                  />
                  <input
                    type="url"
                    placeholder="https://youtube.com/live/..."
                    value={state.livestream.url}
                    onChange={(e) =>
                      markEditorChange((prev) => ({
                        ...prev,
                        livestream: { ...prev.livestream, url: e.target.value },
                      }))
                    }
                    className="nb-input text-sm"
                  />
                </div>
              </div>

              {/* Our Story CRUD */}
              <div className="nb-card bg-white p-5 space-y-4">
                <h2 className="font-display font-bold text-lg">Our Story (Milestone)</h2>
                <div className="space-y-2.5">
                  {state.invitation.story.map((s, idx) => (
                    <div key={s.id} className="nb-card-sm bg-paper p-3 flex items-start justify-between gap-3">
                      <div className="text-xs space-y-1">
                        <span className="nb-sticker bg-butter text-[10px]">{s.year}</span>
                        <div className="font-display font-bold text-sm">{s.title}</div>
                        <p className="text-ink/75">{s.desc}</p>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => {
                            const copy = [...state.invitation.story];
                            [copy[idx - 1], copy[idx]] = [copy[idx], copy[idx - 1]];
                            markEditorChange((prev) => ({
                              ...prev,
                              invitation: { ...prev.invitation, story: copy },
                            }));
                          }}
                          className="nb-btn-sm bg-white p-1.5"
                          aria-label="Naikkan"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={idx === state.invitation.story.length - 1}
                          onClick={() => {
                            const copy = [...state.invitation.story];
                            [copy[idx + 1], copy[idx]] = [copy[idx], copy[idx + 1]];
                            markEditorChange((prev) => ({
                              ...prev,
                              invitation: { ...prev.invitation, story: copy },
                            }));
                          }}
                          className="nb-btn-sm bg-white p-1.5"
                          aria-label="Turunkan"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            markEditorChange((prev) => ({
                              ...prev,
                              invitation: {
                                ...prev.invitation,
                                story: prev.invitation.story.filter((item) => item.id !== s.id),
                              },
                            }))
                          }
                          className="nb-btn-sm bg-tomato text-white p-1.5"
                          aria-label="Hapus cerita"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 pt-2 border-t border-ink/10">
                  <input
                    type="text"
                    placeholder="Tahun"
                    value={newStory.year}
                    onChange={(e) => setNewStory((s) => ({ ...s, year: e.target.value }))}
                    className="nb-input sm:col-span-2 text-xs"
                  />
                  <input
                    type="text"
                    placeholder="Judul Momen"
                    value={newStory.title}
                    onChange={(e) => setNewStory((s) => ({ ...s, title: e.target.value }))}
                    className="nb-input sm:col-span-3 text-xs"
                  />
                  <input
                    type="text"
                    placeholder="Deskripsi singkat"
                    value={newStory.desc}
                    onChange={(e) => setNewStory((s) => ({ ...s, desc: e.target.value }))}
                    className="nb-input sm:col-span-5 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!newStory.title.trim()) return;
                      markEditorChange((prev) => ({
                        ...prev,
                        invitation: {
                          ...prev.invitation,
                          story: [
                            ...prev.invitation.story,
                            { id: `st-${Date.now()}`, ...newStory },
                          ],
                        },
                      }));
                      setNewStory({ year: '2027', title: '', desc: '' });
                    }}
                    className="nb-btn-sm bg-mint sm:col-span-2 text-xs py-2"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Tambah
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* 3. MEDIA & GALERI */}
          {tab === 'media' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h1 className="font-display font-bold text-2xl">Media &amp; Galeri</h1>
                  <p className="text-xs text-ink/70">
                    Input maks. 10 MB (JPG/PNG/WebP) · Otomatis dikompres di browser ke <strong>WebP ≤ 250 KB</strong> (maks. 1400px).
                  </p>
                </div>
                <label
                  className={`nb-btn bg-butter px-4 py-2 text-sm ${
                    isCompressing ? 'opacity-60 pointer-events-none' : 'cursor-pointer'
                  }`}
                >
                  <Upload className="w-4 h-4" />
                  {isCompressing ? 'Mengompres...' : 'Upload Foto'}
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleMediaUpload}
                    disabled={isCompressing}
                    className="sr-only"
                  />
                </label>
              </div>

              <div className="nb-card-sm bg-sky/25 p-3.5 text-xs text-ink/85">
                <strong>Catatan Produksi:</strong> File biner hasil kompresi WebP sebaiknya disimpan di{' '}
                <strong>Supabase Storage</strong> atau <strong>Cloudflare R2</strong>, lalu path &amp;
                metadata ukuran (<code>mime_type</code>, <code>size_bytes</code>) dicatat di tabel{' '}
                <code>public.media_assets</code>.
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {state.media.gallery.map((item) => {
                  const isCover = state.media.coverPhoto === item.src;
                  const savedPct =
                    item.originalSizeBytes && item.compressedSizeBytes
                      ? Math.max(
                          0,
                          Math.round((1 - item.compressedSizeBytes / item.originalSizeBytes) * 100)
                        )
                      : null;
                  return (
                    <div key={item.id} className="nb-card bg-white overflow-hidden">
                      <img
                        src={item.src}
                        alt={item.caption}
                        className="w-full aspect-[4/3] object-cover border-b-2 border-ink"
                      />
                      <div className="p-3 space-y-2">
                        <div className="text-xs font-semibold truncate">{item.caption}</div>
                        {item.originalSizeBytes && item.compressedSizeBytes && (
                          <div className="text-[10px] font-semibold px-2 py-1 rounded border border-ink bg-mint/45">
                            {formatBytes(item.originalSizeBytes)} →{' '}
                            {formatBytes(item.compressedSizeBytes)}
                            {savedPct !== null ? ` (-${savedPct}%)` : ''}
                            {item.width && item.height ? ` · ${item.width}×${item.height}` : ''}
                          </div>
                        )}
                        <div className="flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              updateState((prev) => ({
                                ...prev,
                                media: { ...prev.media, coverPhoto: item.src },
                              }));
                              toast('Foto dijadikan cover undangan.', 'success');
                            }}
                            className={`nb-btn-sm px-2.5 py-1 text-[11px] ${
                              isCover ? 'bg-mint' : 'bg-paper'
                            }`}
                          >
                            {isCover ? 'Cover Aktif' : 'Jadikan Cover'}
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              updateState((prev) => ({
                                ...prev,
                                media: {
                                  ...prev.media,
                                  gallery: prev.media.gallery.filter((g) => g.id !== item.id),
                                },
                              }))
                            }
                            className="nb-btn-sm bg-tomato text-white p-1.5"
                            aria-label="Hapus foto"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 4. TEMA & DESAIN */}
          {tab === 'tema' && (
            <div className="space-y-4">
              <h1 className="font-display font-bold text-2xl">Pilih Tema &amp; Desain</h1>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {TEMPLATES.map((t) => {
                  const active = t.slug === activeTemplate.slug;
                  return (
                    <div
                      key={t.id}
                      className={`nb-card overflow-hidden ${active ? 'bg-butter' : 'bg-white'}`}
                    >
                      <img
                        src={t.image}
                        alt={t.name}
                        className="w-full aspect-[4/3] object-cover border-b-2 border-ink"
                      />
                      <div className="p-3 space-y-2">
                        <div className="font-display font-bold text-sm truncate">{t.name}</div>
                        <button
                          type="button"
                          onClick={() => {
                            updateState((prev) => ({ ...prev, activeTemplateSlug: t.slug }));
                            addAuditLog(`Desain diganti ke ${t.name}`);
                            toast(`Desain aktif: ${t.name}`, 'success');
                          }}
                          className={`nb-btn-sm w-full py-1.5 text-xs ${
                            active ? 'bg-mint' : 'bg-paper'
                          }`}
                        >
                          {active ? 'Sedang Aktif' : 'Gunakan Desain'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 5. TAMU & WA */}
          {tab === 'tamu' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h1 className="font-display font-bold text-2xl">Daftar Tamu &amp; Distribusi WA</h1>
                <button
                  type="button"
                  onClick={handleExportCsv}
                  className="nb-btn-sm bg-mint px-3.5 py-2 text-xs"
                >
                  <Download className="w-3.5 h-3.5" />
                  Ekspor CSV
                </button>
              </div>

              {/* Add Guest */}
              <form onSubmit={handleAddGuest} className="nb-card bg-white p-4 grid grid-cols-1 sm:grid-cols-12 gap-3">
                <input
                  type="text"
                  required
                  value={newGuestName}
                  onChange={(e) => setNewGuestName(e.target.value)}
                  placeholder="Nama tamu baru..."
                  className="nb-input sm:col-span-6 text-sm"
                />
                <select
                  aria-label="Kategori tamu"
                  value={newGuestCategory}
                  onChange={(e) => setNewGuestCategory(e.target.value)}
                  className="nb-input sm:col-span-3 text-sm"
                >
                  <option>Keluarga</option>
                  <option>Teman Kantor</option>
                  <option>Teman Kuliah</option>
                  <option>Tamu Umum</option>
                </select>
                <button type="submit" className="nb-btn-sm bg-tomato text-white sm:col-span-3 py-2 text-xs">
                  <Plus className="w-4 h-4" />
                  Tambah Tamu
                </button>
              </form>

              {/* Filters */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="search"
                  placeholder="Cari tamu..."
                  value={guestQuery}
                  onChange={(e) => setGuestQuery(e.target.value)}
                  className="nb-input text-xs"
                />
                <select
                  aria-label="Filter RSVP"
                  value={guestRsvpFilter}
                  onChange={(e) => setGuestRsvpFilter(e.target.value)}
                  className="nb-input text-xs"
                >
                  <option value="Semua">Semua RSVP</option>
                  <option value="Hadir">Hadir</option>
                  <option value="Ragu">Ragu</option>
                  <option value="Tidak Hadir">Tidak Hadir</option>
                  <option value="Belum">Belum</option>
                </select>
                <select
                  aria-label="Filter versi Split"
                  value={guestVariantFilter}
                  onChange={(e) => setGuestVariantFilter(e.target.value)}
                  className="nb-input text-xs"
                >
                  <option value="Semua">Semua Versi Split</option>
                  {state.variants.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.internalName}
                    </option>
                  ))}
                </select>
              </div>

              {/* Guest Table */}
              <div className="nb-card bg-white overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-xs min-w-[680px]">
                    <thead>
                      <tr className="border-b-2 border-ink bg-paper text-left font-display font-bold">
                        <th className="p-3">Nama Tamu</th>
                        <th className="p-3">Versi Split</th>
                        <th className="p-3">RSVP</th>
                        <th className="p-3 text-right">Aksi</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredGuests.map((g) => (
                        <tr key={g.id} className="border-b border-ink/10 last:border-b-0">
                          <td className="p-3">
                            <div className="font-bold text-sm">{g.name}</div>
                            <div className="text-ink/60">
                              {g.category} · {g.code}
                            </div>
                          </td>
                          <td className="p-3">
                            <select
                              aria-label={`Versi split untuk ${g.name}`}
                              value={g.variantId}
                              onChange={(e) =>
                                updateState((prev) => ({
                                  ...prev,
                                  guests: prev.guests.map((item) =>
                                    item.id === g.id ? { ...item, variantId: e.target.value } : item
                                  ),
                                }))
                              }
                              className="border-2 border-ink rounded px-2 py-1 text-xs bg-paper font-semibold"
                            >
                              {state.variants.map((v) => (
                                <option key={v.id} value={v.id}>
                                  {v.internalName}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td className="p-3">
                            <span
                              className={`px-2 py-0.5 rounded border border-ink font-bold ${
                                g.rsvp === 'Hadir'
                                  ? 'bg-mint'
                                  : g.rsvp === 'Ragu'
                                    ? 'bg-butter'
                                    : g.rsvp === 'Tidak Hadir'
                                      ? 'bg-tomato/20'
                                      : 'bg-softpaper'
                              }`}
                            >
                              {g.rsvp} ({g.count})
                            </span>
                          </td>
                          <td className="p-3">
                            <div className="flex items-center justify-end gap-1.5">
                              <a
                                href={buildWaLink(g)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="nb-btn-sm bg-mint px-2.5 py-1 text-[11px]"
                              >
                                <MessageCircle className="w-3 h-3" />
                                Buka WhatsApp
                              </a>
                              <button
                                type="button"
                                onClick={() => setEditingGuest(g)}
                                className="nb-btn-sm bg-white p-1.5"
                                aria-label={`Edit ${g.name}`}
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => setDeletingGuest(g)}
                                className="nb-btn-sm bg-tomato text-white p-1.5"
                                aria-label={`Hapus ${g.name}`}
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* 6. RSVP & UCAPAN */}
          {tab === 'ucapan' && (
            <div className="space-y-4">
              <h1 className="font-display font-bold text-2xl">Moderasi RSVP &amp; Ucapan</h1>
              <div className="space-y-3">
                {state.wishes.map((w) => (
                  <div key={w.id} className="nb-card bg-white p-4 flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-display font-bold">{w.name}</span>
                        <span className="nb-sticker bg-mint text-[10px]">{w.status}</span>
                        <span className="text-[11px] text-ink/55">{w.time}</span>
                      </div>
                      <p className="text-sm text-ink/80">{w.text}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        updateState((prev) => ({
                          ...prev,
                          wishes: prev.wishes.filter((item) => item.id !== w.id),
                        }))
                      }
                      className="nb-btn-sm bg-tomato text-white p-1.5 shrink-0"
                      aria-label="Hapus ucapan"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 7. SPLIT UNDANGAN */}
          {tab === 'split' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h1 className="font-display font-bold text-2xl">Split Undangan</h1>
                  <p className="text-xs text-ink/70">
                    Termasuk pada paket <strong>Gold (Rp 80.000)</strong>. Atur sapaan, catatan, dan mode sesi.
                  </p>
                </div>
                <span className="nb-sticker bg-butter">
                  Aktif: {activePackage.id === 'gold' ? 'Tersedia' : 'Upgrade ke Gold'}
                </span>
              </div>

              <div className="space-y-4">
                {state.variants.map((v) => (
                  <div key={v.id} className="nb-card bg-white p-5 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h2 className="font-display font-bold text-lg">{v.internalName}</h2>
                        <p className="text-xs text-ink/70">{v.description}</p>
                      </div>
                      <Link
                        href={
                          activeTemplate.slug === 'scrapbook'
                            ? `/scrapbook?mode=user&v=${v.id}`
                            : `/preview/${activeTemplate.slug}?mode=user&v=${v.id}`
                        }
                        className="nb-btn-sm bg-mint px-3 py-1.5 text-xs"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        Preview Versi Ini
                      </Link>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <select
                        aria-label={`Mode sesi ${v.internalName}`}
                        value={v.overrides.sessionMode}
                        onChange={(e) =>
                          updateState((prev) => ({
                            ...prev,
                            variants: prev.variants.map((item) =>
                              item.id === v.id
                                ? {
                                    ...item,
                                    overrides: {
                                      ...item.overrides,
                                      sessionMode: e.target.value as SessionMode,
                                    },
                                  }
                                : item
                            ),
                          }))
                        }
                        className="nb-input text-xs"
                      >
                        <option value="all">all (Akad + Resepsi)</option>
                        <option value="akad_first">akad_first (Akad lebih awal)</option>
                        <option value="resepsi_only">resepsi_only (Resepsi saja)</option>
                      </select>
                      <input
                        type="text"
                        placeholder="Override sapaan tamu..."
                        value={v.overrides.greeting ?? ''}
                        onChange={(e) =>
                          updateState((prev) => ({
                            ...prev,
                            variants: prev.variants.map((item) =>
                              item.id === v.id
                                ? {
                                    ...item,
                                    overrides: { ...item.overrides, greeting: e.target.value || null },
                                  }
                                : item
                            ),
                          }))
                        }
                        className="nb-input text-xs"
                      />
                      <input
                        type="text"
                        placeholder="Catatan khusus acara..."
                        value={v.overrides.eventNote ?? ''}
                        onChange={(e) =>
                          updateState((prev) => ({
                            ...prev,
                            variants: prev.variants.map((item) =>
                              item.id === v.id
                                ? {
                                    ...item,
                                    overrides: { ...item.overrides, eventNote: e.target.value || null },
                                  }
                                : item
                            ),
                          }))
                        }
                        className="nb-input text-xs"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 8. PRIVACY & AUDIT LOG */}
          {tab === 'privacy' && (
            <div className="space-y-5">
              <h1 className="font-display font-bold text-2xl">Privacy &amp; Audit Log</h1>
              <div className="nb-card bg-white p-5 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {([
                    ['public', 'Publik', 'Siapa saja dapat membuka tautan.'],
                    ['link_only', 'Link-only', 'Hanya yang memiliki tautan langsung.'],
                    ['passcode', 'Kode Akses', 'Memerlukan kode sebelum membuka isi.'],
                  ] as [AccessMode, string, string][]).map(([mode, title, desc]) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => {
                        updateState((prev) => ({
                          ...prev,
                          privacy: { ...prev.privacy, accessMode: mode },
                        }));
                        addAuditLog(`Mode akses diubah ke ${title}`);
                        toast(`Mode Privacy: ${title}`, 'success');
                      }}
                      className={`nb-card-sm p-4 text-left ${
                        state.privacy.accessMode === mode ? 'bg-butter' : 'bg-paper'
                      }`}
                    >
                      <div className="font-display font-bold text-sm">{title}</div>
                      <p className="text-xs text-ink/70 mt-1">{desc}</p>
                    </button>
                  ))}
                </div>

                {state.privacy.accessMode === 'passcode' && (
                  <div className="nb-card-sm bg-sky/25 p-4 space-y-2">
                    <label htmlFor="demo-passcode" className="text-xs font-display font-bold uppercase">
                      Kode Akses Demo (Di produksi wajib di-hash bcrypt/argon2 di server!)
                    </label>
                    <input
                      id="demo-passcode"
                      type="text"
                      value={state.privacy.demoPasscode}
                      onChange={(e) =>
                        updateState((prev) => ({
                          ...prev,
                          privacy: { ...prev.privacy, demoPasscode: e.target.value },
                        }))
                      }
                      className="nb-input max-w-xs text-sm font-display font-bold tracking-widest"
                    />
                    <p className="text-[11px] text-ink/75">
                      Catatan kejujuran UX: Kode akses tidak mencegah screenshot atau perekaman layar.
                    </p>
                  </div>
                )}
              </div>

              <div className="nb-card bg-white p-5 space-y-3">
                <h2 className="font-display font-bold text-lg inline-flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  Audit Log Keamanan
                </h2>
                <ul className="space-y-2 text-xs">
                  {state.auditLogs.map((al) => (
                    <li
                      key={al.id}
                      className="flex items-center justify-between p-2.5 rounded border border-ink/20 bg-paper"
                    >
                      <span className="font-semibold">{al.action}</span>
                      <span className="text-ink/60">{al.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* 9. ADD-ONS HUB */}
          {tab === 'addons' && (
            <div className="space-y-4">
              <h1 className="font-display font-bold text-2xl">Add-ons Hub</h1>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {ADDONS.map((a) => (
                  <div
                    key={a.id}
                    className={`nb-card p-5 space-y-2 ${a.comingSoon ? 'bg-softpaper opacity-85' : 'bg-white'}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="font-display font-bold text-base">{a.name}</h2>
                      {a.comingSoon ? (
                        <span className="nb-sticker bg-white text-ink/65">Coming Soon</span>
                      ) : (
                        <span className="nb-sticker bg-mint">Aktif · {a.includedIn}</span>
                      )}
                    </div>
                    <p className="text-xs text-ink/75 leading-relaxed">{a.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 10. PESANAN & NOTIFIKASI */}
          {tab === 'pesanan' && (
            <div className="space-y-6">
              <div className="nb-card bg-white p-5 space-y-3">
                <h1 className="font-display font-bold text-2xl">Riwayat Pesanan</h1>
                <div className="space-y-2.5">
                  {state.orders.map((o) => (
                    <div
                      key={o.orderNumber}
                      className="nb-card-sm bg-paper p-3.5 flex flex-wrap items-center justify-between gap-2 text-xs"
                    >
                      <div>
                        <div className="font-mono font-bold text-sm">{o.orderNumber}</div>
                        <div className="text-ink/70">
                          Paket {o.packageId.toUpperCase()} · {o.createdAt}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-display font-bold text-sm">{formatIDR(o.total)}</div>
                        <span className="nb-sticker bg-mint text-[10px]">{o.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="nb-card bg-white p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="font-display font-bold text-lg">Notifikasi</h2>
                  <button
                    type="button"
                    onClick={() =>
                      updateState((prev) => ({
                        ...prev,
                        notifications: prev.notifications.map((n) => ({ ...n, read: true })),
                      }))
                    }
                    className="text-xs font-bold text-tomato hover:underline"
                  >
                    Tandai semua dibaca
                  </button>
                </div>
                <div className="space-y-2">
                  {state.notifications.map((n) => (
                    <div
                      key={n.id}
                      className={`nb-card-sm p-3 text-xs ${n.read ? 'bg-paper' : 'bg-butter/50'}`}
                    >
                      <div className="flex justify-between font-bold">
                        <span>{n.title}</span>
                        <span className="text-ink/55">{n.time}</span>
                      </div>
                      <p className="text-ink/75 mt-0.5">{n.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Edit Guest Native Dialog Modal */}
      <Modal
        open={Boolean(editingGuest)}
        onClose={() => setEditingGuest(null)}
        titleId="edit-guest-title"
        title="Edit Data Tamu"
      >
        {editingGuest && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              updateState((prev) => ({
                ...prev,
                guests: prev.guests.map((g) => (g.id === editingGuest.id ? editingGuest : g)),
              }));
              setEditingGuest(null);
              toast('Data tamu diperbarui.', 'success');
            }}
            className="space-y-3"
          >
            <input
              type="text"
              required
              value={editingGuest.name}
              onChange={(e) => setEditingGuest({ ...editingGuest, name: e.target.value })}
              className="nb-input"
              aria-label="Nama tamu"
            />
            <div className="grid grid-cols-2 gap-3">
              <select
                value={editingGuest.rsvp}
                onChange={(e) =>
                  setEditingGuest({ ...editingGuest, rsvp: e.target.value as RsvpStatus })
                }
                className="nb-input"
                aria-label="Status RSVP"
              >
                <option value="Hadir">Hadir</option>
                <option value="Ragu">Ragu</option>
                <option value="Tidak Hadir">Tidak Hadir</option>
                <option value="Belum">Belum</option>
              </select>
              <input
                type="number"
                min={0}
                max={10}
                value={editingGuest.count}
                onChange={(e) =>
                  setEditingGuest({ ...editingGuest, count: Number(e.target.value) })
                }
                className="nb-input"
                aria-label="Jumlah tamu"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingGuest(null)}
                className="nb-btn-sm bg-white px-4 py-2 text-xs"
              >
                Batal
              </button>
              <button type="submit" className="nb-btn-sm bg-tomato text-white px-4 py-2 text-xs">
                Simpan
              </button>
            </div>
          </form>
        )}
      </Modal>

      {/* Confirm Delete Native Dialog Modal */}
      <Modal
        open={Boolean(deletingGuest)}
        onClose={() => setDeletingGuest(null)}
        titleId="delete-guest-title"
        title="Hapus Tamu?"
      >
        {deletingGuest && (
          <div className="space-y-4">
            <p className="text-sm text-ink/80">
              Apakah Anda yakin ingin menghapus <strong>{deletingGuest.name}</strong> dari daftar
              tamu?
            </p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                autoFocus
                onClick={() => setDeletingGuest(null)}
                className="nb-btn-sm bg-white px-4 py-2 text-xs"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => {
                  updateState((prev) => ({
                    ...prev,
                    guests: prev.guests.filter((g) => g.id !== deletingGuest.id),
                  }));
                  setDeletingGuest(null);
                  toast('Tamu dihapus.', 'default');
                }}
                className="nb-btn-sm bg-tomato text-white px-4 py-2 text-xs"
              >
                Ya, Hapus
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
