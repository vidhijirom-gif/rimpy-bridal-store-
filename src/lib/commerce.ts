import {
  buildWhatsAppUrl,
  type GalleryPhoto,
  type OutfitCategory,
} from './constants.ts';

export type TradeMode = 'rent' | 'buy';

export type RentCategory =
  | 'Rental Lehengas'
  | 'Rental Gowns'
  | 'Rental Jewellery'
  | 'Rental Bridal Wear';

export type BuyCategory =
  | 'Bridal Lehengas'
  | 'Reception Gowns'
  | 'Bridal Jewellery'
  | 'Bridal Ensemble';

export type AvailabilityStatus =
  | 'Available Now'
  | 'Limited Slots'
  | 'Made to Order';

export interface ProductCommerceDetails {
  rentAvailable: boolean;
  buyAvailable: boolean;
  rentAvailability: AvailabilityStatus;
  buyAvailability: AvailabilityStatus;
  rentalDuration: string;
  deliveryTime: string;
  fabric: string;
  includes: string;
  sizes: string;
  rentCategory: RentCategory;
  buyCategory: BuyCategory;
}

export const RENT_CATEGORIES = [
  'All',
  'Rental Lehengas',
  'Rental Gowns',
  'Rental Jewellery',
] as const;

export const BUY_CATEGORIES = [
  'All',
  'Bridal Lehengas',
  'Reception Gowns',
  'Bridal Jewellery',
] as const;

export type RentFilterCategory = (typeof RENT_CATEGORIES)[number];
export type BuyFilterCategory = (typeof BUY_CATEGORIES)[number];

const PRODUCT_DETAILS_BY_ID: Record<string, ProductCommerceDetails> = {
  'orig-champagne-banarasi': {
    rentAvailable: true,
    buyAvailable: true,
    rentAvailability: 'Available Now',
    buyAvailability: 'Made to Order',
    rentalDuration: '4 Days (incl. dry cleaning)',
    deliveryTime: 'Ready in 12–15 days',
    fabric: 'Pure Banarasi brocade with zari & gota detailing',
    includes: 'Bridal lehenga skirt, embroidered blouse & heirloom dupatta',
    sizes: 'Available in XS – XXL',
    rentCategory: 'Rental Lehengas',
    buyCategory: 'Bridal Lehengas',
  },
  'orig-crimson-entry': {
    rentAvailable: true,
    buyAvailable: true,
    rentAvailability: 'Limited Slots',
    buyAvailability: 'Made to Order',
    rentalDuration: '4 Days (incl. dry cleaning)',
    deliveryTime: 'Ready in 14–18 days',
    fabric: 'Deep royal velvet & raw silk with antique gold zari',
    includes: 'Heavy flared lehenga, zari choli & double bridal dupatta',
    sizes: 'Available in XS – XXL',
    rentCategory: 'Rental Lehengas',
    buyCategory: 'Bridal Lehengas',
  },
  'orig-sage-pistachio': {
    rentAvailable: true,
    buyAvailable: true,
    rentAvailability: 'Available Now',
    buyAvailability: 'Available Now',
    rentalDuration: '4 Days (incl. dry cleaning)',
    deliveryTime: 'Ready in-store / 7-day preparation',
    fabric: 'Soft net & silk lining with linear sequin & resham work',
    includes: 'Lehenga skirt, hand-worked blouse & scalloped veil dupatta',
    sizes: 'Available in XS – XXL',
    rentCategory: 'Rental Lehengas',
    buyCategory: 'Bridal Lehengas',
  },
  'orig-midnight-navy': {
    rentAvailable: true,
    buyAvailable: true,
    rentAvailability: 'Available Now',
    buyAvailability: 'Available Now',
    rentalDuration: '4 Days (incl. dry cleaning)',
    deliveryTime: 'Ready in-store / 10-day preparation',
    fabric: 'Midnight silk with antique gold motif embroidery',
    includes: 'Embroidered lehenga, full-sleeve blouse & champagne dupatta',
    sizes: 'Available in XS – XXL',
    rentCategory: 'Rental Lehengas',
    buyCategory: 'Bridal Lehengas',
  },
  'orig-blush-maroon': {
    rentAvailable: true,
    buyAvailable: true,
    rentAvailability: 'Available Now',
    buyAvailability: 'Available Now',
    rentalDuration: '4 Days (incl. dry cleaning)',
    deliveryTime: 'Ready in-store / 7-day preparation',
    fabric: 'Rose-maroon georgette & silk blend with dori work',
    includes: 'Embroidered lehenga, bridal choli & sheer scalloped dupatta',
    sizes: 'Available in XS – XXL',
    rentCategory: 'Rental Lehengas',
    buyCategory: 'Bridal Lehengas',
  },
  'orig-cobalt-gown': {
    rentAvailable: true,
    buyAvailable: true,
    rentAvailability: 'Available Now',
    buyAvailability: 'Available Now',
    rentalDuration: '3 Days (incl. steam press & dry cleaning)',
    deliveryTime: 'Ready in-store',
    fabric: 'Royal satin silk with silver-gold botanical embroidery',
    includes: 'Structured off-shoulder gown with matching trail',
    sizes: 'Available in XS – XL',
    rentCategory: 'Rental Gowns',
    buyCategory: 'Reception Gowns',
  },
  'orig-kundan-jewellery': {
    rentAvailable: true,
    buyAvailable: true,
    rentAvailability: 'Available Now',
    buyAvailability: 'Available Now',
    rentalDuration: '3 Days (sanitized & boxed)',
    deliveryTime: 'Ready in-store',
    fabric: 'Handcrafted antique gold finish with kundan, polki & pearls',
    includes: 'Layered choker, chandbali earrings, maang tikka, nath & rings',
    sizes: 'Adjustable dori & clasp design',
    rentCategory: 'Rental Jewellery',
    buyCategory: 'Bridal Jewellery',
  },
  'orig-ivory-blush-floral': {
    rentAvailable: true,
    buyAvailable: true,
    rentAvailability: 'Limited Slots',
    buyAvailability: 'Made to Order',
    rentalDuration: '4 Days (incl. dry cleaning)',
    deliveryTime: 'Ready in 14–16 days',
    fabric: 'Ivory silk with pastel peacock, floral & mirror resham work',
    includes: 'Flared ivory lehenga, designer blouse & blush scalloped dupatta',
    sizes: 'Available in XS – XXL',
    rentCategory: 'Rental Lehengas',
    buyCategory: 'Bridal Lehengas',
  },
  'orig-crimson-kundan-set': {
    rentAvailable: true,
    buyAvailable: true,
    rentAvailability: 'Available Now',
    buyAvailability: 'Available Now',
    rentalDuration: '3 Days (sanitized & velvet-boxed)',
    deliveryTime: 'Ready in-store',
    fabric: 'Statement polki & pearl craftsmanship in antique gold finish',
    includes: 'Heavy choker, pearl matha patti, maang tikka, chandbalis & nath',
    sizes: 'Adjustable bridal design',
    rentCategory: 'Rental Jewellery',
    buyCategory: 'Bridal Jewellery',
  },
  'orig-powder-blue-floral': {
    rentAvailable: true,
    buyAvailable: true,
    rentAvailability: 'Available Now',
    buyAvailability: 'Available Now',
    rentalDuration: '4 Days (incl. dry cleaning)',
    deliveryTime: 'Ready in-store',
    fabric: 'Powder blue net & silk with floral resham, zari & mirror work',
    includes: 'Full-sleeve embroidered blouse, flared lehenga & scalloped veil dupatta',
    sizes: 'Available in XS – XXL',
    rentCategory: 'Rental Lehengas',
    buyCategory: 'Bridal Lehengas',
  },
};

function defaultCategoryDetails(category: OutfitCategory): ProductCommerceDetails {
  switch (category) {
    case 'Gown':
      return {
        rentAvailable: true,
        buyAvailable: true,
        rentAvailability: 'Available Now',
        buyAvailability: 'Available Now',
        rentalDuration: '3 Days (incl. dry cleaning)',
        deliveryTime: 'Ready in-store',
        fabric: 'Signature embroidered evening silk & net',
        includes: 'Reception gown with matching drape',
        sizes: 'Available in XS – XL',
        rentCategory: 'Rental Gowns',
        buyCategory: 'Reception Gowns',
      };
    case 'Jewellery':
      return {
        rentAvailable: true,
        buyAvailable: true,
        rentAvailability: 'Available Now',
        buyAvailability: 'Available Now',
        rentalDuration: '3 Days (sanitized & velvet-boxed)',
        deliveryTime: 'Ready in-store',
        fabric: 'Antique gold finish with kundan & polki stones',
        includes: 'Choker necklace, earrings, maang tikka & bridal accents',
        sizes: 'Adjustable dori & clasp design',
        rentCategory: 'Rental Jewellery',
        buyCategory: 'Bridal Jewellery',
      };
    case 'Lehenga':
    default:
      return {
        rentAvailable: true,
        buyAvailable: true,
        rentAvailability: 'Available Now',
        buyAvailability: 'Made to Order',
        rentalDuration: '4 Days (incl. dry cleaning)',
        deliveryTime: 'Ready in 10–14 days',
        fabric: 'Hand-embroidered bridal silk with zari detailing',
        includes: 'Bridal lehenga skirt, blouse & dupatta',
        sizes: 'Available in XS – XXL',
        rentCategory:
          category === 'Lehenga' ? 'Rental Lehengas' : 'Rental Bridal Wear',
        buyCategory:
          category === 'Lehenga' ? 'Bridal Lehengas' : 'Bridal Ensemble',
      };
  }
}

export function getProductDetails(photo: GalleryPhoto): ProductCommerceDetails {
  return PRODUCT_DETAILS_BY_ID[photo.id] || defaultCategoryDetails(photo.category);
}

export function buildProductWhatsAppUrl(
  photo: GalleryPhoto,
  mode: TradeMode,
  details: ProductCommerceDetails,
  extra?: { customerName?: string; eventDate?: string; notes?: string }
): string {
  const actionLabel = mode === 'rent' ? 'RENT' : 'BUY';

  const lines = [
    `Namaste Rimpy Bridal Store! I would like to enquire to ${actionLabel}:`,
    ``,
    `Outfit: ${photo.image_title}`,
    `Category: ${mode === 'rent' ? details.rentCategory : details.buyCategory}`,
    `Option: ${mode === 'rent' ? 'Rental' : 'Purchase'}`,
  ];

  if (extra?.customerName?.trim()) {
    lines.push(`Name: ${extra.customerName.trim()}`);
  }
  if (extra?.eventDate?.trim()) {
    lines.push(
      `${mode === 'rent' ? 'Event Date' : 'Preferred Date'}: ${extra.eventDate.trim()}`
    );
  }
  if (extra?.notes?.trim()) {
    lines.push(`Notes / Size: ${extra.notes.trim()}`);
  }
  lines.push(``, `Please share pricing and availability details.`);

  return buildWhatsAppUrl(lines.join('\n'));
}
