export type PackageId = 'silver' | 'gold';

export type SessionMode = 'all' | 'akad_first' | 'resepsi_only';

export type AccessMode = 'public' | 'link_only' | 'passcode';

export type RsvpStatus = 'Hadir' | 'Ragu' | 'Tidak Hadir' | 'Belum';

export interface TemplateItem {
  id: string;
  slug: string;
  code: string;
  name: string;
  category: string;
  color: string;
  badges: string[];
  bg: string;
  accent: string;
  secondary: string;
  image: string;
  styleNote: string;
  hasHijabToggle: boolean;
  tagline: string;
}

export interface PackageItem {
  id: PackageId;
  name: string;
  price: number;
  durationMonths: number;
  badge: string;
  color: string;
  includedAddOns: ('privacy' | 'livestream' | 'split')[];
  tagline: string;
  highlights: string[];
}

export interface AddonItem {
  id: string;
  name: string;
  includedIn: string | null;
  comingSoon: boolean;
  color: string;
  desc: string;
}

export interface ComparisonRow {
  group: string;
  label: string;
  silver: boolean | string;
  gold: boolean | string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface StoryMilestone {
  id: string;
  year: string;
  title: string;
  desc: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  caption: string;
  mimeType?: 'image/webp' | 'image/jpeg' | 'image/png';
  originalSizeBytes?: number;
  compressedSizeBytes?: number;
  width?: number;
  height?: number;
}

export interface GuestItem {
  id: string;
  name: string;
  category: string;
  vip: boolean;
  code: string;
  variantId: string;
  linkStatus: 'Belum Dibagikan' | 'Dibagikan' | 'Dibuka' | 'RSVP';
  rsvp: RsvpStatus;
  count: number;
}

export interface WishItem {
  id: string;
  name: string;
  status: 'Hadir' | 'Ragu' | 'Tidak Hadir';
  text: string;
  time: string;
  read: boolean;
}

export interface VariantItem {
  id: string;
  internalName: string;
  description: string;
  isMain: boolean;
  overrides: {
    greeting: string | null;
    eventNote: string | null;
    sessionMode: SessionMode;
  };
}

export interface AuditLogItem {
  id: string;
  action: string;
  time: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  desc: string;
  time: string;
  read: boolean;
}

export interface OrderRecord {
  orderNumber: string;
  packageId: PackageId;
  templateId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  paymentMethod: string;
  subtotal: number;
  discount: number;
  total: number;
  status: 'Lunas (DEMO)' | 'Menunggu';
  createdAt: string;
}

export interface AppState {
  activeTemplateSlug: string;
  activePackageId: PackageId;
  invitation: {
    status: 'draft' | 'published';
    brideName: string;
    brideNick: string;
    brideFather: string;
    brideMother: string;
    brideChildOrder: string;
    groomName: string;
    groomNick: string;
    groomFather: string;
    groomMother: string;
    groomChildOrder: string;
    showParents: boolean;
    quote: string;
    dateISO: string;
    akadTime: string;
    akadVenue: string;
    resepsiTime: string;
    resepsiVenue: string;
    address: string;
    bankName: string;
    bankNumber: string;
    bankHolder: string;
    story: StoryMilestone[];
  };
  media: {
    coverPhoto: string | null;
    bridePhoto: string | null;
    groomPhoto: string | null;
    gallery: GalleryItem[];
  };
  sectionVisibility: {
    quote: boolean;
    story: boolean;
    gallery: boolean;
    livestream: boolean;
    gift: boolean;
  };
  livestream: {
    enabled: boolean;
    platform: string;
    schedule: string;
    url: string;
  };
  variants: VariantItem[];
  guests: GuestItem[];
  wishes: WishItem[];
  waTemplate: string;
  privacy: {
    accessMode: AccessMode;
    passcodeConfigured: boolean;
    demoPasscode: string;
  };
  auditLogs: AuditLogItem[];
  notifications: NotificationItem[];
  orders: OrderRecord[];
  loggedInUser: { name: string; email: string } | null;
}
