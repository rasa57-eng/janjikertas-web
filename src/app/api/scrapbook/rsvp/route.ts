import { NextResponse } from 'next/server';
import { z } from 'zod';

const rsvpSchema = z.object({
  name: z.string().trim().min(1).max(120),
  attendance: z.string().trim().min(1).max(40),
  guestCount: z.union([z.number(), z.string()]).optional(),
  message: z.string().trim().min(1).max(800),
});

interface ScrapbookWishRow {
  nama: string;
  kehadiran: string;
  jumlah: number;
  ucapan: string;
  waktu: string;
}

// Default seed wishes replacing the legacy Google Sheet tab.
// Ready to be backed by Supabase `public.rsvp_messages` once connected.
const WISHES_STORE: ScrapbookWishRow[] = [
  {
    nama: 'Budi Santoso',
    kehadiran: 'Hadir',
    jumlah: 2,
    ucapan: 'Selamat menempuh hidup baru! Semoga menjadi keluarga yang selalu hangat, rukun, dan penuh berkah.',
    waktu: '2026-12-28T08:15:00+07:00',
  },
  {
    nama: 'Nadia Putri',
    kehadiran: 'Hadir',
    jumlah: 2,
    ucapan: 'Ikut terharu melihat perjalanan kalian! Tidak sabar hadir di hari bahagia nanti.',
    waktu: '2026-12-28T10:30:00+07:00',
  },
  {
    nama: 'Arif Hidayat',
    kehadiran: 'Tidak Hadir',
    jumlah: 0,
    ucapan: 'Mohon maaf belum bisa hadir langsung. Doa terbaik selalu untuk kalian berdua!',
    waktu: '2026-12-28T14:00:00+07:00',
  },
];

export async function GET() {
  return NextResponse.json({ ok: true, data: WISHES_STORE });
}

export async function POST(req: Request) {
  try {
    const raw = await req.text();
    const payload = JSON.parse(raw);
    const parsed = rsvpSchema.safeParse(payload);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: 'Data RSVP tidak valid' },
        { status: 400 }
      );
    }

    const row: ScrapbookWishRow = {
      nama: parsed.data.name,
      kehadiran: parsed.data.attendance,
      jumlah: Number(parsed.data.guestCount ?? 1) || 0,
      ucapan: parsed.data.message,
      waktu: new Date().toISOString(),
    };

    WISHES_STORE.push(row);
    return NextResponse.json({ ok: true, data: row });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Permintaan tidak dapat diproses' },
      { status: 400 }
    );
  }
}
