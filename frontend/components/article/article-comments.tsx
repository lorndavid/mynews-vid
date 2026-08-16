"use client";

import { useEffect, useState } from "react";
import { MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { t } from "@/lib/i18n";
import { formatDate } from "@/lib/dates";
import { getArticleComments, submitComment, type PublicComment } from "@/lib/api/comments";
import type { Locale } from "@/lib/types";

/**
 * Public comments on an article. Approved comments load from the backend;
 * new submissions are queued for moderation and acknowledged immediately.
 * The form never shows a fake "posted" state — it reports the moderation
 * queue explicitly.
 */
export function ArticleComments({ articleId, locale }: { articleId: string; locale: Locale }) {
  const [comments, setComments] = useState<PublicComment[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [content, setContent] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  useEffect(() => {
    let cancelled = false;
    getArticleComments(articleId)
      .then((res) => {
        if (!cancelled) {
          setComments(res.items);
          setLoaded(true);
        }
      })
      .catch(() => {
        if (!cancelled) setLoaded(true);
      });
    return () => {
      cancelled = true;
    };
  }, [articleId]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !content.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      return;
    }
    setStatus("sending");
    try {
      await submitComment({ articleId, authorName: name.trim(), authorEmail: email.trim(), content: content.trim() });
      setStatus("done");
      setContent("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section aria-label={t(locale, "comments.title")} className="mx-auto mt-12 w-full max-w-[760px]">
      <div className="flex items-center gap-2 border-b border-line pb-4">
        <MessageSquare className="size-4 text-accent" aria-hidden="true" />
        <h2 className="text-h3">{t(locale, "comments.title")}</h2>
        {loaded && comments.length > 0 && (
          <span className="ml-auto rounded-full bg-line/60 px-2.5 py-0.5 text-caption font-semibold text-muted">
            {comments.length}
          </span>
        )}
      </div>

      {loaded && comments.length > 0 && (
        <ul className="divide-y divide-line">
          {comments.map((c) => (
            <li key={c.id} className="py-5">
              <div className="flex items-baseline justify-between gap-3">
                <p className="text-body-sm font-semibold text-ink">{c.authorName}</p>
                <time dateTime={c.createdAt} className="text-caption text-faint">
                  {formatDate(c.createdAt, locale)}
                </time>
              </div>
              <p className="mt-1.5 text-body text-ink-soft">{c.content}</p>
            </li>
          ))}
        </ul>
      )}

      <form onSubmit={submit} className="mt-6 rounded-md border border-line bg-surface p-5 sm:p-6" noValidate>
        <p className="text-h4">{t(locale, "comments.leave")}</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="comment-name" className="sr-only">
              {t(locale, "comments.name")}
            </label>
            <Input
              id="comment-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t(locale, "comments.name")}
              autoComplete="name"
            />
          </div>
          <div>
            <label htmlFor="comment-email" className="sr-only">
              {t(locale, "comments.email")}
            </label>
            <Input
              id="comment-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t(locale, "comments.email")}
              autoComplete="email"
            />
          </div>
        </div>
        <div className="mt-3">
          <label htmlFor="comment-content" className="sr-only">
            {t(locale, "comments.placeholder")}
          </label>
          <textarea
            id="comment-content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder={t(locale, "comments.placeholder")}
            rows={4}
            className="w-full rounded-sm border border-line-strong bg-paper px-3.5 py-2.5 text-body text-ink outline-none transition-colors placeholder:text-faint focus:border-accent"
          />
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Button type="submit" variant="accent" disabled={status === "sending"}>
            {status === "sending" ? t(locale, "comments.sending") : t(locale, "comments.submit")}
          </Button>
          {status === "done" && (
            <p role="status" className="text-body-sm font-medium text-accent">
              {t(locale, "comments.queued")}
            </p>
          )}
          {status === "error" && (
            <p role="alert" className="text-body-sm font-medium text-accent">
              {t(locale, "comments.error")}
            </p>
          )}
        </div>
        <p className="mt-3 text-caption text-faint">{t(locale, "comments.moderation")}</p>
      </form>
    </section>
  );
}
