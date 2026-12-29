import { createClient, isSupabaseConfigured } from './client';
import type { CompressedImageResult } from '@/lib/image-compression';

export interface UploadedMediaRecord {
  storagePath: string;
  publicUrl?: string;
  mimeType: string;
  sizeBytes: number;
  width: number;
  height: number;
}

/**
 * Mengunggah hasil kompresi WebP/JPEG ke Supabase Storage bucket `invitation-media`
 * mengikuti struktur policy isolasi tenant: `{ownerId}/{invitationId}/{slot}/{filename}`.
 * Jika env Supabase belum diset, mengembalikan null agar UI tetap berjalan dalam mode DEMO.
 */
export async function uploadCompressedMedia(params: {
  ownerId: string;
  invitationId: string;
  slot: 'cover' | 'bride' | 'groom' | 'gallery';
  compressed: CompressedImageResult;
}): Promise<UploadedMediaRecord | null> {
  if (!isSupabaseConfigured()) {
    return null;
  }

  const supabase = createClient();
  const ext = params.compressed.mimeType === 'image/webp' ? 'webp' : 'jpg';
  const fileName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const storagePath = `${params.ownerId}/${params.invitationId}/${params.slot}/${fileName}`;

  const { error } = await supabase.storage
    .from('invitation-media')
    .upload(storagePath, params.compressed.file, {
      contentType: params.compressed.mimeType,
      upsert: false,
    });

  if (error) {
    throw new Error(`Gagal upload ke Supabase Storage: ${error.message}`);
  }

  const { data } = supabase.storage
    .from('invitation-media')
    .getPublicUrl(storagePath);

  return {
    storagePath,
    publicUrl: data.publicUrl,
    mimeType: params.compressed.mimeType,
    sizeBytes: params.compressed.compressedSizeBytes,
    width: params.compressed.width,
    height: params.compressed.height,
  };
}
