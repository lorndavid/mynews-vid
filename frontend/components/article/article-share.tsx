"use client";

import { useEffect, useState } from "react";
import { Check, Link2 } from "lucide-react";
import { FacebookIcon, TelegramIcon, XIcon } from "@/components/ui/brand-icons";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { t } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

function useShareUrl(): string {
  const [url, setUrl] = useState("");
  useEffect(() => {
    setUrl(window.location.href);
  }, []);
  return url;
}

function openShare(url: string) {
  window.open(url, "_blank", "noopener,noreferrer,width=600,height=500");
}

/** Accessible share buttons: Facebook, Telegram, X and copy-link. */
export function ArticleShare({
  locale,
  title,
  variant = "inline",
  className,
}: {
  locale: Locale;
  title: string;
  variant?: "inline" | "rail";
  className?: string;
}) {
  const url = useShareUrl();
  const [copied, setCopied] = useState(false);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  }

  const base = variant === "rail" ? "flex size-9 items-center justify-center rounded-sm border border-line-strong text-muted transition-colors hover:border-accent hover:text-accent" : "";

  const buttons = [
    {
      label: t(locale, "share.facebook"),
      Icon: FacebookIcon,
      onClick: () => openShare(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`),
    },
    {
      label: t(locale, "share.telegram"),
      Icon: TelegramIcon,
      onClick: () => openShare(`https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`),
    },
    {
      label: t(locale, "share.x"),
      Icon: XIcon,
      onClick: () => openShare(`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`),
    },
  ];

  return (
    <div
      className={cn(variant === "rail" && "flex flex-col gap-2", variant === "inline" && "flex items-center gap-1.5", className)}
      role="group"
      aria-label={t(locale, "share.title")}
    >
      {buttons.map(({ label, Icon, onClick }) =>
        variant === "rail" ? (
          <a
            key={label}
            href="#share"
            onClick={(e) => {
              e.preventDefault();
              onClick();
            }}
            aria-label={label}
            title={label}
            className={base}
          >
            <Icon className="size-4" aria-hidden="true" />
          </a>
        ) : (
          <Button key={label} variant="outline" size="icon-sm" onClick={onClick} aria-label={label} title={label}>
            <Icon className="size-4" aria-hidden="true" />
          </Button>
        ),
      )}

      {variant === "rail" ? (
        <button
          type="button"
          onClick={copyLink}
          aria-label={copied ? t(locale, "share.copied") : t(locale, "share.copy")}
          title={t(locale, "share.copy")}
          className={cn(base, copied && "border-accent text-accent")}
        >
          {copied ? <Check className="size-4" aria-hidden="true" /> : <Link2 className="size-4" aria-hidden="true" />}
        </button>
      ) : (
        <Button variant="outline" size="icon-sm" onClick={copyLink} aria-label={t(locale, "share.copy")} title={t(locale, "share.copy")} className={cn(copied && "border-accent text-accent")}>
          {copied ? <Check className="size-4" aria-hidden="true" /> : <Link2 className="size-4" aria-hidden="true" />}
        </Button>
      )}

      <span className={cn("sr-only", variant === "inline" && "ml-1 hidden text-caption text-faint sm:not-sr-only sm:inline")}>
        {copied ? t(locale, "share.copied") : t(locale, "share.title")}
      </span>
    </div>
  );
}
