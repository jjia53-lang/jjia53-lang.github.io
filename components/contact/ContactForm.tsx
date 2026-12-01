"use client";

import { useMemo, useState, type FormEvent, type ReactNode } from "react";
import type { ContactContent } from "@/types/content";
import {
  createContactFormAdapter,
  type ContactFormResult,
} from "@/lib/contact-form";
import { Button } from "@/components/ui/Button";

type ContactFormProps = {
  contact: ContactContent;
  recipientEmail: string;
};

type FieldErrors = {
  name?: string;
  email?: string;
  message?: string;
};

type FormValues = {
  name: string;
  email: string;
  company: string;
  roleOrOpportunity: string;
  message: string;
  website: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const initialValues: FormValues = {
  name: "",
  email: "",
  company: "",
  roleOrOpportunity: "",
  message: "",
  website: "",
};

export function ContactForm({ contact, recipientEmail }: ContactFormProps) {
  const adapter = useMemo(() => createContactFormAdapter(), []);
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<ContactFormResult | null>(null);

  function validate(next: FormValues): FieldErrors {
    const nextErrors: FieldErrors = {};

    if (!next.name.trim()) {
      nextErrors.name = contact.validation.nameRequired;
    }

    if (!next.email.trim()) {
      nextErrors.email = contact.validation.emailRequired;
    } else if (!EMAIL_PATTERN.test(next.email.trim())) {
      nextErrors.email = contact.validation.emailInvalid;
    }

    if (!next.message.trim()) {
      nextErrors.message = contact.validation.messageRequired;
    }

    return nextErrors;
  }

  function updateField<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
    setResult(null);
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setResult(null);

    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const submitResult = await adapter.submit({
        name: values.name.trim(),
        email: values.email.trim(),
        company: values.company.trim(),
        roleOrOpportunity: values.roleOrOpportunity.trim(),
        message: values.message.trim(),
        website: values.website,
        recipientEmail,
      });
      setResult(submitResult);

      if (submitResult.ok && submitResult.kind === "submitted") {
        setValues(initialValues);
      }
    } finally {
      setSubmitting(false);
    }
  }

  const statusMessage = result
    ? result.ok
      ? result.kind === "mailto_opened"
        ? contact.status.mailtoOpened
        : result.kind === "ignored"
          ? contact.status.honeypotBlocked
          : contact.status.submitSuccess
      : contact.status.submitError
    : null;

  const statusTone =
    result && !result.ok
      ? "error"
      : result?.kind === "submitted"
        ? "success"
        : "info";

  return (
    <form onSubmit={onSubmit} className="relative space-y-5" noValidate>
      {!adapter.isRemoteConfigured ? (
        <p className="rounded-md border border-border bg-background-muted/70 px-4 py-3 text-sm leading-relaxed text-foreground-secondary">
          {contact.noServiceNotice}
        </p>
      ) : null}

      <Field
        id="contact-name"
        label={contact.form.name}
        required
        requiredHint={contact.form.requiredHint}
        error={errors.name}
      >
        <input
          id="contact-name"
          name="name"
          type="text"
          required
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
          autoComplete="name"
          value={values.name}
          onChange={(event) => updateField("name", event.target.value)}
          className={inputClassName(Boolean(errors.name))}
        />
      </Field>

      <Field
        id="contact-email"
        label={contact.form.email}
        required
        requiredHint={contact.form.requiredHint}
        error={errors.email}
      >
        <input
          id="contact-email"
          name="email"
          type="email"
          required
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "contact-email-error" : undefined}
          autoComplete="email"
          value={values.email}
          onChange={(event) => updateField("email", event.target.value)}
          className={inputClassName(Boolean(errors.email))}
        />
      </Field>

      <Field id="contact-company" label={contact.form.company}>
        <input
          id="contact-company"
          name="company"
          type="text"
          autoComplete="organization"
          value={values.company}
          onChange={(event) => updateField("company", event.target.value)}
          className={inputClassName(false)}
        />
      </Field>

      <Field id="contact-role" label={contact.form.roleOrOpportunity}>
        <input
          id="contact-role"
          name="roleOrOpportunity"
          type="text"
          value={values.roleOrOpportunity}
          onChange={(event) => updateField("roleOrOpportunity", event.target.value)}
          className={inputClassName(false)}
        />
      </Field>

      <Field
        id="contact-message"
        label={contact.form.message}
        required
        requiredHint={contact.form.requiredHint}
        error={errors.message}
      >
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          value={values.message}
          onChange={(event) => updateField("message", event.target.value)}
          className={`${inputClassName(Boolean(errors.message))} resize-y min-h-[8rem]`}
        />
      </Field>

      {/* Honeypot — visually hidden; leave empty */}
      <div className="absolute left-[-10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(event) => updateField("website", event.target.value)}
        />
      </div>

      {statusMessage ? (
        <p
          role="status"
          className={[
            "rounded-md border px-4 py-3 text-sm leading-relaxed",
            statusTone === "error"
              ? "border-red-200 bg-red-50 text-red-800"
              : statusTone === "success"
                ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                : "border-border bg-background-muted text-foreground-secondary",
          ].join(" ")}
        >
          {statusMessage}
        </p>
      ) : null}

      <Button type="submit" disabled={submitting}>
        {submitting ? contact.form.submitting : contact.form.submit}
      </Button>
    </form>
  );
}

function Field({
  id,
  label,
  required,
  requiredHint,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  requiredHint?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-foreground">
        {label}
        {required ? (
          <span className="ml-1 text-foreground-muted">
            ({requiredHint ?? "Required"})
          </span>
        ) : null}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="text-sm text-red-700" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function inputClassName(hasError: boolean) {
  return [
    "min-h-11 w-full rounded-[3px] border bg-surface-elevated px-3 py-2.5 text-base text-foreground transition-site sm:text-sm",
    "placeholder:text-foreground-muted",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
    hasError ? "border-red-400" : "border-border-strong hover:border-foreground-muted",
  ].join(" ");
}
