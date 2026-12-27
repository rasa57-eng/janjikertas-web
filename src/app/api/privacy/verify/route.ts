import crypto from 'crypto';
import { NextResponse } from 'next/server';
import { z } from 'zod';

const verifySchema = z.object({
  invitationSlug: z.string().min(1),
  passcode: z.string().min(4).max(32),
});

// Skeleton endpoint showing timing-safe scrypt hash verification for production.
// In production: load passcode_hash from public.invitation_access_settings,
// enforce DB/Redis rate limiting, and set an HttpOnly Secure session cookie.
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = verifySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Format kode akses tidak valid' }, { status: 400 });
    }

    const demoSalt = 'janjikertas-demo-salt';
    const expectedHash = crypto.scryptSync('2027', demoSalt, 32);
    const providedHash = crypto.scryptSync(parsed.data.passcode, demoSalt, 32);
    const valid = crypto.timingSafeEqual(expectedHash, providedHash);

    if (!valid) {
      return NextResponse.json({ ok: false, error: 'Kode akses tidak cocok' }, { status: 401 });
    }

    return NextResponse.json({
      ok: true,
      note: 'Endpoint skeleton siap dihubungkan ke Supabase + Redis rate limiting + HttpOnly cookie.',
    });
  } catch {
    return NextResponse.json({ error: 'Permintaan tidak dapat diproses' }, { status: 400 });
  }
}
