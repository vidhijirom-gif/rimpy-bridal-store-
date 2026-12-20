export type OutfitCategory =
  | 'Lehenga'
  | 'Gown'
  | 'Suit'
  | 'Sherwani'
  | 'Jewellery'
  | 'Other';

export type EventType =
  | 'Wedding'
  | 'Engagement'
  | 'Reception'
  | 'Pre-Wedding';

export type TimeSlot =
  | '11:00 AM'
  | '12:30 PM'
  | '02:00 PM'
  | '03:30 PM'
  | '05:00 PM'
  | '06:30 PM';

export type BookingStatus =
  | 'pending'
  | 'accepted'
  | 'rejected'
  | 'completed'
  | 'cancelled';

export type RoutePath =
  | '/'
  | '/about'
  | '/bridal-collection'
  | '/lehengas'
  | '/gowns'
  | '/suits'
  | '/sherwanis'
  | '/jewellery'
  | '/gallery'
  | '/rent'
  | '/buy'
  | '/book-appointment'
  | '/contact'
  | '/admin';

export const BUSINESS_INFO = {
  name: 'Rimpy Bridal Store',
  shortName: 'Rimpy Bridal',
  established: '1998',
  tagline: 'Your Dream Look, Our Timeless Elegance.',
  phoneDisplay: '8938931223',
  phoneHref: 'tel:+918938931223',
  whatsappNumber: '918938931223',
  address: 'Near Blue Dart, Arya Nagar, Jwalapur, Haridwar, Uttarakhand – 249407',
  city: 'Haridwar, Uttarakhand',
  hours: 'Monday – Sunday · 9:30 AM – 8:30 PM (Open Daily)',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Near+Blue+Dart+Arya+Nagar+Jwalapur+Haridwar+Uttarakhand+249407',
  adminOwnerEmail: 'vidhirom104@gmail.com',
} as const;

export function buildWhatsAppUrl(message?: string): string {
  const defaultMsg =
    'Namaste Rimpy Bridal Store! I would like to enquire about your bridal collection and book a styling visit.';
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    message || defaultMsg
  )}`;
}

export const OUTFIT_CATEGORIES: OutfitCategory[] = [
  'Lehenga',
  'Gown',
  'Jewellery',
  'Other',
];

export const EVENT_TYPES: EventType[] = [
  'Wedding',
  'Engagement',
  'Reception',
  'Pre-Wedding',
];

export const TIME_SLOTS: TimeSlot[] = [
  '11:00 AM',
  '12:30 PM',
  '02:00 PM',
  '03:30 PM',
  '05:00 PM',
  '06:30 PM',
];

export interface GalleryPhoto {
  id: string;
  image_url: string;
  storage_path: string;
  category: OutfitCategory;
  image_title: string;
  description: string;
  is_featured: boolean;
  sort_order: number;
  is_original_upload: boolean;
  created_at?: unknown;
  updated_at?: unknown;
}

export const STORE_EXTERIOR_PHOTO: GalleryPhoto = {
  id: 'store-exterior-haridwar',
  image_url: '/assets/aistudio/IMG_b0beccbe-0094-43c1-9811-4e5f3f366411_656322ce.webp',
  storage_path: '',
  category: 'Other',
  image_title: 'Rimpy Bridal Store — Haridwar Flagship Showroom',
  description:
    'Our three-storey bridal showroom near Blue Dart, Arya Nagar, Jwalapur, Haridwar — welcoming brides and families since 1998.',
  is_featured: true,
  sort_order: 0,
  is_original_upload: true,
};

/**
 * Original bridal boutique photographs supplied by Rimpy Bridal Store.
 * Used as the default gallery immediately on first load and available for
 * one-click import into Firestore from the Owner Dashboard so the store owner
 * can reorder, rename, replace, or delete any photograph.
 */
export const ORIGINAL_STORE_PHOTOS: GalleryPhoto[] = [
  {
    id: 'orig-champagne-banarasi',
    image_url: '/assets/aistudio/IMG_20261220_094247_aa0af7dc.jpg',
    storage_path: '',
    category: 'Lehenga',
    image_title: 'Champagne Gold Banarasi Bridal Lehenga',
    description:
      'Regal champagne-gold brocade lehenga paired with a sheer heirloom border dupatta and polki bridal styling.',
    is_featured: true,
    sort_order: 1,
    is_original_upload: true,
  },
  {
    id: 'orig-crimson-entry',
    image_url: '/assets/aistudio/IMG_20261220_094205_77c1b9c0.jpg',
    storage_path: '',
    category: 'Lehenga',
    image_title: 'Royal Crimson Bridal Entry Lehenga',
    description:
      'Classic deep maroon bridal lehenga adorned with intricate antique gold zari arches for a timeless grand entry.',
    is_featured: true,
    sort_order: 2,
    is_original_upload: true,
  },
  {
    id: 'orig-sage-pistachio',
    image_url: '/assets/aistudio/IMG_20261220_094231_dfd5b59d.jpg',
    storage_path: '',
    category: 'Lehenga',
    image_title: 'Sage Mist Hand-Embellished Lehenga',
    description:
      'Pastel sage green bridal silhouette with delicate linear sequin and resham embroidery and scalloped ivory veil.',
    is_featured: true,
    sort_order: 3,
    is_original_upload: true,
  },
  {
    id: 'orig-midnight-navy',
    image_url: '/assets/aistudio/IMG_20261220_094239_177acfc9.jpg',
    storage_path: '',
    category: 'Lehenga',
    image_title: 'Midnight Navy Heritage Lehenga',
    description:
      'Deep navy silk bridal lehenga enriched with gold motif embroidery and paired with a champagne net dupatta.',
    is_featured: true,
    sort_order: 4,
    is_original_upload: true,
  },
  {
    id: 'orig-blush-maroon',
    image_url: '/assets/aistudio/IMG_20261220_094212_02659f24.jpg',
    storage_path: '',
    category: 'Lehenga',
    image_title: 'Rosewood Classic Bridal Ensemble',
    description:
      'Graceful rose-maroon embroidered bridal choli and sheer dupatta crafted for intimate and grand pheras alike.',
    is_featured: false,
    sort_order: 5,
    is_original_upload: true,
  },
  {
    id: 'orig-cobalt-gown',
    image_url: '/assets/aistudio/IMG_20261220_094156_a5a13310.jpg',
    storage_path: '',
    category: 'Gown',
    image_title: 'Royal Cobalt Reception Gown',
    description:
      'Structured off-shoulder evening gown featuring vertical silver-gold botanical embroidery for engagement and cocktail nights.',
    is_featured: true,
    sort_order: 6,
    is_original_upload: true,
  },
  {
    id: 'orig-kundan-jewellery',
    image_url: '/assets/aistudio/IMG_20261220_094224_2111bb20.jpg',
    storage_path: '',
    category: 'Jewellery',
    image_title: 'Heirloom Kundan & Polki Bridal Set',
    description:
      'Handcrafted layered choker, statement maang tikka, pearl nath, chandbali earrings, and cocktail rings.',
    is_featured: true,
    sort_order: 7,
    is_original_upload: true,
  },
  {
    id: 'orig-ivory-blush-floral',
    image_url: '/assets/aistudio/IMG_20261220_102414_2e5fc56f.jpg',
    storage_path: '',
    category: 'Lehenga',
    image_title: 'Ivory & Blush Floral Bridal Lehenga',
    description:
      'Hand-embroidered ivory lehenga featuring pastel peacock, floral, and mirror resham motifs finished with a scalloped blush pink dupatta.',
    is_featured: true,
    sort_order: 8,
    is_original_upload: true,
  },
  {
    id: 'orig-crimson-kundan-set',
    image_url: '/assets/aistudio/IMG_20261220_131845_8b7cebe2.jpg',
    storage_path: '',
    category: 'Jewellery',
    image_title: 'Royal Crimson & Kundan Bridal Jewellery Set',
    description:
      'Statement layered polki choker, pearl matha patti, maang tikka, chandbali earrings, and nath styled over a gold-embroidered crimson bridal lehenga.',
    is_featured: true,
    sort_order: 9,
    is_original_upload: true,
  },
  {
    id: 'orig-powder-blue-floral',
    image_url: '/assets/aistudio/IMG_20261220_142815_bf70eebb.jpg',
    storage_path: '',
    category: 'Lehenga',
    image_title: 'Powder Blue Floral Mirror-Work Lehenga',
    description:
      'Intricately embroidered powder blue bridal lehenga adorned with blush pink floral, berry resham, and mirror accents paired with a sheer scalloped dupatta.',
    is_featured: true,
    sort_order: 10,
    is_original_upload: true,
  },
];

export interface CollectionMeta {
  route: RoutePath;
  category?: OutfitCategory;
  title: string;
  subtitle: string;
  description: string;
  coverImage?: string;
}

export const COLLECTION_PAGES: CollectionMeta[] = [
  {
    route: '/lehengas',
    category: 'Lehenga',
    title: 'Bridal Lehengas',
    subtitle: 'Signature silhouettes in zari, velvet, and Banarasi silk',
    description:
      'From luminous champagne brocades and pastel sage embroidery to royal crimson heirloom lehengas, each piece at Rimpy Bridal Store is curated to honor your wedding story.',
    coverImage: '/assets/aistudio/IMG_20261220_094247_aa0af7dc.jpg',
  },
  {
    route: '/gowns',
    category: 'Gown',
    title: 'Reception Gowns',
    subtitle: 'Sculpted eveningwear for engagements and cocktails',
    description:
      'Modern Indo-western silhouettes and hand-embroidered floor-length gowns designed to move effortlessly under evening chandelier lights.',
    coverImage: '/assets/aistudio/IMG_20261220_094156_a5a13310.jpg',
  },
  {
    route: '/jewellery',
    category: 'Jewellery',
    title: 'Bridal Jewellery',
    subtitle: 'Kundan, polki, and heirloom bridal finishing touches',
    description:
      'Complete bridal sets including layered chokers, rani haars, maang tikkas, naths, kaleere, and statement earrings styled to match every neckline.',
    coverImage: '/assets/aistudio/IMG_20261220_094224_2111bb20.jpg',
  },
];
