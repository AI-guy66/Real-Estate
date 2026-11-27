import { MessageCircle } from 'lucide-react';
import { getWhatsAppLink } from '../data/properties';

export function WhatsAppFloat() {
  const href = getWhatsAppLink(
    'Hello Tsavo, I would like assistance finding or listing a property in Embakasi, Nairobi.'
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Tsavo on WhatsApp"
      className="fixed bottom-4 right-4 z-40 inline-flex items-center justify-center gap-2 h-12 px-4 rounded-lg bg-[#15803D] text-white text-sm font-semibold shadow-md hover:bg-[#166534] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
    >
      <MessageCircle className="w-5 h-5 shrink-0" />
      <span className="hidden sm:inline whitespace-nowrap">Chat on WhatsApp</span>
    </a>
  );
}
