"use client";

import { contactSectionContent } from "./data";
import Button from "@/components/ui/Button";
import { SelectField, TextareaField, TextField } from "@/components/ui/FormField";
import { cn } from "@/lib/utils";
import { type FormEvent, useState } from "react";

type RequestType = "consultation" | "quote";

type Status = { type: "success" | "error"; message: string } | null;

const FIELD_NAMES = ["fullName", "brand", "email", "phone", "locations", "market", "message"] as const;

const ContactForm = () => {
  const { form } = contactSectionContent;
  // which button sent the form, so the button shows "Sending…" and the email says what was asked for
  const [submitting, setSubmitting] = useState<RequestType | null>(null);
  const [status, setStatus] = useState<Status>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus(null);
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const requestType: RequestType = submitter?.value === "quote" ? "quote" : "consultation";
    setSubmitting(requestType);

    const formElement = event.currentTarget;
    const formData = new FormData(formElement);
    const payload = { ...Object.fromEntries(FIELD_NAMES.map((name) => [name, String(formData.get(name) ?? "").trim()])), requestType };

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
      setSubmitting(null);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-x-4.5 gap-y-5 rounded-[20px] bg-white p-6 sm:grid-cols-2 sm:p-9">
      <TextField label={form.fullName} name="fullName" autoComplete="name" required />
      <TextField label={form.brand} name="brand" autoComplete="organization" />
      <TextField label={form.email} name="email" type="email" autoComplete="email" required />
      <TextField label={form.phone} name="phone" type="tel" autoComplete="tel" />
      <SelectField label={form.locations.label} name="locations" options={form.locations.options} />
      <SelectField label={form.market.label} name="market" options={form.market.options} />
      <TextareaField label={form.message} name="message" className="sm:col-span-2" required />

      <Button type="submit" name="requestType" value="consultation" size="lg" disabled={submitting !== null} className="min-h-14 w-full">
        {submitting === "consultation" ? form.submitting : form.consultation}
      </Button>
      <Button
        type="submit"
        name="requestType"
        value="quote"
        variant="outline"
        size="lg"
        disabled={submitting !== null}
        className="min-h-14 w-full border-ink text-ink hover:border-ink hover:bg-ink hover:text-white"
      >
        {submitting === "quote" ? form.submitting : form.quote}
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
