import { BarChart2, MapPin, MessageCircle, Star } from "lucide-react";

const OUTCOMES = [
  {
    key: "inquiries",
    icon: MessageCircle,
    metric: "More Inquiries",
    description:
      "Increase in customer inquiries within the first 90 days of working with us.",
  },
  {
    key: "visibility",
    icon: MapPin,
    metric: "Better Google Visibility",
    description:
      "Improved rankings in local search results so more customers find you first.",
  },
  {
    key: "trust",
    icon: Star,
    metric: "Higher Trust",
    description:
      "More reviews build credibility with new customers before they even call you.",
  },
  {
    key: "conversions",
    icon: BarChart2,
    metric: "Better Conversions",
    description:
      "More website visitors become actual leads through optimized landing pages.",
  },
] as const;

export function Results() {
  return (
    <section
      id="results"
      className="bg-background py-16"
      data-ocid="results.section"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wide mb-3">
            Real Outcomes
          </span>
          <h2 className="font-display font-bold text-foreground text-3xl sm:text-4xl">
            What You Can Expect
          </h2>
          <p className="text-muted-foreground mt-3 text-base max-w-lg mx-auto">
            Businesses that work with us see real, measurable results
          </p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {OUTCOMES.map((o, i) => (
            <div
              key={o.key}
              className="bg-card rounded-2xl p-6 shadow-card border border-border text-center hover:shadow-elevated transition-smooth"
              data-ocid={`results.item.${i + 1}`}
            >
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
                <o.icon size={20} className="text-primary" />
              </div>
              <div className="font-display font-bold text-foreground text-base mb-2">
                {o.metric}
              </div>
              <p className="text-muted-foreground text-xs leading-relaxed">
                {o.description}
              </p>
            </div>
          ))}
        </div>
        <p
          className="text-center text-xs text-muted-foreground max-w-lg mx-auto italic"
          data-ocid="results.disclaimer"
        >
          Results vary based on your business type, location, and starting
          point. We focus on sustainable, long-term growth.
        </p>
      </div>
    </section>
  );
}
