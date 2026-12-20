import { useState, useEffect, useCallback, type FormEvent } from 'react';
import {
  CheckCircle2,
  MessageCircle,
  Phone,
  Calendar,
  Clock,
  MapPin,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useRouter } from '../context/RouterContext.tsx';
import {
  BUSINESS_INFO,
  EVENT_TYPES,
  OUTFIT_CATEGORIES,
  TIME_SLOTS,
  buildWhatsAppUrl,
  type EventType,
  type OutfitCategory,
  type TimeSlot,
} from '../lib/constants.ts';
import {
  createAppointmentBooking,
  fetchBookedSlotsForDate,
} from '../lib/store.ts';
import {
  formatReadableDate,
  getTodayDateString,
  isFutureOrTodayDate,
  isValidPhoneNumber,
} from '../lib/validation.ts';
import { extractErrorMessage } from '../lib/firebase.ts';

interface ConfirmedBooking {
  booking_id: string;
  customer_name: string;
  phone_number: string;
  appointment_date: string;
  time_slot: TimeSlot;
  event_type: EventType;
  outfit_category: OutfitCategory;
  additional_notes: string;
}

export function BookAppointmentPage() {
  const { selectedOutfitPreset, clearOutfitPreset, navigate } = useRouter();

  const today = getTodayDateString();
  const [customerName, setCustomerName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [appointmentDate, setAppointmentDate] = useState(today);
  const [timeSlot, setTimeSlot] = useState<TimeSlot | ''>('');
  const [eventType, setEventType] = useState<EventType>('Wedding');
  const [outfitCategory, setOutfitCategory] = useState<OutfitCategory>(
    selectedOutfitPreset || 'Lehenga'
  );
  const [additionalNotes, setAdditionalNotes] = useState('');

  const [bookedSlots, setBookedSlots] = useState<TimeSlot[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<ConfirmedBooking | null>(null);

  useEffect(() => {
    if (selectedOutfitPreset) {
      setOutfitCategory(selectedOutfitPreset);
      clearOutfitPreset();
    }
  }, [selectedOutfitPreset, clearOutfitPreset]);

  const loadAvailability = useCallback(async (dateStr: string) => {
    if (!isFutureOrTodayDate(dateStr)) {
      setBookedSlots([]);
      return;
    }
    setLoadingSlots(true);
    try {
      const taken = await fetchBookedSlotsForDate(dateStr);
      setBookedSlots(taken);
      setTimeSlot((prev) => (prev && taken.includes(prev) ? '' : prev));
    } catch {
      // Keep UI interactive; atomic Firestore rule prevents duplicate booking on submit
      setBookedSlots([]);
    } finally {
      setLoadingSlots(false);
    }
  }, []);

  useEffect(() => {
    void loadAvailability(appointmentDate);
  }, [appointmentDate, loadAvailability]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (customerName.trim().length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!isValidPhoneNumber(phoneNumber)) {
      setFormError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!isFutureOrTodayDate(appointmentDate)) {
      setFormError('Please select today or a future date for your appointment.');
      return;
    }
    if (!timeSlot) {
      setFormError('Please choose an available time slot.');
      return;
    }
    if (bookedSlots.includes(timeSlot)) {
      setFormError(
        'That time slot is already reserved. Please pick another available slot.'
      );
      return;
    }

    setSubmitting(true);
    try {
      const result = await createAppointmentBooking({
        customer_name: customerName,
        phone_number: phoneNumber,
        appointment_date: appointmentDate,
        time_slot: timeSlot,
        event_type: eventType,
        outfit_category: outfitCategory,
        additional_notes: additionalNotes,
      });

      setConfirmation({
        booking_id: result.booking_id,
        customer_name: result.customer_name,
        phone_number: result.phone_number,
        appointment_date: result.appointment_date,
        time_slot: result.time_slot,
        event_type: result.event_type,
        outfit_category: result.outfit_category,
        additional_notes: result.additional_notes,
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setFormError(
        extractErrorMessage(
          err,
          'Could not save your appointment request. Please try again or call 8938931223.'
        )
      );
      await loadAvailability(appointmentDate);
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setConfirmation(null);
    setCustomerName('');
    setPhoneNumber('');
    setTimeSlot('');
    setAdditionalNotes('');
    setFormError(null);
    void loadAvailability(appointmentDate);
  };

  if (confirmation) {
    const waText = `Namaste Rimpy Bridal Store! I just booked a bridal styling appointment.\nBooking ID: ${confirmation.booking_id}\nName: ${confirmation.customer_name}\nDate: ${formatReadableDate(confirmation.appointment_date)}\nTime: ${confirmation.time_slot}\nEvent: ${confirmation.event_type}\nInterested In: ${confirmation.outfit_category}`;

    return (
      <div className="bg-[#26070D] text-[#FAF4E8] royal-jaali-bg py-16 lg:py-24 px-5 sm:px-8 min-h-[75vh]">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mx-auto bg-[#360B14] border border-[#DFBC7E]/45 p-8 sm:p-12 space-y-8 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)]"
        >
          <div className="text-center space-y-4">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#1F050A] border border-[#DFBC7E] text-[#DFBC7E]">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <p className="text-xs tracking-[0.18em] uppercase text-[#DFBC7E]">
              Appointment Request Received
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[#FAF4E8] leading-snug">
              Thank you for choosing Rimpy Bridal Store!
            </h1>
            <p className="text-base text-[#DFD0B8] leading-relaxed max-w-lg mx-auto">
              Your appointment request has been received. Our team will contact
              you to confirm your appointment.
            </p>
          </div>

          <div className="bg-[#1F050A] border border-[#DFBC7E]/30 p-6 sm:p-8 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#DFBC7E]/20">
              <span className="text-xs tracking-[0.12em] uppercase text-[#BFA98E]">
                Booking Reference ID
              </span>
              <span className="font-serif text-2xl font-medium text-[#DFBC7E] tabular-nums tracking-wide">
                {confirmation.booking_id}
              </span>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 text-sm">
              <div>
                <dt className="text-xs text-[#BFA98E]">Customer Name</dt>
                <dd className="mt-0.5 font-medium text-[#FAF4E8]">
                  {confirmation.customer_name}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#BFA98E]">Mobile Number</dt>
                <dd className="mt-0.5 font-medium text-[#FAF4E8] tabular-nums">
                  {confirmation.phone_number}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#BFA98E]">Appointment Date</dt>
                <dd className="mt-0.5 font-medium text-[#FAF4E8] tabular-nums">
                  {formatReadableDate(confirmation.appointment_date)}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#BFA98E]">Preferred Time Slot</dt>
                <dd className="mt-0.5 font-medium text-[#FAF4E8] tabular-nums">
                  {confirmation.time_slot}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#BFA98E]">Event Type</dt>
                <dd className="mt-0.5 font-medium text-[#FAF4E8]">
                  {confirmation.event_type}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#BFA98E]">Interested Outfit</dt>
                <dd className="mt-0.5 font-medium text-[#FAF4E8]">
                  {confirmation.outfit_category}
                </dd>
              </div>
              {confirmation.additional_notes && (
                <div className="sm:col-span-2 pt-2 border-t border-[#DFBC7E]/15">
                  <dt className="text-xs text-[#BFA98E]">
                    Additional Requirements
                  </dt>
                  <dd className="mt-0.5 text-[#DFD0B8]">
                    {confirmation.additional_notes}
                  </dd>
                </div>
              )}
            </dl>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={buildWhatsAppUrl(waText)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#C9A25B] text-[#1A0408] hover:bg-[#E7C98E] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Contact Store on WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={resetForm}
              className="w-full sm:w-auto px-6 py-3.5 text-sm font-medium bg-[#1F050A] border border-[#DFBC7E]/40 text-[#FAF4E8] hover:border-[#DFBC7E] transition-colors cursor-pointer"
            >
              Book Another Slot
            </button>
          </div>

          <div className="text-center">
            <button
              type="button"
              onClick={() => navigate('/gallery')}
              className="text-xs text-[#DFBC7E] hover:text-[#FAF4E8] underline underline-offset-4 cursor-pointer"
            >
              Continue exploring our bridal gallery
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-[#26070D] text-[#FAF4E8] royal-jaali-bg min-h-[75vh]">
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14 lg:py-20">
        <div className="max-w-2xl space-y-3 pb-10 border-b border-[#DFBC7E]/25">
          <p className="text-xs tracking-[0.18em] uppercase text-[#DFBC7E]">
            Private Bridal Styling
          </p>
          <h1 className="font-serif text-[clamp(2.5rem,4.5vw,3.9rem)] font-medium leading-[1.08] text-[#FAF4E8]">
            Book your appointment
          </h1>
          <p className="text-base text-[#DFD0B8] leading-relaxed">
            Reserve an exclusive viewing slot at our Haridwar showroom. Each
            time slot is locked exclusively for one bridal party once booked.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Booking Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 bg-[#360B14]/92 border border-[#DFBC7E]/30 p-6 sm:p-10 space-y-7 shadow-[0_22px_54px_-22px_rgba(0,0,0,0.8)]"
          >
            {formError && (
              <div
                role="alert"
                className="flex items-start gap-3 p-4 bg-[#1F050A] border border-[#F29B96]/70 text-[#F8C4C0] text-sm"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{formError}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label
                  htmlFor="customer-name"
                  className="block text-xs font-medium tracking-[0.06em] text-[#DFBC7E]"
                >
                  Customer Full Name *
                </label>
                <input
                  id="customer-name"
                  type="text"
                  required
                  maxLength={120}
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full px-4 py-3 text-sm bg-[#1F050A] border border-[#DFBC7E]/30 text-[#FAF4E8] placeholder:text-[#9D856C] focus:border-[#DFBC7E] focus:outline-none transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="phone-number"
                  className="block text-xs font-medium tracking-[0.06em] text-[#DFBC7E]"
                >
                  Mobile Number *
                </label>
                <input
                  id="phone-number"
                  type="tel"
                  required
                  maxLength={16}
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="e.g. 9876543210"
                  className="w-full px-4 py-3 text-sm bg-[#1F050A] border border-[#DFBC7E]/30 text-[#FAF4E8] placeholder:text-[#9D856C] tabular-nums focus:border-[#DFBC7E] focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label
                  htmlFor="appointment-date"
                  className="block text-xs font-medium tracking-[0.06em] text-[#DFBC7E]"
                >
                  Appointment Date *
                </label>
                <input
                  id="appointment-date"
                  type="date"
                  required
                  min={today}
                  value={appointmentDate}
                  onChange={(e) => setAppointmentDate(e.target.value)}
                  className="w-full px-4 py-3 text-sm bg-[#1F050A] border border-[#DFBC7E]/30 text-[#FAF4E8] tabular-nums focus:border-[#DFBC7E] focus:outline-none transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="event-type"
                  className="block text-xs font-medium tracking-[0.06em] text-[#DFBC7E]"
                >
                  Event Type *
                </label>
                <select
                  id="event-type"
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value as EventType)}
                  className="w-full px-4 py-3 text-sm bg-[#1F050A] border border-[#DFBC7E]/30 text-[#FAF4E8] focus:border-[#DFBC7E] focus:outline-none transition-colors"
                >
                  {EVENT_TYPES.map((ev) => (
                    <option key={ev} value={ev} className="bg-[#1F050A]">
                      {ev}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="outfit-category"
                  className="block text-xs font-medium tracking-[0.06em] text-[#DFBC7E]"
                >
                  Interested Outfit *
                </label>
                <select
                  id="outfit-category"
                  value={outfitCategory}
                  onChange={(e) =>
                    setOutfitCategory(e.target.value as OutfitCategory)
                  }
                  className="w-full px-4 py-3 text-sm bg-[#1F050A] border border-[#DFBC7E]/30 text-[#FAF4E8] focus:border-[#DFBC7E] focus:outline-none transition-colors"
                >
                  {OUTFIT_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat} className="bg-[#1F050A]">
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Time Slot Selector */}
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium tracking-[0.06em] text-[#DFBC7E]">
                  Preferred Time Slot *
                </span>
                {loadingSlots && (
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#DFD0B8]">
                    <Loader2 className="w-3 h-3 animate-spin text-[#DFBC7E]" />
                    Checking availability
                  </span>
                )}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {TIME_SLOTS.map((slot) => {
                  const isReserved = bookedSlots.includes(slot);
                  const isSelected = timeSlot === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      disabled={isReserved || loadingSlots}
                      onClick={() => setTimeSlot(slot)}
                      className={`px-3 py-3 text-xs sm:text-sm font-medium border transition-colors tabular-nums text-center ${
                        isReserved
                          ? 'bg-[#26070D]/60 border-[#DFBC7E]/15 text-[#8A7460] line-through cursor-not-allowed'
                          : isSelected
                          ? 'bg-[#C9A25B] border-[#C9A25B] text-[#1A0408] font-semibold cursor-pointer'
                          : 'bg-[#1F050A] border-[#DFBC7E]/30 text-[#FAF4E8] hover:border-[#DFBC7E] cursor-pointer'
                      }`}
                    >
                      <span>{slot}</span>
                      {isReserved && (
                        <span className="block text-[10px] font-normal no-underline mt-0.5">
                          Reserved
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="additional-notes"
                className="block text-xs font-medium tracking-[0.06em] text-[#DFBC7E]"
              >
                Additional Requirements (Optional)
              </label>
              <textarea
                id="additional-notes"
                rows={4}
                maxLength={600}
                value={additionalNotes}
                onChange={(e) => setAdditionalNotes(e.target.value)}
                placeholder="Share preferred colors, wedding date, number of family members attending, or outfits you wish to try..."
                className="w-full px-4 py-3 text-sm bg-[#1F050A] border border-[#DFBC7E]/30 text-[#FAF4E8] placeholder:text-[#9D856C] focus:border-[#DFBC7E] focus:outline-none transition-colors resize-y"
              />
              <p className="text-right text-xs text-[#BFA98E] tabular-nums">
                {additionalNotes.length} / 600
              </p>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-4 text-sm font-semibold tracking-[0.03em] bg-[#C9A25B] text-[#1A0408] hover:bg-[#E7C98E] disabled:bg-[#8E7445] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer disabled:cursor-not-allowed shadow-[0_10px_28px_-10px_rgba(201,162,91,0.5)]"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Confirming Your Slot...</span>
                </>
              ) : (
                <span>Book Your Appointment</span>
              )}
            </button>
          </form>

          {/* Right Sidebar: Visit Summary */}
          <aside className="lg:col-span-5 space-y-8">
            <div className="border border-[#DFBC7E]/30 bg-[#1F050A]/90 p-7 sm:p-9 space-y-6">
              <h2 className="font-serif text-3xl font-medium text-[#FAF4E8]">
                What to expect at your visit
              </h2>
              <ul className="space-y-4 text-sm text-[#DFD0B8] leading-relaxed">
                <li className="flex items-start gap-3">
                  <Calendar className="w-4 h-4 text-[#DFBC7E] shrink-0 mt-1" />
                  <span>
                    A dedicated 60-minute private styling slot reserved solely
                    for you and your family.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#DFBC7E] shrink-0 mt-1" />
                  <span>
                    Showroom hours: Monday through Sunday, 9:30 AM to 8:30 PM
                    (Open Daily).
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#DFBC7E] shrink-0 mt-1" />
                  <span>{BUSINESS_INFO.address}</span>
                </li>
              </ul>

              <div className="pt-5 border-t border-[#DFBC7E]/20 space-y-3">
                <p className="text-xs text-[#BFA98E]">
                  Need an urgent appointment or same-day slot?
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium bg-[#360B14] border border-[#DFBC7E]/35 text-[#FAF4E8] hover:border-[#DFBC7E]"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#DFBC7E]" />
                    <span className="tabular-nums">
                      Call {BUSINESS_INFO.phoneDisplay}
                    </span>
                  </a>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium bg-[#360B14] border border-[#DFBC7E]/35 text-[#FAF4E8] hover:border-[#DFBC7E]"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#DFBC7E]" />
                    <span>WhatsApp Store</span>
                  </a>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
