import { Phone, MessageCircle, MapPin } from 'lucide-react';
import { useRouter } from '../context/RouterContext.tsx';
import {
  BUSINESS_INFO,
  COLLECTION_PAGES,
  buildWhatsAppUrl,
} from '../lib/constants.ts';

export function Footer() {
  const { navigate } = useRouter();

  return (
    <footer className="bg-[#1A0408] border-t border-[#DFBC7E]/25 text-[#FAF4E8] royal-jaali-bg">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <div>
              <h2 className="font-serif text-3xl font-medium tracking-[0.03em] text-[#DFBC7E]">
                Rimpy Bridal Store
              </h2>
              <p className="mt-1 text-xs text-[#DFD0B8]/80 tabular-nums">
                Established {BUSINESS_INFO.established} · Haridwar, Uttarakhand
              </p>
            </div>
            <p className="font-serif italic text-xl text-[#FAF4E8]/90 leading-snug max-w-xs">
              “{BUSINESS_INFO.tagline}”
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#360B14] border border-[#DFBC7E]/30 text-[#FAF4E8] hover:border-[#DFBC7E] hover:text-[#DFBC7E] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#DFBC7E]" />
                <span>Call</span>
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#360B14] border border-[#DFBC7E]/30 text-[#FAF4E8] hover:border-[#DFBC7E] hover:text-[#DFBC7E] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#DFBC7E]" />
                <span>WhatsApp</span>
              </a>
              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#360B14] border border-[#DFBC7E]/30 text-[#FAF4E8] hover:border-[#DFBC7E] hover:text-[#DFBC7E] transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 text-[#DFBC7E]" />
                <span>Directions</span>
              </a>
            </div>
          </div>

          {/* Collections */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-medium tracking-[0.14em] uppercase text-[#DFBC7E]">
              Collections
            </h3>
            <ul className="space-y-2.5 text-sm text-[#DFD0B8]">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/bridal-collection')}
                  className="hover:text-[#FAF4E8] transition-colors cursor-pointer"
                >
                  Bridal Collection
                </button>
              </li>
              {COLLECTION_PAGES.map((col) => (
                <li key={col.route}>
                  <button
                    type="button"
                    onClick={() => navigate(col.route)}
                    className="hover:text-[#FAF4E8] transition-colors cursor-pointer"
                  >
                    {col.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Boutique */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-medium tracking-[0.14em] uppercase text-[#DFBC7E]">
              Boutique
            </h3>
            <ul className="space-y-2.5 text-sm text-[#DFD0B8]">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/')}
                  className="hover:text-[#FAF4E8] transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/rent')}
                  className="hover:text-[#FAF4E8] transition-colors cursor-pointer"
                >
                  Rent Bridal Wear
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/buy')}
                  className="hover:text-[#FAF4E8] transition-colors cursor-pointer"
                >
                  Buy Bridal Wear
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/about')}
                  className="hover:text-[#FAF4E8] transition-colors cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/gallery')}
                  className="hover:text-[#FAF4E8] transition-colors cursor-pointer"
                >
                  Photo Gallery
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/book-appointment')}
                  className="hover:text-[#FAF4E8] transition-colors cursor-pointer"
                >
                  Book Appointment
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/contact')}
                  className="hover:text-[#FAF4E8] transition-colors cursor-pointer"
                >
                  Contact Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/admin')}
                  className="hover:text-[#FAF4E8] transition-colors cursor-pointer"
                >
                  Owner Portal
                </button>
              </li>
            </ul>
          </div>

          {/* Visit Us */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-medium tracking-[0.14em] uppercase text-[#DFBC7E]">
              Visit Our Showroom
            </h3>
            <div className="space-y-3 text-sm text-[#DFD0B8] leading-relaxed">
              <p>{BUSINESS_INFO.address}</p>
              <p className="tabular-nums">
                Phone:{' '}
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="text-[#FAF4E8] underline underline-offset-4 decoration-[#DFBC7E]/70 hover:text-[#DFBC7E]"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </p>
              <p className="text-xs text-[#BFA98E]">{BUSINESS_INFO.hours}</p>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-[#DFBC7E]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#BFA98E]">
          <p className="tabular-nums">
            © {new Date().getFullYear()} Rimpy Bridal Store · Since 1998. All rights reserved.
          </p>
          <p>Arya Nagar, Jwalapur, Haridwar</p>
        </div>
      </div>
    </footer>
  );
}
