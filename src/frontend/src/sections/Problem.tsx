import { AlertCircle, Eye, ThumbsDown } from "lucide-react";

const PROBLEMS = [
  {
    key: "search",
    icon: Eye,
    title: "Customers search online first",
    description:
      "97% of people search online before choosing a local business. If they can't find you, they'll find your competitor.",
  },
  {
    key: "visibility",
    icon: AlertCircle,
    title: "Your competitors show up, you don't",
    description:
      "If you're not on the first page of Google, you're invisible to most potential customers actively looking for your services.",
  },
  {
    key: "reviews",
    icon: ThumbsDown,
    title: "No reviews = no trust",
    description:
      "Customers trust businesses with reviews. Most local businesses have very few — and that silence costs them customers every day.",
  },
] as const;

export function Problem() {
  return (
    <section
      id="problem"
      className="bg-background py-16"
      data-ocid="problem.section"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-destructive/10 text-destructive text-xs font-semibold uppercase tracking-wide mb-3">
            The Problem
          </span>
          <h2 className="font-display font-bold text-foreground text-3xl sm:text-4xl">
            Why Most Local Businesses Lose Customers Online
          </h2>
        </div>
        <div className="grid sm:grid-cols-3 gap-5">
          {PROBLEMS.map((p, i) => (
            <div
              key={p.key}
              className="bg-card rounded-2xl p-6 shadow-card border border-border hover:shadow-elevated transition-smooth"
              data-ocid={`problem.item.${i + 1}`}
            >
              <div className="w-10 h-10 rounded-xl bg-destructive/10 flex items-center justify-center mb-4">
                <p.icon size={20} className="text-destructive" />
              </div>
              <h3 className="font-display font-semibold text-foreground text-base mb-2">
                {p.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {p.description}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <p className="inline-block text-sm text-muted-foreground bg-muted px-5 py-3 rounded-xl border border-border font-medium max-w-xl">
            The result? Customers who could have been yours go to a competitor.
          </p>
        </div>
      </div>
    </section>
  );
}
