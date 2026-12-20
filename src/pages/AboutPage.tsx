import { useRouter } from '../context/RouterContext.tsx';
import { useGallery } from '../context/GalleryContext.tsx';
import { BUSINESS_INFO, STORE_EXTERIOR_PHOTO } from '../lib/constants.ts';
import { ContactActions } from '../components/ContactActions.tsx';

export function AboutPage() {
  const { navigate } = useRouter();
  const { photos, openLightbox } = useGallery();

  const portraitA = photos[1] || photos[0];
  const portraitB = photos[6] || photos[0];

  const milestones = [
    {
      year: '1998',
      title: 'The Beginning in Haridwar',
      text: 'Rimpy Bridal Store opened its doors in Arya Nagar, Jwalapur with a vision to offer brides exquisite handworked outfits with warm family hospitality.',
    },
    {
      year: '2006',
      title: 'Expanded Bridal Trousseau',
      text: 'Introduced dedicated sections for reception gowns and coordinated bridal jewellery so brides could style every ceremony under one roof.',
    },
    {
      year: '2015',
      title: 'Signature Couture Edit',
      text: 'Curated timeless Banarasi, zari, and evening silhouettes for brides across Haridwar, Roorkee, and Dehradun.',
    },
    {
      year: 'Today',
      title: 'Private Bridal Styling Appointments',
      text: 'Serving a new generation of brides with personalized one-on-one consultations, dedicated styling attention, and timeless royal silhouettes.',
    },
  ];

  return (
    <div className="bg-[#26070D] text-[#FAF4E8]">
      <section className="relative overflow-hidden border-b border-[#DFBC7E]/25 royal-jaali-bg">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs tracking-[0.18em] uppercase text-[#DFBC7E] tabular-nums">
                About Us · Since {BUSINESS_INFO.established}
              </p>
              <h1 className="font-serif text-[clamp(2.5rem,4.5vw,4.1rem)] font-medium leading-[1.06] text-[#FAF4E8]">
                Dressing Haridwar’s brides with royal grace since 1998
              </h1>
              <p className="text-base sm:text-lg leading-[1.72] text-[#DFD0B8]">
                Every wedding carries generations of warmth, tradition, and joy.
                At Rimpy Bridal Store, we believe choosing your bridal ensemble
                should feel just as cherished as the celebration itself.
              </p>
            </div>
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <button
                type="button"
                onClick={() => openLightbox([STORE_EXTERIOR_PHOTO], 0)}
                className="w-full max-w-[340px] p-2 bg-[#360B14] border border-[#DFBC7E]/45 cursor-pointer group"
              >
                <div className="aspect-[3/4] overflow-hidden bg-[#1A0408]">
                  <img
                    src={STORE_EXTERIOR_PHOTO.image_url}
                    alt={STORE_EXTERIOR_PHOTO.image_title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
              </button>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
            {portraitA && (
              <button
                type="button"
                onClick={() => openLightbox(photos, photos.indexOf(portraitA))}
                className="md:col-span-7 overflow-hidden bg-[#1A0408] border border-[#DFBC7E]/25 aspect-[4/3] md:aspect-auto md:min-h-[420px] cursor-pointer group"
              >
                <img
                  src={portraitA.image_url}
                  alt={portraitA.image_title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </button>
            )}
            {portraitB && (
              <button
                type="button"
                onClick={() => openLightbox(photos, photos.indexOf(portraitB))}
                className="md:col-span-5 overflow-hidden bg-[#1A0408] border border-[#DFBC7E]/25 aspect-[3/4] md:aspect-auto md:min-h-[420px] cursor-pointer group"
              >
                <img
                  src={portraitB.image_url}
                  alt={portraitB.image_title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Philosophy & Milestones */}
      <section className="bg-[#340A13] border-b border-[#DFBC7E]/25 royal-jaali-bg">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 space-y-4">
              <p className="text-xs tracking-[0.16em] uppercase text-[#DFBC7E]">
                Our Journey
              </p>
              <h2 className="font-serif text-4xl font-medium text-[#FAF4E8] leading-tight">
                Over two decades of bridal devotion
              </h2>
              <p className="text-sm leading-relaxed text-[#DFD0B8]">
                From mothers who chose their own pheras lehenga here in the late
                90s to daughters returning today, trust remains our finest
                thread.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#DFBC7E]/20">
              {milestones.map((m) => (
                <div
                  key={m.year}
                  className="py-6 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6"
                >
                  <p className="sm:col-span-3 font-serif text-3xl text-[#DFBC7E] tabular-nums">
                    {m.year}
                  </p>
                  <div className="sm:col-span-9 space-y-1.5">
                    <h3 className="font-serif text-2xl font-medium text-[#FAF4E8]">
                      {m.title}
                    </h3>
                    <p className="text-sm text-[#DFD0B8] leading-relaxed">
                      {m.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values & Showroom Invitation */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-16 border-b border-[#DFBC7E]/20">
          <div className="space-y-3">
            <p className="text-xs text-[#DFBC7E] tabular-nums">01.</p>
            <h3 className="font-serif text-2xl font-medium text-[#FAF4E8]">
              Authentic Craftsmanship
            </h3>
            <p className="text-sm leading-relaxed text-[#DFD0B8]">
              Rich zari, delicate resham, Banarasi brocade, and mirror work
              chosen for lasting beauty in photographs and in person.
            </p>
          </div>
          <div className="space-y-3">
            <p className="text-xs text-[#DFBC7E] tabular-nums">02.</p>
            <h3 className="font-serif text-2xl font-medium text-[#FAF4E8]">
              Unhurried Styling Care
            </h3>
            <p className="text-sm leading-relaxed text-[#DFD0B8]">
              Private appointment slots give brides and families calm space to
              compare drapes, blouse cuts, dupattas, and jewellery tones.
            </p>
          </div>
          <div className="space-y-3">
            <p className="text-xs text-[#DFBC7E] tabular-nums">03.</p>
            <h3 className="font-serif text-2xl font-medium text-[#FAF4E8]">
              Honest Guidance
            </h3>
            <p className="text-sm leading-relaxed text-[#DFD0B8]">
              Practical advice on seasonal fabrics, ceremony lighting, and
              curated styling guidance suited to every wedding schedule.
            </p>
          </div>
        </div>

        <div className="pt-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#FAF4E8]">
              Experience the showroom in Haridwar
            </h2>
            <p className="text-sm text-[#DFD0B8]">{BUSINESS_INFO.address}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => navigate('/book-appointment')}
              className="px-6 py-3 text-sm font-semibold bg-[#C9A25B] text-[#1A0408] hover:bg-[#E7C98E] transition-colors cursor-pointer"
            >
              Book Your Appointment
            </button>
            <ContactActions />
          </div>
        </div>
      </section>
    </div>
  );
}
