import { useEffect, useMemo, useState } from 'react';
import {
  MessageCircle,
  Calendar,
  Expand,
  X,
  Check,
  ShoppingBag,
  Repeat2,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGallery } from '../context/GalleryContext.tsx';
import { useRouter } from '../context/RouterContext.tsx';
import {
  BUSINESS_INFO,
  buildWhatsAppUrl,
  type GalleryPhoto,
} from '../lib/constants.ts';
import {
  RENT_CATEGORIES,
  BUY_CATEGORIES,
  getProductDetails,
  buildProductWhatsAppUrl,
  type TradeMode,
  type RentFilterCategory,
  type BuyFilterCategory,
} from '../lib/commerce.ts';

interface RentBuySectionProps {
  mode?: TradeMode;
  onModeChange?: (mode: TradeMode) => void;
  defaultMode?: TradeMode;
  headingLevel?: 'h1' | 'h2';
  sectionId?: string;
}

export function RentBuySection({
  mode: controlledMode,
  onModeChange,
  defaultMode = 'rent',
  headingLevel = 'h2',
  sectionId = 'rent-buy-showcase',
}: RentBuySectionProps) {
  const { photos, openLightbox } = useGallery();
  const { navigate } = useRouter();

  const [internalMode, setInternalMode] = useState<TradeMode>(defaultMode);
  const activeMode = controlledMode ?? internalMode;

  const setActiveMode = (next: TradeMode) => {
    setInternalMode(next);
    onModeChange?.(next);
  };

  const [rentCategory, setRentCategory] = useState<RentFilterCategory>('All');
  const [buyCategory, setBuyCategory] = useState<BuyFilterCategory>('All');

  // Product Enquiry modal state
  const [selectedItem, setSelectedItem] = useState<{
    photo: GalleryPhoto;
    mode: TradeMode;
  } | null>(null);
  const [customerName, setCustomerName] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedItem]);

  const enrichedProducts = useMemo(
    () =>
      photos.map((photo) => ({
        photo,
        details: getProductDetails(photo),
      })),
    [photos]
  );

  const rentProducts = useMemo(
    () => enrichedProducts.filter((item) => item.details.rentAvailable),
    [enrichedProducts]
  );

  const buyProducts = useMemo(
    () => enrichedProducts.filter((item) => item.details.buyAvailable),
    [enrichedProducts]
  );

  const visibleProducts = useMemo(() => {
    if (activeMode === 'rent') {
      return rentCategory === 'All'
        ? rentProducts
        : rentProducts.filter((i) => i.details.rentCategory === rentCategory);
    }
    return buyCategory === 'All'
      ? buyProducts
      : buyProducts.filter((i) => i.details.buyCategory === buyCategory);
  }, [activeMode, rentCategory, buyCategory, rentProducts, buyProducts]);

  const openModal = (photo: GalleryPhoto, mode: TradeMode) => {
    setSelectedItem({ photo, mode });
    setCustomerName('');
    setEventDate('');
    setNotes('');
  };

  const HeadingTag = headingLevel;

  const selectedDetails = selectedItem
    ? getProductDetails(selectedItem.photo)
    : null;

  return (
    <section
      id={sectionId}
      className="relative bg-[#26070D] text-[#FAF4E8] scroll-mt-20 border-b border-[#DFBC7E]/25"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-24">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs tracking-[0.18em] uppercase text-[#DFBC7E]">
              Two Ways to Wear Rimpy Bridal
            </p>
            <HeadingTag className="font-serif text-[clamp(2.25rem,4.2vw,3.6rem)] font-medium leading-[1.08] text-[#FAF4E8]">
              Rent or Buy Your Dream Look
            </HeadingTag>
            <p className="text-sm sm:text-base text-[#DFD0B8] leading-relaxed">
              Choose luxury wedding-day rental for effortless elegance, or
              commission a piece to treasure forever. Contact us directly for
              pricing and availability on any outfit.
            </p>
          </div>
          <a
            href={buildWhatsAppUrl(
              `Namaste Rimpy Bridal Store! I would like to enquire about pricing and availability for renting or buying a bridal outfit.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs sm:text-sm font-medium bg-[#360B14] border border-[#DFBC7E]/45 text-[#FAF4E8] hover:border-[#DFBC7E] hover:text-[#DFBC7E] transition-colors self-start lg:self-auto whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4 text-[#DFBC7E]" />
            <span>Ask on WhatsApp</span>
          </a>
        </div>

        {/* Two Prominent Mode Buttons: RENT and BUY */}
        <div
          role="tablist"
          aria-label="Choose Rent or Buy"
          className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeMode === 'rent'}
            onClick={() => setActiveMode('rent')}
            className={`group text-left p-5 sm:p-6 border transition-all duration-200 cursor-pointer flex items-start justify-between gap-4 ${
              activeMode === 'rent'
                ? 'bg-[#C9A25B] text-[#1A0408] border-[#E7C98E] shadow-[0_14px_32px_-14px_rgba(201,162,91,0.65)]'
                : 'bg-[#360B14]/85 text-[#FAF4E8] border-[#DFBC7E]/30 hover:border-[#DFBC7E]/70 hover:bg-[#430D19]'
            }`}
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2.5">
                <Repeat2
                  className={`w-5 h-5 ${
                    activeMode === 'rent' ? 'text-[#1A0408]' : 'text-[#DFBC7E]'
                  }`}
                />
                <span className="font-serif text-2xl sm:text-3xl font-semibold leading-none">
                  Rent
                </span>
              </div>
              <p
                className={`text-xs sm:text-sm ${
                  activeMode === 'rent' ? 'text-[#2C0A10]' : 'text-[#DFD0B8]'
                }`}
              >
                3–4 day wedding rental with dry cleaning included
              </p>
            </div>
            <span
              className={`text-xs font-semibold tabular-nums whitespace-nowrap pt-1 ${
                activeMode === 'rent' ? 'text-[#1A0408]' : 'text-[#DFBC7E]'
              }`}
            >
              {rentProducts.length} Looks
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeMode === 'buy'}
            onClick={() => setActiveMode('buy')}
            className={`group text-left p-5 sm:p-6 border transition-all duration-200 cursor-pointer flex items-start justify-between gap-4 ${
              activeMode === 'buy'
                ? 'bg-[#C9A25B] text-[#1A0408] border-[#E7C98E] shadow-[0_14px_32px_-14px_rgba(201,162,91,0.65)]'
                : 'bg-[#360B14]/85 text-[#FAF4E8] border-[#DFBC7E]/30 hover:border-[#DFBC7E]/70 hover:bg-[#430D19]'
            }`}
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2.5">
                <ShoppingBag
                  className={`w-5 h-5 ${
                    activeMode === 'buy' ? 'text-[#1A0408]' : 'text-[#DFBC7E]'
                  }`}
                />
                <span className="font-serif text-2xl sm:text-3xl font-semibold leading-none">
                  Buy
                </span>
              </div>
              <p
                className={`text-xs sm:text-sm ${
                  activeMode === 'buy' ? 'text-[#2C0A10]' : 'text-[#DFD0B8]'
                }`}
              >
                Own your heirloom bridal outfit forever
              </p>
            </div>
            <span
              className={`text-xs font-semibold tabular-nums whitespace-nowrap pt-1 ${
                activeMode === 'buy' ? 'text-[#1A0408]' : 'text-[#DFBC7E]'
              }`}
            >
              {buyProducts.length} Looks
            </span>
          </button>
        </div>

        {/* Rent vs. Buy Quick Comparison Strip */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10 bg-[#1F050A]/75 border border-[#DFBC7E]/25 p-5 sm:p-6">
          <div
            className={`space-y-2 md:pr-6 md:border-r md:border-[#DFBC7E]/20 transition-opacity ${
              activeMode === 'rent' ? 'opacity-100' : 'opacity-70'
            }`}
          >
            <p className="text-xs tracking-[0.14em] uppercase text-[#DFBC7E] font-medium">
              How Renting Works
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs sm:text-[13px] text-[#DFD0B8]">
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-[#DFBC7E] shrink-0" />
                <span>Wear designer pieces effortlessly</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-[#DFBC7E] shrink-0" />
                <span>3–4 day wedding rental window</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-[#DFBC7E] shrink-0" />
                <span>Professional dry cleaning included</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-[#DFBC7E] shrink-0" />
                <span>Simple in-store booking & return</span>
              </li>
            </ul>
          </div>

          <div
            className={`space-y-2 md:pl-2 transition-opacity ${
              activeMode === 'buy' ? 'opacity-100' : 'opacity-70'
            }`}
          >
            <p className="text-xs tracking-[0.14em] uppercase text-[#DFBC7E] font-medium">
              Why Buy & Own
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs sm:text-[13px] text-[#DFD0B8]">
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-[#DFBC7E] shrink-0" />
                <span>Yours to keep as a family heirloom</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-[#DFBC7E] shrink-0" />
                <span>Personal in-store styling assistance</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-[#DFBC7E] shrink-0" />
                <span>No return deadline required</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-[#DFBC7E] shrink-0" />
                <span>Dedicated showroom support included</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Separate Category Tabs for Rent and Buy */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#DFBC7E]/20">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {activeMode === 'rent'
              ? RENT_CATEGORIES.map((cat) => {
                  const count =
                    cat === 'All'
                      ? rentProducts.length
                      : rentProducts.filter((i) => i.details.rentCategory === cat)
                          .length;
                  const active = rentCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setRentCategory(cat)}
                      className={`px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors tabular-nums ${
                        active
                          ? 'bg-[#4B0F1B] text-[#DFBC7E] border border-[#DFBC7E]'
                          : 'bg-[#360B14] text-[#DFD0B8] border border-[#DFBC7E]/25 hover:border-[#DFBC7E]/70 hover:text-[#FAF4E8]'
                      }`}
                    >
                      {cat} ({count})
                    </button>
                  );
                })
              : BUY_CATEGORIES.map((cat) => {
                  const count =
                    cat === 'All'
                      ? buyProducts.length
                      : buyProducts.filter((i) => i.details.buyCategory === cat)
                          .length;
                  const active = buyCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setBuyCategory(cat)}
                      className={`px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors tabular-nums ${
                        active
                          ? 'bg-[#4B0F1B] text-[#DFBC7E] border border-[#DFBC7E]'
                          : 'bg-[#360B14] text-[#DFD0B8] border border-[#DFBC7E]/25 hover:border-[#DFBC7E]/70 hover:text-[#FAF4E8]'
                      }`}
                    >
                      {cat} ({count})
                    </button>
                  );
                })}
          </div>
          <p className="text-xs text-[#BFA98E] shrink-0">
            Showing {visibleProducts.length}{' '}
            {activeMode === 'rent' ? 'rental' : 'purchase'}{' '}
            {visibleProducts.length === 1 ? 'item' : 'items'} · Enquire for pricing
          </p>
        </div>

        {/* Product Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeMode}-${activeMode === 'rent' ? rentCategory : buyCategory}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {visibleProducts.map(({ photo, details }) => {
              const availability =
                activeMode === 'rent'
                  ? details.rentAvailability
                  : details.buyAvailability;
              const isLimited = availability === 'Limited Slots';
              const displayCategory =
                activeMode === 'rent'
                  ? details.rentCategory
                  : details.buyCategory;
              const photoIndex = photos.findIndex((p) => p.id === photo.id);
              const alternateMode: TradeMode =
                activeMode === 'rent' ? 'buy' : 'rent';

              return (
                <article
                  key={`${activeMode}-${photo.id}`}
                  className="group flex flex-col bg-[#330A13]/90 border border-[#DFBC7E]/25 hover:border-[#DFBC7E]/65 transition-all duration-300 shadow-[0_14px_34px_-18px_rgba(0,0,0,0.75)]"
                >
                  {/* Image with Lightbox Zoom */}
                  <button
                    type="button"
                    onClick={() => openLightbox(photos, photoIndex >= 0 ? photoIndex : 0)}
                    className="relative w-full aspect-[3/4] overflow-hidden bg-[#1F050A] cursor-pointer text-left"
                  >
                    <img
                      src={photo.image_url}
                      alt={photo.image_title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1A0408]/65 via-transparent to-transparent flex items-end justify-end p-4">
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center justify-center w-9 h-9 bg-[#1A0408]/85 border border-[#DFBC7E]/60 text-[#DFBC7E]">
                        <Expand className="w-4 h-4" />
                      </span>
                    </div>
                  </button>

                  {/* Product Info */}
                  <div className="p-5 sm:p-6 flex-1 flex flex-col gap-4">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="text-[#DFBC7E]/90">{displayCategory}</span>
                        <span
                          className={
                            isLimited ? 'text-[#F2B8B5]' : 'text-[#A6D4B8]'
                          }
                        >
                          {availability}
                        </span>
                      </div>
                      <h3 className="font-serif text-[22px] leading-snug font-medium text-[#FAF4E8]">
                        {photo.image_title}
                      </h3>
                      {photo.description && (
                        <p className="text-xs sm:text-sm text-[#DFD0B8]/90 leading-relaxed line-clamp-2">
                          {photo.description}
                        </p>
                      )}
                    </div>

                    {/* Key Product Details */}
                    <dl className="space-y-1.5 pt-3 border-t border-[#DFBC7E]/18 text-xs text-[#DFD0B8]">
                      <div className="flex justify-between gap-3">
                        <dt className="text-[#BFA98E] shrink-0">Fabric / Craft</dt>
                        <dd className="text-right text-[#FAF4E8]/90 line-clamp-1">
                          {details.fabric}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-[#BFA98E] shrink-0">
                          {activeMode === 'rent' ? 'Duration' : 'Delivery'}
                        </dt>
                        <dd className="text-right text-[#FAF4E8]/90">
                          {activeMode === 'rent'
                            ? details.rentalDuration.split('(')[0].trim()
                            : details.deliveryTime}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-[#BFA98E] shrink-0">Sizes</dt>
                        <dd className="text-right text-[#FAF4E8]/90">
                          {details.sizes}
                        </dd>
                      </div>
                    </dl>

                    {/* Enquiry Actions (Zero Prices Displayed) */}
                    <div className="mt-auto pt-3 border-t border-[#DFBC7E]/25 space-y-3">
                      <p className="text-[11px] uppercase tracking-[0.12em] text-[#DFBC7E]/90">
                        {activeMode === 'rent'
                          ? 'Available for Rent · Contact for pricing & dates'
                          : 'Available to Buy · Contact for pricing & availability'}
                      </p>

                      {/* Primary Enquire Now + Alternate Rent/Buy Enquiry */}
                      <div className="grid grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => openModal(photo, activeMode)}
                          className="py-2.5 text-xs font-semibold tracking-[0.02em] bg-[#C9A25B] text-[#1A0408] hover:bg-[#E7C98E] transition-colors cursor-pointer"
                        >
                          Enquire Now
                        </button>
                        <button
                          type="button"
                          onClick={() => openModal(photo, alternateMode)}
                          className="py-2.5 text-xs font-semibold tracking-[0.02em] bg-[#1F050A] border border-[#DFBC7E]/45 text-[#FAF4E8] hover:border-[#DFBC7E] hover:text-[#DFBC7E] transition-colors cursor-pointer"
                        >
                          {alternateMode === 'rent' ? 'Enquire to Rent' : 'Enquire to Buy'}
                        </button>
                      </div>

                      {/* Direct WhatsApp Enquiry Button */}
                      <a
                        href={buildProductWhatsAppUrl(photo, activeMode, details)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 py-2.5 text-xs font-medium bg-[#1F050A]/75 border border-[#DFBC7E]/25 text-[#DFD0B8] hover:border-[#DFBC7E] hover:text-[#FAF4E8] transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5 text-[#DFBC7E]" />
                        <span>
                          WhatsApp Enquiry ({activeMode === 'rent' ? 'Rent' : 'Buy'})
                        </span>
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Bottom Store Note */}
        <p className="mt-8 text-xs text-[#BFA98E] leading-relaxed">
          Contact Rimpy Bridal Store ({BUSINESS_INFO.phoneDisplay}) on WhatsApp
          or visit our Haridwar showroom for current pricing and availability
          details.
        </p>
      </div>

      {/* Product Rent / Buy Enquiry Modal */}
      <AnimatePresence>
        {selectedItem && selectedDetails && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-50 bg-[#0F0205]/82 backdrop-blur-[3px] flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#2B070F] border border-[#DFBC7E]/45 shadow-[0_32px_80px_-20px_rgba(0,0,0,0.9)]"
            >
              <div className="grid grid-cols-1 md:grid-cols-12">
                {/* Left Photo */}
                <div className="md:col-span-5 bg-[#1A0408] aspect-[3/4] md:aspect-auto md:min-h-full overflow-hidden">
                  <img
                    src={selectedItem.photo.image_url}
                    alt={selectedItem.photo.image_title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                {/* Right Details & Enquiry Form */}
                <div className="md:col-span-7 p-6 sm:p-8 flex flex-col gap-5">
                  <div className="flex items-start justify-between gap-4 border-b border-[#DFBC7E]/20 pb-4">
                    <div>
                      <p className="text-xs tracking-[0.14em] uppercase text-[#DFBC7E]">
                        {selectedItem.mode === 'rent'
                          ? selectedDetails.rentCategory
                          : selectedDetails.buyCategory}
                      </p>
                      <h3 className="mt-1 font-serif text-2xl sm:text-3xl font-medium text-[#FAF4E8] leading-tight">
                        {selectedItem.photo.image_title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedItem(null)}
                      aria-label="Close details"
                      className="p-2 text-[#DFD0B8] hover:text-[#DFBC7E] cursor-pointer shrink-0"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Mode Switcher inside modal (No prices) */}
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedItem({ ...selectedItem, mode: 'rent' })
                      }
                      className={`py-2.5 px-3 text-left border transition-colors cursor-pointer ${
                        selectedItem.mode === 'rent'
                          ? 'bg-[#C9A25B] text-[#1A0408] border-[#E7C98E]'
                          : 'bg-[#1F050A] text-[#FAF4E8] border-[#DFBC7E]/30 hover:border-[#DFBC7E]'
                      }`}
                    >
                      <span className="block font-serif text-xl font-semibold leading-tight">
                        Rent
                      </span>
                      <span
                        className={`block text-[11px] mt-0.5 ${
                          selectedItem.mode === 'rent'
                            ? 'text-[#2C0A10]'
                            : 'text-[#BFA98E]'
                        }`}
                      >
                        Request pricing & dates
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedItem({ ...selectedItem, mode: 'buy' })
                      }
                      className={`py-2.5 px-3 text-left border transition-colors cursor-pointer ${
                        selectedItem.mode === 'buy'
                          ? 'bg-[#C9A25B] text-[#1A0408] border-[#E7C98E]'
                          : 'bg-[#1F050A] text-[#FAF4E8] border-[#DFBC7E]/30 hover:border-[#DFBC7E]'
                      }`}
                    >
                      <span className="block font-serif text-xl font-semibold leading-tight">
                        Buy
                      </span>
                      <span
                        className={`block text-[11px] mt-0.5 ${
                          selectedItem.mode === 'buy'
                            ? 'text-[#2C0A10]'
                            : 'text-[#BFA98E]'
                        }`}
                      >
                        Request pricing & availability
                      </span>
                    </button>
                  </div>

                  {/* Full Product Details */}
                  <dl className="space-y-2 text-xs sm:text-sm text-[#DFD0B8]">
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#BFA98E]">Availability</dt>
                      <dd className="text-[#FAF4E8] text-right">
                        {selectedItem.mode === 'rent'
                          ? selectedDetails.rentAvailability
                          : selectedDetails.buyAvailability}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#BFA98E]">Fabric / Craft</dt>
                      <dd className="text-[#FAF4E8] text-right max-w-[260px]">
                        {selectedDetails.fabric}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#BFA98E]">Includes</dt>
                      <dd className="text-[#FAF4E8] text-right max-w-[260px]">
                        {selectedDetails.includes}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#BFA98E]">Sizes</dt>
                      <dd className="text-[#FAF4E8] text-right">
                        {selectedDetails.sizes}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#BFA98E]">
                        {selectedItem.mode === 'rent'
                          ? 'Rental Period'
                          : 'Availability Timeline'}
                      </dt>
                      <dd className="text-[#FAF4E8] text-right">
                        {selectedItem.mode === 'rent'
                          ? selectedDetails.rentalDuration
                          : selectedDetails.deliveryTime}
                      </dd>
                    </div>
                  </dl>

                  {/* Optional Quick Details for WhatsApp message */}
                  <div className="space-y-3 pt-2 border-t border-[#DFBC7E]/20">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label
                          htmlFor="rb-name"
                          className="block text-[11px] uppercase tracking-[0.1em] text-[#BFA98E] mb-1"
                        >
                          Your Name (Optional)
                        </label>
                        <input
                          id="rb-name"
                          type="text"
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder="e.g. Ananya Sharma"
                          className="w-full px-3 py-2 text-xs sm:text-sm bg-[#1F050A] border border-[#DFBC7E]/30 text-[#FAF4E8] placeholder:text-[#8E765E] focus:outline-none focus:border-[#DFBC7E]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="rb-date"
                          className="block text-[11px] uppercase tracking-[0.1em] text-[#BFA98E] mb-1"
                        >
                          {selectedItem.mode === 'rent'
                            ? 'Event Date'
                            : 'Preferred Date'}
                        </label>
                        <input
                          id="rb-date"
                          type="date"
                          value={eventDate}
                          onChange={(e) => setEventDate(e.target.value)}
                          className="w-full px-3 py-2 text-xs sm:text-sm bg-[#1F050A] border border-[#DFBC7E]/30 text-[#FAF4E8] focus:outline-none focus:border-[#DFBC7E]"
                        />
                      </div>
                    </div>
                    <div>
                      <label
                        htmlFor="rb-notes"
                        className="block text-[11px] uppercase tracking-[0.1em] text-[#BFA98E] mb-1"
                      >
                        Size / Custom Request (Optional)
                      </label>
                      <input
                        id="rb-notes"
                        type="text"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="e.g. Size M, extra dupatta, trial slot"
                        className="w-full px-3 py-2 text-xs sm:text-sm bg-[#1F050A] border border-[#DFBC7E]/30 text-[#FAF4E8] placeholder:text-[#8E765E] focus:outline-none focus:border-[#DFBC7E]"
                      />
                    </div>
                  </div>

                  {/* Primary Actions */}
                  <div className="flex flex-col sm:flex-row gap-3 pt-1">
                    <a
                      href={buildProductWhatsAppUrl(
                        selectedItem.photo,
                        selectedItem.mode,
                        selectedDetails,
                        { customerName, eventDate, notes }
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-xs sm:text-sm font-semibold bg-[#C9A25B] text-[#1A0408] hover:bg-[#E7C98E] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>
                        Enquire Now on WhatsApp ({selectedItem.mode === 'rent' ? 'Rent' : 'Buy'})
                      </span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        const cat = selectedItem.photo.category;
                        setSelectedItem(null);
                        navigate('/book-appointment', cat);
                      }}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs sm:text-sm font-medium bg-[#1F050A] border border-[#DFBC7E]/50 text-[#FAF4E8] hover:border-[#DFBC7E] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Calendar className="w-4 h-4 text-[#DFBC7E]" />
                      <span>Book Trial</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
