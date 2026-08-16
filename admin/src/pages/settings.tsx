import { useEffect, useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Save, Settings as SettingsIcon } from "lucide-react";
import { api } from "@/lib/api";
import { useToast } from "@/components/ui/toast";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardBody, CardHeader, CardTitle } from "@/components/ui/card";
import { Input, Select, Label } from "@/components/ui/form";
import { Skeleton } from "@/components/ui/skeleton";

interface SettingRow { key: string; value: unknown; group: string }

const GROUP_LABELS: Record<string, string> = {
  general: "General",
  brand: "Brand",
  seo: "SEO",
  social: "Social",
  contact: "Contact",
  newsletter: "Newsletter",
  features: "Features",
  localization: "Localization",
  ads: "Advertising",
};

type Editable = string | boolean | { en: string; km: string };

export function SettingsPage() {
  const { data, isLoading } = useQuery({ queryKey: ["settings"], queryFn: () => api.get<SettingRow[]>("/admin/settings") });
  const [values, setValues] = useState<Record<string, Editable>>({});
  const [loaded, setLoaded] = useState(false);
  const qc = useQueryClient();
  const { toast } = useToast();

  useEffect(() => {
    if (data && !loaded) {
      const v: Record<string, Editable> = {};
      for (const row of data) {
        if (typeof row.value === "string" || typeof row.value === "boolean") v[row.key] = row.value;
        else if (row.value && typeof row.value === "object" && "en" in (row.value as object)) {
          const l = row.value as { en?: string; km?: string };
          v[row.key] = { en: l.en ?? "", km: l.km ?? "" };
        }
      }
      setValues(v);
      setLoaded(true);
    }
  }, [data, loaded]);

  const groups = useMemo(() => {
    const g: Record<string, string[]> = {};
    for (const row of data ?? []) {
      if (!g[row.group]) g[row.group] = [];
      g[row.group].push(row.key);
    }
    return g;
  }, [data]);

  const save = useMutation({
    mutationFn: () => api.put("/admin/settings", values),
    onSuccess: () => { toast("success", "Settings saved"); qc.invalidateQueries({ queryKey: ["settings"] }); },
    onError: (e) => toast("error", (e as Error).message),
  });

  const set = (key: string, v: Editable) => setValues((s) => ({ ...s, [key]: v }));

  if (isLoading) {
    return <div className="space-y-4 p-6"><Skeleton className="h-40 w-full" /><Skeleton className="h-40 w-full" /></div>;
  }

  return (
    <div>
      <PageHeader
        title="Settings"
        description="Site-wide configuration"
        actions={<Button onClick={() => save.mutate()} disabled={save.isPending}><Save className="size-4" /> {save.isPending ? "Saving…" : "Save all"}</Button>}
      />

      <div className="space-y-4 p-6">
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
                      <Select value={v ? "true" : "false"} onChange={(e) => set(key, e.target.value === "true")}>
                        <option value="true">Enabled</option>
                        <option value="false">Disabled</option>
                      </Select>
                    ) : typeof v === "object" ? (
                      <div className="space-y-1.5">
                        <Input value={v.en} onChange={(e) => set(key, { en: e.target.value, km: v.km })} placeholder="English…" />
                        <Input value={v.km} dir="auto" onChange={(e) => set(key, { en: v.en, km: e.target.value })} placeholder="ខ្មែរ…" />
                      </div>
                    ) : (
                      <Input value={v ?? ""} onChange={(e) => set(key, e.target.value)} />
                    )}
                  </div>
                );
              })}
            </CardBody>
          </Card>
        ))}
        {(!data || data.length === 0) && (
          <div className="rounded-lg border border-line bg-surface p-10 text-center">
            <SettingsIcon className="mx-auto mb-2 size-8 text-faint" />
            <p className="text-[0.875rem] text-faint">Settings will appear here once the backend seeds defaults.</p>
          </div>
        )}
      </div>
    </div>
  );
}
