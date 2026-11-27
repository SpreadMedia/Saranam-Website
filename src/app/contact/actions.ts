"use server";

import { headers } from "next/headers";
import { contactCategories } from "./categories";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<"name" | "email" | "phone" | "category" | "message" | "consent", string>>;
  reference?: string;
};

// Simple in-memory rate limit per IP. In production this is enforced by the
// shared backend / edge (spec §14.3); this guards a single instance.
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^[+\d][\d\s-]{6,18}$/;

export async function submitContact(_: ContactState, form: FormData): Promise<ContactState> {
  // Spam traps: a hidden field bots fill in, and a minimum time on page.
  if (form.get("website")) return { status: "success", message: "Thank you. Your message has been received." };
  const started = Number(form.get("startedAt"));
  if (!started || Date.now() - started < 3000) {
    return { status: "error", message: "Please take a moment to review your message, then submit again." };
  }

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) {
    return { status: "error", message: "Too many messages from your connection. Please try again in a few minutes." };
  }

  const data = {
    name: String(form.get("name") ?? "").trim(),
    email: String(form.get("email") ?? "").trim(),
    phone: String(form.get("phone") ?? "").trim(),
    category: String(form.get("category") ?? ""),
    message: String(form.get("message") ?? "").trim(),
    page: String(form.get("page") ?? "").slice(0, 300),
    consent: form.get("consent") === "on",
  };

  const fieldErrors: ContactState["fieldErrors"] = {};
  if (data.name.length < 2 || data.name.length > 100) fieldErrors.name = "Please enter your name.";
  if (!EMAIL.test(data.email) || data.email.length > 200) fieldErrors.email = "Please enter a valid email address.";
  if (data.phone && !PHONE.test(data.phone)) fieldErrors.phone = "Please enter a valid phone number, or leave it blank.";
  if (!contactCategories.some((c) => c.value === data.category)) fieldErrors.category = "Please choose a subject.";
  if (data.message.length < 10) fieldErrors.message = "Please write a little more so we can help.";
  if (data.message.length > 4000) fieldErrors.message = "Please keep your message under 4,000 characters.";
  if (!data.consent) fieldErrors.consent = "Please agree so we can process your enquiry.";
  if (Object.keys(fieldErrors).length) return { status: "error", message: "Please correct the highlighted fields.", fieldErrors };

  const api = process.env.SARANAM_API_URL?.replace(/\/$/, "");
  if (api) {
    try {
      const res = await fetch(`${api}/api/v1/public/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Forwarded-For": ip },
        body: JSON.stringify(data),
        cache: "no-store",
      });
      if (!res.ok) throw new Error(String(res.status));
      const body = (await res.json().catch(() => ({}))) as { reference?: string };
      return { status: "success", message: "Thank you. Your message has been received.", reference: body.reference };
    } catch {
      return { status: "error", message: "We couldn't send your message just now. Please try again, or email us directly." };
    }
  }

  // Preview mode: no backend configured. Log a redacted record so the flow can be tested.
  console.info("[contact] preview submission", { category: data.category, length: data.message.length });
  return {
    status: "success",
    message: "Thank you. Your message has been received.",
    reference: `PREVIEW-${Date.now().toString(36).toUpperCase()}`,
  };
}
