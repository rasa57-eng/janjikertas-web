(function() {
  if (typeof window === "undefined") return;
  if (document.body.dataset.scrapbookBooted === "1") return;
  document.body.dataset.scrapbookBooted = "1";
/* =====================================================================
       KONFIGURASI KONTEN DINAMIS — Ubah nilai di bawah dengan data asli Anda
       Tip: Nama tamu juga otomatis terbaca dari URL parameter ?to=Nama+Tamu
    ===================================================================== */
const ASSET_URLS = {
story1: '/templates/scrapbook/img-01.webp',
story2: '/templates/scrapbook/img-02.webp',
story3: '/templates/scrapbook/img-03.webp',
story4: '/templates/scrapbook/img-04.webp',
story5: '/templates/scrapbook/img-05.webp',
story6: '/templates/scrapbook/img-06.webp',
couple: '/templates/scrapbook/img-07.webp',
bench: '/templates/scrapbook/img-08.webp',
gramophone: '/templates/scrapbook/img-09.webp',
rings: '/templates/scrapbook/img-10.webp',
car: '/templates/scrapbook/img-11.webp',
gift: '/templates/scrapbook/img-12.webp',
};

const WEDDING_CONFIG = {
groomFull: 'Anisa Widhianti Kusuma Wardani',
groomNick: 'Anisa',
groomNickHandle: 'Putri Pertama',
groomParents: 'dari Bapak Sih Widhi Kodratono (Didik) & Ibu Titin Suci Rahayuningsih',

brideFull: 'Rahulfajri Ash-Shaffan Yahya',
brideNick: 'Rahul',
brideNickHandle: 'Putra Ketiga',
brideParents: 'dari Bapak Yahya (Alm.) & Ibu Romiyati',

eventDateDisplay: '19 Maret 2027',
weddingDateISO: '2027-03-19T08:00:00+07:00',

quoteText: 'Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang.',
quoteSource: '(QS. Ar-Rum: 21)',

akadTitle: 'Akad Nikah',
akadDate: 'Jumat, 19 Maret 2027',
akadTime: '07.00 – 11.00 WIB',
akadLocation: 'Jalan Mayjend Sungkono Gg VI No.59 RT 03 RW 01, Kel.Buring, Kec.Kedungkandang, Kota Malang',
akadMapUrl: 'https://maps.app.goo.gl/wceaCThVeMVucEqQ8?g_st=ac',

resepsiTitle: 'Resepsi Pernikahan',
resepsiDate: 'Jumat, 19 Maret 2027',
resepsiTime: '13.00 – 15.30 WIB',
resepsiLocation: 'Jalan Mayjend Sungkono Gg VI No.59 RT 03 RW 01, Kel.Buring, Kec.Kedungkandang, Kota Malang',
resepsiMapUrl: 'https://maps.app.goo.gl/wceaCThVeMVucEqQ8?g_st=ac',

story: [{
num: '01',
year: 'Masa SMA',
title: 'Pertemuan Pertama',
theme: 'Dua Murid, Satu Kelas',
body: 'Bermula di bangku kelas SMA yang hangat—satu duduk di baris depan, satu tepat di belakangnya. Dari sapaan sederhana dan catatan yang saling dipinjam, tumbuh kedekatan yang tak pernah kami duga.',
img: ASSET_URLS.story1,
alt: 'Ilustrasi pertemuan pertama di kelas SMA: siswa berkacamata di baris depan menoleh hangat ke siswi berhijab putih di belakangnya',
side: 'left',
tape: 'story-tape--left'
},
{
num: '02',
year: 'Jam Istirahat',
title: 'Berpapasan di Koridor',
theme: 'Mencari Alasan untuk Bertemu',
body: 'Setiap bel istirahat berbunyi, selalu ada alasan kecil untuk menghampiri. Obrolan singkat di koridor sekolah yang diterpa cahaya matahari perlahan menjadi momen paling ditunggu.',
img: ASSET_URLS.story2,
alt: 'Ilustrasi jam istirahat di koridor sekolah: siswa berkacamata menghampiri siswi berhijab dengan senyum hangat',
side: 'right',
tape: 'story-tape--right story-tape--burgundy'
},
{
num: '03',
year: 'Sahabat Sekolah',
title: 'Tawa & Cerita Bersama',
theme: 'Tumbuh Lebih Dekat',
body: 'Di tengah riuh tawa sahabat-sahabat SMA, berbagi camilan dan cerita di halaman sekolah membuat hari-hari remaja terasa ringan—dan kebahagiaan selalu terasa lebih lengkap saat dibagi.',
img: ASSET_URLS.story3,
alt: 'Ilustrasi berkumpul dan tertawa bersama sahabat SMA di bangku halaman sekolah sambil berbagi camilan',
side: 'left',
tape: 'story-tape--left story-tape--sage'
},
{
num: '04',
year: 'Petualangan Alam',
title: 'Jejak di Luar Kelas',
theme: 'Kenangan Melampaui Ruang Belajar',
body: 'Dari bukit hijau hingga pemandangan pegunungan berkabut, kami menjelajah alam bersama teman-teman. Angin sejuk, ransel penuh cerita, dan foto sederhana menyimpan kenangan yang tak lekang waktu.',
img: ASSET_URLS.story4,
alt: 'Ilustrasi petualangan alam di perbukitan pegunungan bersama teman-teman dengan ransel dan pakaian santai',
side: 'right',
tape: 'story-tape--right'
},
{
num: '05',
year: 'Bangku Kuliah',
title: 'Dua Jalan, Satu Tujuan',
theme: 'Tumbuh & Saling Mendukung',
body: 'Memasuki dunia perkuliahan, kami menapaki bidang yang berbeda—satu merakit rangkaian robotika, satu mendalami ilmu kebidanan. Meski berbeda ruang belajar, doa dan dukungan tetap menyatukan langkah.',
img: ASSET_URLS.story5,
alt: 'Ilustrasi split-scene kuliah: pria berkacamata merakit robotika dan wanita berhijab mempelajari ilmu kebidanan',
side: 'left',
tape: 'story-tape--left story-tape--burgundy'
},
{
num: '06',
year: '2027',
title: 'Memilih Selamanya',
theme: 'Janji Kami di Tahun 2027',
body: 'Setelah semua kenangan, jarak, dan proses tumbuh bersama, kini kami melangkah mantap menuju babak baru. Pada 2027, kami memilih saling menjaga untuk selamanya dalam satu ikatan suci.',
img: ASSET_URLS.story6,
alt: 'Ilustrasi pernikahan romantis tahun 2027: pengantin pria berkacamata berjas burgundy dan pengantin wanita berhijab krem di bawah lengkung bunga',
side: 'right',
tape: 'story-tape--right story-tape--sage'
}],

gallery: [{
img: ASSET_URLS.bench,
caption: 'Sore di Bangku Taman',
sub: 'Ganti dengan foto pertama Anda bersama pasangan.',
wide: true
},
{
img: ASSET_URLS.gramophone,
caption: 'Kopi & Lagu Klasik',
sub: 'Momen santai penuh tawa.',
wide: false
},
{
img: ASSET_URLS.rings,
caption: 'Sepasang Cincin',
sub: 'Simbol janji menuju pelaminan.',
wide: false
},
{
img: ASSET_URLS.car,
caption: 'Menuju Hari Bahagia',
sub: 'Siap menyambut babak baru bersama.',
wide: true
}],

giftAccounts: [{
bank: 'Bank Mandiri',
number: '1440025831519',
holder: 'a.n. RAHULFAJRI ASHSHAFFAN YAHYA'
},
{
bank: 'Bank BCA',
number: '0620770442',
holder: 'a.n. ANISA WIDHIANTI KUSUMA W'
}],
giftAddress: 'Jalan Mayjend Sungkono Gg VI No.59 RT 03 RW 01, Kel.Buring, Kec.Kedungkandang, Kota Malang',

// Tempel URL Web App hasil deploy Google Apps Script dari spreadsheet:
// https://docs.google.com/spreadsheets/d/1IQcHgcXLXwQrSQW7ggQzq2hsB8P_UXNXqlmAsBPtDfE/edit
rsvpSheetUrl: '/api/scrapbook/rsvp',
// Settingan fitur Nama & Link Tamu Custom + Collect Data Perangkat dari tab Daftar_Tamu:
// enableCustomGuest: true  = ubah "Tamu Undangan" menjadi nama & link tamu dari spreadsheet + collect data perangkat
// enableCustomGuest: false = nonaktifkan fitur ini (tetap tampil "Tamu Undangan" & tidak mengirim data perangkat)
enableCustomGuest: false,
// showGuestLink: true = tampilkan juga link unik tamu di bawah namanya pada sampul
showGuestLink: false,
// requireGuestId: false  = wajib pakai ?id=KODE terdaftar (kunci akses tamu & perangkat)
// requireGuestId: false = tetap bisa dibuka untuk pratinjau walau tanpa ?id=
requireGuestId: false
};

/* Sinkronisasi otomatis dengan Editor Dashboard JanjiKertas HANYA saat ?mode=user */
try {
  const params = new URLSearchParams(window.location.search);
  const isUserPreview = params.get('mode') === 'user';
  const rawState = isUserPreview ? window.localStorage.getItem('janjikertas_next_state_v1') : null;
  if (rawState) {
    const parsed = JSON.parse(rawState);
    const inv = parsed && parsed.invitation;
    if (inv) {
      // Pada markup asli template Scrapbook, slot groom* menampilkan mempelai wanita & bride* mempelai pria
      if (inv.brideName) WEDDING_CONFIG.groomFull = inv.brideName;
      if (inv.brideNick) WEDDING_CONFIG.groomNick = inv.brideNick;
      if (inv.brideChildOrder) WEDDING_CONFIG.groomNickHandle = inv.brideChildOrder;
      if (inv.showParents === false) {
        WEDDING_CONFIG.groomParents = '';
        WEDDING_CONFIG.brideParents = '';
      } else {
        if (inv.brideFather || inv.brideMother) {
          WEDDING_CONFIG.groomParents = 'dari ' + [inv.brideFather, inv.brideMother].filter(Boolean).join(' & ');
        }
        if (inv.groomFather || inv.groomMother) {
          WEDDING_CONFIG.brideParents = 'dari ' + [inv.groomFather, inv.groomMother].filter(Boolean).join(' & ');
        }
      }

      if (inv.groomName) WEDDING_CONFIG.brideFull = inv.groomName;
      if (inv.groomNick) WEDDING_CONFIG.brideNick = inv.groomNick;
      if (inv.groomChildOrder) WEDDING_CONFIG.brideNickHandle = inv.groomChildOrder;

      if (inv.quote) {
        WEDDING_CONFIG.quoteText = inv.quote;
      }

      if (inv.dateISO) {
        WEDDING_CONFIG.weddingDateISO = inv.dateISO + 'T08:00:00+07:00';
        try {
          const dt = new Date(inv.dateISO + 'T08:00:00+07:00');
          WEDDING_CONFIG.eventDateDisplay = new Intl.DateTimeFormat('id-ID', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
          }).format(dt);
          const fullDate = new Intl.DateTimeFormat('id-ID', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric'
          }).format(dt);
          WEDDING_CONFIG.akadDate = fullDate;
          WEDDING_CONFIG.resepsiDate = fullDate;
        } catch (e) {}
      }

      if (inv.akadTime) WEDDING_CONFIG.akadTime = inv.akadTime;
      if (inv.akadVenue || inv.address) {
        WEDDING_CONFIG.akadLocation = [inv.akadVenue, inv.address].filter(Boolean).join(' — ');
      }
      if (inv.resepsiTime) WEDDING_CONFIG.resepsiTime = inv.resepsiTime;
      if (inv.resepsiVenue || inv.address) {
        WEDDING_CONFIG.resepsiLocation = [inv.resepsiVenue, inv.address].filter(Boolean).join(' — ');
      }
      if (inv.address) WEDDING_CONFIG.giftAddress = inv.address;

      if (inv.bankName && inv.bankNumber) {
        WEDDING_CONFIG.giftAccounts = [
          {
            bank: 'Bank ' + inv.bankName,
            number: inv.bankNumber,
            holder: 'a.n. ' + (inv.bankHolder || inv.brideName || 'Mempelai')
          }
        ];
      }
    }
  }
} catch (err) {
  console.warn('Gagal menyinkronkan data Editor ke Scrapbook:', err);
}

const STORAGE_KEY = 'vintage_wedding_wishes_v1';

/* Safe localStorage helpers */
function loadWishes() {
try {
const raw = localStorage.getItem(STORAGE_KEY);
if (raw) return JSON.parse(raw);
} catch (e) {}
return [{
name: 'Keluarga Besar Sahabat',
attendance: 'Hadir',
guests: 2,
message: 'Selamat menempuh hidup baru! Semoga selalu diberkahi kebahagiaan, kehangatan, dan cinta sepanjang masa.',
time: 'Contoh ucapan'
}];
}

function saveWishes(list) {
try {
localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
} catch (e) {}
}

/* Toast */
let toastTimer = null;
function showToast(msg) {
const el = document.getElementById('toast');
el.textContent = msg;
el.classList.add('is-visible');
clearTimeout(toastTimer);
toastTimer = setTimeout(() => el.classList.remove('is-visible'), 2600);
}

/* Copy to clipboard with fallback */
function copyText(text, label) {
const clean = text.replace(/\s+/g, '');
if (navigator.clipboard && navigator.clipboard.writeText) {
navigator.clipboard.writeText(clean)
.then(() => showToast(`${label} disalin!`))
.catch(() => fallbackCopy(clean, label));
} else {
fallbackCopy(clean, label);
}
}

function fallbackCopy(text, label) {
const ta = document.createElement('textarea');
ta.value = text;
ta.style.position = 'fixed';
ta.style.left = '-9999px';
document.body.appendChild(ta);
ta.select();
try {
document.execCommand('copy');
showToast(`${label} disalin!`);
} catch (e) {
showToast('Gagal menyalin otomatis. Silakan salin manual.');
}
document.body.removeChild(ta);
}

/* Escape HTML for user wishes */
function escapeHtml(str) {
return String(str)
.replace(/&/g, '&amp;')
.replace(/</g, '&lt;')
.replace(/>/g, '&gt;')
.replace(/"/g, '&quot;')
.replace(/'/g, '&#39;');
}

/* Populate dynamic fields */
function applyAssets() {
document.querySelectorAll('img[data-asset]').forEach(img => {
const key = img.getAttribute('data-asset');
if (ASSET_URLS[key]) img.src = ASSET_URLS[key];
});
}

function bindConfig() {
applyAssets();
document.querySelectorAll('[data-bind]').forEach(el => {
const key = el.getAttribute('data-bind');
if (WEDDING_CONFIG[key] !== undefined) {
el.textContent = WEDDING_CONFIG[key];
}
});

const akadMapEl = document.getElementById('akad-map-link');
const resepsiMapEl = document.getElementById('resepsi-map-link');
if (akadMapEl) akadMapEl.href = WEDDING_CONFIG.akadMapUrl;
if (resepsiMapEl) resepsiMapEl.href = WEDDING_CONFIG.resepsiMapUrl;

// Guest name from URL ?to= hanya dipakai jika fitur custom guest spreadsheet dimatikan
const params = new URLSearchParams(window.location.search);
if (!WEDDING_CONFIG.enableCustomGuest) {
const guest = params.get('to');
if (guest && guest.trim()) {
const cleanGuest = guest.trim().slice(0, 60);
const guestCoverEl = document.getElementById('cover-guest-name');
const rsvpNameEl = document.getElementById('rsvp-name');
if (guestCoverEl) guestCoverEl.textContent = cleanGuest;
if (rsvpNameEl) rsvpNameEl.value = cleanGuest;
}
}
}

/* Render Timeline */
function drawOrganicTimelinePath() {
const container = document.getElementById('organic-timeline');
const svg = document.getElementById('organic-timeline-svg');
const glow = document.getElementById('organic-path-glow');
const main = document.getElementById('organic-path-main');
const dash = document.getElementById('organic-path-dash');
const panels = container ? container.querySelectorAll('.story-panel'): [];
if (!container || !svg || !glow || !main || !dash || panels.length === 0) return;

const cRect = container.getBoundingClientRect();
const w = Math.max(container.scrollWidth, cRect.width);
const h = Math.max(container.scrollHeight, cRect.height);
if (w <= 0 || h <= 0) return;

svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
const cx = w / 2;
const amp = Math.min(Math.max(w * 0.055, 16), 34);

// Continuous wavy S-curve flowing down the center, hugging each zigzag illustration
const pts = [{
x: cx + amp * 0.35,
y: 6
}];
panels.forEach((p, idx) => {
const r = p.getBoundingClientRect();
const midY = (r.top - cRect.top) + r.height * 0.5;
// Panel 0 (right) -> bend left; Panel 1 (left) -> bend right; etc.
const dir = idx % 2 === 0 ? -1: 1;
pts.push({
x: cx + dir * amp, y: midY
});
});
pts.push({
x: cx - amp * 0.2, y: h - 6
});

let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
for (let i = 1; i < pts.length; i++) {
const prev = pts[i - 1];
const curr = pts[i];
const dy = curr.y - prev.y;
const cp1x = prev.x;
const cp1y = prev.y + dy * 0.45;
const cp2x = curr.x;
const cp2y = prev.y + dy * 0.55;
d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${curr.x.toFixed(1)} ${curr.y.toFixed(1)}`;
}

glow.setAttribute('d', d);
main.setAttribute('d', d);
dash.setAttribute('d', d);
}

function renderTimeline() {
const wrap = document.getElementById('timeline-container');
if (!wrap) return;
wrap.innerHTML = WEDDING_CONFIG.story.map((item, idx) => {
const tape = item.tape || (idx % 2 === 0 ? 'story-tape--right': 'story-tape--left');
return `
<article class="story-panel reveal">
<div class="story-cutout">
<div class="story-tape ${tape}" aria-hidden="true"></div>
<div class="story-media">
<img src="${item.img}" alt="${escapeHtml(item.alt)}" loading="lazy" />
</div>
</div>
</article>
`;
}).join('');

requestAnimationFrame(drawOrganicTimelinePath);
setTimeout(drawOrganicTimelinePath, 250);
if (window.ResizeObserver) {
const c = document.getElementById('organic-timeline');
if (c && !window.__storyRO) {
window.__storyRO = new ResizeObserver(() => requestAnimationFrame(drawOrganicTimelinePath));
window.__storyRO.observe(c);
}
}
window.addEventListener('resize', () => requestAnimationFrame(drawOrganicTimelinePath));
}

/* Render Gallery */
function renderGallery() {
const wrap = document.getElementById('gallery-container');
if (!wrap) return;
wrap.innerHTML = WEDDING_CONFIG.gallery.map((g, idx) => `
<button type="button" class="polaroid ${g.wide ? 'polaroid--wide': ''}" data-gallery-idx="${idx}" aria-label="Buka foto: ${escapeHtml(g.caption)}">
<div class="washi-tape ${idx % 2 === 0 ? '': 'washi-tape--rose'}" style="width:68px; height:18px; top:-9px;" aria-hidden="true"></div>
<div class="polaroid-img">
<img src="${g.img}" alt="${escapeHtml(g.caption)}" loading="lazy" />
</div>
<p class="polaroid-caption">${escapeHtml(g.caption)}</p>
</button>
`).join('');

wrap.querySelectorAll('[data-gallery-idx]').forEach(btn => {
btn.addEventListener('click', () => {
const item = WEDDING_CONFIG.gallery[Number(btn.dataset.galleryIdx)];
openLightbox(item);
});
});
}

/* Lightbox */
const lightbox = document.getElementById('lightbox');
function openLightbox(item) {
document.getElementById('lightbox-img').src = item.img;
document.getElementById('lightbox-img').alt = item.caption;
document.getElementById('lightbox-caption').textContent = item.caption;
document.getElementById('lightbox-sub').textContent = item.sub;
lightbox.classList.add('is-open');
}
function closeLightbox() {
lightbox.classList.remove('is-open');
}
document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', e => {
if (e.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', e => {
if (e.key === 'Escape' && lightbox.classList.contains('is-open')) closeLightbox();
});

/* Render Gift Accounts */
function renderGifts() {
const wrap = document.getElementById('gift-accounts');
if (!wrap) return;
wrap.innerHTML = WEDDING_CONFIG.giftAccounts.map((acc, i) => `
<div class="account-box">
<p class="account-bank">${escapeHtml(acc.bank)}</p>
<p class="account-number">${escapeHtml(acc.number)}</p>
<p class="account-holder">${escapeHtml(acc.holder)}</p>
<button type="button" class="btn btn-secondary" data-copy-idx="${i}">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16" aria-hidden="true">
<rect x="9" y="9" width="13" height="13" rx="2"/>
<path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
</svg>
Salin Nomor
</button>
</div>
`).join('');

wrap.querySelectorAll('[data-copy-idx]').forEach(btn => {
btn.addEventListener('click', () => {
const acc = WEDDING_CONFIG.giftAccounts[Number(btn.dataset.copyIdx)];
copyText(acc.number, `Nomor ${acc.bank}`);
});
});
}

/* Render Wishes */
let wishes = loadWishes();
function renderWishes() {
const list = document.getElementById('wishes-list');
const count = document.getElementById('wishes-count');
if (!list || !count) return;
count.textContent = `${wishes.length} ucapan`;

list.innerHTML = wishes.map(w => {
let badgeClass = 'wish-badge--hadir';
if (w.attendance === 'Tidak Hadir') badgeClass = 'wish-badge--tidak';
else if (w.attendance === 'Belum Pasti') badgeClass = 'wish-badge--ragu';

const guestText = w.attendance === 'Hadir' && w.guests ? ` (${w.guests} org)`: '';
return `
<article class="wish-item">
<div class="wish-top">
<span class="wish-name">${escapeHtml(w.name)}</span>
<span class="wish-badge ${badgeClass}">${escapeHtml(w.attendance)}${guestText}</span>
</div>
<p class="wish-msg">${escapeHtml(w.message)}</p>
<div class="wish-time">${escapeHtml(w.time || 'Baru saja')}</div>
</article>
`;
}).join('');
}

/* Countdown Timer */
let cdInterval = null;
function updateCountdown() {
const target = new Date(WEDDING_CONFIG.weddingDateISO).getTime();
const now = Date.now();
const diff = target - now;

const dEl = document.getElementById('cd-days');
const hEl = document.getElementById('cd-hours');
const mEl = document.getElementById('cd-minutes');
const sEl = document.getElementById('cd-seconds');
const statusEl = document.getElementById('cd-status');
if (!dEl || !hEl || !mEl || !sEl) return;

if (diff <= 0) {
dEl.textContent = '00';
hEl.textContent = '00';
mEl.textContent = '00';
sEl.textContent = '00';
statusEl.textContent = 'Hari bahagia telah tiba! Terima kasih atas doa dan kehadiran Anda.';
clearInterval(cdInterval);
return;
}

const days = Math.floor(diff / (1000 * 60 * 60 * 24));
const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
const minutes = Math.floor((diff / (1000 * 60)) % 60);
const seconds = Math.floor((diff / 1000) % 60);

dEl.textContent = String(days).padStart(2, '0');
hEl.textContent = String(hours).padStart(2, '0');
mEl.textContent = String(minutes).padStart(2, '0');
sEl.textContent = String(seconds).padStart(2, '0');
}

/* Save Calendar (.ics) */
const saveCalendarBtn = document.getElementById('save-calendar-btn');
if (saveCalendarBtn) saveCalendarBtn.addEventListener('click', () => {
const start = new Date(WEDDING_CONFIG.weddingDateISO);
const end = new Date(start.getTime() + 6 * 60 * 60 * 1000);
const fmt = d => d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
const title = `Pernikahan ${WEDDING_CONFIG.groomNick} & ${WEDDING_CONFIG.brideNick}`;
const ics = [
'BEGIN:VCALENDAR',
'VERSION:2.0',
'PRODID:-//Vintage Scrapbook Wedding//ID',
'BEGIN:VEVENT',
`DTSTART:${fmt(start)}`,
`DTEND:${fmt(end)}`,
`SUMMARY:${title}`,
`DESCRIPTION:Undangan pernikahan ${WEDDING_CONFIG.groomFull} & ${WEDDING_CONFIG.brideFull}`,
`LOCATION:${WEDDING_CONFIG.akadLocation}`,
'END:VEVENT',
'END:VCALENDAR'
].join('\r\n');

const blob = new Blob([ics], {
type: 'text/calendar;charset=utf-8'
});
const url = URL.createObjectURL(blob);
const a = document.createElement('a');
a.href = url;
a.download = 'undangan-pernikahan.ics';
document.body.appendChild(a);
a.click();
document.body.removeChild(a);
URL.revokeObjectURL(url);
showToast('File kalender (.ics) telah disiapkan!');
});

/* Gentle Web Audio Vintage Music Box (no external audio required!) */
let audioCtx = null;
let musicTimer = null;
let isPlaying = false;
let noteStep = 0;

// Romantic waltz-like progression (C major / A minor warm music box)
const melody = [
523.25, 659.25, 783.99, 659.25,
493.88, 587.33, 783.99, 587.33,
440.00, 523.25, 659.25, 523.25,
392.00, 493.88, 587.33, 659.25,
349.23, 440.00, 523.25, 659.25,
392.00, 493.88, 587.33, 523.25
];

function playBoxNote(freq) {
if (!audioCtx) return;
const now = audioCtx.currentTime;
const osc = audioCtx.createOscillator();
const gain = audioCtx.createGain();
osc.type = 'sine';
osc.frequency.setValueAtTime(freq, now);

gain.gain.setValueAtTime(0.0001, now);
gain.gain.exponentialRampToValueAtTime(0.055, now + 0.03);
gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.15);

osc.connect(gain);
gain.connect(audioCtx.destination);
osc.start(now);
osc.stop(now + 1.2);
}

function updateMusicUI() {
const btn = document.getElementById('music-toggle-btn');
const iconOff = document.getElementById('music-icon-off');
const iconOn = document.getElementById('music-icon-on');
btn.classList.toggle('is-playing', isPlaying);
btn.setAttribute('aria-pressed', String(isPlaying));
btn.setAttribute('aria-label', isPlaying ? 'Jeda musik latar': 'Putar musik latar');
iconOff.style.display = isPlaying ? 'none': 'block';
iconOn.style.display = isPlaying ? 'block': 'none';
}

function getBgMusic() {
return document.getElementById('bg-music');
}

function startMusic() {
const bgMusic = getBgMusic();
if (!bgMusic) return;
bgMusic.play().then(() => {
isPlaying = true;
updateMusicUI();
showToast('Musik latar diputar.');
}).catch(() => {
isPlaying = false;
updateMusicUI();
showToast('Gagal memutar audio. Pastikan src mengarah ke file .mp3 langsung.');
});
}

function stopMusic() {
const bgMusic = getBgMusic();
if (!bgMusic) return;
bgMusic.pause();
isPlaying = false;
updateMusicUI();
}

const musicBtn = document.getElementById('music-toggle-btn');
if (musicBtn) musicBtn.addEventListener('click', () => {
if (isPlaying) {
stopMusic();
showToast('Musik latar dijeda.');
} else {
startMusic();
}
});

/* Cover Open / Reopen */
const coverScreen = document.getElementById('cover-screen');
const quoteSection = document.getElementById('kutipan');

document.getElementById('open-invitation-btn').addEventListener('click', () => {
if (WEDDING_CONFIG.enableCustomGuest && WEDDING_CONFIG.requireGuestId && !guestAccessGranted) return;
coverScreen.classList.add('is-open');
document.body.classList.remove('cover-locked');
window.scrollTo({
top: 0, behavior: 'auto'
});
startMusic();

// Reset & trigger staggered entrance for every element inside full-screen Quote page
quoteSection.classList.remove('is-entered');
requestAnimationFrame(() => {
setTimeout(() => {
quoteSection.classList.add('is-entered');
}, 180);
});
});

const reopenCoverBtn = document.getElementById('reopen-cover-btn');
if (reopenCoverBtn) reopenCoverBtn.addEventListener('click', () => {
quoteSection.classList.remove('is-entered');
coverScreen.classList.remove('is-open');
document.body.classList.add('cover-locked');
});

/* RSVP Form Interactions */
const radioLabels = document.querySelectorAll('.radio-option');
const guestCountGroup = document.getElementById('guest-count-group');
radioLabels.forEach(label => {
const input = label.querySelector('input');
input.addEventListener('change', () => {
radioLabels.forEach(l => l.classList.remove('is-selected'));
label.classList.add('is-selected');
guestCountGroup.style.display = input.value === 'Tidak Hadir' ? 'none': 'block';
});
});

/* Integrasi Database JanjiKertas (Apps Script Web App) */
function formatWishDate(raw) {
if (!raw) return 'Baru saja';
const d = new Date(raw);
if (!Number.isNaN(d.getTime())) {
return d.toLocaleDateString('id-ID', {
day: 'numeric', month: 'short', year: 'numeric'
});
}
return String(raw);
}

function setSyncStatus(text, stateClass) {
const el = document.getElementById('rsvp-sync-status');
if (!el) return;
el.textContent = text || '';
el.classList.remove('is-online', 'is-offline');
if (stateClass) el.classList.add(stateClass);
}

function normalizeSheetRow(row) {
const name = String(row.name || row.Nama || '').trim();
if (!name) return null;
const attendance = String(row.attendance || row.Kehadiran || 'Hadir').trim();
const rawGuests = row.guests !== undefined ? row.guests: row['Jumlah Tamu'];
const guests = attendance === 'Hadir' ? Number(rawGuests || 1): 0;
const message = String(row.message || row['Ucapan / Doa'] || row.Ucapan || '').trim();
const time = row.time || formatWishDate(row.timestamp || row.Timestamp);
return {
name,
attendance,
guests,
message,
time
};
}

async function fetchWishesFromSheet() {
const url = (WEDDING_CONFIG.rsvpSheetUrl || '').trim();
if (!url) {
setSyncStatus('Mode lokal · Isi WEDDING_CONFIG.rsvpSheetUrl untuk sinkron Data', '');
return;
}
setSyncStatus('Memuat ucapan dari Data...', '');
try {
const res = await fetch(url, {
method: 'GET', cache: 'no-store'
});
if (!res.ok) throw new Error('HTTP ' + res.status);
const json = await res.json();
const rows = Array.isArray(json) ? json: (Array.isArray(json.data) ? json.data: []);
const normalized = rows.map(normalizeSheetRow).filter(Boolean).reverse();
wishes = normalized;
saveWishes(wishes);
renderWishes();
setSyncStatus('', '');
} catch (err) {
console.warn('Gagal memuat RSVP dari Data:', err);
setSyncStatus('Menampilkan cache lokal (gagal terhubung ke Data)', 'is-offline');
}
}

const rsvpForm = document.getElementById('rsvp-form');
if (rsvpForm) rsvpForm.addEventListener('submit', async e => {
e.preventDefault();
const nameInput = document.getElementById('rsvp-name');
const msgInput = document.getElementById('rsvp-message');
const guestsInput = document.getElementById('rsvp-guests');
const attendanceEl = document.querySelector('input[name="attendance"]:checked');
const attendance = attendanceEl ? attendanceEl.value: 'Hadir';
const submitBtn = rsvpForm.querySelector('button[type="submit"]');

const name = nameInput ? nameInput.value.trim(): '';
const message = msgInput ? msgInput.value.trim(): '';

const errName = document.getElementById('err-name');
const errMsg = document.getElementById('err-message');
let valid = true;

if (!name) {
if (errName) errName.classList.add('is-visible');
valid = false;
} else if (errName) {
errName.classList.remove('is-visible');
}

if (!message) {
if (errMsg) errMsg.classList.add('is-visible');
valid = false;
} else if (errMsg) {
errMsg.classList.remove('is-visible');
}

if (!valid) return;

const guests = attendance === 'Hadir' && guestsInput ? Number(guestsInput.value): 0;
const now = new Date();
const timeStr = now.toLocaleDateString('id-ID', {
day: 'numeric', month: 'short', year: 'numeric'
});
const entry = {
timestamp: now.toISOString(),
name,
attendance,
guests,
message,
time: timeStr
};

const origBtnText = submitBtn ? submitBtn.textContent: '';
if (submitBtn) {
submitBtn.disabled = true;
submitBtn.textContent = 'Menyimpan...';
}

const sheetUrl = (WEDDING_CONFIG.rsvpSheetUrl || '').trim();
let savedToSheet = false;

if (sheetUrl) {
try {
// Gunakan text/plain agar Google Apps Script tidak memicu CORS preflight OPTIONS
const res = await fetch(sheetUrl, {
method: 'POST',
headers: {
'Content-Type': 'text/plain;charset=utf-8'
},
body: JSON.stringify(entry)
});
if (!res.ok) throw new Error('HTTP ' + res.status);
savedToSheet = true;
setSyncStatus('Terhubung ke Database', 'is-online');
} catch (err) {
console.warn('Gagal mengirim RSVP ke database:', err);
setSyncStatus('Disimpan lokal (gagal mengirim ke Database)', 'is-offline');
}
}

wishes.unshift({
name, attendance, guests, message, time: timeStr
});
saveWishes(wishes);
renderWishes();

const feedback = document.getElementById('rsvp-feedback');
const feedbackText = document.getElementById('rsvp-feedback-text');
if (feedback && feedbackText) {
feedbackText.textContent = savedToSheet
? `Terima kasih, ${name}! Konfirmasi (${attendance}) dan ucapan Anda telah tersimpan ke Database JanjiKertas.`: `Terima kasih, ${name}! Konfirmasi (${attendance}) dan ucapan Anda telah ditambahkan ke buku tamu.`;
feedback.classList.add('is-visible');
}

if (msgInput) msgInput.value = '';
if (submitBtn) {
submitBtn.disabled = false;
submitBtn.textContent = origBtnText || 'Kirim Konfirmasi & Ucapan';
}
showToast(savedToSheet ? 'RSVP tersimpan!': 'RSVP & ucapan berhasil dikirim!');

if (savedToSheet) {
fetchWishesFromSheet();
}
});

// Muat data RSVP terbaru saat halaman dibuka
fetchWishesFromSheet();

/* Per-Element Scroll Reveal & Active Nav Highlighting */
function tagAnimatedElements() {
const sectionTargets = document.querySelectorAll('#mempelai, #acara, #kisah, #galeri, #hitung-mundur, #rsvp, #hadiah, #penutup');
sectionTargets.forEach(sec => {
const items = sec.querySelectorAll(
'.section-head .eyebrow, .section-head .section-title, .section-head .section-desc, ' +
'.couple-medallion, .person-card, .couple-amp-row, ' +
'.event-card, .timeline-card, .polaroid, ' +
'.count-box, .countdown-note, ' +
'.rsvp-card, .wishes-section, ' +
'.gift-illustration, .account-box, ' +
'.closing-illustration, .closing-card .eyebrow, .closing-card .section-desc, .closing-names'
);

items.forEach((el, idx) => {
el.classList.add('anim-item');
// Subtle varied scrapbook motions for visual rhythm
if (el.classList.contains('couple-medallion') || el.classList.contains('closing-illustration') || el.classList.contains('gift-illustration') || el.classList.contains('count-box') || el.classList.contains('polaroid') || el.classList.contains('couple-amp-row')) {
el.classList.add('anim-pop');
} else if (el.classList.contains('person-card')) {
el.classList.add(idx % 2 === 0 ? 'anim-left': 'anim-right');
} else if (el.classList.contains('timeline-card')) {
el.classList.add(idx % 2 === 0 ? 'anim-left': 'anim-right');
}
// Reset stagger per visual group (capped cleanly at 0.42s)
const delay = Math.min((idx % 6) * 0.08, 0.42);
el.style.setProperty('--d', `${delay.toFixed(2)}s`);
});
});
}

function initObservers() {
tagAnimatedElements();
const animEls = document.querySelectorAll('.anim-item');

if ('IntersectionObserver' in window) {
const elemObs = new IntersectionObserver(entries => {
entries.forEach(entry => {
if (entry.isIntersecting) {
entry.target.classList.add('is-visible');
elemObs.unobserve(entry.target);
}
});
}, {
threshold: 0.1, rootMargin: '0px 0px -36px 0px'
});

animEls.forEach(el => elemObs.observe(el));

const navLinks = document.querySelectorAll('.floating-nav [data-nav]');
const sectionIds = Array.from(navLinks).map(a => a.dataset.nav);
const navObs = new IntersectionObserver(entries => {
entries.forEach(entry => {
if (entry.isIntersecting) {
const id = entry.target.id;
navLinks.forEach(link => {
link.classList.toggle('is-active', link.dataset.nav === id);
});
}
});
}, {
rootMargin: '-35% 0px -50% 0px'
});

sectionIds.forEach(id => {
const sec = document.getElementById(id);
if (sec) navObs.observe(sec);
});
} else {
animEls.forEach(el => el.classList.add('is-visible'));
quoteSection.classList.add('is-entered');
}
}

/* Validasi Link Tamu Unik (?id=KODE) & Deteksi Perangkat */
let guestAccessGranted = false;

function setCoverAccessUI(state, message, showBtn = false) {
const openBtn = document.getElementById('open-invitation-btn');
const msgEl = document.getElementById('cover-access-msg');
const hintEl = document.getElementById('cover-hint-text');

if (openBtn) {
openBtn.disabled = !showBtn;
openBtn.style.display = state === 'error' ? 'none': 'inline-flex';
}
if (msgEl) {
if (message) {
msgEl.textContent = message;
msgEl.hidden = false;
msgEl.classList.remove('is-error', 'is-ok');
if (state === 'error') msgEl.classList.add('is-error');
if (state === 'ok') msgEl.classList.add('is-ok');
} else {
msgEl.textContent = '';
msgEl.hidden = true;
msgEl.classList.remove('is-error', 'is-ok');
}
}
if (hintEl) {
if (state === 'ok') {
hintEl.textContent = 'Sentuh tombol untuk membuka halaman undangan & musik latar';
} else if (state === 'error') {
hintEl.textContent = 'Hubungi mempelai jika tautan ini milik Anda.';
} else {
hintEl.textContent = 'Memverifikasi tautan undangan...';
}
}
}

function applyGuestQuota(quota) {
const guestsSelect = document.getElementById('rsvp-guests');
const maxQuota = Number(quota);
if (!guestsSelect || !Number.isFinite(maxQuota) || maxQuota < 1) return;
const limit = Math.min(Math.floor(maxQuota), 10);
guestsSelect.innerHTML = '';
for (let i = 1; i <= limit; i++) {
const opt = document.createElement('option');
opt.value = String(i);
opt.textContent = `${i} Orang`;
guestsSelect.appendChild(opt);
}
}

async function getDeviceInfo() {
const ua = navigator.userAgent || '';
const isTablet = /iPad|Tablet|PlayBook|Silk|(Android(?!.*Mobile))/i.test(ua);
const isMobile = /Mobi|iPhone|iPod|Android|BlackBerry|IEMobile|Opera Mini/i.test(ua);
const deviceType = isTablet ? 'Tablet': (isMobile ? 'Mobile': 'Desktop');

let os = 'Lainnya';
if (/Android/i.test(ua)) os = 'Android';
else if (/iPhone|iPad|iPod/i.test(ua)) os = 'iOS';
else if (/Windows/i.test(ua)) os = 'Windows';
else if (/Macintosh|Mac OS X/i.test(ua)) os = 'macOS';
else if (/CrOS/i.test(ua)) os = 'ChromeOS';
else if (/Linux/i.test(ua)) os = 'Linux';

let brandModel = 'Tidak Terdeteksi';
try {
if (navigator.userAgentData && typeof navigator.userAgentData.getHighEntropyValues === 'function') {
const entropy = await navigator.userAgentData.getHighEntropyValues(['model', 'platform']);
if (entropy && entropy.model && entropy.model.trim()) {
brandModel = entropy.model.trim();
}
}
} catch (e) {
// Fallback ke parsing userAgent biasa
}

if (brandModel === 'Tidak Terdeteksi') {
if (/iPhone/i.test(ua)) brandModel = 'iPhone';
else if (/iPad/i.test(ua)) brandModel = 'iPad';
else if (/SM-[A-Z0-9]+/i.test(ua)) brandModel = (ua.match(/SM-[A-Z0-9]+/i) || ['Samsung'])[0];
else if (/Pixel [0-9A-Za-z ]+/i.test(ua)) brandModel = (ua.match(/Pixel [0-9A-Za-z ]+/i) || ['Google Pixel'])[0].trim();
else if (/Xiaomi|Redmi|POCO|M2[0-9]{3}|2[1-4][0-9]{2}/i.test(ua)) {
const m = ua.match(/(?:Redmi|POCO|Xiaomi)[^;)]*/i);
brandModel = m ? m[0].trim(): 'Xiaomi/Redmi';
} else if (/OPPO|CPH[0-9]+/i.test(ua)) brandModel = (ua.match(/(?:OPPO|CPH[0-9]+)[^;)]*/i) || ['OPPO'])[0].trim();
else if (/vivo|V[0-9]{4}/i.test(ua)) brandModel = (ua.match(/(?:vivo|V[0-9]{4})[^;)]*/i) || ['Vivo'])[0].trim();
else if (/realme|RMX[0-9]+/i.test(ua)) brandModel = (ua.match(/(?:realme|RMX[0-9]+)[^;)]*/i) || ['Realme'])[0].trim();
else if (/Android/i.test(ua)) brandModel = 'Android';
else if (/Windows/i.test(ua)) brandModel = 'PC Windows';
else if (/Macintosh|Mac OS X/i.test(ua)) brandModel = 'Mac';
}

return {
deviceType,
os,
brandModel
};
}

async function verifyGuestAccess() {
const sheetUrl = (WEDDING_CONFIG.rsvpSheetUrl || '').trim();
const params = new URLSearchParams(window.location.search);
const guestCode = (params.get('id') || '').trim();
const guestLinkEl = document.getElementById('cover-guest-link');

// Jika fitur custom guest dari spreadsheet dimatikan
if (!WEDDING_CONFIG.enableCustomGuest) {
if (guestLinkEl) guestLinkEl.hidden = true;
guestAccessGranted = true;
setCoverAccessUI('ok', '', true);
return;
}

// Jika dibuka tanpa ?id=
if (!guestCode) {
if (guestLinkEl) guestLinkEl.hidden = true;
if (WEDDING_CONFIG.requireGuestId) {
guestAccessGranted = false;
setCoverAccessUI('error', 'Maaf, undangan ini bersifat privat dan hanya dapat dibuka melalui tautan resmi yang dikirimkan oleh mempelai.', false);
} else {
guestAccessGranted = true;
setCoverAccessUI('ok', '', true);
}
return;
}

if (!sheetUrl) {
guestAccessGranted = false;
setCoverAccessUI('error', 'Konfigurasi Database JanjiKertas belum diisi.', false);
return;
}

setCoverAccessUI('loading', 'Memverifikasi identitas tamu & perangkat...', false);

try {
const device = await getDeviceInfo();
const query = new URLSearchParams( {
action: 'checkGuest',
code: guestCode,
deviceType: device.deviceType,
os: device.os,
brandModel: device.brandModel
});
const sep = sheetUrl.includes('?') ? '&': '?';
const res = await fetch(`${sheetUrl}${sep}${query.toString()}`, {
method: 'GET', cache: 'no-store'
});
if (!res.ok) throw new Error('HTTP ' + res.status);
const data = await res.json();

if (!data || data.valid !== true) {
if (guestLinkEl) guestLinkEl.hidden = true;
guestAccessGranted = !WEDDING_CONFIG.requireGuestId;
let errMsg = 'Maaf, tautan undangan tidak ditemukan atau sudah tidak aktif.';
if (data && data.reason === 'device_mismatch') {
errMsg = 'Maaf, tautan undangan ini sudah terdaftar di perangkat lain. Silakan buka dari perangkat pertama Anda atau hubungi mempelai untuk reset akses.';
} else if (data && data.reason === 'inactive') {
errMsg = 'Maaf, tautan undangan ini sedang dinonaktifkan oleh mempelai.';
}
setCoverAccessUI('error', errMsg, !WEDDING_CONFIG.requireGuestId);
return;
}

const guestCoverEl = document.getElementById('cover-guest-name');
const rsvpNameEl = document.getElementById('rsvp-name');
if (guestCoverEl && data.name) guestCoverEl.textContent = data.name;
if (guestLinkEl) {
const fullLink = (data.link && String(data.link).trim())
? String(data.link).trim()
: `${window.location.origin}${window.location.pathname}?id=${encodeURIComponent(guestCode)}`;
if (WEDDING_CONFIG.showGuestLink) {
guestLinkEl.textContent = fullLink;
guestLinkEl.href = fullLink;
guestLinkEl.hidden = false;
} else {
guestLinkEl.hidden = true;
}
}
if (rsvpNameEl && data.name) {
rsvpNameEl.value = data.name;
rsvpNameEl.readOnly = true;
}
applyGuestQuota(data.quota);

guestAccessGranted = true;
setCoverAccessUI('ok', '', true);
} catch (err) {
console.warn('Gagal memverifikasi tamu:', err);
guestAccessGranted = false;
setCoverAccessUI('error', 'Gagal memverifikasi tautan undangan. Pastikan koneksi internet aktif lalu muat ulang halaman.', false);
}
}

/* Boot */
bindConfig();
renderTimeline();
renderGallery();
renderGifts();
renderWishes();
updateCountdown();
cdInterval = setInterval(updateCountdown, 1000);
initObservers();
verifyGuestAccess();
})();
