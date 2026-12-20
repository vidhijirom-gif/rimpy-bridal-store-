import { useState } from 'react';
import { Expand } from 'lucide-react';
import type { GalleryPhoto, OutfitCategory } from '../lib/constants.ts';

interface PhotoFrameProps {
  photo: GalleryPhoto;
  onClick: () => void;
  aspectClass?: string;
  showDescription?: boolean;
}

export function PhotoFrame({
  photo,
  onClick,
  aspectClass = 'aspect-[3/4]',
  showDescription = false,
}: PhotoFrameProps) {
  const [failed, setFailed] = useState(false);

  return (
    <article className="group flex flex-col bg-[#330A13]/85 border border-[#DFBC7E]/22 hover:border-[#DFBC7E]/60 transition-all duration-300 hover:-translate-y-1 shadow-[0_14px_34px_-18px_rgba(0,0,0,0.65)]">
      <button
        type="button"
        onClick={onClick}
        className={`relative w-full overflow-hidden bg-[#1F050A] ${aspectClass} text-left cursor-pointer focus-visible:ring-2 focus-visible:ring-[#DFBC7E]`}
      >
        {!failed ? (
          <img
            src={photo.image_url}
            alt={photo.image_title}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="w-full h-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#330A13]">
            <ArchOrnament />
            <p className="mt-4 font-serif text-xl text-[#FAF4E8]">
              {photo.image_title}
            </p>
            <p className="mt-1 text-xs text-[#DFD0B8]">
              Photograph unavailable
            </p>
          </div>
        )}

        {/* Measured vignette + hover zoom affordance */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A0408]/60 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300 flex items-end justify-end p-4">
          <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 inline-flex items-center justify-center w-9 h-9 bg-[#1A0408]/85 border border-[#DFBC7E]/60 text-[#DFBC7E]">
            <Expand className="w-4 h-4" />
          </span>
        </div>
      </button>

      <div className="p-5 sm:p-6 space-y-1.5 flex-1 flex flex-col">
        <div className="flex items-center gap-2 text-xs text-[#DFBC7E]/90">
          <span>{photo.category}</span>
          {photo.is_featured && (
            <>
              <span aria-hidden="true">·</span>
              <span className="text-[#F0D5A0]">Signature Piece</span>
            </>
          )}
        </div>
        <h3 className="font-serif text-[22px] leading-snug font-medium text-[#FAF4E8] group-hover:text-[#DFBC7E] transition-colors">
          {photo.image_title}
        </h3>
        {showDescription && photo.description && (
          <p className="text-sm text-[#DFD0B8]/90 leading-relaxed line-clamp-2 pt-0.5">
            {photo.description}
          </p>
        )}
      </div>
    </article>
  );
}

interface PlaceholderFrameProps {
  category: OutfitCategory;
  title?: string;
  subtitle?: string;
  aspectClass?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function ArchOrnament({ className = 'w-14 h-16' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 76"
      fill="none"
      aria-hidden="true"
      className={`${className} text-[#DFBC7E]`}
    >
      <path
        d="M8 72V34C8 19.5 18.5 9 32 4C45.5 9 56 19.5 56 34V72"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M15 72V36C15 24.5 22.8 16.5 32 12.5C41.2 16.5 49 24.5 49 36V72"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.65"
      />
      <circle cx="32" cy="36" r="3" stroke="currentColor" strokeWidth="1" />
      <path d="M4 72H60" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function PlaceholderFrame({
  category,
  title,
  subtitle = 'Original store photographs will appear here as soon as they are uploaded by Rimpy Bridal Store.',
  aspectClass = 'aspect-[3/4]',
  actionLabel,
  onAction,
}: PlaceholderFrameProps) {
  return (
    <div
      className={`w-full ${aspectClass} bg-[#330A13]/90 border border-[#DFBC7E]/30 flex flex-col items-center justify-center px-8 py-10 text-center royal-jaali-bg`}
    >
      <ArchOrnament />
      <p className="mt-5 text-xs tracking-[0.14em] uppercase text-[#DFBC7E]">
        {category} Collection
      </p>
      <h3 className="mt-2 font-serif text-2xl font-medium text-[#FAF4E8]">
        {title || `${category} Gallery`}
      </h3>
      <p className="mt-2.5 text-sm text-[#DFD0B8]/90 leading-relaxed max-w-xs">
        {subtitle}
      </p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-6 px-5 py-2.5 text-xs font-medium bg-[#1F050A] border border-[#DFBC7E]/55 text-[#DFBC7E] hover:bg-[#C9A25B] hover:text-[#1A0408] transition-colors cursor-pointer"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
