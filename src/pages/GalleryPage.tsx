import { useState } from 'react';
import { useGallery } from '../context/GalleryContext.tsx';
import { useRouter } from '../context/RouterContext.tsx';
import { useAuth } from '../context/AuthContext.tsx';
import { OUTFIT_CATEGORIES, type OutfitCategory } from '../lib/constants.ts';
import { PhotoFrame, PlaceholderFrame } from '../components/PhotoFrame.tsx';

export function GalleryPage() {
  const { photos, loading, openLightbox } = useGallery();
  const { navigate } = useRouter();
  const { isAdmin } = useAuth();
  const [filter, setFilter] = useState<'All' | OutfitCategory>('All');

  const visiblePhotos =
    filter === 'All' ? photos : photos.filter((p) => p.category === filter);

  return (
    <div className="bg-[#26070D] text-[#FAF4E8] royal-jaali-bg min-h-[75vh]">
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14 lg:py-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#DFBC7E]/25">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs tracking-[0.18em] uppercase text-[#DFBC7E]">
              Photo Gallery
            </p>
            <h1 className="font-serif text-[clamp(2.5rem,4.5vw,3.9rem)] font-medium leading-[1.08] text-[#FAF4E8]">
              Original boutique photography
            </h1>
            <p className="text-base text-[#DFD0B8] leading-relaxed">
              Every image shown here is a real photograph shared directly by
              Rimpy Bridal Store. Click any frame to inspect embroidery details
              in full screen.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {isAdmin && (
              <button
                type="button"
                onClick={() => navigate('/admin')}
                className="px-5 py-3 text-xs font-medium bg-[#360B14] border border-[#DFBC7E]/50 text-[#DFBC7E] hover:bg-[#4B0F1B] transition-colors cursor-pointer"
              >
                Manage Gallery
              </button>
            )}
            <button
              type="button"
              onClick={() => navigate('/book-appointment')}
              className="px-6 py-3 text-sm font-semibold bg-[#C9A25B] text-[#1A0408] hover:bg-[#E7C98E] transition-colors cursor-pointer"
            >
              Book Your Appointment
            </button>
          </div>
        </div>

        {/* Interactive filter bar */}
        <div className="mt-8 flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
          {(['All', ...OUTFIT_CATEGORIES] as const).map((cat) => {
            const count =
              cat === 'All'
                ? photos.length
                : photos.filter((p) => p.category === cat).length;
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer tabular-nums ${
                  active
                    ? 'bg-[#C9A25B] text-[#1A0408] font-semibold'
                    : 'bg-[#360B14] text-[#DFD0B8] border border-[#DFBC7E]/25 hover:border-[#DFBC7E] hover:text-[#FAF4E8]'
                }`}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>

        <div className="mt-12">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div key={n} className="space-y-3">
                  <div className="aspect-[3/4] bg-[#360B14] animate-pulse" />
                  <div className="h-4 w-20 bg-[#360B14]" />
                  <div className="h-6 w-48 bg-[#360B14]" />
                </div>
              ))}
            </div>
          ) : visiblePhotos.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {visiblePhotos.map((photo, idx) => (
                <PhotoFrame
                  key={photo.id}
                  photo={photo}
                  showDescription
                  onClick={() => openLightbox(visiblePhotos, idx)}
                />
              ))}
            </div>
          ) : (
            <PlaceholderFrame
              category={filter === 'All' ? 'Other' : filter}
              title={`No ${filter} Photos Uploaded Yet`}
              subtitle="Once Rimpy Bridal Store uploads photographs for this category from the Owner Dashboard, they will appear here automatically."
              aspectClass="max-w-xl mx-auto py-16"
              actionLabel={
                isAdmin ? 'Upload in Owner Dashboard' : 'View All Photos'
              }
              onAction={() => (isAdmin ? navigate('/admin') : setFilter('All'))}
            />
          )}
        </div>
      </section>
    </div>
  );
}
