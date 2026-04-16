import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CONTACT } from "@/constants";
import type { AuditFormData } from "@/types";
import { CheckCircle, Loader2, X } from "lucide-react";
import { useState } from "react";

interface AuditModalProps {
  open: boolean;
  onClose: () => void;
}

const EMPTY_FORM: AuditFormData = {
  name: "",
  businessName: "",
  phone: "",
  city: "",
};

type FieldErrors = Partial<Record<keyof AuditFormData, string>>;

function validate(data: AuditFormData): FieldErrors {
  const errors: FieldErrors = {};
  if (!data.name.trim()) errors.name = "Name is required";
  if (!data.businessName.trim())
    errors.businessName = "Business name is required";
  if (!data.phone.trim()) {
    errors.phone = "Phone number is required";
  } else if (!/^\d{10}$/.test(data.phone.replace(/\s/g, ""))) {
    errors.phone = "Enter a valid 10-digit mobile number";
  }
  if (!data.city.trim()) errors.city = "City is required";
  return errors;
}

export function AuditModal({ open, onClose }: AuditModalProps) {
  const [form, setForm] = useState<AuditFormData>(EMPTY_FORM);
  const [touched, setTouched] = useState<
    Partial<Record<keyof AuditFormData, boolean>>
  >({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const errors = validate(form);
  const showError = (field: keyof AuditFormData) =>
    touched[field] && errors[field];

  const handleChange = (field: keyof AuditFormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleBlur = (field: keyof AuditFormData) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, businessName: true, phone: true, city: true });
    if (Object.keys(validate(form)).length > 0) return;

    setLoading(true);
    await new Promise((r) => setTimeout(r, 900));
    setLoading(false);
    setSubmitted(true);

    const msg = encodeURIComponent(
      `Hi, I'd like a free business audit.\n\nName: ${form.name}\nBusiness: ${form.businessName}\nPhone: +91 ${form.phone}\nCity: ${form.city}`,
    );
    window.open(
      `https://wa.me/${CONTACT.whatsappNumber.replace(/\D/g, "")}?text=${msg}`,
      "_blank",
    );
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setForm(EMPTY_FORM);
      setTouched({});
      setSubmitted(false);
      setLoading(false);
    }, 300);
  };

  const handleBackdropKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") handleClose();
  };

  if (!open) return null;

  return (
    <dialog
      open
      className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 m-0 w-full h-full max-w-full max-h-full bg-transparent"
      aria-label="Get Free Business Audit"
      data-ocid="audit_modal.dialog"
    >
      {/* Backdrop */}
      <div
        role="presentation"
        className="absolute inset-0 bg-foreground/30 backdrop-blur-sm"
        onClick={handleClose}
        onKeyDown={handleBackdropKeyDown}
        aria-hidden="true"
      />

      {/* Panel */}
      <div className="relative z-10 w-full sm:max-w-md bg-card rounded-t-2xl sm:rounded-2xl shadow-elevated border border-border mx-0 sm:mx-4 p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-5">
          <div>
            <h2 className="font-display font-bold text-foreground text-xl">
              Get Your Free Audit
            </h2>
            <p className="text-sm text-muted-foreground mt-0.5">
              We'll review your online presence and show you exactly what's
              missing.
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="ml-3 p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label="Close"
            data-ocid="audit_modal.close_button"
          >
            <X size={18} />
          </button>
        </div>

        {submitted ? (
          <div
            className="py-6 flex flex-col items-center text-center gap-3"
            data-ocid="audit_modal.success_state"
          >
            <CheckCircle size={48} className="text-accent" />
            <h3 className="font-display font-semibold text-foreground text-lg">
              All set!
            </h3>
            <p className="text-sm text-muted-foreground">
              We've opened WhatsApp for you — just hit send to connect with our
              team.
            </p>
            <Button
              onClick={handleClose}
              className="mt-2 bg-primary hover:bg-primary/90 text-primary-foreground"
              data-ocid="audit_modal.done_button"
            >
              Done
            </Button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-4"
            data-ocid="audit_modal.form"
          >
            {/* Name */}
            <div className="flex flex-col gap-1">
              <Label
                htmlFor="audit-name"
                className="text-sm font-medium text-foreground"
              >
                Your Name
              </Label>
              <Input
                id="audit-name"
                placeholder="Rahul Sharma"
                value={form.name}
                onChange={(e) => handleChange("name", e.target.value)}
                onBlur={() => handleBlur("name")}
                className={
                  showError("name")
                    ? "border-destructive focus-visible:ring-destructive"
                    : ""
                }
                data-ocid="audit_modal.name_input"
              />
              {showError("name") && (
                <span
                  className="text-xs text-destructive"
                  data-ocid="audit_modal.name_field_error"
                >
                  {errors.name}
                </span>
              )}
            </div>

            {/* Business Name */}
            <div className="flex flex-col gap-1">
              <Label
                htmlFor="audit-business"
                className="text-sm font-medium text-foreground"
              >
                Business Name
              </Label>
              <Input
                id="audit-business"
                placeholder="Sharma Dental Clinic"
                value={form.businessName}
                onChange={(e) => handleChange("businessName", e.target.value)}
                onBlur={() => handleBlur("businessName")}
                className={
                  showError("businessName")
                    ? "border-destructive focus-visible:ring-destructive"
                    : ""
                }
                data-ocid="audit_modal.business_name_input"
              />
              {showError("businessName") && (
                <span
                  className="text-xs text-destructive"
                  data-ocid="audit_modal.business_name_field_error"
                >
                  {errors.businessName}
                </span>
              )}
            </div>

            {/* Phone */}
            <div className="flex flex-col gap-1">
              <Label
                htmlFor="audit-phone"
                className="text-sm font-medium text-foreground"
              >
                Mobile Number
              </Label>
              <div className="flex items-stretch">
                <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-input bg-muted text-sm text-muted-foreground font-mono">
                  +91
                </span>
                <Input
                  id="audit-phone"
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  placeholder="98765 43210"
                  value={form.phone}
                  onChange={(e) =>
                    handleChange("phone", e.target.value.replace(/\D/g, ""))
                  }
                  onBlur={() => handleBlur("phone")}
                  className={`rounded-l-none ${showError("phone") ? "border-destructive focus-visible:ring-destructive" : ""}`}
                  data-ocid="audit_modal.phone_input"
                />
              </div>
              {showError("phone") && (
                <span
                  className="text-xs text-destructive"
                  data-ocid="audit_modal.phone_field_error"
                >
                  {errors.phone}
                </span>
              )}
            </div>

            {/* City */}
            <div className="flex flex-col gap-1">
              <Label
                htmlFor="audit-city"
                className="text-sm font-medium text-foreground"
              >
                City
              </Label>
              <Input
                id="audit-city"
                placeholder="Mumbai"
                value={form.city}
                onChange={(e) => handleChange("city", e.target.value)}
                onBlur={() => handleBlur("city")}
                className={
                  showError("city")
                    ? "border-destructive focus-visible:ring-destructive"
                    : ""
                }
                data-ocid="audit_modal.city_input"
              />
              {showError("city") && (
                <span
                  className="text-xs text-destructive"
                  data-ocid="audit_modal.city_field_error"
                >
                  {errors.city}
                </span>
              )}
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium mt-1"
              data-ocid="audit_modal.submit_button"
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="mr-2 animate-spin" />
                  Processing...
                </>
              ) : (
                "Get My Free Audit →"
              )}
            </Button>

            <p className="text-xs text-muted-foreground text-center">
              No spam. We'll reach out within 24 hours.
            </p>
          </form>
        )}
      </div>
    </dialog>
  );
}
