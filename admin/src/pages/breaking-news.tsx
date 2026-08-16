import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Zap, Plus, Pencil, Trash2, Play, Pause } from "lucide-react";
import { api } from "@/lib/api";
import { useToast } from "@/components/ui/toast";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input, Field } from "@/components/ui/form";
import { Dialog } from "@/components/ui/dialog";
import { ConfirmDialog } from "@/components/ui/confirm";
import { EmptyState } from "@/components/ui/empty";
import type { BreakingItem } from "@/lib/types";

const blank = {
  headline: { en: "", km: "" },
  priority: 1,
  startsAt: "",
  endsAt: "",
};

export function BreakingNewsPage() {
  const [editing, setEditing] = useState<{ id?: string; values: typeof blank } | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const qc = useQueryClient();
  const { toast } = useToast();

  const { data } = useQuery({ queryKey: ["breaking-news"], queryFn: () => api.get<BreakingItem[]>("/admin/breaking-news") });

  const invalidate = () => qc.invalidateQueries({ queryKey: ["breaking-news"] });

  const save = useMutation({
    mutationFn: (v: { id?: string; values: typeof blank }) => {
      const body = {
        ...v.values,
        startsAt: v.values.startsAt ? new Date(v.values.startsAt).toISOString() : undefined,
        endsAt: v.values.endsAt ? new Date(v.values.endsAt).toISOString() : undefined,
      };
      return v.id ? api.patch(`/admin/breaking-news/${v.id}`, body) : api.post("/admin/breaking-news", body);
    },
    onSuccess: () => { toast("success", "Breaking news saved"); invalidate(); setEditing(null); },
    onError: (e) => toast("error", (e as Error).message),
  });

  const setStatus = useMutation({
    mutationFn: ({ id, status }: { id: string; status: "active" | "inactive" }) =>
      api.post(`/admin/breaking-news/${id}/${status === "active" ? "activate" : "deactivate"}`),
    onSuccess: () => { toast("success", "Updated"); invalidate(); },
    onError: (e) => toast("error", (e as Error).message),
  });

  const remove = useMutation({
    mutationFn: (id: string) => api.delete(`/admin/breaking-news/${id}`),
    onSuccess: () => { toast("success", "Deleted"); invalidate(); },
    onError: (e) => toast("error", (e as Error).message),
  });

  const items = data ?? [];

  return (
    <div>
      <PageHeader
        title="Breaking news"
        description="Urgent alerts shown at the top of the public site"
        actions={<Button onClick={() => setEditing({ values: { ...blank } })}><Plus className="size-4" /> New alert</Button>}
      />

      <div className="p-6">
        {items.length === 0 ? (
          <EmptyState icon={<Zap className="size-8" />} title="No breaking news" description="Create an alert to push urgent headlines to the top of the site." />
        ) : (
          <div className="space-y-2">
            {items.map((b) => (
              <div key={b.id} className="flex items-center gap-3 rounded-md border border-line bg-surface px-4 py-3">
                <Zap className={`size-4 ${b.status === "active" ? "text-red-600" : "text-faint"}`} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[0.875rem] font-semibold">{b.headline.en}</p>
                  <p className="truncate text-[0.75rem] text-faint">{b.headline.km}{b.article?.slug ? ` · → /${b.article.slug}` : ""}</p>
                </div>
                <Badge value={b.status} />
                <Button size="sm" variant={b.status === "active" ? "subtle" : "outline"} onClick={() => setStatus.mutate({ id: b.id, status: b.status === "active" ? "inactive" : "active" })}>
                  {b.status === "active" ? <><Pause className="size-3.5" /> Deactivate</> : <><Play className="size-3.5" /> Activate</>}
                </Button>
                <Button size="sm" variant="ghost" onClick={() => setEditing({ id: b.id, values: { headline: b.headline, priority: b.priority ?? 1, startsAt: b.startsAt ?? "", endsAt: b.endsAt ?? "" } })}>
                  <Pencil className="size-3.5" />
                </Button>
                <Button size="sm" variant="ghost" className="text-red-600" onClick={() => setDeleteId(b.id)}>
                  <Trash2 className="size-3.5" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </div>

      <Dialog
        open={!!editing}
        onClose={() => setEditing(null)}
        title={editing?.id ? "Edit alert" : "New breaking alert"}
        footer={
          <>
            <Button variant="outline" onClick={() => setEditing(null)}>Cancel</Button>
            <Button onClick={() => editing && save.mutate(editing)}>Save as draft</Button>
          </>
        }
      >
        {editing && (
          <div className="space-y-3">
            <Field label="Headline (English)">
              <Input value={editing.values.headline.en} onChange={(e) => setEditing({ ...editing, values: { ...editing.values, headline: { ...editing.values.headline, en: e.target.value } } })} />
            </Field>
            <Field label="Headline (Khmer)">
              <Input value={editing.values.headline.km} dir="auto" onChange={(e) => setEditing({ ...editing, values: { ...editing.values, headline: { ...editing.values.headline, km: e.target.value } } })} />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Priority">
                <Input type="number" value={editing.values.priority} onChange={(e) => setEditing({ ...editing, values: { ...editing.values, priority: Number(e.target.value) } })} />
              </Field>
              <Field label="Start time" hint="Leave blank for immediate">
                <input type="datetime-local" value={editing.values.startsAt} onChange={(e) => setEditing({ ...editing, values: { ...editing.values, startsAt: e.target.value } })} className="h-9 w-full rounded-md border border-line-strong bg-surface px-3 text-[0.875rem]" />
              </Field>
            </div>
            <Field label="End time" hint="Leave blank to stay until deactivated">
              <input type="datetime-local" value={editing.values.endsAt} onChange={(e) => setEditing({ ...editing, values: { ...editing.values, endsAt: e.target.value } })} className="h-9 w-full rounded-md border border-line-strong bg-surface px-3 text-[0.875rem]" />
            </Field>
            <p className="rounded bg-amber-600/10 px-2.5 py-2 text-[0.75rem] font-medium text-amber-700 dark:text-amber-400">
              After saving, use Activate to push this alert live immediately.
            </p>
          </div>
        )}
      </Dialog>

      <ConfirmDialog
        open={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={() => deleteId && remove.mutate(deleteId)}
        title="Delete alert?"
        message="The breaking news alert will be removed."
      />
    </div>
  );
}
