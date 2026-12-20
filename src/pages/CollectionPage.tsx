import { useState } from 'react';
import { useRouter } from '../context/RouterContext.tsx';
import { useGallery } from '../context/GalleryContext.tsx';
import { useAuth } from '../context/AuthContext.tsx';
import {
  COLLECTION_PAGES,
  OUTFIT_CATEGORIES,
  type OutfitCategory,
} from '../lib/constants.ts';
import { PhotoFrame, PlaceholderFrame } from '../components/PhotoFrame.tsx';

interface CollectionPageProps {
  mode: 'all' | OutfitCategory;
}

export function CollectionPage({ mode }: CollectionPageProps) {
  const { navigate } = useRouter();
  const { photos, loading, openLightbox } = useGallery();
  const { isAdmin } = useAuth();
  const [selectedTab, setSelectedTab] = useState<'All' | OutfitCategory>(
    mode === 'all' ? 'All' : mode
  );

  const activeCategory: 'All' | OutfitCategory =
    mode === 'all' ? selectedTab : mode;

  const meta =
    mode === 'all'
      ? {
          title: 'Bridal Collection',
          subtitle: 'Every signature outfit category under one roof',
          description:
            'Browse Rimpy Bridal Store’s original showcase across bridal lehengas, reception gowns, and heirloom bridal jewellery.',
        }
      : COLLECTION_PAGES.find((c) => c.category === mode) || {
          title: mode,
          subtitle: `Explore our ${mode.toLowerCase()} edit`,
          description: `Curated ${mode.toLowerCase()} ensembles available at Rimpy Bridal Store, Haridwar.`,
        };

  const filteredPhotos =
    activeCategory === 'All'
      ? photos
      : photos.filter((p) => p.category === activeCategory);

  return (
    <div className="bg-[#26070D] text-[#FAF4E8] royal-jaali-bg min-h-[75vh]">
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14 lg:py-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#DFBC7E]/25">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs tracking-[0.18em] uppercase text-[#DFBC7E]">
              Rimpy Bridal Store · Haridwar
            </p>
            <h1 className="font-serif text-[clamp(2.5rem,4.5vw,3.9rem)] font-medium leading-[1.08] text-[#FAF4E8]">
              {meta.title}
            </h1>
            <p className="text-base text-[#DFD0B8] leading-relaxed">
              {meta.description}
            </p>
          </div>
          <div className="shrink-0">
            <button
              type="button"
              onClick={() =>
                navigate(
                  '/book-appointment',
                  activeCategory === 'All' ? undefined : activeCategory
                )
              }
              className="px-6 py-3.5 text-sm font-semibold bg-[#C9A25B] text-[#1A0408] hover:bg-[#E7C98E] transition-colors cursor-pointer whitespace-nowrap"
            >
              Book Your Appointment
            </button>
          </div>
        </div>

        {/* Category Filter Tabs (only on combined Bridal Collection page) */}
        {mode === 'all' && (
          <div className="mt-8 flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
            {(['All', ...OUTFIT_CATEGORIES] as const).map((cat) => {
              const isActive = selectedTab === cat;
              const count =
                cat === 'All'
                  ? photos.length
                  : photos.filter((p) => p.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedTab(cat)}
                  className={`px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer tabular-nums ${
                    isActive
                      ? 'bg-[#C9A25B] text-[#1A0408] font-semibold'
                      : 'bg-[#360B14] text-[#DFD0B8] border border-[#DFBC7E]/25 hover:border-[#DFBC7E] hover:text-[#FAF4E8]'
                  }`}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>
        )}

        {/* Quick cross-links when on a dedicated category page */}
        {mode !== 'all' && (
          <div className="mt-8 flex items-center gap-5 overflow-x-auto no-scrollbar text-sm pb-2">
            <button
              type="button"
              onClick={() => navigate('/bridal-collection')}
              className="text-[#BFA98E] hover:text-[#FAF4E8] whitespace-nowrap shrink-0 cursor-pointer"
            >
              All Bridal
            </button>
            {COLLECTION_PAGES.map((col) => (
              <button
                key={col.route}
                type="button"
                onClick={() => navigate(col.route)}
                className={`whitespace-nowrap shrink-0 pb-1 transition-colors cursor-pointer ${
                  col.category === mode
                    ? 'text-[#DFBC7E] font-medium border-b border-[#DFBC7E]'
                    : 'text-[#BFA98E] hover:text-[#FAF4E8]'
                }`}
              >
                {col.title}
              </button>
            ))}
          </div>
        )}

        {/* Gallery Grid */}
        <div className="mt-12">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((n) => (
                <div key={n} className="space-y-4">
                  <div className="aspect-[3/4] bg-[#360B14] animate-pulse" />
                  <div className="h-4 w-24 bg-[#360B14]" />
                  <div className="h-6 w-48 bg-[#360B14]" />
                </div>
              ))}
            </div>
          ) : filteredPhotos.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPhotos.map((photo, idx) => (
                <PhotoFrame
                  key={photo.id}
                  photo={photo}
                  showDescription
                  onClick={() => openLightbox(filteredPhotos, idx)}
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <PlaceholderFrame
                category={activeCategory === 'All' ? 'Other' : activeCategory}
                title={`New ${activeCategory} Photography Coming Soon`}
                subtitle="We only showcase genuine photographs from Rimpy Bridal Store. Visit our Haridwar showroom to preview the latest arrivals in person."
                actionLabel={
                  isAdmin ? 'Upload Photos in Dashboard' : 'Book Private Viewing'
                }
                onAction={() =>
                  isAdmin
                    ? navigate('/admin')
                    : navigate(
                        '/book-appointment',
                        activeCategory === 'All' ? undefined : activeCategory
                      )
                }
              />
              <div className="bg-[#360B14]/90 border border-[#DFBC7E]/30 p-8 sm:p-12 flex flex-col justify-center space-y-5">
                <p className="text-xs tracking-[0.16em] uppercase text-[#DFBC7E]">
                  Available In Store
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#FAF4E8]">
                  See the latest {meta.title.toLowerCase()} in person
                </h2>
                <p className="text-sm sm:text-base text-[#DFD0B8] leading-relaxed">
                  Our Haridwar showroom carries a rotating selection of curated
                  pieces curated for upcoming wedding seasons. Book a private
                  visit and our stylists will pull options suited to your event
                  and color palette.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      navigate(
                        '/book-appointment',
                        activeCategory === 'All' ? undefined : activeCategory
                      )
                    }
                    className="px-6 py-3.5 text-sm font-semibold bg-[#C9A25B] text-[#1A0408] hover:bg-[#E7C98E] transition-colors cursor-pointer"
                  >
                    Book Your Appointment
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
