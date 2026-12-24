"use client";

import { useActionState, useEffect, useRef } from "react";
import { neuButtonClasses } from "@/components/ui/NeuButton";
import { errorProps, FieldError, labelClasses, NeuInput } from "@/components/ui/NeuInput";
import { NeuTextarea } from "@/components/ui/NeuTextarea";
import { contactLimits, contactReasons, type ContactState } from "@/lib/contact-form";

type ContactFormProps = {
  action: (state: ContactState, formData: FormData) => Promise<ContactState>;
  linkedInUrl?: string;
};

const initialState: ContactState = { status: "idle" };

export function ContactForm({ action, linkedInUrl }: ContactFormProps) {
  const [state, formAction, pending] = useActionState(action, initialState);
  const successRef = useRef<HTMLHeadingElement>(null);

  const errors = state.status === "error" ? state.fieldErrors : undefined;
  const values = state.status === "error" ? state.values : undefined;

  useEffect(() => {
    if (state.status === "success") successRef.current?.focus();
  }, [state.status]);

  return (
    <>
      <div role="status">
        {state.status === "success" && (
          <div className="py-6">
            <h2 ref={successRef} tabIndex={-1} className="text-2xl font-bold focus:outline-none">
              Thanks, your message is on its way.
            </h2>
            <p className="mt-3 text-muted">I&apos;ll get back to you by email soon.</p>
          </div>
        )}
      </div>
      {state.status !== "success" && (
        <form action={formAction} aria-label="Contact form" className="flex flex-col gap-6">
          {state.status === "error" && (
            <div role="alert" className="rounded-neu bg-surface p-4 font-semibold text-accent shadow-inset-sm">
              <p>{state.message}</p>
              {!errors && linkedInUrl && (
                <a
                  href={linkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-text underline underline-offset-4"
                >
                  Open LinkedIn<span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
            </div>
          )}

          <NeuInput
            id="contact-name"
            name="name"
            label="Name"
            autoComplete="name"
            required
            maxLength={contactLimits.name.max}
            defaultValue={values?.name}
            error={errors?.name}
          />
          <NeuInput
            id="contact-email"
            name="email"
            type="email"
            label="Email"
            autoComplete="email"
            required
            maxLength={contactLimits.email.max}
            defaultValue={values?.email}
            error={errors?.email}
          />

          <fieldset
            role="radiogroup"
            aria-labelledby="contact-reason-label"
            {...errorProps("contact-reason", errors?.reason)}
            className="flex flex-col gap-3"
          >
            <legend id="contact-reason-label" className={`${labelClasses} mb-3`}>
              Reason
            </legend>
            <div className="flex flex-wrap gap-3">
              {contactReasons.map((reason) => (
                <label
                  key={reason.value}
                  className={
                    "cursor-pointer rounded-neu bg-surface px-5 py-2.5 font-semibold text-text shadow-raised " +
                    "transition-shadow duration-200 hover:shadow-raised-sm " +
                    "has-checked:text-accent has-checked:shadow-inset " +
                    "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent"
                  }
                >
                  <input
                    type="radio"
                    name="reason"
                    value={reason.value}
                    required
                    defaultChecked={values?.reason === reason.value}
                    className="sr-only"
                  />
                  {reason.label}
                </label>
              ))}
            </div>
            <FieldError id="contact-reason" error={errors?.reason} />
          </fieldset>

          <NeuTextarea
            id="contact-message"
            name="message"
            label="Message"
            rows={6}
            required
            maxLength={contactLimits.message.max}
            defaultValue={values?.message}
            error={errors?.message}
          />

          <div aria-hidden="true" className="sr-only">
            <label htmlFor="contact-company">Company</label>
            <input id="contact-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
          </div>

          <button
            type="submit"
            disabled={pending}
            className={neuButtonClasses({ variant: "accent", className: "self-start" })}
          >
            {pending ? "Sending…" : "Send message"}
          </button>
        </form>
      )}
    </>
  );
}
