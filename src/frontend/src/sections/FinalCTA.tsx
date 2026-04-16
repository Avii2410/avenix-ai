import { Button } from "@/components/ui/button";
import { CONTACT } from "@/constants";
import { ArrowRight, MessageCircle } from "lucide-react";

interface FinalCTAProps {
  onOpenAudit: () => void;
}

export function FinalCTA({ onOpenAudit }: FinalCTAProps) {
  return (
    <section id="cta" className="bg-primary py-20" data-ocid="cta.section">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="font-display font-bold text-primary-foreground text-3xl sm:text-4xl mb-4 leading-tight">
          If your business is not getting enough inquiries, the problem is not
          your service — it's your system.
        </h2>
        <p className="text-primary-foreground/80 text-base mb-8">
          Let us show you exactly what's missing and how to fix it. Free, no
          commitment.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            type="button"
            onClick={onOpenAudit}
            className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-medium shadow-elevated transition-smooth"
            data-ocid="cta.get_audit_button"
          >
            Get Free Business Audit
            <ArrowRight size={16} className="ml-2" />
          </Button>
          <a
            href={CONTACT.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg border-2 border-primary-foreground/60 text-primary-foreground font-medium text-sm hover:bg-primary-foreground/10 transition-smooth"
            data-ocid="cta.whatsapp_button"
          >
            <MessageCircle size={18} />
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
