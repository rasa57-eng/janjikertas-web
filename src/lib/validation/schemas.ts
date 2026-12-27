import { z } from 'zod';

export const httpUrlSchema = z
  .string()
  .trim()
  .url('URL tidak valid')
  .refine((val) => val.startsWith('https://') || val.startsWith('http://'), {
    message: 'Tautan harus menggunakan https:// atau http://',
  });

export const coupleProfileSchema = z.object({
  bride_name: z.string().min(2).max(120),
  bride_nick: z.string().min(1).max(40),
  bride_father: z.string().max(100).optional().nullable(),
  bride_mother: z.string().max(100).optional().nullable(),
  bride_child_order: z.string().max(40).optional().nullable(),
  groom_name: z.string().min(2).max(120),
  groom_nick: z.string().min(1).max(40),
  groom_father: z.string().max(100).optional().nullable(),
  groom_mother: z.string().max(100).optional().nullable(),
  groom_child_order: z.string().max(40).optional().nullable(),
  show_parents: z.boolean().default(true),
});

export const eventDetailsSchema = z.object({
  event_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  akad_venue: z.string().max(150).optional(),
  akad_time: z.string().max(60).optional(),
  resepsi_venue: z.string().max(150).optional(),
  resepsi_time: z.string().max(60).optional(),
  address: z.string().max(300).optional(),
});

export const liveStreamSchema = z.object({
  livestream_enabled: z.boolean(),
  livestream_platform: z.string().max(60).optional(),
  livestream_schedule: z.string().max(80).optional(),
  livestream_url: httpUrlSchema.optional().or(z.literal('')),
});

export const privacyPasscodeSchema = z.object({
  access_mode: z.enum(['public', 'link_only', 'passcode']),
  passcode: z.string().min(4).max(32).optional(),
});
