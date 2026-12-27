-- JanjiKertas Seed Data (Silver 50rb & Gold 80rb)
insert into public.packages (id, name, price_idr, duration_months) values
  ('silver', 'Silver', 50000, 6),
  ('gold', 'Gold', 80000, 6)
on conflict (id) do update set
  name = excluded.name,
  price_idr = excluded.price_idr,
  duration_months = excluded.duration_months;

insert into public.addon_catalog (code, name, description, release_status, included_in_packages) values
  ('privacy', 'Privacy', 'Kontrol akses undangan (Publik, Link-only, Kode Akses).', 'available', '{silver,gold}'),
  ('livestream', 'Live Streaming', 'Jadwal dan tautan siaran langsung acara.', 'available', '{silver,gold}'),
  ('split', 'Split Undangan', 'Beberapa versi undangan untuk kelompok tamu berbeda.', 'available', '{gold}'),
  ('bilingual', 'Bilingual (ID/EN)', 'Ganti bahasa undangan secara instan.', 'coming_soon', '{}'),
  ('registry', 'Wedding Registry', 'Daftar hadiah dengan tautan toko.', 'coming_soon', '{}'),
  ('dresscode', 'Dress Code Palette', 'Swatch warna busana untuk tamu.', 'coming_soon', '{}'),
  ('qrcheckin', 'QR Check-in & Guestbook', 'Scanner kehadiran & status VIP.', 'coming_soon', '{}')
on conflict (code) do update set
  release_status = excluded.release_status,
  included_in_packages = excluded.included_in_packages;
