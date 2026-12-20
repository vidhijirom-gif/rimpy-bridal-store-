import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  type ReactNode,
} from 'react';
import type { OutfitCategory, RoutePath } from '../lib/constants.ts';

interface RouterContextValue {
  route: RoutePath;
  selectedOutfitPreset: OutfitCategory | null;
  navigate: (path: RoutePath, presetOutfit?: OutfitCategory) => void;
  clearOutfitPreset: () => void;
}

const VALID_ROUTES: RoutePath[] = [
  '/',
  '/about',
  '/bridal-collection',
  '/lehengas',
  '/gowns',
  '/jewellery',
  '/gallery',
  '/rent',
  '/buy',
  '/book-appointment',
  '/contact',
  '/admin',
];

function parseHashRoute(): RoutePath {
  const raw = window.location.hash.replace(/^#/, '').split('?')[0];
  if (VALID_ROUTES.includes(raw as RoutePath)) {
    return raw as RoutePath;
  }
  return '/';
}

const RouterContext = createContext<RouterContextValue | null>(null);

export function RouterProvider({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState<RoutePath>(() => parseHashRoute());
  const [selectedOutfitPreset, setSelectedOutfitPreset] =
    useState<OutfitCategory | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback(
    (path: RoutePath, presetOutfit?: OutfitCategory) => {
      if (presetOutfit) {
        setSelectedOutfitPreset(presetOutfit);
      }
      const nextHash = path === '/' ? '#/' : `#${path}`;
      if (window.location.hash !== nextHash) {
        window.location.hash = nextHash;
      } else {
        setRoute(path);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    []
  );

  const clearOutfitPreset = useCallback(() => {
    setSelectedOutfitPreset(null);
  }, []);

  return (
    <RouterContext.Provider
      value={{ route, selectedOutfitPreset, navigate, clearOutfitPreset }}
    >
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter(): RouterContextValue {
  const ctx = useContext(RouterContext);
  if (!ctx) throw new Error('useRouter must be used inside RouterProvider');
  return ctx;
}
