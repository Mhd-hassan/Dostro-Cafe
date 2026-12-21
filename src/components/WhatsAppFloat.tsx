import { MessageCircle, Phone } from 'lucide-react';
import {
  BUSINESS_CONFIG,
  getTelHref,
  getWhatsAppHref,
} from '../config/business';

export function WhatsAppFloat() {
  const whatsappHref = getWhatsAppHref();
  const telHref = getTelHref();

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2.5 sm:bottom-6 sm:right-6">
      {telHref && (
        <a
          href={telHref}
          aria-label={`Call DOSTRO CAFE at ${BUSINESS_CONFIG.contact.phone}`}
          title={`Call ${BUSINESS_CONFIG.contact.phone}`}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C9A45C]/65 bg-[#09271F] text-[#E6C98A] shadow-[0_6px_20px_rgba(0,0,0,0.45)] transition-all duration-200 hover:scale-105 hover:bg-[#C9A45C] hover:text-[#041C16] sm:h-12 sm:w-12"
        >
          <Phone className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
        </a>
      )}

      {whatsappHref && (
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Chat with DOSTRO CAFE on WhatsApp (${BUSINESS_CONFIG.contact.phone})`}
          title={`WhatsApp ${BUSINESS_CONFIG.contact.phone}`}
          className="flex h-12 w-12 items-center justify-center rounded-full border border-[#C9A45C]/75 bg-[#063B2D] text-[#E6C98A] shadow-[0_8px_24px_rgba(0,0,0,0.5)] transition-all duration-200 hover:scale-105 hover:bg-[#C9A45C] hover:text-[#041C16] sm:h-13 sm:w-13"
        >
          <MessageCircle className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" />
        </a>
      )}
    </div>
  );
}
