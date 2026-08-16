import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Tags as TagsIcon, Plus, Pencil, Trash2, Merge } from "lucide-react";
import { api } from "@/lib/api";
import { useToast } from "@/components/ui/toast";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { Input, Field } from "@/components/ui/form";
import { Dialog } from "@/components/ui/dialog";
import { ConfirmDialog } from "@/components/ui/confirm";
import { EmptyState } from "@/components/ui/empty";
import type { Tag } from "@/lib/types";

export function TagsPage() {
  const [editing, setEditing] = useState<{ id?: string; name: { en: string; km: string }; slug: string } | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [mergeOpen, setMergeOpen] = useState(false);
  const [mergeSource, setMergeSource] = useState("");
  const [mergeTarget, setMergeTarget] = useState("");
  const qc = useQueryClient();
  const { toast } = useToast();

  const { data } = useQuery({ queryKey: ["tags"], queryFn: () => api.get<Tag[]>("/admin/tags") });

  const invalidate = () => qc.invalidateQueries({ queryKey: ["tags"] });

  const save = useMutation({
    mutationFn: (v: { id?: string; name: { en: string; km: string }; slug: string }) =>
      v.id ? api.patch(`/admin/tags/${v.id}`, { name: v.name, slug: v.slug || undefined }) : api.post("/admin/tags", { name: v.name, slug: v.slug || undefined }),
    onSuccess: () => { toast("success", "Tag saved"); invalidate(); setEditing(null); },
    onError: (e) => toast("error", (e as Error).message),
  });

  const remove = useMutation({
    mutationFn: (id: string) => api.delete(`/admin/tags/${id}`),
    onSuccess: () => { toast("success", "Tag deleted"); invalidate(); },
    onError: (e) => toast("error", (e as Error).message),
  });

  const merge = useMutation({
    mutationFn: () => api.post("/admin/tags/merge", { sourceId: mergeSource, targetId: mergeTarget }),
    onSuccess: () => { toast("success", "Tags merged"); invalidate(); setMergeOpen(false); setMergeSource(""); setMergeTarget(""); },
    onError: (e) => toast("error", (e as Error).message),
  });

  const tags = (data ?? []).slice().sort((a, b) => (b.usageCount ?? 0) - (a.usageCount ?? 0));

  return (
    <div>
      <PageHeader
        title="Tags"
        description={`${data?.length ?? 0} tags`}
        actions={
          <>
            <Button variant="outline" onClick={() => setMergeOpen(true)} disabled={(data?.length ?? 0) < 2}><Merge className="size-4" /> Merge</Button>
            <Button onClick={() => setEditing({ name: { en: "", km: "" }, slug: "" })}><Plus className="size-4" /> New tag</Button>
          </>
        }
      />

      <div className="p-6">
        {!data || data.length === 0 ? (
          <EmptyState icon={<TagsIcon className="size-8" />} title="No tags yet" description="Tags help readers discover related stories." />
        ) : (
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {tags.map((t) => (
              <div key={t.slug} className="flex items-center gap-3 rounded-md border border-line bg-surface px-3 py-2.5">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[0.875rem] font-semibold">{t.name.en} <span className="font-normal text-faint">· {t.name.km}</span></p>
                  <p className="text-[0.6875rem] text-faint">/{t.slug} · {t.usageCount ?? 0} uses</p>
                </div>
                <Button size="sm" variant="ghost" onClick={() => setEditing({ id: t.id, name: t.name, slug: t.slug })}><Pencil className="size-3.5" /></Button>
                <Button size="sm" variant="ghost" className="text-red-600" onClick={() => setDeleteId(t.id ?? null)}><Trash2 className="size-3.5" /></Button>
              </div>
            ))}
          </div>
        )}
      </div>

      <Dialog
        open={!!editing}
        onClose={() => setEditing(null)}
        title={editing?.id ? "Edit tag" : "New tag"}
        footer={
          <>
            <Button variant="outline" onClick={() => setEditing(null)}>Cancel</Button>
            <Button onClick={() => editing && save.mutate(editing)}>Save</Button>
          </>
        }
      >
        {editing && (
          <div className="space-y-3">
            <Field label="Name (English)">
              <Input value={editing.name.en} onChange={(e) => setEditing({ ...editing, name: { ...editing.name, en: e.target.value } })} />
            </Field>
            <Field label="Name (Khmer)">
              <Input value={editing.name.km} dir="auto" onChange={(e) => setEditing({ ...editing, name: { ...editing.name, km: e.target.value } })} />
            </Field>
            <Field label="Slug" hint="Leave blank to auto-generate">
              <Input value={editing.slug} onChange={(e) => setEditing({ ...editing, slug: e.target.value })} placeholder="auto-generated" />
            </Field>
          </div>
        )}
      </Dialog>

      <Dialog
        open={mergeOpen}
        onClose={() => setMergeOpen(false)}
        title="Merge tags"
        footer={
          <>
            <Button variant="outline" onClick={() => setMergeOpen(false)}>Cancel</Button>
            <Button disabled={!mergeSource || !mergeTarget || mergeSource === mergeTarget} onClick={() => merge.mutate()}>Merge</Button>
          </>
        }
      >
        <p className="mb-3 text-[0.8125rem] text-muted">All articles using the source tag will be reassigned to the target tag.</p>
        <div className="space-y-3">
          <Field label="Source tag">
            <select value={mergeSource} onChange={(e) => setMergeSource(e.target.value)} className="h-9 w-full rounded-md border border-line-strong bg-surface px-2.5 text-[0.875rem]">
              <option value="">Select…</option>
              {tags.map((t) => <option key={t.slug} value={t.id ?? t.slug}>{t.name.en}</option>)}
            </select>
          </Field>
          <Field label="Target tag">
            <select value={mergeTarget} onChange={(e) => setMergeTarget(e.target.value)} className="h-9 w-full rounded-md border border-line-strong bg-surface px-2.5 text-[0.875rem]">
              <option value="">Select…</option>
              {tags.map((t) => <option key={t.slug} value={t.id ?? t.slug}>{t.name.en}</option>)}
            </select>
          </Field>
        </div>
      </Dialog>

      <ConfirmDialog
        open={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={() => deleteId && remove.mutate(deleteId)}
        title="Delete tag?"
        message="The tag will be removed from the site. Articles keep their content but lose this tag."
      />
    </div>
  );
}
