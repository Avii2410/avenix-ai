import { Button } from "@/components/ui/button";
import { NAV_LINKS } from "@/constants";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

interface HeaderProps {
  onOpenAudit: () => void;
}

export function Header({ onOpenAudit }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-card transition-smooth ${
        scrolled ? "shadow-card border-b border-border" : ""
      }`}
      data-ocid="header"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            type="button"
            className="flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            data-ocid="header.logo_link"
          >
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-card">
              <span className="text-primary-foreground font-display font-bold text-sm">
                A
              </span>
            </div>
            <span className="font-display font-semibold text-foreground text-lg leading-none">
              Avenix<span className="text-primary">.ai</span>
            </span>
          </button>

          {/* Desktop Nav */}
          <nav
            className="hidden md:flex items-center gap-6"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((link) => (
              <button
                type="button"
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="text-sm font-body text-muted-foreground hover:text-foreground transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                data-ocid={`header.nav_${link.label.toLowerCase().replace(/\s+/g, "_")}_link`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Button
              size="sm"
              onClick={onOpenAudit}
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-body font-medium shadow-card transition-smooth"
              data-ocid="header.get_audit_button"
            >
              Get Free Audit
            </Button>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="md:hidden p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            data-ocid="header.hamburger_toggle"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          className="md:hidden bg-card border-t border-border shadow-elevated"
          data-ocid="header.mobile_menu"
        >
          <nav
            className="flex flex-col px-4 py-4 gap-1"
            aria-label="Mobile navigation"
          >
            {NAV_LINKS.map((link) => (
              <button
                type="button"
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="text-left py-3 px-3 rounded-lg text-sm font-body text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                data-ocid={`header.mobile_nav_${link.label.toLowerCase().replace(/\s+/g, "_")}_link`}
              >
                {link.label}
              </button>
            ))}
            <div className="pt-3 border-t border-border mt-2">
              <Button
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-body font-medium"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenAudit();
                }}
                data-ocid="header.mobile_get_audit_button"
              >
                Get Free Audit
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
