import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Users as UsersIcon, Plus, Pencil, Trash2 } from "lucide-react";
import { api } from "@/lib/api";
import { useToast } from "@/components/ui/toast";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input, Select, Textarea, Field } from "@/components/ui/form";
import { Dialog } from "@/components/ui/dialog";
import { ConfirmDialog } from "@/components/ui/confirm";
import { EmptyState } from "@/components/ui/empty";
import type { Author } from "@/lib/types";

const blank = {
  name: "",
  nameKhmer: "",
  role: { en: "", km: "" },
  bio: { en: "", km: "" },
  avatarSeed: "",
  email: "",
  social: { facebook: "", telegram: "", x: "" },
  status: "active",
};

export function AuthorsPage() {
  const [editing, setEditing] = useState<{ id?: string; values: typeof blank } | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const qc = useQueryClient();
  const { toast } = useToast();

  const { data } = useQuery({ queryKey: ["authors"], queryFn: () => api.get<Author[]>("/admin/authors") });

  const invalidate = () => qc.invalidateQueries({ queryKey: ["authors"] });

  const save = useMutation({
    mutationFn: (v: { id?: string; values: typeof blank }) =>
      v.id ? api.patch(`/admin/authors/${v.id}`, v.values) : api.post("/admin/authors", v.values),
    onSuccess: () => { toast("success", "Author saved"); invalidate(); setEditing(null); },
    onError: (e) => toast("error", (e as Error).message),
  });

  const remove = useMutation({
    mutationFn: (id: string) => api.delete(`/admin/authors/${id}`),
    onSuccess: () => { toast("success", "Author deleted"); invalidate(); },
    onError: (e) => toast("error", (e as Error).message),
  });

  const authors = data ?? [];

  return (
    <div>
      <PageHeader
        title="Authors"
        description={`${authors.length} authors`}
        actions={<Button onClick={() => setEditing({ values: { ...blank } })}><Plus className="size-4" /> New author</Button>}
      />

      <div className="p-6">
        {authors.length === 0 ? (
          <EmptyState icon={<UsersIcon className="size-8" />} title="No authors yet" description="Add the journalists behind your stories." />
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {authors.map((a) => (
              <div key={a.slug} className="flex items-center gap-3 rounded-lg border border-line bg-surface p-3">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-accent-soft text-base font-bold text-accent">
                  {a.avatarSeed ? (
                    <img src={a.avatarSeed} alt="" className="size-full rounded-full object-cover" />
                  ) : (
                    a.name.split(" ").map((p) => p[0]).slice(0, 2).join("")
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[0.875rem] font-semibold">{a.name}</p>
                  <p className="truncate text-[0.75rem] text-faint">{a.nameKhmer || a.role.en} · {a.articleCount ?? 0} articles</p>
                </div>
                <Badge value={a.status ?? "active"} />
                <Button size="sm" variant="ghost" onClick={() => setEditing({ id: a.id, values: { name: a.name, nameKhmer: a.nameKhmer, role: a.role, bio: a.bio, avatarSeed: a.avatarSeed ?? "", email: "", social: { facebook: a.social?.facebook ?? "", telegram: a.social?.telegram ?? "", x: a.social?.x ?? "" }, status: a.status ?? "active" } })}>
                  <Pencil className="size-3.5" />
                </Button>
                <Button size="sm" variant="ghost" className="text-red-600" onClick={() => setDeleteId(a.id ?? null)}>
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
        title={editing?.id ? "Edit author" : "New author"}
        wide
        footer={
          <>
            <Button variant="outline" onClick={() => setEditing(null)}>Cancel</Button>
            <Button onClick={() => editing && save.mutate(editing)}>Save</Button>
          </>
        }
      >
        {editing && (
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Name (English)">
              <Input value={editing.values.name} onChange={(e) => setEditing({ ...editing, values: { ...editing.values, name: e.target.value } })} />
            </Field>
            <Field label="Name (Khmer)">
              <Input value={editing.values.nameKhmer} dir="auto" onChange={(e) => setEditing({ ...editing, values: { ...editing.values, nameKhmer: e.target.value } })} />
            </Field>
            <Field label="Role (English)">
              <Input value={editing.values.role.en} onChange={(e) => setEditing({ ...editing, values: { ...editing.values, role: { ...editing.values.role, en: e.target.value } } })} />
            </Field>
            <Field label="Role (Khmer)">
              <Input value={editing.values.role.km} dir="auto" onChange={(e) => setEditing({ ...editing, values: { ...editing.values, role: { ...editing.values.role, km: e.target.value } } })} />
            </Field>
            <Field label="Avatar image URL" className="sm:col-span-2">
              <Input value={editing.values.avatarSeed} onChange={(e) => setEditing({ ...editing, values: { ...editing.values, avatarSeed: e.target.value } })} placeholder="https://…" />
            </Field>
            <Field label="Bio (English)" className="sm:col-span-2">
              <Textarea rows={3} value={editing.values.bio.en} onChange={(e) => setEditing({ ...editing, values: { ...editing.values, bio: { ...editing.values.bio, en: e.target.value } } })} />
            </Field>
            <Field label="Bio (Khmer)" className="sm:col-span-2">
              <Textarea rows={3} value={editing.values.bio.km} dir="auto" onChange={(e) => setEditing({ ...editing, values: { ...editing.values, bio: { ...editing.values.bio, km: e.target.value } } })} />
            </Field>
            <Field label="Email">
              <Input type="email" value={editing.values.email} onChange={(e) => setEditing({ ...editing, values: { ...editing.values, email: e.target.value } })} />
            </Field>
            <Field label="Status">
              <Select value={editing.values.status} onChange={(e) => setEditing({ ...editing, values: { ...editing.values, status: e.target.value } })}>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </Select>
            </Field>
            <Field label="Facebook">
              <Input value={editing.values.social.facebook} onChange={(e) => setEditing({ ...editing, values: { ...editing.values, social: { ...editing.values.social, facebook: e.target.value } } })} />
            </Field>
            <Field label="Telegram">
              <Input value={editing.values.social.telegram} onChange={(e) => setEditing({ ...editing, values: { ...editing.values, social: { ...editing.values.social, telegram: e.target.value } } })} />
            </Field>
          </div>
        )}
      </Dialog>

      <ConfirmDialog
        open={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={() => deleteId && remove.mutate(deleteId)}
        title="Delete author?"
        message="Articles keep their author reference but the author profile page will disappear."
      />
    </div>
  );
}
