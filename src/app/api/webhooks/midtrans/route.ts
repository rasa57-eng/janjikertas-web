import crypto from 'crypto';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const payload = await req.json();
  const { order_id, status_code, gross_amount, signature_key, transaction_id, transaction_status } = payload;

  const serverKey = process.env.MIDTRANS_SERVER_KEY;
  if (!serverKey) {
    return NextResponse.json({ error: 'Server key not configured' }, { status: 500 });
  }

  // Verify Midtrans SHA-512 signature
  const expected = crypto
    .createHash('sha512')
    .update(`${order_id}${status_code}${gross_amount}${serverKey}`)
    .digest('hex');

  if (signature_key !== expected) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 403 });
  }

  // NOTE: Insert transaction_id into payment_events with UNIQUE constraint
  // to ensure idempotency, then update orders.status inside a DB transaction.
  const isPaid = transaction_status === 'settlement' || transaction_status === 'capture';
  return NextResponse.json({ ok: true, order_id, transaction_id, paid: isPaid });
}
