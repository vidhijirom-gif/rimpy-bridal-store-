import { useState, useRef, useEffect } from 'react';
import { Menu, X, ChevronDown, Phone, MessageCircle, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from '../context/RouterContext.tsx';
import {
  BUSINESS_INFO,
  COLLECTION_PAGES,
  buildWhatsAppUrl,
  type RoutePath,
} from '../lib/constants.ts';

export function Navbar() {
  const { route, navigate } = useRouter();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    setDropdownOpen(false);
    setMobileOpen(false);
  }, [route]);

  const isCollectionActive = [
    '/bridal-collection',
    '/lehengas',
    '/gowns',
    '/jewellery',
  ].includes(route);

  const goTo = (path: RoutePath) => {
    navigate(path);
    setDropdownOpen(false);
    setMobileOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#1F050A]/92 backdrop-blur-md border-b border-[#DFBC7E]/25">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => goTo('/')}
            className="font-serif text-2xl md:text-[30px] font-medium tracking-[0.05em] text-[#DFBC7E] whitespace-nowrap shrink-0 hover:text-[#FAF4E8] transition-colors cursor-pointer"
          >
            Rimpy Bridal
          </button>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-7 text-[14px] font-medium tracking-[0.02em] text-[#DFD0B8]"
          >
            <div ref={dropdownRef} className="relative">
              <button
                type="button"
                onClick={() => setDropdownOpen((v) => !v)}
                aria-expanded={dropdownOpen}
                className={`flex items-center gap-1 py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isCollectionActive
                    ? 'text-[#DFBC7E] border-b border-[#DFBC7E]'
                    : 'hover:text-[#FAF4E8]'
                }`}
              >
                <span>Collections</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    dropdownOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute left-0 top-full mt-3 w-64 bg-[#2E0810] border border-[#DFBC7E]/35 shadow-[0_18px_40px_-10px_rgba(10,1,3,0.75)] py-2"
                  >
                    <button
                      type="button"
                      onClick={() => goTo('/bridal-collection')}
                      className={`w-full text-left px-5 py-2.5 text-sm transition-colors cursor-pointer flex items-center justify-between ${
                        route === '/bridal-collection'
                          ? 'bg-[#4B0F1B] text-[#DFBC7E] font-medium'
                          : 'text-[#DFD0B8] hover:bg-[#4B0F1B]/70 hover:text-[#FAF4E8]'
                      }`}
                    >
                      <span>All Bridal Collection</span>
                    </button>
                    <div className="my-1 border-t border-[#DFBC7E]/20" />
                    {COLLECTION_PAGES.map((item) => (
                      <button
                        key={item.route}
                        type="button"
                        onClick={() => goTo(item.route)}
                        className={`w-full text-left px-5 py-2.5 text-sm transition-colors cursor-pointer ${
                          route === item.route
                            ? 'bg-[#4B0F1B] text-[#DFBC7E] font-medium'
                            : 'text-[#DFD0B8] hover:bg-[#4B0F1B]/70 hover:text-[#FAF4E8]'
                        }`}
                      >
                        {item.title}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={() => goTo('/rent')}
              className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                route === '/rent'
                  ? 'text-[#DFBC7E] border-b border-[#DFBC7E]'
                  : 'hover:text-[#FAF4E8]'
              }`}
            >
              Rent
            </button>

            <button
              type="button"
              onClick={() => goTo('/buy')}
              className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                route === '/buy'
                  ? 'text-[#DFBC7E] border-b border-[#DFBC7E]'
                  : 'hover:text-[#FAF4E8]'
              }`}
            >
              Buy
            </button>

            <button
              type="button"
              onClick={() => goTo('/gallery')}
              className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                route === '/gallery'
                  ? 'text-[#DFBC7E] border-b border-[#DFBC7E]'
                  : 'hover:text-[#FAF4E8]'
              }`}
            >
              Gallery
            </button>

            <button
              type="button"
              onClick={() => goTo('/about')}
              className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                route === '/about'
                  ? 'text-[#DFBC7E] border-b border-[#DFBC7E]'
                  : 'hover:text-[#FAF4E8]'
              }`}
            >
              About
            </button>

            <button
              type="button"
              onClick={() => goTo('/contact')}
              className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                route === '/contact'
                  ? 'text-[#DFBC7E] border-b border-[#DFBC7E]'
                  : 'hover:text-[#FAF4E8]'
              }`}
            >
              Contact
            </button>

            <button
              type="button"
              onClick={() => goTo('/admin')}
              className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                route === '/admin'
                  ? 'text-[#DFBC7E] border-b border-[#DFBC7E]'
                  : 'hover:text-[#FAF4E8]'
              }`}
            >
              Admin
            </button>
          </nav>

          {/* Zone 3: 1 prominent primary action (desktop) + menu button (mobile) */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => goTo('/book-appointment')}
              className="hidden sm:inline-flex items-center justify-center px-6 py-2.5 text-[13px] font-semibold tracking-[0.03em] bg-[#C9A25B] text-[#1A0408] hover:bg-[#E7C98E] transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-[0_6px_18px_-6px_rgba(201,162,91,0.55)]"
            >
              Book Appointment
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-[#DFBC7E] hover:bg-[#4B0F1B] transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-height royal maroon menu drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 lg:hidden bg-[#0F0205]/70 backdrop-blur-[3px]"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="absolute right-0 top-0 bottom-0 w-full max-w-sm bg-[#26070D] border-l border-[#DFBC7E]/30 flex flex-col overflow-y-auto royal-jaali-bg"
            >
              <div className="flex items-center justify-between px-6 h-16 border-b border-[#DFBC7E]/25 bg-[#1F050A]">
                <span className="font-serif text-2xl font-medium text-[#DFBC7E]">
                  Rimpy Bridal
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="w-10 h-10 inline-flex items-center justify-center text-[#FAF4E8] hover:bg-[#4B0F1B] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 px-6 py-6 space-y-6">
                <div className="space-y-1">
                  {(
                    [
                      { label: 'Home', path: '/' },
                      { label: 'Rent Bridal Wear', path: '/rent' },
                      { label: 'Buy Bridal Wear', path: '/buy' },
                      { label: 'About Us', path: '/about' },
                      { label: 'Gallery', path: '/gallery' },
                      { label: 'Book Appointment', path: '/book-appointment' },
                      { label: 'Contact Us', path: '/contact' },
                      { label: 'Owner Dashboard (Admin)', path: '/admin' },
                    ] as const
                  ).map((link) => (
                    <button
                      key={link.path}
                      type="button"
                      onClick={() => goTo(link.path)}
                      className={`w-full text-left py-3 text-base border-b border-[#DFBC7E]/15 transition-colors cursor-pointer ${
                        route === link.path
                          ? 'text-[#DFBC7E] font-medium'
                          : 'text-[#FAF4E8] hover:text-[#DFBC7E]'
                      }`}
                    >
                      {link.label}
                    </button>
                  ))}
                </div>

                <div className="space-y-2">
                  <p className="text-xs tracking-[0.14em] uppercase text-[#DFBC7E]/80">
                    Collections
                  </p>
                  <button
                    type="button"
                    onClick={() => goTo('/bridal-collection')}
                    className={`block w-full text-left py-2 text-sm cursor-pointer ${
                      route === '/bridal-collection'
                        ? 'text-[#DFBC7E] font-medium'
                        : 'text-[#DFD0B8]'
                    }`}
                  >
                    Bridal Collection (All)
                  </button>
                  {COLLECTION_PAGES.map((col) => (
                    <button
                      key={col.route}
                      type="button"
                      onClick={() => goTo(col.route)}
                      className={`block w-full text-left py-2 text-sm cursor-pointer ${
                        route === col.route
                          ? 'text-[#DFBC7E] font-medium'
                          : 'text-[#DFD0B8]'
                      }`}
                    >
                      {col.title}
                    </button>
                  ))}
                </div>

                <div className="pt-2 space-y-3">
                  <button
                    type="button"
                    onClick={() => goTo('/book-appointment')}
                    className="w-full py-3.5 text-sm font-semibold bg-[#C9A25B] text-[#1A0408] hover:bg-[#E7C98E] transition-colors cursor-pointer"
                  >
                    Book Your Appointment
                  </button>
                  <div className="grid grid-cols-3 gap-2">
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="flex items-center justify-center gap-1.5 py-2.5 text-xs font-medium bg-[#360B14] text-[#FAF4E8] border border-[#DFBC7E]/30"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#DFBC7E]" />
                      Call
                    </a>
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-1.5 py-2.5 text-xs font-medium bg-[#360B14] text-[#FAF4E8] border border-[#DFBC7E]/30"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[#DFBC7E]" />
                      WhatsApp
                    </a>
                    <a
                      href={BUSINESS_INFO.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-1.5 py-2.5 text-xs font-medium bg-[#360B14] text-[#FAF4E8] border border-[#DFBC7E]/30"
                    >
                      <MapPin className="w-3.5 h-3.5 text-[#DFBC7E]" />
                      Maps
                    </a>
                  </div>
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
