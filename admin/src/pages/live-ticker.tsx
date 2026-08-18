import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowDown, ArrowUp, Pencil, Plus, Trash2 } from "lucide-react";
import { api } from "@/lib/api";
import { useToast } from "@/components/ui/toast";
import { useAdminT } from "@/lib/i18n";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dialog } from "@/components/ui/dialog";
import { Input, Select, Label, Textarea } from "@/components/ui/form";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

interface TickerItem {
  id: string;
  text: { en: string; km: string };
  url: string | null;
  articleSlug?: string;
  priority: number;
  status: string;
  startsAt: string | null;
  endsAt: string | null;
  sortOrder: number;
  createdAt: string;
  article?: { id: string; slug: string; title?: { en?: string; km?: string } } | null;
}

interface Draft {
  text: { en: string; km: string };
  article: string;
  url: string;
  priority: number;
  status: "draft" | "active" | "inactive";
  startsAt: string;
  endsAt: string;
}

const emptyDraft: Draft = { text: { en: "", km: "" }, article: "", url: "", priority: 0, status: "draft", startsAt: "", endsAt: "" };

const STATUS_STYLES: Record<string, string> = {
  active: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300",
  inactive: "bg-ink/5 text-muted",
  draft: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",
};

export function LiveTickerPage() {
  const { t } = useAdminT();
  const { toast } = useToast();
  const qc = useQueryClient();
  const [editing, setEditing] = useState<TickerItem | null>(null);
  const [creating, setCreating] = useState(false);
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: ["live-ticker"],
    queryFn: () => api.get<TickerItem[]>("/admin/live-ticker"),
  });
  const { data: articles } = useQuery({
    queryKey: ["ticker-articles"],
    queryFn: () => api.get<{ items: { id: string; slug: string; title: { en: string; km: string } }[] }>("/admin/articles?pageSize=100&sort=updated"),
    enabled: creating || editing !== null,
  });

  const invalidate = () => qc.invalidateQueries({ queryKey: ["live-ticker"] });

  const save = useMutation({
    mutationFn: (payload: Record<string, unknown>) =>
      editing ? api.patch(`/admin/live-ticker/${editing.id}`, payload) : api.post("/admin/live-ticker", payload),
    onSuccess: () => {
      toast("success", t("tickerPage.saved"));
      setCreating(false);
      setEditing(null);
      invalidate();
    },
    onError: (e) => toast("error", (e as Error).message),
  });

  const remove = useMutation({
    mutationFn: (id: string) => api.delete(`/admin/live-ticker/${id}`),
    onSuccess: () => {
      toast("success", t("tickerPage.deleted"));
      setConfirmDelete(null);
      invalidate();
    },
    onError: (e) => toast("error", (e as Error).message),
  });

  const reorder = useMutation({
    mutationFn: (ids: string[]) => api.post("/admin/live-ticker/reorder", { ids }),
    onSuccess: () => invalidate(),
    onError: (e) => toast("error", (e as Error).message),
  });

  const move = (index: number, dir: -1 | 1) => {
    if (!data) return;
    const next = [...data];
    const target = index + dir;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    reorder.mutate(next.map((i) => i.id));
  };

  const openCreate = () => {
    setDraft(emptyDraft);
    setEditing(null);
    setCreating(true);
  };
  const openEdit = (item: TickerItem) => {
    setDraft({
      text: { en: item.text.en, km: item.text.km },
      article: item.article?.id ?? "",
      url: item.url && !item.articleSlug ? item.url : "",
      priority: item.priority,
      status: (item.status as Draft["status"]) ?? "draft",
      startsAt: item.startsAt ? item.startsAt.slice(0, 16) : "",
      endsAt: item.endsAt ? item.endsAt.slice(0, 16) : "",
    });
    setEditing(item);
    setCreating(true);
  };

  const submit = () => {
    const payload: Record<string, unknown> = {
      text: { en: draft.text.en, km: draft.text.km },
      priority: draft.priority,
      status: draft.status,
      article: draft.article || null,
      url: draft.url || null,
      startsAt: draft.startsAt ? new Date(draft.startsAt).toISOString() : null,
      endsAt: draft.endsAt ? new Date(draft.endsAt).toISOString() : null,
    };
    save.mutate(payload);
  };

  const canSave = draft.text.en.trim().length > 0 || draft.text.km.trim().length > 0;

  return (
    <div>
      <PageHeader
        title={t("tickerPage.title")}
        description={t("tickerPage.description")}
        actions={<Button onClick={openCreate}><Plus className="size-4" /> {t("tickerPage.new")}</Button>}
      />

      <div className="p-6">
        {isLoading ? (
          <div className="space-y-2"><Skeleton className="h-12 w-full" /><Skeleton className="h-12 w-full" /></div>
        ) : !data || data.length === 0 ? (
          <div className="rounded-lg border border-dashed border-line-strong p-10 text-center">
            <p className="text-[0.875rem] text-faint">{t("tickerPage.empty")}</p>
          </div>
        ) : (
          <Card>
            <ul className="divide-y divide-line">
              {data.map((item, index) => (
                <li key={item.id} className="flex items-center gap-3 px-4 py-3">
                  <div className="flex flex-col">
                    <button type="button" onClick={() => move(index, -1)} aria-label={t("tickerPage.moveUp")} className="rounded p-0.5 text-faint hover:text-ink disabled:opacity-30" disabled={index === 0}>
                      <ArrowUp className="size-3.5" />
                    </button>
                    <button type="button" onClick={() => move(index, 1)} aria-label={t("tickerPage.moveDown")} className="rounded p-0.5 text-faint hover:text-ink disabled:opacity-30" disabled={index === data.length - 1}>
                      <ArrowDown className="size-3.5" />
                    </button>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[0.875rem] font-semibold text-ink">{item.text.en || item.text.km}</p>
                    <p className="truncate text-[0.75rem] text-muted" dir="auto">{item.text.km || item.text.en}</p>
                    <p className="mt-0.5 text-[0.6875rem] text-faint">
                      {item.articleSlug ? `/article/${item.articleSlug}` : item.url ? item.url : t("tickerPage.noArticle")}
                    </p>
                  </div>
                  <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-[0.6875rem] font-bold", STATUS_STYLES[item.status] ?? STATUS_STYLES.draft)}>
                    {item.status === "active" ? t("tickerPage.active") : item.status === "inactive" ? t("tickerPage.inactive") : t("tickerPage.draft")}
                  </span>
                  <div className="flex shrink-0 gap-1">
                    <Button size="sm" variant="ghost" onClick={() => openEdit(item)} aria-label={t("tickerPage.edit")}>
                      <Pencil className="size-3.5" />
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => setConfirmDelete(item.id)} aria-label={t("tickerPage.delete")} className="text-red-600 hover:text-red-700 dark:text-red-400">
                      <Trash2 className="size-3.5" />
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          </Card>
        )}
      </div>

      <Dialog
        open={creating}
        onClose={() => { setCreating(false); setEditing(null); }}
        title={editing ? t("tickerPage.edit") : t("tickerPage.new")}
        footer={
          <>
            <Button variant="ghost" onClick={() => { setCreating(false); setEditing(null); }}>{t("common.cancel")}</Button>
            <Button onClick={submit} disabled={save.isPending || !canSave}>
              {save.isPending ? t("tickerPage.saving") : t("tickerPage.save")}
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <div>
            <Label>{t("tickerPage.textEn")}</Label>
            <Textarea rows={2} value={draft.text.en} onChange={(e) => setDraft({ ...draft, text: { ...draft.text, en: e.target.value } })} placeholder="Cambodia announces…" />
          </div>
          <div>
            <Label>{t("tickerPage.textKm")}</Label>
            <Textarea rows={2} dir="auto" value={draft.text.km} onChange={(e) => setDraft({ ...draft, text: { ...draft.text, km: e.target.value } })} placeholder="កម្ពុជាប្រកាស…" />
          </div>
          <div>
            <Label>{t("tickerPage.linkArticle")}</Label>
            <Select value={draft.article} onChange={(e) => setDraft({ ...draft, article: e.target.value, url: "" })}>
              <option value="">{t("tickerPage.noArticle")}</option>
              {(articles?.items ?? []).map((a) => (
                <option key={a.id} value={a.id}>{a.title.en || a.title.km}</option>
              ))}
            </Select>
          </div>
          <div>
            <Label>{t("tickerPage.customUrl")}</Label>
            <Input value={draft.url} onChange={(e) => setDraft({ ...draft, url: e.target.value, article: "" })} placeholder="https://…" disabled={Boolean(draft.article)} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>{t("tickerPage.priority")}</Label>
              <Input type="number" value={draft.priority} onChange={(e) => setDraft({ ...draft, priority: Number(e.target.value) || 0 })} />
            </div>
            <div>
              <Label>{t("tickerPage.status")}</Label>
              <Select value={draft.status} onChange={(e) => setDraft({ ...draft, status: e.target.value as Draft["status"] })}>
                <option value="draft">{t("tickerPage.draft")}</option>
                <option value="active">{t("tickerPage.active")}</option>
                <option value="inactive">{t("tickerPage.inactive")}</option>
              </Select>
            </div>
            <div>
              <Label>{t("tickerPage.startsAt")}</Label>
              <Input type="datetime-local" value={draft.startsAt} onChange={(e) => setDraft({ ...draft, startsAt: e.target.value })} />
            </div>
            <div>
              <Label>{t("tickerPage.endsAt")}</Label>
              <Input type="datetime-local" value={draft.endsAt} onChange={(e) => setDraft({ ...draft, endsAt: e.target.value })} />
            </div>
          </div>
        </div>
      </Dialog>

      <Dialog
        open={confirmDelete !== null}
        onClose={() => setConfirmDelete(null)}
        title={t("common.delete")}
        footer={
          <>
            <Button variant="ghost" onClick={() => setConfirmDelete(null)}>{t("common.cancel")}</Button>
            <Button variant="danger" onClick={() => confirmDelete && remove.mutate(confirmDelete)} disabled={remove.isPending}>
              {t("common.delete")}
            </Button>
          </>
        }
      >
        <p className="text-[0.875rem] text-ink-soft">{t("tickerPage.confirmDelete")}</p>
      </Dialog>
    </div>
  );
}
