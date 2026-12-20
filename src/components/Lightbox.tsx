import { useEffect, useState } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  MessageCircle,
  Calendar,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGallery } from '../context/GalleryContext.tsx';
import { useRouter } from '../context/RouterContext.tsx';
import { buildWhatsAppUrl } from '../lib/constants.ts';

export function Lightbox() {
  const {
    lightboxIndex,
    lightboxPhotos,
    closeLightbox,
    setLightboxIndex,
  } = useGallery();
  const { navigate } = useRouter();
  const [zoomed, setZoomed] = useState(false);

  const isOpen = lightboxIndex !== null && lightboxPhotos[lightboxIndex] !== undefined;
  const activePhoto = isOpen ? lightboxPhotos[lightboxIndex] : null;

  useEffect(() => {
    setZoomed(false);
  }, [lightboxIndex]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight' && lightboxPhotos.length > 1) {
        setLightboxIndex(((lightboxIndex ?? 0) + 1) % lightboxPhotos.length);
      }
      if (e.key === 'ArrowLeft' && lightboxPhotos.length > 1) {
        setLightboxIndex(
          ((lightboxIndex ?? 0) - 1 + lightboxPhotos.length) %
            lightboxPhotos.length
        );
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, lightboxIndex, lightboxPhotos.length, closeLightbox, setLightboxIndex]);

  return (
    <AnimatePresence>
      {isOpen && activePhoto && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-[#140206]/95 backdrop-blur-sm flex flex-col"
          onClick={closeLightbox}
        >
          {/* Top toolbar */}
          <div
            className="flex items-center justify-between px-5 sm:px-8 h-16 text-[#FAF4E8] border-b border-[#DFBC7E]/20 shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 text-xs tracking-[0.06em] text-[#DFBC7E] tabular-nums">
              <span>{activePhoto.category}</span>
              <span aria-hidden="true">·</span>
              <span>
                {(lightboxIndex ?? 0) + 1} / {lightboxPhotos.length}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
                className="w-10 h-10 inline-flex items-center justify-center text-[#FAF4E8] hover:bg-[#4B0F1B] hover:text-[#DFBC7E] transition-colors cursor-pointer"
              >
                {zoomed ? (
                  <ZoomOut className="w-4 h-4" />
                ) : (
                  <ZoomIn className="w-4 h-4" />
                )}
              </button>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="w-10 h-10 inline-flex items-center justify-center text-[#FAF4E8] hover:bg-[#4B0F1B] hover:text-[#DFBC7E] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Center image area */}
          <div className="relative flex-1 flex items-center justify-center overflow-auto px-4 sm:px-16 py-6">
            {lightboxPhotos.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex(
                    ((lightboxIndex ?? 0) - 1 + lightboxPhotos.length) %
                      lightboxPhotos.length
                  );
                }}
                aria-label="Previous photograph"
                className="hidden sm:inline-flex items-center justify-center w-12 h-12 text-[#DFBC7E] bg-[#2E0810]/85 border border-[#DFBC7E]/30 hover:bg-[#C9A25B] hover:text-[#1A0408] transition-colors absolute left-5 top-1/2 -translate-y-1/2 z-10 cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            )}

            <motion.img
              key={activePhoto.id}
              src={activePhoto.image_url}
              alt={activePhoto.image_title}
              referrerPolicy="no-referrer"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: zoomed ? 1.75 : 1 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => {
                e.stopPropagation();
                setZoomed((z) => !z);
              }}
              className={`max-h-[70vh] max-w-full object-contain select-none border border-[#DFBC7E]/25 ${
                zoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'
              }`}
            />

            {lightboxPhotos.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex(
                    ((lightboxIndex ?? 0) + 1) % lightboxPhotos.length
                  );
                }}
                aria-label="Next photograph"
                className="hidden sm:inline-flex items-center justify-center w-12 h-12 text-[#DFBC7E] bg-[#2E0810]/85 border border-[#DFBC7E]/30 hover:bg-[#C9A25B] hover:text-[#1A0408] transition-colors absolute right-5 top-1/2 -translate-y-1/2 z-10 cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            )}
          </div>

          {/* Caption + actions */}
          <div
            className="px-5 sm:px-8 py-5 border-t border-[#DFBC7E]/20 bg-[#1A0408] text-[#FAF4E8] shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="max-w-5xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <h3 className="font-serif text-2xl font-medium text-[#FAF4E8]">
                  {activePhoto.image_title}
                </h3>
                {activePhoto.description && (
                  <p className="text-sm text-[#DFD0B8]/90 max-w-xl">
                    {activePhoto.description}
                  </p>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href={buildWhatsAppUrl(
                    `Namaste Rimpy Bridal Store! I would love to know more about "${activePhoto.image_title}" (${activePhoto.category}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium border border-[#DFBC7E]/50 text-[#FAF4E8] hover:bg-[#4B0F1B] transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#DFBC7E]" />
                  <span>Enquire on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    closeLightbox();
                    navigate('/book-appointment', activePhoto.category);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[#C9A25B] text-[#1A0408] hover:bg-[#E7C98E] transition-colors cursor-pointer"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Book Appointment</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
