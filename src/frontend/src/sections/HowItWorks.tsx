import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

const STEPS = [
  {
    key: "audit",
    number: "01",
    title: "Free Audit",
    description:
      "We analyze your current online presence: Google ranking, reviews, website, and competitors.",
  },
  {
    key: "strategy",
    number: "02",
    title: "Strategy & Setup",
    description:
      "We build a custom plan for your business and set up all the systems you need.",
  },
  {
    key: "implementation",
    number: "03",
    title: "Implementation",
    description:
      "We optimize your Google profile, gather reviews, and set up lead capture — no technical work needed from you.",
  },
  {
    key: "growth",
    number: "04",
    title: "Ongoing Growth",
    description:
      "We monitor, report, and keep improving your results every month so you keep growing.",
  },
] as const;

interface HowItWorksProps {
  onOpenAudit: () => void;
}

export function HowItWorks({ onOpenAudit }: HowItWorksProps) {
  return (
    <section
      id="how-it-works"
      className="bg-background py-16"
      data-ocid="how_it_works.section"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wide mb-3">
            Process
          </span>
          <h2 className="font-display font-bold text-foreground text-3xl sm:text-4xl">
            How It Works
          </h2>
          <p className="text-muted-foreground mt-3 text-sm">
            Getting started is simple — we handle the hard work
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STEPS.map((step, i) => (
            <div
              key={step.key}
              className="relative"
              data-ocid={`how_it_works.item.${i + 1}`}
            >
              <div className="bg-card rounded-2xl p-5 shadow-card border border-border h-full hover:shadow-elevated transition-smooth">
                <div className="font-display font-bold text-4xl text-primary/20 mb-3 leading-none">
                  {step.number}
                </div>
                <h3 className="font-display font-semibold text-foreground text-base mb-2">
                  {step.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
              {i < STEPS.length - 1 && (
                <div className="hidden lg:block absolute top-8 -right-3 z-10">
                  <ChevronRight
                    size={20}
                    className="text-muted-foreground/40"
                  />
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button
            size="lg"
            type="button"
            onClick={onOpenAudit}
            className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-elevated font-medium transition-smooth"
            data-ocid="how_it_works.start_audit_button"
          >
            Get Your Free Audit Now
            <ChevronRight size={16} className="ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}
