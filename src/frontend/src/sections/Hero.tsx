import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CONTACT } from "@/constants";
import {
  ArrowRight,
  MessageCircle,
  ShieldCheck,
  Star,
  TrendingUp,
  Users,
} from "lucide-react";

const TRUST_BADGES = [
  { icon: Users, label: "500+ Businesses Helped" },
  { icon: TrendingUp, label: "Google Visibility Experts" },
  { icon: Star, label: "Trusted by Local Brands" },
] as const;

interface HeroProps {
  onOpenAudit: () => void;
}

export function Hero({ onOpenAudit }: HeroProps) {
  return (
    <section
      id="hero"
      className="bg-card border-b border-border"
      data-ocid="hero.section"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <Badge
            className="mb-4 bg-accent/15 text-accent border-0 font-semibold text-xs"
            data-ocid="hero.trust_badge"
          >
            <ShieldCheck size={12} className="mr-1" />
            Trusted by Local Businesses Across India
          </Badge>
          <h1 className="font-display font-bold text-foreground text-4xl sm:text-5xl leading-tight mb-4">
            Get More Customers, Leads &amp;{" "}
            <span className="gradient-text">Inquiries</span> for Your Business
          </h1>
          <p className="text-muted-foreground text-lg leading-relaxed mb-3">
            We help local businesses show up on Google, build trust through
            reviews, and turn online visitors into real customers.
          </p>
          <p className="text-sm text-accent font-medium mb-8 flex items-center gap-1.5">
            <ShieldCheck size={14} />
            Helping local businesses improve visibility, reputation &amp;
            conversions
          </p>
          <div className="flex flex-col sm:flex-row gap-3 mb-10">
            <Button
              size="lg"
              onClick={onOpenAudit}
              className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-elevated font-medium transition-smooth"
              data-ocid="hero.get_audit_primary_button"
            >
              Get Free Business Audit
              <ArrowRight size={16} className="ml-2" />
            </Button>
            <a
              href={CONTACT.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg border-2 border-[var(--color-whatsapp)] text-[var(--color-whatsapp)] font-medium text-sm hover:bg-[var(--color-whatsapp)]/10 transition-smooth shadow-card"
              data-ocid="hero.whatsapp_button"
            >
              <MessageCircle size={18} />
              Chat on WhatsApp
            </a>
          </div>
          <div className="flex flex-wrap gap-3">
            {TRUST_BADGES.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-secondary/60 border border-border text-xs font-medium text-muted-foreground"
                data-ocid={`hero.trust_badge_${label.toLowerCase().replace(/[^a-z0-9]/g, "_")}`}
              >
                <Icon size={13} className="text-primary" />
                {label}
              </div>
            ))}
          </div>
        </div>
        <div className="flex justify-center md:justify-end">
          <img
            src="/assets/generated/hero-business-growth.dim_600x500.png"
            alt="Business growth dashboard illustration"
            className="w-full max-w-md rounded-2xl shadow-elevated object-cover"
            loading="eager"
            data-ocid="hero.illustration"
          />
        </div>
      </div>
    </section>
  );
}
