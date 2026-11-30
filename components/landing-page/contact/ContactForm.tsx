"use client";

import { contactSectionContent } from "./data";
import Button from "@/components/ui/Button";
import { SelectField, TextareaField, TextField } from "@/components/ui/FormField";
import { cn } from "@/lib/utils";
import { type FormEvent, useState } from "react";

type Status = { type: "success" | "error"; message: string } | null;

const FIELD_NAMES = ["fullName", "brand", "email", "phone", "locations", "market", "message"] as const;

const ContactForm = () => {
  const { form } = contactSectionContent;
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<Status>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus(null);
    setIsSubmitting(true);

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

      setStatus({ type: "success", message: result.message ?? "Thanks — we'll be in touch shortly." });
      formElement.reset();
    } catch (error) {
      setStatus({ type: "error", message: error instanceof Error ? error.message : "Failed to send your request." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 rounded-2xl bg-white p-5 sm:grid-cols-2 sm:p-6">
      <TextField label={form.fullName} name="fullName" autoComplete="name" required />
      <TextField label={form.brand} name="brand" autoComplete="organization" />
      <TextField label={form.email} name="email" type="email" autoComplete="email" required />
      <TextField label={form.phone} name="phone" type="tel" autoComplete="tel" />
      <SelectField label={form.locations.label} name="locations" options={form.locations.options} />
      <SelectField label={form.market.label} name="market" options={form.market.options} />
      <TextareaField label={form.message} name="message" className="sm:col-span-2" required />

      <Button type="submit" size="lg" disabled={isSubmitting} className="mt-2 w-full sm:col-span-2">
        {isSubmitting ? form.submitting : form.submit}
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
