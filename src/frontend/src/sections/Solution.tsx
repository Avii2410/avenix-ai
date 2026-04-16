import {
  CheckCircle2,
  Globe,
  MapPin,
  MessageCircle,
  Star,
  Zap,
} from "lucide-react";

const SOLUTIONS = [
  {
    key: "visibility",
    icon: MapPin,
    title: "Local Visibility Optimization",
    description:
      "We optimize your Google Business profile and local listings so you show up when customers search nearby.",
    benefit: "More people find your business in local searches",
  },
  {
    key: "reviews",
    icon: Star,
    title: "Reviews & Reputation System",
    description:
      "We set up a system to collect genuine reviews from happy customers consistently and automatically.",
    benefit: "Build trust and social proof that converts visitors",
  },
  {
    key: "website",
    icon: Globe,
    title: "Website & Landing Optimization",
    description:
      "We improve your website to clearly communicate your services and make it easy for visitors to take action.",
    benefit: "Visitors turn into actual inquiries and calls",
  },
  {
    key: "lead",
    icon: MessageCircle,
    title: "Lead Capture & WhatsApp Setup",
    description:
      "We set up WhatsApp integration and lead capture forms that make it easy for customers to reach you instantly.",
    benefit: "More inquiries, less friction for customers",
  },
  {
    key: "automation",
    icon: Zap,
    title: "Follow-Up & Automation",
    description:
      "We set up automated follow-ups so no lead is forgotten — every interested customer gets a timely response.",
    benefit: "Convert more leads into paying customers",
  },
] as const;

export function Solution() {
  return (
    <section
      id="services"
      className="bg-secondary/40 py-16 border-y border-border"
      data-ocid="services.section"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wide mb-3">
            The Avenix Growth System
          </span>
          <h2 className="font-display font-bold text-foreground text-3xl sm:text-4xl">
            5 Systems That Drive Real Growth
          </h2>
          <p className="text-muted-foreground mt-3 text-base max-w-xl mx-auto">
            A complete system to improve your online presence and convert
            visitors into customers
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SOLUTIONS.map((s, i) => (
            <div
              key={s.key}
              className="bg-card rounded-2xl p-6 shadow-card border border-border hover:shadow-elevated transition-smooth"
              data-ocid={`services.item.${i + 1}`}
            >
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <s.icon size={20} className="text-primary" />
              </div>
              <h3 className="font-display font-semibold text-foreground text-base mb-2">
                {s.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-3">
                {s.description}
              </p>
              <p className="flex items-center gap-1.5 text-accent text-sm font-semibold">
                <CheckCircle2 size={14} />
                {s.benefit}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
