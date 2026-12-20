import { useState } from 'react';
import { ArrowRight, Calendar, Repeat2, ShoppingBag } from 'lucide-react';
import { motion } from 'framer-motion';
import { useRouter } from '../context/RouterContext.tsx';
import { useGallery } from '../context/GalleryContext.tsx';
import {
  BUSINESS_INFO,
  COLLECTION_PAGES,
  STORE_EXTERIOR_PHOTO,
  type OutfitCategory,
} from '../lib/constants.ts';
import type { TradeMode } from '../lib/commerce.ts';
import { PhotoFrame, PlaceholderFrame } from '../components/PhotoFrame.tsx';
import { ContactActions } from '../components/ContactActions.tsx';
import { RentBuySection } from '../components/RentBuySection.tsx';
import { ShowcaseVideoSection } from '../components/ShowcaseVideoSection.tsx';

export function HomePage() {
  const { navigate } = useRouter();
  const { photos, openLightbox } = useGallery();
  const [homeTradeMode, setHomeTradeMode] = useState<TradeMode>('rent');

  const handleSelectTradeMode = (nextMode: TradeMode) => {
    setHomeTradeMode(nextMode);
    const el = document.getElementById('rent-buy-showcase');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const crimsonBgPhoto =
    photos.find((p) => p.id === 'orig-crimson-entry') ||
    photos.find((p) => p.category === 'Lehenga') ||
    photos[0];

  const champagneBgPhoto =
    photos.find((p) => p.id === 'orig-champagne-banarasi') ||
    photos[0];

  const signatureBrides = photos;

  const getCategoryPreview = (category: OutfitCategory) =>
    photos.find((p) => p.category === category);

  return (
    <div className="bg-[#26070D] text-[#FAF4E8]">
      {/* Introductory Hero: Actual Rimpy Bridal Store Exterior */}
      <section className="relative overflow-hidden border-b border-[#DFBC7E]/25">
        {/* Real bridal photograph subtle background + deep royal red overlay */}
        {crimsonBgPhoto && (
          <img
            src={crimsonBgPhoto.image_url}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-25 scale-105 pointer-events-none select-none"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#1A0408]/95 via-[#3B0A14]/88 to-[#22050B]/96"
        />
        <div aria-hidden="true" className="absolute inset-0 royal-jaali-bg opacity-80" />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pt-10 pb-14 lg:pt-14 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Editorial Welcome Copy */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 space-y-6 lg:pr-6"
            >
              <div className="space-y-4">
                <p className="text-xs tracking-[0.2em] uppercase text-[#DFBC7E]">
                  Arya Nagar, Jwalapur · Haridwar
                </p>
                <h1 className="font-serif text-[clamp(2.75rem,5.2vw,4.75rem)] leading-[1.04] font-medium text-[#FAF4E8] tracking-[-0.01em]">
                  Welcome to Rimpy Bridal Store
                </h1>
                <p className="font-serif italic text-2xl sm:text-3xl text-[#DFBC7E] leading-snug">
                  A Legacy of Elegance Since {BUSINESS_INFO.established}
                </p>
                <div className="w-24 h-px bg-[#DFBC7E]/65" />
                <p className="text-base sm:text-[17px] leading-[1.72] text-[#E6D7BE] max-w-xl">
                  Step into Haridwar’s cherished royal bridal house. For over
                  27 years, Rimpy Bridal Store has crafted unforgettable wedding
                  moments with heirloom lehengas, sculpted reception gowns, and
                  exquisite kundan bridal jewellery.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => navigate('/bridal-collection')}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold tracking-[0.02em] bg-[#C9A25B] text-[#1A0408] hover:bg-[#E7C98E] transition-colors cursor-pointer whitespace-nowrap shadow-[0_10px_28px_-10px_rgba(201,162,91,0.65)]"
                >
                  <span>Explore Our Collection</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/book-appointment')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium border border-[#DFBC7E]/65 text-[#FAF4E8] hover:bg-[#4B0F1B] hover:border-[#DFBC7E] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Calendar className="w-4 h-4 text-[#DFBC7E]" />
                  <span>Book Your Appointment</span>
                </button>
              </div>

              {/* Clearly Visible Rent & Buy Quick Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleSelectTradeMode('rent')}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                    homeTradeMode === 'rent'
                      ? 'bg-[#4B0F1B] border-[#DFBC7E] text-[#DFBC7E]'
                      : 'bg-[#1F050A]/75 border-[#DFBC7E]/40 text-[#FAF4E8] hover:border-[#DFBC7E]'
                  }`}
                >
                  <Repeat2 className="w-4 h-4 text-[#DFBC7E]" />
                  <span>Rent Bridal Wear</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectTradeMode('buy')}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                    homeTradeMode === 'buy'
                      ? 'bg-[#4B0F1B] border-[#DFBC7E] text-[#DFBC7E]'
                      : 'bg-[#1F050A]/75 border-[#DFBC7E]/40 text-[#FAF4E8] hover:border-[#DFBC7E]'
                  }`}
                >
                  <ShoppingBag className="w-4 h-4 text-[#DFBC7E]" />
                  <span>Buy Bridal Wear</span>
                </button>
              </div>
            </motion.div>

            {/* Real Shop Exterior Portrait — Complete Exterior Shown Clearly */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 flex justify-center lg:justify-end"
            >
              <button
                type="button"
                onClick={() => openLightbox([STORE_EXTERIOR_PHOTO], 0)}
                className="group relative w-full max-w-[440px] p-2.5 bg-[#360B14]/85 border border-[#DFBC7E]/55 shadow-[0_24px_60px_-18px_rgba(0,0,0,0.8)] hover:border-[#DFBC7E] transition-colors cursor-pointer text-left"
              >
                <div className="relative w-full aspect-[3/4] overflow-hidden bg-[#1A0408]">
                  <img
                    src={STORE_EXTERIOR_PHOTO.image_url}
                    alt={STORE_EXTERIOR_PHOTO.image_title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain bg-[#1A0408] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1A0408]/92 via-[#1A0408]/45 to-transparent px-4 py-4">
                    <p className="text-[11px] tracking-[0.14em] uppercase text-[#DFBC7E]">
                      Our Actual Showroom · Haridwar
                    </p>
                    <p className="font-serif text-lg text-[#FAF4E8]">
                      Near Blue Dart, Arya Nagar, Jwalapur
                    </p>
                  </div>
                </div>
              </button>
            </motion.div>
          </div>

          {/* 4-column Royal Heritage Strip */}
          <div className="mt-12 lg:mt-16 pt-8 border-t border-[#DFBC7E]/25 grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <p className="font-serif text-3xl sm:text-4xl text-[#DFBC7E] tabular-nums">
                1998
              </p>
              <p className="mt-1 text-xs text-[#DFD0B8]">
                Trusted in Haridwar since
              </p>
            </div>
            <div>
              <p className="font-serif text-3xl sm:text-4xl text-[#DFBC7E] tabular-nums">
                27+ Years
              </p>
              <p className="mt-1 text-xs text-[#DFD0B8]">
                Royal bridal styling heritage
              </p>
            </div>
            <div>
              <p className="font-serif text-3xl sm:text-4xl text-[#DFBC7E]">
                Private Visits
              </p>
              <p className="mt-1 text-xs text-[#DFD0B8]">
                Dedicated appointment slots
              </p>
            </div>
            <div>
              <p className="font-serif text-3xl sm:text-4xl text-[#DFBC7E] tabular-nums">
                {photos.length} Looks
              </p>
              <p className="mt-1 text-xs text-[#DFD0B8]">
                Original boutique photographs
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Cinematic Video Introduction Section — immediately after Exterior */}
      <ShowcaseVideoSection />

      {/* Rent & Buy Interactive Showcase */}
      <RentBuySection
        mode={homeTradeMode}
        onModeChange={setHomeTradeMode}
        sectionId="rent-buy-showcase"
      />

      {/* Curated Collections Section */}
      <section className="relative bg-[#300811] royal-jaali-bg">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-18 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
          >
            <div className="space-y-2.5 max-w-xl">
              <p className="text-xs tracking-[0.18em] uppercase text-[#DFBC7E]">
                The Royal Collections
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-medium text-[#FAF4E8] leading-[1.08]">
                Crafted for every ceremony
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/bridal-collection')}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#DFBC7E] hover:text-[#FAF4E8] border-b border-[#DFBC7E]/60 pb-1 self-start md:self-auto cursor-pointer whitespace-nowrap"
            >
              <span>View All Collections</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {COLLECTION_PAGES.map((col, idx) => {
              const preview = col.category
                ? getCategoryPreview(col.category)
                : undefined;
              return (
                <motion.div
                  key={col.route}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group flex flex-col bg-[#3E0D17]/80 border border-[#DFBC7E]/24 hover:border-[#DFBC7E]/65 transition-all duration-300 hover:-translate-y-1 shadow-[0_14px_34px_-18px_rgba(0,0,0,0.7)]"
                >
                  {preview ? (
                    <button
                      type="button"
                      onClick={() => navigate(col.route)}
                      className="relative w-full aspect-[3/4] overflow-hidden bg-[#1F050A] cursor-pointer text-left"
                    >
                      <img
                        src={preview.image_url}
                        alt={col.title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                      />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => navigate(col.route)}
                      className="w-full text-left cursor-pointer"
                    >
                      <PlaceholderFrame
                        category={col.category || 'Other'}
                        title={col.title}
                        subtitle="Original showroom photography coming soon. Book a private viewing in Haridwar."
                      />
                    </button>
                  )}

                  <div className="p-5 sm:p-6 space-y-1.5">
                    <button
                      type="button"
                      onClick={() => navigate(col.route)}
                      className="font-serif text-2xl font-medium text-[#FAF4E8] group-hover:text-[#DFBC7E] transition-colors text-left cursor-pointer"
                    >
                      {col.title}
                    </button>
                    <p className="text-sm text-[#DFD0B8]/90 leading-relaxed">
                      {col.subtitle}
                    </p>
                  </div>
                </motion.div>
              );
            })}

          </div>

          {/* Balanced full-width Private Styling Invitation below the 3 collections */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 bg-gradient-to-r from-[#4D101D] via-[#3A0B15] to-[#2B070F] border border-[#DFBC7E]/45 p-8 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8 royal-jaali-bg shadow-[0_14px_34px_-18px_rgba(0,0,0,0.75)]"
          >
            <div className="space-y-2.5 max-w-2xl">
              <p className="text-xs tracking-[0.16em] uppercase text-[#DFBC7E]">
                Private Consultation
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl font-medium text-[#FAF4E8] leading-[1.15]">
                Reserve a one-on-one bridal session
              </h3>
              <p className="text-sm sm:text-base text-[#DFD0B8] leading-relaxed">
                Visit our Arya Nagar showroom with your family for unhurried
                draping, blouse styling, and heirloom jewellery pairing.
              </p>
            </div>
            <div className="flex flex-col sm:items-end gap-3 shrink-0">
              <button
                type="button"
                onClick={() => navigate('/book-appointment')}
                className="w-full sm:w-auto px-8 py-3.5 text-sm font-semibold bg-[#C9A25B] text-[#1A0408] hover:bg-[#E7C98E] transition-colors cursor-pointer whitespace-nowrap"
              >
                Book Your Appointment
              </button>
              <p className="text-xs text-[#DFD0B8]/80 tabular-nums">
                {BUSINESS_INFO.hours}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="gold-divider" />

      {/* Signature Real Brides Lookbook Section with Subtle Bridal Photo Backdrop */}
      <section className="relative overflow-hidden bg-[#22050B]">
        {champagneBgPhoto && (
          <img
            src={champagneBgPhoto.image_url}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-top opacity-14 pointer-events-none select-none"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#22050B]/95 via-[#320811]/90 to-[#22050B]/96"
        />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-18 lg:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-2.5 max-w-xl">
              <p className="text-xs tracking-[0.18em] uppercase text-[#DFBC7E]">
                Original Store Lookbook
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-medium text-[#FAF4E8] leading-[1.08]">
                Real brides, real elegance
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/gallery')}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#DFBC7E] hover:text-[#FAF4E8] border-b border-[#DFBC7E]/60 pb-1 self-start md:self-auto cursor-pointer whitespace-nowrap"
            >
              <span>Open Full Gallery</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {signatureBrides.map((photo) => {
              const globalIdx = photos.findIndex((p) => p.id === photo.id);
              return (
                <PhotoFrame
                  key={photo.id}
                  photo={photo}
                  showDescription
                  onClick={() => openLightbox(photos, globalIdx >= 0 ? globalIdx : 0)}
                />
              );
            })}
          </div>
        </div>
      </section>

      <div className="gold-divider" />

      {/* Heritage Story & Prominent Booking CTA */}
      <section className="relative bg-[#300811] royal-jaali-bg">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-18 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs tracking-[0.18em] uppercase text-[#DFBC7E]">
                Haridwar’s Bridal Heritage
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-medium text-[#FAF4E8] leading-[1.08]">
                A family-run bridal house built on trust since 1998
              </h2>
              <p className="text-base leading-[1.72] text-[#DFD0B8] max-w-xl">
                Nestled near Blue Dart in Arya Nagar, Jwalapur, Rimpy Bridal Store
                blends timeless North Indian artistry with contemporary elegance.
                Generations of brides have walked through our doors for ensembles
                that feel deeply personal on their wedding day.
              </p>
              <div className="pt-2 space-y-4">
                <p className="text-sm text-[#FAF4E8] font-medium">
                  {BUSINESS_INFO.address}
                </p>
                <ContactActions />
              </div>
            </div>

            <div className="lg:col-span-6 bg-[#1F050A]/90 border border-[#DFBC7E]/40 p-8 sm:p-12 space-y-6 shadow-[0_22px_54px_-22px_rgba(0,0,0,0.8)]">
              <h3 className="font-serif text-3xl sm:text-4xl font-medium text-[#FAF4E8]">
                Begin your bridal journey
              </h3>
              <p className="text-sm sm:text-base text-[#DFD0B8] leading-relaxed">
                Reserve a private appointment slot at your convenience. Our
                stylists will prepare curated selections for your wedding,
                engagement, reception, or pre-wedding celebrations.
              </p>
              <div className="space-y-3 pt-2 border-t border-[#DFBC7E]/20 text-sm text-[#DFD0B8]">
                <div className="flex items-center justify-between gap-4 py-1">
                  <span>Opening Hours</span>
                  <span className="text-[#FAF4E8] tabular-nums">
                    9:30 AM – 8:30 PM
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4 py-1 border-t border-[#DFBC7E]/15">
                  <span>Direct Showroom Line</span>
                  <span className="text-[#FAF4E8] tabular-nums">
                    {BUSINESS_INFO.phoneDisplay}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4 py-1 border-t border-[#DFBC7E]/15">
                  <span>Monday – Sunday</span>
                  <span className="text-[#FAF4E8]">Open Daily</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => navigate('/book-appointment')}
                className="w-full py-4 text-sm font-semibold tracking-[0.03em] bg-[#C9A25B] text-[#1A0408] hover:bg-[#E7C98E] transition-colors cursor-pointer"
              >
                Book Your Appointment
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
