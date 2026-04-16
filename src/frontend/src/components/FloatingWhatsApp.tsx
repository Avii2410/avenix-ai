import { CONTACT } from "@/constants";
import { MessageCircle } from "lucide-react";

export function FloatingWhatsApp() {
  return (
    <a
      href={CONTACT.whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-full bg-[var(--color-whatsapp)] text-white shadow-elevated hover:bg-[var(--color-whatsapp-hover)] hover:shadow-elevated transition-smooth group focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--color-whatsapp)]/40"
      data-ocid="floating_whatsapp.button"
    >
      <MessageCircle size={22} className="shrink-0" />
      <span className="text-sm font-medium whitespace-nowrap overflow-hidden max-w-0 group-hover:max-w-xs transition-all duration-300 ease-in-out">
        Chat on WhatsApp
      </span>
    </a>
  );
}
