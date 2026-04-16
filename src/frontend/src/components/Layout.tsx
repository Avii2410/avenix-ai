import { useState } from "react";
import { AuditModal } from "./AuditModal";
import { FloatingWhatsApp } from "./FloatingWhatsApp";
import { Footer } from "./Footer";
import { Header } from "./Header";

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [auditOpen, setAuditOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header onOpenAudit={() => setAuditOpen(true)} />

      <main className="flex-1 pt-16">{children}</main>

      <Footer onOpenAudit={() => setAuditOpen(true)} />

      <FloatingWhatsApp />

      <AuditModal open={auditOpen} onClose={() => setAuditOpen(false)} />
    </div>
  );
}
