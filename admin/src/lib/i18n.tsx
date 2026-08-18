import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { api } from "./api";
import { useAuth } from "./auth";
import { translations, type AdminLang, type AdminTKey } from "./translations";

interface AdminI18nState {
  lang: AdminLang;
  setLang: (lang: AdminLang) => Promise<void>;
  t: (key: AdminTKey) => string;
}

const I18nContext = createContext<AdminI18nState>({
  lang: "en",
  setLang: async () => undefined,
  t: (key) => translations.en[key],
});

/**
 * Admin dashboard language. The preference is stored on the signed-in user
 * (`user.preferences.language`) so it survives logins and is independent of
 * the public site's language settings.
 */
export function AdminI18nProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [lang, setLangState] = useState<AdminLang>(() => (user?.preferences?.language === "km" ? "km" : "en"));

  // Keep in sync when the signed-in user (re)loads.
  useEffect(() => {
    if (user?.preferences?.language === "km" || user?.preferences?.language === "en") {
      setLangState(user.preferences.language);
    }
  }, [user]);

  const setLang = useCallback(async (next: AdminLang) => {
    setLangState(next);
    try {
      await api.patch("/auth/me/preferences", { language: next });
    } catch {
      /* preference is best-effort; the local choice still applies */
    }
  }, []);

  const t = useCallback((key: AdminTKey) => translations[lang][key], [lang]);

  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useAdminT() {
  return useContext(I18nContext);
}
