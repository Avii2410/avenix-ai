import { CONTACT } from "@/constants";
import { MessageCircle, Star } from "lucide-react";

const STAR_KEYS = ["s1", "s2", "s3", "s4", "s5"] as const;

const TESTIMONIALS = [
  {
    key: "priya",
    name: "Dr. Priya Sharma",
    business: "Dental Clinic, Mumbai",
    rating: 5,
    text: "Working with Avenix has completely changed how customers find us online. We went from almost no Google reviews to over 50 in just 3 months.",
  },
  {
    key: "rahul",
    name: "Rahul Mehta",
    business: "Salon Owner, Bangalore",
    rating: 5,
    text: "Our WhatsApp inquiries doubled after they set up the lead capture system. The process was smooth and results came faster than I expected.",
  },
  {
    key: "anjali",
    name: "Anjali Singh",
    business: "Gym Owner, Pune",
    rating: 5,
    text: "Finally a team that explains everything in simple terms. Our Google ranking improved and we're getting calls from new customers every week.",
  },
] as const;

function StarRow({ count }: { count: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${count} stars`}>
      {STAR_KEYS.slice(0, count).map((key) => (
        <Star
          key={key}
          size={14}
          className="fill-[oklch(0.75_0.15_85)] text-[oklch(0.75_0.15_85)]"
        />
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="bg-secondary/40 py-16 border-y border-border"
      data-ocid="testimonials.section"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wide mb-3">
            Testimonials
          </span>
          <h2 className="font-display font-bold text-foreground text-3xl sm:text-4xl">
            What Our Clients Say
          </h2>
          <p className="text-muted-foreground mt-3 text-sm">
            Early results from businesses we've worked with
          </p>
        </div>
        <div className="grid sm:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={t.key}
              className="bg-card rounded-2xl p-6 shadow-card border border-border hover:shadow-elevated transition-smooth"
              data-ocid={`testimonials.item.${i + 1}`}
            >
              <StarRow count={t.rating} />
              <p className="text-muted-foreground text-sm leading-relaxed mt-3 mb-4">
                "{t.text}"
              </p>
              <div>
                <div className="font-display font-semibold text-foreground text-sm">
                  {t.name}
                </div>
                <div className="text-xs text-muted-foreground">
                  {t.business}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center flex flex-col items-center gap-3">
          <p
            className="text-xs text-muted-foreground italic"
            data-ocid="testimonials.placeholder_note"
          >
            Results from early clients
          </p>
          <a
            href={CONTACT.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-primary font-medium hover:underline"
            data-ocid="testimonials.whatsapp_link"
          >
            <MessageCircle size={16} />
            Ask us for more case studies on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
