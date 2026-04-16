import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ChevronRight } from "lucide-react";

const PACKAGES = [
  {
    key: "starter",
    name: "Starter Combo",
    price: "₹18,000 – ₹30,000",
    description: "Get started with the essentials for local visibility",
    features: [
      "Google Business Profile Setup & Optimization",
      "Basic Instagram Management (8 posts/month)",
      "Basic Website (5-page informational site)",
      "WhatsApp Business Setup",
      "Monthly Performance Report",
    ],
    highlighted: false,
    badge: null,
  },
  {
    key: "growth",
    name: "Growth Combo",
    price: "₹42,000 – ₹66,000",
    description: "Complete growth system for serious businesses",
    features: [
      "Everything in Starter Combo",
      "Advanced Instagram Management (12–16 posts/month)",
      "Business Website with lead capture",
      "Google Ads / Meta Ads Management",
      "Lead Generation System",
      "WhatsApp Automation & Follow-up",
      "Dedicated Account Manager",
      "Monthly Strategy Call",
    ],
    highlighted: true,
    badge: "Most Popular",
  },
  {
    key: "premium",
    name: "Premium Combo",
    price: "₹84,000 – ₹1,44,000+",
    description: "Full-service growth with advanced capabilities",
    features: [
      "Everything in Growth Combo",
      "Premium Website with booking/e-commerce",
      "Full Social Media Management (20+ posts/month)",
      "Advanced Paid Ads (Google + Meta + Retargeting)",
      "Advanced Lead Generation & CRM Integration",
      "WhatsApp Automation with AI chatbot",
      "Priority Support & Dedicated Growth Manager",
      "Quarterly Business Review",
    ],
    highlighted: false,
    badge: null,
  },
] as const;

interface PricingProps {
  onOpenAudit: () => void;
}

export function Pricing({ onOpenAudit }: PricingProps) {
  return (
    <section
      id="pricing"
      className="bg-secondary/40 py-16 border-y border-border"
      data-ocid="pricing.section"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wide mb-3">
            Packages
          </span>
          <h2 className="font-display font-bold text-foreground text-3xl sm:text-4xl">
            Choose Your Growth Plan
          </h2>
          <p className="text-muted-foreground mt-3 text-sm max-w-md mx-auto">
            Flexible packages designed for local businesses at every stage
          </p>
        </div>
        <div className="grid sm:grid-cols-3 gap-6 items-start">
          {PACKAGES.map((pkg, i) => (
            <div
              key={pkg.key}
              className={`relative rounded-2xl p-6 border flex flex-col ${
                pkg.highlighted
                  ? "bg-primary text-primary-foreground border-primary shadow-elevated sm:scale-[1.03]"
                  : "bg-card border-border shadow-card"
              }`}
              data-ocid={`pricing.item.${i + 1}`}
            >
              {pkg.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge className="bg-accent text-accent-foreground border-0 text-xs font-semibold px-3 py-1">
                    {pkg.badge}
                  </Badge>
                </div>
              )}
              <h3
                className={`font-display font-bold text-xl mb-1 ${
                  pkg.highlighted
                    ? "text-primary-foreground"
                    : "text-foreground"
                }`}
              >
                {pkg.name}
              </h3>
              <p
                className={`text-sm mb-4 ${
                  pkg.highlighted
                    ? "text-primary-foreground/80"
                    : "text-muted-foreground"
                }`}
              >
                {pkg.description}
              </p>
              <ul className="flex flex-col gap-2 mb-6 flex-1">
                {pkg.features.map((f) => (
                  <li
                    key={f}
                    className={`flex items-start gap-2 text-sm ${
                      pkg.highlighted
                        ? "text-primary-foreground/90"
                        : "text-muted-foreground"
                    }`}
                  >
                    <CheckCircle2
                      size={14}
                      className={`mt-0.5 shrink-0 ${
                        pkg.highlighted
                          ? "text-primary-foreground"
                          : "text-accent"
                      }`}
                    />
                    {f}
                  </li>
                ))}
              </ul>
              <div
                className={`text-lg font-bold mb-4 ${
                  pkg.highlighted
                    ? "text-primary-foreground"
                    : "text-foreground"
                }`}
              >
                {pkg.price}
              </div>
              <Button
                type="button"
                onClick={onOpenAudit}
                className={`w-full font-medium transition-smooth ${
                  pkg.highlighted
                    ? "bg-primary-foreground text-primary hover:bg-primary-foreground/90"
                    : "bg-primary hover:bg-primary/90 text-primary-foreground"
                }`}
                data-ocid={`pricing.item.${i + 1}.get_started_button`}
              >
                Get Started
                <ChevronRight size={16} className="ml-1" />
              </Button>
            </div>
          ))}
        </div>
        <p className="text-center text-xs text-muted-foreground mt-8">
          All packages are one-time setup + monthly retainer. Custom packages
          available on request.
        </p>
      </div>
    </section>
  );
}
