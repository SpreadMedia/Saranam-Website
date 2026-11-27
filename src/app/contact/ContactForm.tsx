"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { submitContact, type ContactState } from "./actions";
import { contactCategories } from "./categories";

type FieldName = NonNullable<ContactState["fieldErrors"]> extends Partial<Record<infer K, string>> ? K : never;

function FieldError({ name, message }: { name: FieldName; message?: string }) {
  return message ? (
    <p id={`${name}-error`} className="mt-1.5 text-sm text-maroon">
      {message}
    </p>
  ) : null;
}

export function ContactForm({ defaultCategory, page }: { defaultCategory?: string; page?: string }) {
  const [state, dispatch, pending] = useActionState<ContactState, FormData>(submitContact, { status: "idle" });
  const startedAt = useRef(0);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  // Stamp the time the form was first shown; very fast submissions are treated as bots.
  const action = (form: FormData) => {
    form.set("startedAt", String(startedAt.current));
    dispatch(form);
  };

  useEffect(() => {
    if (state.status !== "idle") statusRef.current?.focus();
  }, [state]);

  if (state.status === "success") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="card p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-leaf" aria-hidden />
        <h2 className="mt-4 font-serif text-2xl font-semibold text-maroon-deep">Message received</h2>
        <p className="mt-2 text-ink-soft">{state.message} We usually reply within two working days.</p>
        {state.reference && (
          <p className="mt-4 text-sm text-ink-soft">
            Reference: <span className="font-mono font-semibold text-ink">{state.reference}</span>
          </p>
        )}
        <p className="mt-6 text-sm font-semibold text-maroon">Swamiye Saranam Ayyappa</p>
      </div>
    );
  }

  const err = state.fieldErrors ?? {};
  const field = (name: FieldName) => ({
    "aria-invalid": err[name] ? true : undefined,
    "aria-describedby": err[name] ? `${name}-error` : undefined,
  });

  return (
    <form action={action} noValidate className="card space-y-5 p-6 sm:p-8">
      {state.status === "error" && (
        <div ref={statusRef} tabIndex={-1} role="alert" className="rounded-xl border border-maroon/30 bg-maroon/5 p-4 text-sm text-maroon">
          {state.message}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium">
            Your name <span className="text-maroon">*</span>
          </label>
          <input id="name" name="name" required autoComplete="name" maxLength={100} className="input" {...field("name")} />
          <FieldError name="name" message={err.name} />
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
            Email <span className="text-maroon">*</span>
          </label>
          <input id="email" name="email" type="email" required autoComplete="email" maxLength={200} className="input" {...field("email")} />
          <FieldError name="email" message={err.email} />
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-medium">
            Phone <span className="font-normal text-ink-soft">(optional)</span>
          </label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" maxLength={20} className="input" {...field("phone")} />
          <FieldError name="phone" message={err.phone} />
        </div>
        <div>
          <label htmlFor="category" className="mb-1.5 block text-sm font-medium">
            Subject <span className="text-maroon">*</span>
          </label>
          <select id="category" name="category" required defaultValue={defaultCategory ?? ""} className="input" {...field("category")}>
            <option value="" disabled>
              Choose a subject
            </option>
            {contactCategories.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
          <FieldError name="category" message={err.category} />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium">
          Message <span className="text-maroon">*</span>
        </label>
        <textarea id="message" name="message" required rows={6} maxLength={4000} className="input" {...field("message")} />
        <FieldError name="message" message={err.message} />
      </div>

      {/* Honeypot: hidden from people and assistive technology */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Leave this empty</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      {page && <input type="hidden" name="page" value={page} />}

      <div>
        <label className="flex gap-3 text-sm leading-6 text-ink-soft">
          <input type="checkbox" name="consent" required className="mt-1 h-4 w-4 shrink-0 accent-maroon" {...field("consent")} />
          <span>
            I agree that SARANAM may use these details to respond to my enquiry, as described in the{" "}
            <Link href="/privacy-policy" className="text-maroon underline">
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        <FieldError name="consent" message={err.consent} />
      </div>

      <button type="submit" disabled={pending} className="btn-primary w-full sm:w-auto">
        {pending && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
        {pending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
