import { NextResponse } from 'next/server';
import { z } from 'zod';
import { PACKAGES, PROMO_CODES, TEMPLATES } from '@/lib/data';

const createOrderSchema = z.object({
  packageId: z.enum(['silver', 'gold']),
  templateId: z.string().min(1),
  customerName: z.string().min(2).max(120),
  customerEmail: z.string().email(),
  customerPhone: z.string().min(8).max(20),
  paymentMethod: z.enum(['qris', 'va_bca', 'ewallet']),
  promoCode: z.string().optional(),
});

// Server-side authoritative pricing calculation — NEVER trust client totals!
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = createOrderSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Data pesanan tidak valid', details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const pkg = PACKAGES.find((p) => p.id === parsed.data.packageId);
    const tpl = TEMPLATES.find((t) => t.id === parsed.data.templateId);
    if (!pkg || !tpl) {
      return NextResponse.json({ error: 'Paket atau desain tidak ditemukan' }, { status: 404 });
    }

    const normalizedPromo = parsed.data.promoCode?.trim().toUpperCase() || '';
    const promo = PROMO_CODES[normalizedPromo];
    const subtotal = pkg.price;
    const discount = promo ? promo.discount : 0;
    const total = Math.max(0, subtotal - discount);

    const orderNumber = `JK-${new Date().toISOString().slice(0, 10).replaceAll('-', '')}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;

    return NextResponse.json({
      ok: true,
      mode: 'demo',
      order: {
        orderNumber,
        packageId: pkg.id,
        templateId: tpl.id,
        customerName: parsed.data.customerName,
        customerEmail: parsed.data.customerEmail,
        customerPhone: parsed.data.customerPhone,
        paymentMethod: parsed.data.paymentMethod,
        subtotal,
        discount,
        total,
        status: 'Lunas (DEMO)',
        createdAt: new Date().toISOString().slice(0, 10),
      },
    });
  } catch {
    return NextResponse.json({ error: 'Permintaan tidak dapat diproses' }, { status: 400 });
  }
}
