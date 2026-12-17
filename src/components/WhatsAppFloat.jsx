import { MessageCircle } from 'lucide-react';
import { WHATSAPP_URL } from '../data/siteData';

export default function WhatsAppFloat() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with SS TechVision on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-slate-950 shadow-xl shadow-[#25D366]/30 transition-transform hover:scale-105 active:scale-95"
    >
      <MessageCircle className="h-5 w-5 fill-current" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
