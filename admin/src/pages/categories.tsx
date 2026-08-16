import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { FolderTree, Plus, Pencil, Trash2, ChevronRight } from "lucide-react";
import { api } from "@/lib/api";
import { useToast } from "@/components/ui/toast";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input, Select, Label, Field } from "@/components/ui/form";
import { Dialog } from "@/components/ui/dialog";
import { ConfirmDialog } from "@/components/ui/confirm";
import { EmptyState } from "@/components/ui/empty";
import type { Category } from "@/lib/types";

const LAYOUTS = ["lead-list", "headline-grid", "grid-3", "rail", "split", "main-list", "compact-grid"];

const blank = {
  name: { en: "", km: "" },
  slug: "",
  description: { en: "", km: "" },
  parent: "",
  order: 0,
  layout: "lead-list",
  status: "active",
};

export function CategoriesPage() {
  const [editing, setEditing] = useState<{ id?: string; values: typeof blank } | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const qc = useQueryClient();
  const { toast } = useToast();

  const { data, isLoading } = useQuery({ queryKey: ["categories"], queryFn: () => api.get<Category[]>("/admin/categories") });

  const invalidate = () => qc.invalidateQueries({ queryKey: ["categories"] });

  const save = useMutation({
    mutationFn: (v: { id?: string; values: typeof blank }) =>
      v.id ? api.patch(`/admin/categories/${v.id}`, v.values) : api.post("/admin/categories", v.values),
    onSuccess: () => { toast("success", "Category saved"); invalidate(); setEditing(null); },
    onError: (e) => toast("error", (e as Error).message),
  });

  const remove = useMutation({
    mutationFn: (id: string) => api.delete(`/admin/categories/${id}`),
    onSuccess: () => { toast("success", "Category deleted"); invalidate(); },
    onError: (e) => toast("error", (e as Error).message),
  });

  const tops = (data ?? []).filter((c) => !c.parent);
  const childrenOf = (slug: string) => (data ?? []).filter((c) => c.parent === slug);

  return (
    <div>
      <PageHeader
        title="Categories"
        description={`${data?.length ?? 0} categories`}
        actions={<Button onClick={() => setEditing({ values: { ...blank } })}><Plus className="size-4" /> New category</Button>}
      />

      <div className="p-6">
        {isLoading ? (
          <p className="text-[0.875rem] text-faint">Loading…</p>
        ) : !data || data.length === 0 ? (
          <EmptyState icon={<FolderTree className="size-8" />} title="No categories yet" description="Create your first category to start organizing articles." />
        ) : (
          <div className="space-y-1">
            {tops.map((c) => (
              <div key={c.slug}>
                <div className="flex items-center gap-3 rounded-md border border-line bg-surface px-3 py-2.5">
                  <FolderTree className="size-4 text-accent" />
                  <div className="min-w-0 flex-1">
                    <p className="text-[0.875rem] font-semibold">{c.name.en} <span className="font-normal text-faint">· {c.name.km}</span></p>
                    <p className="text-[0.6875rem] text-faint">/{c.slug} · {c.layout}</p>
                  </div>
                  <Badge value={c.status ?? "active"} />
                  <Button size="sm" variant="ghost" onClick={() => setEditing({ id: c.id, values: { ...blank, name: c.name, slug: c.slug, description: c.description, parent: c.parent ?? "", order: c.order ?? 0, layout: c.layout ?? "lead-list", status: c.status ?? "active" } })}>
                    <Pencil className="size-3.5" />
                  </Button>
                  <Button size="sm" variant="ghost" className="text-red-600" onClick={() => setDeleteId(c.id ?? null)}>
                    <Trash2 className="size-3.5" />
                  </Button>
                </div>
                {childrenOf(c.slug).map((sub) => (
                  <div key={sub.slug} className="ml-8 mt-1 flex items-center gap-3 rounded-md border border-line/70 bg-surface/60 px-3 py-2">
                    <ChevronRight className="size-3.5 text-faint" />
                    <div className="min-w-0 flex-1">
                      <p className="text-[0.8125rem] font-semibold">{sub.name.en} <span className="font-normal text-faint">· {sub.name.km}</span></p>
                      <p className="text-[0.6875rem] text-faint">/{sub.slug}</p>
                    </div>
                    <Button size="sm" variant="ghost" onClick={() => setEditing({ id: sub.id, values: { ...blank, name: sub.name, slug: sub.slug, description: sub.description, parent: sub.parent ?? "", order: sub.order ?? 0, layout: sub.layout ?? "lead-list", status: sub.status ?? "active" } })}>
                      <Pencil className="size-3.5" />
                    </Button>
                    <Button size="sm" variant="ghost" className="text-red-600" onClick={() => setDeleteId(sub.id ?? null)}>
                      <Trash2 className="size-3.5" />
                    </Button>
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}
      </div>

      <Dialog
        open={!!editing}
        onClose={() => setEditing(null)}
        title={editing?.id ? "Edit category" : "New category"}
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
              <Input value={editing.values.name.en} onChange={(e) => setEditing({ ...editing, values: { ...editing.values, name: { ...editing.values.name, en: e.target.value } } })} />
            </Field>
            <Field label="Name (Khmer)">
              <Input value={editing.values.name.km} dir="auto" onChange={(e) => setEditing({ ...editing, values: { ...editing.values, name: { ...editing.values.name, km: e.target.value } } })} />
            </Field>
            <Field label="Slug" hint="Leave blank to auto-generate">
              <Input value={editing.values.slug} onChange={(e) => setEditing({ ...editing, values: { ...editing.values, slug: e.target.value } })} placeholder="auto-generated" />
            </Field>
            <Field label="Description (English)">
              <Input value={editing.values.description.en} onChange={(e) => setEditing({ ...editing, values: { ...editing.values, description: { ...editing.values.description, en: e.target.value } } })} />
            </Field>
            <Field label="Description (Khmer)">
              <Input value={editing.values.description.km} dir="auto" onChange={(e) => setEditing({ ...editing, values: { ...editing.values, description: { ...editing.values.description, km: e.target.value } } })} />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Parent">
                <Select value={editing.values.parent} onChange={(e) => setEditing({ ...editing, values: { ...editing.values, parent: e.target.value } })}>
                  <option value="">Top-level</option>
                  {tops.filter((c) => c.slug !== editing.values.slug).map((c) => <option key={c.slug} value={c.slug}>{c.name.en}</option>)}
                </Select>
              </Field>
              <Field label="Layout">
                <Select value={editing.values.layout} onChange={(e) => setEditing({ ...editing, values: { ...editing.values, layout: e.target.value } })}>
                  {LAYOUTS.map((l) => <option key={l} value={l}>{l}</option>)}
                </Select>
              </Field>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Sort order">
                <Input type="number" value={editing.values.order} onChange={(e) => setEditing({ ...editing, values: { ...editing.values, order: Number(e.target.value) } })} />
              </Field>
              <Field label="Status">
                <Select value={editing.values.status} onChange={(e) => setEditing({ ...editing, values: { ...editing.values, status: e.target.value } })}>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </Select>
              </Field>
            </div>
          </div>
        )}
      </Dialog>

      <ConfirmDialog
        open={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={() => deleteId && remove.mutate(deleteId)}
        title="Delete category?"
        message="Articles in this category will keep their category reference but the category page will disappear. Subcategories must be deleted first."
      />
    </div>
  );
}
