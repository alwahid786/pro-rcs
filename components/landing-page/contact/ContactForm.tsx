"use client";

import { contactSectionContent } from "./data";
import ArrowIcon from "@/components/ui/ArrowIcon";
import Button from "@/components/ui/Button";
import { SelectField, TextareaField, TextField } from "@/components/ui/FormField";
import { cn } from "@/lib/utils";
import { type FormEvent, useState } from "react";

type Status = { type: "success" | "error"; message: string } | null;

const FIELD_NAMES = ["fullName", "brand", "email", "phone", "locations", "market", "services", "message"] as const;

const ContactForm = () => {
  const { form } = contactSectionContent;
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<Status>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus(null);
    setSubmitting(true);

    const formElement = event.currentTarget;
    const formData = new FormData(formElement);
    const payload = Object.fromEntries(FIELD_NAMES.map((name) => [name, String(formData.get(name) ?? "").trim()]));

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { message?: string };
      if (!response.ok) throw new Error(result.message ?? "Failed to send your request.");

      setStatus({ type: "success", message: result.message ?? "Thanks we'll be in touch shortly." });
      formElement.reset();
    } catch (error) {
      setStatus({ type: "error", message: error instanceof Error ? error.message : "Failed to send your request." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-x-6 gap-y-6 rounded-3xl bg-white p-6 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)] sm:grid-cols-2 sm:p-9">
      <div className="sm:col-span-2">
        <h3 className="font-display text-2xl font-extrabold tracking-[-0.02em] text-ink">{form.title}</h3>
        <p className="mt-1 font-sans text-sm text-text-secondary">{form.subtitle}</p>
      </div>
      <TextField label={form.fullName} name="fullName" autoComplete="name" required />
      <TextField label={form.brand} name="brand" autoComplete="organization" />
      <TextField label={form.email} name="email" type="email" autoComplete="email" required />
      <TextField label={form.phone} name="phone" type="tel" autoComplete="tel" />
      {/* one row of dropdowns: short ones narrow, services wide */}
      <div className="grid grid-cols-[0.7fr_1fr] gap-x-6 gap-y-6 sm:col-span-2 sm:grid-cols-[0.7fr_1fr_1.6fr]">
        <SelectField label={form.locations.label} name="locations" options={form.locations.options} />
        <SelectField label={form.market.label} name="market" options={form.market.options} />
        <SelectField label={form.services.label} name="services" options={form.services.options} className="col-span-2 sm:col-span-1" />
      </div>
      <TextareaField label={form.message} name="message" className="sm:col-span-2" required />

      <Button
        type="submit"
        size="lg"
        disabled={submitting}
        icon={<ArrowIcon />}
        className="group min-h-14 w-full px-8 sm:col-span-2 sm:w-auto sm:justify-self-end"
      >
        {submitting ? form.submitting : form.submit}
      </Button>

      {status && (
        <p role="status" aria-live="polite" className={cn("font-sans text-sm sm:col-span-2", status.type === "success" ? "text-green-700" : "text-red-600")}>
          {status.message}
        </p>
      )}
    </form>
  );
};

export default ContactForm;
