import { AuditModal } from "@/components/AuditModal";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Header } from "@/components/Header";
import { CONTACT } from "@/constants";
import { FinalCTA } from "@/sections/FinalCTA";
import { Hero } from "@/sections/Hero";
import { HowItWorks } from "@/sections/HowItWorks";
import { Pricing } from "@/sections/Pricing";
import { Problem } from "@/sections/Problem";
import { Results } from "@/sections/Results";
import { Solution } from "@/sections/Solution";
import { Testimonials } from "@/sections/Testimonials";
import { MessageCircle } from "lucide-react";
import { useState } from "react";

const FOOTER_LINKS = [
  { key: "services", label: "Services", href: "#services" },
  { key: "how-it-works", label: "How It Works", href: "#how-it-works" },
  { key: "testimonials", label: "Testimonials", href: "#testimonials" },
  { key: "pricing", label: "Pricing", href: "#pricing" },
] as const;

export default function App() {
  const [auditOpen, setAuditOpen] = useState(false);
  const openAudit = () => setAuditOpen(true);

  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <div className="min-h-screen flex flex-col bg-background">
        <Header onOpenAudit={openAudit} />

        <main className="flex-1 pt-16">
          <Hero onOpenAudit={openAudit} />
          <Problem />
          <Solution />
          <Results />
          <Pricing onOpenAudit={openAudit} />
          <HowItWorks onOpenAudit={openAudit} />
          <Testimonials />
          <FinalCTA onOpenAudit={openAudit} />
        </main>

        {/* Footer */}
        <footer
          className="bg-card border-t border-border"
          id="contact"
          data-ocid="footer"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="lg:col-span-2">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-card">
                    <span className="text-primary-foreground font-display font-bold text-sm">
                      A
                    </span>
                  </div>
                  <span className="font-display font-semibold text-foreground text-lg">
                    Avenix<span className="text-primary">.ai</span>
                  </span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
                  Helping local businesses improve visibility, reputation &amp;
                  conversions — more leads, more customers.
                </p>
                <div className="flex gap-3 mt-4">
                  <a
                    href={CONTACT.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--color-whatsapp)] text-white text-sm font-medium hover:bg-[var(--color-whatsapp-hover)] transition-colors shadow-card"
                    data-ocid="footer.whatsapp_link"
                  >
                    <MessageCircle size={16} />
                    WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={openAudit}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-primary text-primary text-sm font-medium hover:bg-primary/5 transition-colors"
                    data-ocid="footer.get_audit_button"
                  >
                    Free Audit
                  </button>
                </div>
              </div>
              <div>
                <h3 className="font-display font-semibold text-foreground text-sm mb-3 uppercase tracking-wide">
                  Quick Links
                </h3>
                <ul className="flex flex-col gap-2">
                  {FOOTER_LINKS.map((link) => (
                    <li key={link.key}>
                      <button
                        type="button"
                        onClick={() => scrollTo(link.href)}
                        className="text-sm text-muted-foreground hover:text-primary transition-colors"
                        data-ocid={`footer.nav_${link.key}_link`}
                      >
                        {link.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-display font-semibold text-foreground text-sm mb-3 uppercase tracking-wide">
                  Contact
                </h3>
                <ul className="flex flex-col gap-3">
                  <li>
                    <a
                      href={`tel:${CONTACT.whatsappNumber}`}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                      data-ocid="footer.phone_link"
                    >
                      {CONTACT.phone}
                    </a>
                  </li>
                  <li>
                    <a
                      href={`mailto:${CONTACT.email}`}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                      data-ocid="footer.email_link"
                    >
                      {CONTACT.email}
                    </a>
                  </li>
                  <li>
                    <a
                      href={CONTACT.whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                      data-ocid="footer.whatsapp_contact_link"
                    >
                      Chat on WhatsApp
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
              <span>
                © {new Date().getFullYear()} Avenix.ai. All rights reserved.
              </span>
              <span>
                Built with love using{" "}
                <a
                  href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${typeof window !== "undefined" ? encodeURIComponent(window.location.hostname) : "avenix.ai"}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  caffeine.ai
                </a>
              </span>
            </div>
          </div>
        </footer>

        <FloatingWhatsApp />
        <AuditModal open={auditOpen} onClose={() => setAuditOpen(false)} />
      </div>
    </>
  );
}
