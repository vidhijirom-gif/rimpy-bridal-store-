import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  type ReactNode,
} from 'react';
import {
  ORIGINAL_STORE_PHOTOS,
  type GalleryPhoto,
} from '../lib/constants.ts';
import { fetchGalleryPhotos } from '../lib/store.ts';

interface GalleryContextValue {
  photos: GalleryPhoto[];
  loading: boolean;
  usingLocalDefaults: boolean;
  missingOriginals: GalleryPhoto[];
  syncedIds: string[];
  refreshGallery: () => Promise<void>;
  lightboxIndex: number | null;
  lightboxPhotos: GalleryPhoto[];
  openLightbox: (photos: GalleryPhoto[], index: number) => void;
  closeLightbox: () => void;
  setLightboxIndex: (index: number) => void;
}

const GalleryContext = createContext<GalleryContextValue | null>(null);

export function GalleryProvider({ children }: { children: ReactNode }) {
  const [photos, setPhotos] = useState<GalleryPhoto[]>(ORIGINAL_STORE_PHOTOS);
  const [loading, setLoading] = useState(true);
  const [usingLocalDefaults, setUsingLocalDefaults] = useState(true);
  const [missingOriginals, setMissingOriginals] = useState<GalleryPhoto[]>(
    ORIGINAL_STORE_PHOTOS
  );
  const [syncedIds, setSyncedIds] = useState<string[]>([]);
  const [lightboxPhotos, setLightboxPhotos] = useState<GalleryPhoto[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const refreshGallery = useCallback(async () => {
    setLoading(true);
    try {
      const result = await fetchGalleryPhotos();
      setPhotos(result.photos);
      setUsingLocalDefaults(result.usingLocalDefaults);
      setMissingOriginals(result.missingOriginals);
      setSyncedIds(result.syncedIds);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshGallery();
  }, [refreshGallery]);

  const openLightbox = useCallback((list: GalleryPhoto[], index: number) => {
    setLightboxPhotos(list);
    setLightboxIndex(index);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  return (
    <GalleryContext.Provider
      value={{
        photos,
        loading,
        usingLocalDefaults,
        missingOriginals,
        syncedIds,
        refreshGallery,
        lightboxIndex,
        lightboxPhotos,
        openLightbox,
        closeLightbox,
        setLightboxIndex,
      }}
    >
      {children}
    </GalleryContext.Provider>
  );
}

export function useGallery(): GalleryContextValue {
  const ctx = useContext(GalleryContext);
  if (!ctx) throw new Error('useGallery must be used inside GalleryProvider');
  return ctx;
}
