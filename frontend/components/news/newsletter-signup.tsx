"use client";

import { useState } from "react";
import { Mail, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { subscribeNewsletter } from "@/lib/api/newsletter";
import { t } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Newsletter CTA. Validates locally, posts to the backend
 * (`POST /api/v1/newsletter/subscribe`) and reports success/error honestly —
 * it never shows a fake confirmation when the API failed.
 */
export function NewsletterSignup({ locale }: { locale: Locale }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "error" | "done">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!EMAIL_RE.test(email)) {
      setStatus("error");
      return;
    }
    setStatus("sending");
    try {
      await subscribeNewsletter(email);
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section
      id="newsletter"
      aria-label={t(locale, "newsletter.title")}
      className="scroll-mt-24 rounded-md border border-line bg-accent-soft/60 px-6 py-10 sm:px-10 sm:py-12"
    >
      <div className="mx-auto max-w-xl text-center">
        <span className="mb-3 inline-flex size-11 items-center justify-center rounded-full bg-accent text-on-accent">
          <Mail className="size-5" aria-hidden="true" />
        </span>
        <h2 className="text-h2">{t(locale, "newsletter.title")}</h2>
        <p className="mt-2 text-body text-muted">{t(locale, "newsletter.subtitle")}</p>

        {status === "done" ? (
          <div role="status" className="mt-6 rounded-sm border border-line bg-surface px-5 py-4">
            <p className="font-semibold text-accent">{t(locale, "newsletter.success")}</p>
          </div>
        ) : (
          <form onSubmit={submit} className="mx-auto mt-6 flex max-w-md flex-col gap-3 sm:flex-row" noValidate>
            <label htmlFor="newsletter-email" className="sr-only">
              {t(locale, "newsletter.placeholder")}
            </label>
            <Input
              id="newsletter-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setStatus("idle");
              }}
              placeholder={t(locale, "newsletter.placeholder")}
              aria-invalid={status === "error"}
              aria-describedby={status === "error" ? "newsletter-error" : undefined}
              disabled={status === "sending"}
            />
            <Button type="submit" variant="accent" size="lg" className="shrink-0" disabled={status === "sending"}>
              {status === "sending" ? t(locale, "newsletter.sending") : t(locale, "newsletter.button")}
              <Send className="size-4" aria-hidden="true" />
            </Button>
          </form>
        )}

        {status === "error" && (
          <p id="newsletter-error" role="alert" className="mt-3 text-caption font-medium text-accent">
            {t(locale, "newsletter.invalid")}
          </p>
        )}
      </div>
    </section>
  );
}
