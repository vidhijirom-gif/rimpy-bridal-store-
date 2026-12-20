import { Phone, MessageCircle, MapPin } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../lib/constants.ts';

interface ContactActionsProps {
  whatsappMessage?: string;
  compact?: boolean;
  className?: string;
}

export function ContactActions({
  whatsappMessage,
  compact = false,
  className = '',
}: ContactActionsProps) {
  const baseClass = compact
    ? 'inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium transition-colors whitespace-nowrap'
    : 'inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium transition-colors whitespace-nowrap';

  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      <a
        href={BUSINESS_INFO.phoneHref}
        className={`${baseClass} bg-[#C9A25B] text-[#1A0408] hover:bg-[#E7C98E] font-semibold`}
      >
        <Phone className="w-4 h-4 shrink-0" />
        <span className="tabular-nums">Call {BUSINESS_INFO.phoneDisplay}</span>
      </a>
      <a
        href={buildWhatsAppUrl(whatsappMessage)}
        target="_blank"
        rel="noopener noreferrer"
        className={`${baseClass} bg-[#360B14] border border-[#DFBC7E]/45 text-[#FAF4E8] hover:bg-[#4B0F1B] hover:border-[#DFBC7E]`}
      >
        <MessageCircle className="w-4 h-4 shrink-0 text-[#DFBC7E]" />
        <span>WhatsApp</span>
      </a>
      <a
        href={BUSINESS_INFO.googleMapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`${baseClass} bg-[#360B14] border border-[#DFBC7E]/30 text-[#FAF4E8] hover:bg-[#4B0F1B] hover:border-[#DFBC7E]`}
      >
        <MapPin className="w-4 h-4 shrink-0 text-[#DFBC7E]" />
        <span>Google Maps</span>
      </a>
    </div>
  );
}
