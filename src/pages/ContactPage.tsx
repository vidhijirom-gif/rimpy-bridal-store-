import { Phone, MessageCircle, MapPin, Clock } from 'lucide-react';
import { useRouter } from '../context/RouterContext.tsx';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../lib/constants.ts';
import { ContactActions } from '../components/ContactActions.tsx';

export function ContactPage() {
  const { navigate } = useRouter();

  return (
    <div className="bg-[#26070D] text-[#FAF4E8] royal-jaali-bg min-h-[75vh]">
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14 lg:py-20">
        <div className="max-w-2xl space-y-4 pb-12 border-b border-[#DFBC7E]/25">
          <p className="text-xs tracking-[0.18em] uppercase text-[#DFBC7E]">
            Contact Us
          </p>
          <h1 className="font-serif text-[clamp(2.5rem,4.5vw,3.9rem)] font-medium leading-[1.08] text-[#FAF4E8]">
            Visit our Haridwar boutique
          </h1>
          <p className="text-base text-[#DFD0B8] leading-relaxed">
            Call, send a WhatsApp message, or navigate directly to our showroom
            in Arya Nagar, Jwalapur. We look forward to welcoming you and your
            family.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-6 divide-y divide-[#DFBC7E]/20">
              <div className="pb-6 flex items-start gap-4">
                <MapPin className="w-5 h-5 text-[#DFBC7E] shrink-0 mt-1" />
                <div className="space-y-1">
                  <p className="text-xs tracking-[0.12em] uppercase text-[#DFBC7E]/80">
                    Showroom Address
                  </p>
                  <p className="font-serif text-2xl font-medium text-[#FAF4E8]">
                    {BUSINESS_INFO.name}
                  </p>
                  <p className="text-sm text-[#DFD0B8] leading-relaxed">
                    {BUSINESS_INFO.address}
                  </p>
                </div>
              </div>

              <div className="py-6 flex items-start gap-4">
                <Phone className="w-5 h-5 text-[#DFBC7E] shrink-0 mt-1" />
                <div className="space-y-1">
                  <p className="text-xs tracking-[0.12em] uppercase text-[#DFBC7E]/80">
                    Telephone & Enquiries
                  </p>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="font-serif text-2xl font-medium text-[#FAF4E8] hover:text-[#DFBC7E] tabular-nums block"
                  >
                    +91 {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="py-6 flex items-start gap-4">
                <MessageCircle className="w-5 h-5 text-[#DFBC7E] shrink-0 mt-1" />
                <div className="space-y-1">
                  <p className="text-xs tracking-[0.12em] uppercase text-[#DFBC7E]/80">
                    WhatsApp Concierge
                  </p>
                  <p className="text-sm text-[#DFD0B8] leading-relaxed">
                    Share outfit screenshots, event dates, or ask for directions
                    directly on WhatsApp.
                  </p>
                </div>
              </div>

              <div className="pt-6 flex items-start gap-4">
                <Clock className="w-5 h-5 text-[#DFBC7E] shrink-0 mt-1" />
                <div className="space-y-1">
                  <p className="text-xs tracking-[0.12em] uppercase text-[#DFBC7E]/80">
                    Opening Hours
                  </p>
                  <p className="text-sm text-[#FAF4E8] tabular-nums">
                    Monday – Sunday · 9:30 AM – 8:30 PM
                  </p>
                  <p className="text-xs text-[#DFBC7E]">
                    Open Daily (Including Mondays)
                  </p>
                </div>
              </div>
            </div>

            <ContactActions />

            <div className="pt-4">
              <button
                type="button"
                onClick={() => navigate('/book-appointment')}
                className="w-full sm:w-auto px-7 py-3.5 text-sm font-semibold bg-[#C9A25B] text-[#1A0408] hover:bg-[#E7C98E] transition-colors cursor-pointer"
              >
                Book Your Appointment Online
              </button>
            </div>
          </div>

          {/* Map & Directions Panel */}
          <div className="lg:col-span-7 space-y-5">
            <div className="border border-[#DFBC7E]/30 bg-[#360B14] overflow-hidden">
              <div className="aspect-[16/10] w-full bg-[#1F050A] relative">
                <iframe
                  title="Rimpy Bridal Store Haridwar Location Map"
                  src="https://maps.google.com/maps?q=Arya%20Nagar%20Jwalapur%20Haridwar%20Uttarakhand%20249407&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0"
                />
              </div>
              <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#DFBC7E]/25">
                <div>
                  <p className="font-serif text-xl font-medium text-[#FAF4E8]">
                    Landmark: Near Blue Dart, Arya Nagar
                  </p>
                  <p className="text-xs text-[#DFD0B8] mt-0.5">
                    Jwalapur, Haridwar, Uttarakhand – 249407
                  </p>
                </div>
                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[#C9A25B] text-[#1A0408] hover:bg-[#E7C98E] transition-colors whitespace-nowrap shrink-0"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Open in Google Maps</span>
                </a>
              </div>
            </div>

            <div className="bg-[#360B14] border border-[#DFBC7E]/30 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="font-serif text-2xl font-medium text-[#FAF4E8]">
                  Prefer instant messaging?
                </p>
                <p className="text-sm text-[#DFD0B8]">
                  Message our Haridwar showroom directly for quick availability
                  checks.
                </p>
              </div>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-medium bg-[#1F050A] border border-[#DFBC7E]/50 text-[#FAF4E8] hover:bg-[#4B0F1B] transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4 text-[#DFBC7E]" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
