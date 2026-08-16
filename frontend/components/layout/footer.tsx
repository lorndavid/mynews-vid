import Link from "next/link";
import { FacebookIcon, InstagramIcon, TelegramIcon, XIcon, YoutubeIcon } from "@/components/ui/brand-icons";
import { Container } from "@/components/ui/container";
import { FooterColumn } from "./footer-column";
import { t } from "@/lib/i18n";
import { homeHref, categoryHref, staticHref } from "@/lib/links";
import { topLevelCategories } from "@/lib/data";
import { site } from "@/lib/site";
import type { Locale } from "@/lib/types";

const COMPANY_LINKS = [
  { key: "footer.about", href: "/about" },
  { key: "footer.editorialPolicy", href: "/editorial-policy" },
  { key: "footer.contact", href: "/contact" },
  { key: "footer.careers", href: "/contact" },
  { key: "footer.privacy", href: "/privacy" },
  { key: "footer.terms", href: "/terms" },
  { key: "footer.advertise", href: "/advertise" },
  { key: "footer.cookie", href: "/privacy" },
] as const;

const SOCIALS = [
  { key: "Facebook", href: site.social.facebook, Icon: FacebookIcon },
  { key: "Telegram", href: site.social.telegram, Icon: TelegramIcon },
  { key: "YouTube", href: site.social.youtube, Icon: YoutubeIcon },
  { key: "Instagram", href: site.social.instagram, Icon: InstagramIcon },
  { key: "X", href: site.social.x, Icon: XIcon },
] as const;

export function Footer({ locale }: { locale: Locale }) {
  return (
    <footer className="mt-16 border-t border-line bg-surface">
      <Container wide className="py-12">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-4">
            <Link href={homeHref(locale)} className="inline-flex items-baseline gap-2">
              <span className="font-serif text-2xl font-bold tracking-tight text-ink">SOVANN</span>
              <span className="text-caption font-medium text-muted">សូវ៉ាន់</span>
            </Link>
            <p className="mt-3 max-w-xs text-body-sm text-muted">{t(locale, "footer.slogan")}</p>
            <div className="mt-5 flex items-center gap-1.5">
              {SOCIALS.map(({ key, href, Icon }) => (
                <a
                  key={key}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Sovann on ${key}`}
                  className="flex size-9 items-center justify-center rounded-sm border border-line-strong text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  <Icon className="size-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Categories */}
          <div className="md:col-span-3">
            <FooterColumn title={t(locale, "footer.categories")}>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5">
                {topLevelCategories.map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={categoryHref(locale, c.slug)}
                      className="text-[0.9375rem] text-ink-soft transition-colors hover:text-accent"
                    >
                      {c.name[locale]}
                    </Link>
                  </li>
                ))}
              </ul>
            </FooterColumn>
          </div>

          {/* Company */}
          <div className="md:col-span-3">
            <FooterColumn title={t(locale, "footer.about")}>
              <ul className="space-y-2.5">
                {COMPANY_LINKS.map(({ key, href }) => (
                  <li key={key}>
                    <Link href={staticHref(locale, href)} className="text-[0.9375rem] text-ink-soft transition-colors hover:text-accent">
                      {t(locale, key)}
                    </Link>
                  </li>
                ))}
              </ul>
            </FooterColumn>
          </div>

          {/* Newsletter teaser */}
          <div className="col-span-2 md:col-span-2">
            <h2 className="text-kicker mb-3 text-muted">{t(locale, "footer.newsletter")}</h2>
            <p className="text-body-sm text-muted">{t(locale, "newsletter.subtitle")}</p>
            <Link
              href={`${homeHref(locale)}#newsletter`}
              className="mt-2 inline-block py-1.5 text-[0.9375rem] font-semibold text-accent hover:underline underline-offset-4"
            >
              {t(locale, "newsletter.button")} →
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-caption text-faint">
            © {new Date().getFullYear()} {site.name} · {site.nameKhmer}. {t(locale, "footer.rights")}
          </p>
          <p className="text-caption text-faint">{t(locale, "footer.trusted")}</p>
        </div>
      </Container>
    </footer>
  );
}
