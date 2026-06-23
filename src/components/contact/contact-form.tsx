"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowRight,
  CheckCircle2,
  CircleAlert,
  LoaderCircle,
} from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { submitContactForm, type ContactResponse } from "@/app/actions/contact";
import { profile } from "@/data/profile";
import {
  contactSchema,
  type ContactFormValues,
} from "@/lib/validation/contact";

const defaultValues: ContactFormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
  company: "",
};

export function ContactForm() {
  const [response, setResponse] = useState<ContactResponse>({ status: "idle" });
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    defaultValues,
    resolver: zodResolver(contactSchema),
    mode: "onBlur",
  });

  const onSubmit = handleSubmit(async (values) => {
    setResponse({ status: "idle" });
    const nextResponse = await submitContactForm(values);
    setResponse(nextResponse);
    if (nextResponse.status === "success") reset(defaultValues);
  });

  return (
    <form onSubmit={onSubmit} noValidate className="contact-form">
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField label="Name" error={errors.name?.message} htmlFor="name">
          <input
            id="name"
            autoComplete="name"
            placeholder="Your name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            {...register("name")}
          />
        </FormField>
        <FormField label="Email" error={errors.email?.message} htmlFor="email">
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
          />
        </FormField>
      </div>
      <FormField
        label="Subject"
        error={errors.subject?.message}
        htmlFor="subject"
      >
        <input
          id="subject"
          placeholder="What would you like to discuss?"
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? "subject-error" : undefined}
          {...register("subject")}
        />
      </FormField>
      <FormField
        label="Message"
        error={errors.message?.message}
        htmlFor="message"
      >
        <textarea
          id="message"
          rows={6}
          placeholder="Tell me about your project, role, or data challenge..."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          {...register("message")}
        />
      </FormField>
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="company">Company website</label>
        <input
          id="company"
          tabIndex={-1}
          autoComplete="off"
          {...register("company")}
        />
      </div>

      {response.status !== "idle" && (
        <div
          className={`form-response ${response.status === "success" ? "form-response-success" : "form-response-error"}`}
          role={response.status === "error" ? "alert" : "status"}
        >
          {response.status === "success" ? (
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          ) : (
            <CircleAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
          )}
          <span>
            {response.message}{" "}
            {response.status === "error" && (
              <a
                href={`mailto:${profile.email}`}
                className="underline underline-offset-4"
              >
                Email directly.
              </a>
            )}
          </span>
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="primary-button w-full sm:w-auto"
      >
        {isSubmitting ? (
          <>
            <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
            Validating
          </>
        ) : (
          <>
            Send message
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
}

function FormField({
  label,
  error,
  htmlFor,
  children,
}: {
  label: string;
  error?: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div className="form-field">
      <label htmlFor={htmlFor}>{label}</label>
      {children}
      {error && (
        <p id={`${htmlFor}-error`} className="form-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
