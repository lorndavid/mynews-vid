import { useEffect, useMemo, useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Save, Settings as SettingsIcon, Upload, Trash2, RefreshCw, Newspaper } from "lucide-react";
import { Link } from "react-router-dom";
import { api } from "@/lib/api";
import { useToast } from "@/components/ui/toast";
import { useAdminT } from "@/lib/i18n";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardBody, CardHeader, CardTitle } from "@/components/ui/card";
import { Input, Select, Label } from "@/components/ui/form";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

interface SettingRow { key: string; value: unknown; group: string }

interface LogoInfo { url: string; mediaId?: string | null; width?: number; height?: number; mimeType?: string; size?: number }

interface SiteConfig {
  branding: { logo: LogoInfo | null; darkLogo: LogoInfo | null; faviconUrl: string | null; logoText: string };
  theme: {
    preset: string; primaryColor: string; secondaryColor: string; backgroundColor: string; surfaceColor: string;
    textColor: string; mutedColor: string; borderColor: string;
  };
  language: { defaultLanguage: string; supportedLanguages: string[]; showLanguageSwitcher: boolean };
  ticker: { enabled: boolean; speed: number; direction: string; pauseOnHover: boolean; pauseOnFocus: boolean; label: { en: string; km: string } };
}

const THEME_KEYS = ["theme.preset", "theme.primaryColor", "theme.secondaryColor", "theme.backgroundColor", "theme.surfaceColor", "theme.textColor", "theme.mutedColor", "theme.borderColor"] as const;
const LANG_KEYS = ["language.defaultLanguage", "language.supportedLanguages", "language.showLanguageSwitcher"] as const;
const TICKER_KEYS = ["ticker.enabled", "ticker.speed", "ticker.direction", "ticker.pauseOnHover", "ticker.pauseOnFocus", "ticker.label"] as const;

const PRESETS: Record<string, Partial<SiteConfig["theme"]>> = {
  editorial: { primaryColor: "#a8441d", secondaryColor: "#a8441d", backgroundColor: "#faf8f4", surfaceColor: "#ffffff", textColor: "#1d1a16", mutedColor: "#78715f", borderColor: "#e8e3d9" },
  cambodia: { primaryColor: "#c8102e", secondaryColor: "#0038a8", backgroundColor: "#faf8f4", surfaceColor: "#ffffff", textColor: "#1d1a16", mutedColor: "#6b6b6b", borderColor: "#e8e8e4" },
  dark: { primaryColor: "#e0956a", secondaryColor: "#d27a49", backgroundColor: "#14120e", surfaceColor: "#1c1914", textColor: "#f2ede3", mutedColor: "#a79e8c", borderColor: "#2d2820" },
  minimal: { primaryColor: "#111111", secondaryColor: "#111111", backgroundColor: "#ffffff", surfaceColor: "#f7f7f5", textColor: "#161616", mutedColor: "#6f6f6f", borderColor: "#e5e5e0" },
};

const GROUP_LABELS: Record<string, string> = {
  general: "General", brand: "Brand", seo: "SEO", social: "Social", contact: "Contact",
  newsletter: "Newsletter", features: "Features", localization: "Localization", ads: "Advertising",
};

type Editable = string | boolean | { en: string; km: string };
type Tab = "general" | "branding" | "language" | "ticker";

function contrastRatio(a: string, b: string): number {
  const lum = (hex: string) => {
    const c = hex.replace("#", "");
    const [r, g, bl] = [0, 2, 4].map((i) => parseInt(c.slice(i, i + 2), 16) / 255);
    const lin = (v: number) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));
    return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(bl);
  };
  const [l1, l2] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}

export function SettingsPage() {
  const { t } = useAdminT();
  const { toast } = useToast();
  const qc = useQueryClient();
  const [tab, setTab] = useState<Tab>("general");
  const [dirty, setDirty] = useState(false);
  const [saved, setSaved] = useState(false);

  const { data: config, refetch: refetchConfig } = useQuery({
    queryKey: ["site-config"],
    queryFn: () => api.get<SiteConfig>("/site/config"),
  });
  const { data: flat } = useQuery({ queryKey: ["settings"], queryFn: () => api.get<SettingRow[]>("/admin/settings") });

  // Draft copies — edited locally, saved in one PUT per tab.
  const [theme, setTheme] = useState<SiteConfig["theme"] | null>(null);
  const [language, setLanguage] = useState<SiteConfig["language"] | null>(null);
  const [ticker, setTicker] = useState<SiteConfig["ticker"] | null>(null);

  useEffect(() => {
    if (config && !theme) setTheme(config.theme);
    if (config && !language) setLanguage(config.language);
    if (config && !ticker) setTicker(config.ticker);
  }, [config, theme, language, ticker]);

  // Warn before leaving with unsaved changes.
  useEffect(() => {
    if (!dirty) return;
    const onBefore = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", onBefore);
    return () => window.removeEventListener("beforeunload", onBefore);
  }, [dirty]);

  const saveMutation = useMutation({
    mutationFn: (payload: Record<string, unknown>) => api.put("/admin/settings", payload),
    onSuccess: () => {
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
      toast("success", t("settings.saved"));
      setDirty(false);
      qc.invalidateQueries({ queryKey: ["site-config"] });
      void refetchConfig();
    },
    onError: (e) => toast("error", `${t("settings.saveFailed")}: ${(e as Error).message}`),
  });

  const saveTheme = () => {
    if (!theme) return;
    saveMutation.mutate({ ...Object.fromEntries(THEME_KEYS.map((k) => [k, theme[k.replace("theme.", "") as keyof SiteConfig["theme"]]])) });
  };
  const saveLanguage = () => {
    if (!language) return;
    saveMutation.mutate({ "language.defaultLanguage": language.defaultLanguage, "language.supportedLanguages": language.supportedLanguages, "language.showLanguageSwitcher": language.showLanguageSwitcher });
  };
  const saveTicker = () => {
    if (!ticker) return;
    saveMutation.mutate({ "ticker.enabled": ticker.enabled, "ticker.speed": ticker.speed, "ticker.direction": ticker.direction, "ticker.pauseOnHover": ticker.pauseOnHover, "ticker.pauseOnFocus": ticker.pauseOnFocus, "ticker.label": ticker.label });
  };

  // ── Logo upload / removal ──────────────────────────────────────────────
  const logoInput = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState<string | null>(null);
  const uploadLogo = async (variant: "logo" | "darkLogo" | "favicon", file: File) => {
    setUploading(variant);
    const form = new FormData();
    form.append("file", file);
    try {
      await api.upload(`/admin/settings/logo?variant=${variant}`, form);
      toast("success", t("settings.saved"));
      qc.invalidateQueries({ queryKey: ["site-config"] });
      void refetchConfig();
    } catch (e) {
      toast("error", (e as Error).message);
    } finally {
      setUploading(null);
    }
  };
  const removeLogo = async (variant: "logo" | "darkLogo" | "favicon") => {
    try {
      await api.delete(`/admin/settings/logo?variant=${variant}`);
      toast("success", t("settings.saved"));
      qc.invalidateQueries({ queryKey: ["site-config"] });
      void refetchConfig();
    } catch (e) {
      toast("error", (e as Error).message);
    }
  };

  // ── General (flat key-value) ───────────────────────────────────────────
  const [values, setValues] = useState<Record<string, Editable>>({});
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    if (flat && !loaded) {
      const v: Record<string, Editable> = {};
      for (const row of flat) {
        if (typeof row.value === "string" || typeof row.value === "boolean") v[row.key] = row.value;
        else if (row.value && typeof row.value === "object" && "en" in (row.value as object)) {
          const l = row.value as { en?: string; km?: string };
          v[row.key] = { en: l.en ?? "", km: l.km ?? "" };
        }
      }
      setValues(v);
      setLoaded(true);
    }
  }, [flat, loaded]);
  // Branding / theme / language / ticker keys have dedicated tabs — keep
  // them out of the flat General list.
  const GENERAL_GROUPS = new Set(["general", "brand", "seo", "social", "contact", "newsletter", "features", "localization", "ads"]);
  const groups = useMemo(() => {
    const g: Record<string, string[]> = {};
    for (const row of flat ?? []) {
      if (!GENERAL_GROUPS.has(row.group)) continue;
      if (!g[row.group]) g[row.group] = [];
      g[row.group].push(row.key);
    }
    return g;
  }, [flat]);

  const toggleLanguage = (langCode: string) => {
    if (!language) return;
    const next = language.supportedLanguages.includes(langCode)
      ? language.supportedLanguages.filter((l) => l !== langCode)
      : [...language.supportedLanguages, langCode];
    if (next.length === 0) return; // keep at least one
    setLanguage({ ...language, supportedLanguages: next });
    setDirty(true);
  };

  if (!config || !flat) {
    return <div className="space-y-4 p-6"><Skeleton className="h-40 w-full" /><Skeleton className="h-40 w-full" /></div>;
  }

  const themeContrast = theme ? contrastRatio(theme.textColor, theme.backgroundColor) : 21;
  const lowContrast = themeContrast < 4.5;

  const TABS: Array<{ id: Tab; label: string }> = [
    { id: "general", label: t("settings.tab.general") },
    { id: "branding", label: t("settings.tab.branding") },
    { id: "language", label: t("settings.tab.language") },
    { id: "ticker", label: t("settings.tab.ticker") },
  ];

  return (
    <div>
      <PageHeader
        title={t("settings.title")}
        description={t("settings.description")}
        actions={
          dirty && (
            <Button
              onClick={() => (tab === "branding" ? saveTheme() : tab === "language" ? saveLanguage() : tab === "ticker" ? saveTicker() : undefined)}
              disabled={saveMutation.isPending || lowContrast}
              title={lowContrast ? t("branding.contrastWarning") : undefined}
            >
              <Save className="size-4" /> {saveMutation.isPending ? t("settings.saving") : saved ? t("settings.saved") : t("settings.save")}
            </Button>
          )
        }
      />
      {dirty && <p className="border-b border-amber-300/60 bg-amber-50 px-6 py-2 text-[0.75rem] font-medium text-amber-800 dark:bg-amber-900/20 dark:text-amber-200">{t("settings.unsaved")}</p>}

      <div className="flex gap-1 overflow-x-auto border-b border-line px-6 pt-3">
        {TABS.map((tb) => (
          <button
            key={tb.id}
            type="button"
            onClick={() => setTab(tb.id)}
            className={cn(
              "whitespace-nowrap rounded-t-md border-b-2 px-3 py-2 text-[0.8125rem] font-semibold",
              tab === tb.id ? "border-accent text-accent" : "border-transparent text-muted hover:text-ink",
            )}
          >
            {tb.label}
          </button>
        ))}
      </div>

      <div className="space-y-4 p-6">
        {/* ── General tab ─────────────────────────────────────────────── */}
        {tab === "general" && (
          <>
            {Object.entries(groups).map(([group, keys]) => (
              <Card key={group}>
                <CardHeader><CardTitle>{GROUP_LABELS[group] ?? group}</CardTitle></CardHeader>
                <CardBody className="grid gap-4 sm:grid-cols-2">
                  {keys.map((key) => {
                    const v = values[key];
                    return (
                      <div key={key}>
                        <Label>{key}</Label>
                        {typeof v === "boolean" ? (
                          <Select value={v ? "true" : "false"} onChange={(e) => { setValues((s) => ({ ...s, [key]: e.target.value === "true" })); setDirty(true); }}>
                            <option value="true">{t("common.enabled")}</option>
                            <option value="false">{t("common.disabled")}</option>
                          </Select>
                        ) : typeof v === "object" ? (
                          <div className="space-y-1.5">
                            <Input value={v.en} onChange={(e) => { setValues((s) => ({ ...s, [key]: { en: e.target.value, km: v.km } })); setDirty(true); }} placeholder="English…" />
                            <Input value={v.km} dir="auto" onChange={(e) => { setValues((s) => ({ ...s, [key]: { en: v.en, km: e.target.value } })); setDirty(true); }} placeholder="ខ្មែរ…" />
                          </div>
                        ) : (
                          <Input value={v ?? ""} onChange={(e) => { setValues((s) => ({ ...s, [key]: e.target.value })); setDirty(true); }} />
                        )}
                      </div>
                    );
                  })}
                </CardBody>
              </Card>
            ))}
            {dirty && (
              <div className="flex justify-end">
                <Button onClick={() => { saveMutation.mutate(values); }} disabled={saveMutation.isPending}>
                  <Save className="size-4" /> {saveMutation.isPending ? t("settings.saving") : t("settings.save")}
                </Button>
              </div>
            )}
          </>
        )}

        {/* ── Branding tab ────────────────────────────────────────────── */}
        {tab === "branding" && theme && (
          <>
            <div className="grid gap-4 md:grid-cols-3">
              {(["logo", "darkLogo", "favicon"] as const).map((variant) => {
                const info = variant === "logo" ? config.branding.logo : variant === "darkLogo" ? config.branding.darkLogo : config.branding.faviconUrl ? { url: config.branding.faviconUrl } : null;
                const label = variant === "logo" ? t("branding.primaryLogo") : variant === "darkLogo" ? t("branding.darkLogo") : t("branding.favicon");
                return (
                  <Card key={variant}>
                    <CardHeader><CardTitle>{label}</CardTitle></CardHeader>
                    <CardBody>
                      <div className="flex h-24 items-center justify-center rounded-md border border-line bg-paper">
                        {info ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={info.url} alt={label} className="max-h-20 max-w-full object-contain" />
                        ) : (
                          <p className="px-3 text-center text-[0.75rem] text-faint">{t("branding.noLogo")}</p>
                        )}
                      </div>
                      <div className="mt-3 flex gap-2">
                        <Button size="sm" variant="outline" onClick={() => logoInput.current?.click()} disabled={uploading === variant}>
                          <Upload className="size-3.5" /> {info ? t("branding.replace") : t("branding.upload")}
                        </Button>
                        {info && (
                          <Button size="sm" variant="ghost" onClick={() => removeLogo(variant)} disabled={uploading === variant}>
                            <Trash2 className="size-3.5" /> {t("branding.remove")}
                          </Button>
                        )}
                        <input
                          ref={logoInput}
                          type="file"
                          accept="image/png,image/jpeg,image/webp,image/x-icon"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) void uploadLogo(variant, f);
                            e.target.value = "";
                          }}
                        />
                      </div>
                      <p className="mt-2 text-[0.6875rem] text-faint">{t("branding.logoHint")}</p>
                    </CardBody>
                  </Card>
                );
              })}
            </div>

            <Card>
              <CardHeader className="flex flex-wrap items-center justify-between gap-2">
                <CardTitle>{t("branding.colors")}</CardTitle>
                <div className="flex items-center gap-1.5">
                  <span className="text-[0.75rem] text-muted">{t("branding.preset")}</span>
                  <Select
                    className="h-8 w-44 text-[0.8125rem]"
                    value={theme.preset}
                    onChange={(e) => {
                      const p = PRESETS[e.target.value];
                      if (p) {
                        setTheme({ ...theme, ...p, preset: e.target.value });
                        setDirty(true);
                      }
                    }}
                  >
                    {(["editorial", "cambodia", "dark", "minimal"] as const).map((p) => (
                      <option key={p} value={p}>{t(`branding.preset.${p}`)}</option>
                    ))}
                    <option value="custom">{t("branding.preset.custom")}</option>
                  </Select>
                </div>
              </CardHeader>
              <CardBody>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {([
                    ["primaryColor", t("branding.primaryColor")],
                    ["secondaryColor", t("branding.secondaryColor")],
                    ["backgroundColor", t("branding.backgroundColor")],
                    ["surfaceColor", t("branding.surfaceColor")],
                    ["textColor", t("branding.textColor")],
                    ["mutedColor", t("branding.mutedColor")],
                    ["borderColor", t("branding.borderColor")],
                  ] as const).map(([key, label]) => (
                    <div key={key}>
                      <Label>{label}</Label>
                      <div className="flex items-center gap-2">
                        <input
                          type="color"
                          value={theme[key]}
                          onChange={(e) => {
                            setTheme({ ...theme, [key]: e.target.value, preset: "custom" });
                            setDirty(true);
                          }}
                          className="h-9 w-10 cursor-pointer rounded-md border border-line-strong bg-surface p-1"
                          aria-label={label}
                        />
                        <Input
                          value={theme[key]}
                          onChange={(e) => {
                            const v = e.target.value;
                            if (/^#[0-9a-fA-F]{6}$/.test(v)) setTheme({ ...theme, [key]: v, preset: "custom" });
                            setDirty(true);
                          }}
                          className="font-mono"
                        />
                      </div>
                    </div>
                  ))}
                </div>
                {lowContrast && (
                  <p className="mt-3 rounded-md border border-amber-300/60 bg-amber-50 px-3 py-2 text-[0.75rem] font-medium text-amber-800 dark:bg-amber-900/20 dark:text-amber-200">
                    ⚠ {t("branding.contrastWarning")} ({(themeContrast).toFixed(1)}:1)
                  </p>
                )}
                <div className="mt-5">
                  <p className="mb-2 text-[0.75rem] font-semibold text-muted">{t("branding.preview")}</p>
                  <div
                    className="overflow-hidden rounded-md border"
                    style={{ background: theme.backgroundColor, borderColor: theme.borderColor, color: theme.textColor }}
                  >
                    <div className="flex items-center justify-between border-b px-4 py-2" style={{ borderColor: theme.borderColor, background: theme.surfaceColor }}>
                      <span className="font-serif text-sm font-bold" style={{ color: theme.textColor }}>{config.branding.logoText}</span>
                      <span className="flex gap-2 text-[0.6875rem]">
                        <span style={{ color: theme.mutedColor }}>Home</span>
                        <span style={{ color: theme.mutedColor }}>Cambodia</span>
                        <span style={{ color: theme.primaryColor }}>•</span>
                        <span style={{ color: theme.primaryColor }}>ខ្មែរ | EN</span>
                      </span>
                    </div>
                    <div className="px-4 py-4">
                      <div className="text-base font-bold" style={{ color: theme.textColor }}>Cambodia announces new development initiative</div>
                      <div className="mt-1 text-[0.75rem]" style={{ color: theme.mutedColor }}>គម្រោងអភិវឌ្ឍន៍ថ្មីរបស់កម្ពុជា</div>
                      <button className="mt-3 rounded px-3 py-1.5 text-[0.75rem] font-semibold" style={{ background: theme.primaryColor, color: "#fff" }}>
                        Read more
                      </button>
                    </div>
                  </div>
                </div>
              </CardBody>
            </Card>
          </>
        )}

        {/* ── Language tab ────────────────────────────────────────────── */}
        {tab === "language" && language && (
          <Card>
            <CardBody className="grid gap-5 sm:grid-cols-2">
              <div>
                <Label>{t("language.defaultLanguage")}</Label>
                <Select value={language.defaultLanguage} onChange={(e) => { setLanguage({ ...language, defaultLanguage: e.target.value }); setDirty(true); }}>
                  <option value="km">ខ្មែរ (Khmer)</option>
                  <option value="en">English</option>
                </Select>
              </div>
              <div>
                <Label>{t("language.supportedLanguages")}</Label>
                <div className="flex gap-4 pt-1.5">
                  {(["km", "en"] as const).map((l) => (
                    <label key={l} className="flex cursor-pointer items-center gap-2 text-[0.875rem] font-medium">
                      <input
                        type="checkbox"
                        checked={language.supportedLanguages.includes(l)}
                        onChange={() => toggleLanguage(l)}
                        className="size-4 rounded border-line-strong accent-[var(--accent)]"
                      />
                      {l === "km" ? "ខ្មែរ" : "English"}
                    </label>
                  ))}
                </div>
              </div>
              <div className="sm:col-span-2">
                <label className="flex cursor-pointer items-start gap-3">
                  <input
                    type="checkbox"
                    checked={language.showLanguageSwitcher}
                    onChange={(e) => { setLanguage({ ...language, showLanguageSwitcher: e.target.checked }); setDirty(true); }}
                    className="mt-0.5 size-4 rounded border-line-strong accent-[var(--accent)]"
                  />
                  <span>
                    <span className="block text-[0.8125rem] font-semibold">{t("language.showSwitcher")}</span>
                    <span className="block text-[0.75rem] text-faint">{t("language.showSwitcherHint")}</span>
                  </span>
                </label>
              </div>
            </CardBody>
          </Card>
        )}

        {/* ── Live Ticker tab ─────────────────────────────────────────── */}
        {tab === "ticker" && ticker && (
          <>
            <Card>
              <CardBody className="grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="flex cursor-pointer items-start gap-3">
                    <input
                      type="checkbox"
                      checked={ticker.enabled}
                      onChange={(e) => { setTicker({ ...ticker, enabled: e.target.checked }); setDirty(true); }}
                      className="mt-0.5 size-4 rounded border-line-strong accent-[var(--accent)]"
                    />
                    <span>
                      <span className="block text-[0.8125rem] font-semibold">{t("ticker.enabled")}</span>
                      <span className="block text-[0.75rem] text-faint">{t("ticker.enabledHint")}</span>
                    </span>
                  </label>
                </div>
                <div>
                  <Label>{t("ticker.speed")}</Label>
                  <Input
                    type="number"
                    min={8}
                    max={300}
                    value={ticker.speed}
                    onChange={(e) => { setTicker({ ...ticker, speed: Number(e.target.value) || 40 }); setDirty(true); }}
                  />
                </div>
                <div>
                  <Label>{t("ticker.direction")}</Label>
                  <Select value={ticker.direction} onChange={(e) => { setTicker({ ...ticker, direction: e.target.value }); setDirty(true); }}>
                    <option value="left">{t("ticker.direction.left")}</option>
                    <option value="right">{t("ticker.direction.right")}</option>
                  </Select>
                </div>
                <div>
                  <Label>{t("ticker.labelEn")}</Label>
                  <Input value={ticker.label.en} onChange={(e) => { setTicker({ ...ticker, label: { ...ticker.label, en: e.target.value } }); setDirty(true); }} />
                </div>
                <div>
                  <Label>{t("ticker.labelKm")}</Label>
                  <Input dir="auto" value={ticker.label.km} onChange={(e) => { setTicker({ ...ticker, label: { ...ticker.label, km: e.target.value } }); setDirty(true); }} />
                </div>
                <div className="flex gap-5 sm:col-span-2">
                  <label className="flex cursor-pointer items-center gap-2 text-[0.8125rem] font-medium">
                    <input type="checkbox" checked={ticker.pauseOnHover} onChange={(e) => { setTicker({ ...ticker, pauseOnHover: e.target.checked }); setDirty(true); }} className="size-4 rounded border-line-strong accent-[var(--accent)]" />
                    {t("ticker.pauseOnHover")}
                  </label>
                  <label className="flex cursor-pointer items-center gap-2 text-[0.8125rem] font-medium">
                    <input type="checkbox" checked={ticker.pauseOnFocus} onChange={(e) => { setTicker({ ...ticker, pauseOnFocus: e.target.checked }); setDirty(true); }} className="size-4 rounded border-line-strong accent-[var(--accent)]" />
                    {t("ticker.pauseOnFocus")}
                  </label>
                </div>
              </CardBody>
            </Card>
            <Card>
              <CardHeader className="flex items-center justify-between">
                <CardTitle>{t("ticker.items")}</CardTitle>
                <Link to="/live-ticker">
                  <Button size="sm" variant="outline"><Newspaper className="size-3.5" /> {t("ticker.openItems")}</Button>
                </Link>
              </CardHeader>
              <CardBody>
                <p className="text-[0.8125rem] text-faint">{t("ticker.itemsHint")}</p>
              </CardBody>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}
