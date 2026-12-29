import { NextResponse } from 'next/server';

// Payment gateway integration is intentionally disabled for now.
// Re-enable when Midtrans credentials and production billing are ready.
export async function POST() {
  return NextResponse.json(
    {
      ok: false,
      disabled: true,
      message: 'Integrasi pembayaran (Midtrans) sedang dinonaktifkan sementara.',
    },
    { status: 503 }
  );
}
