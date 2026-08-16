import { useMemo, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Link, useSearchParams } from "react-router-dom";
import { FileText, Plus, Copy, Archive, Trash2, Send, Check, X, CalendarClock } from "lucide-react";
import { api, qs } from "@/lib/api";
import { useToast } from "@/components/ui/toast";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, Input } from "@/components/ui/form";
import { Table, THead, TBody, TR, TH, TD } from "@/components/ui/table";
import { ConfirmDialog } from "@/components/ui/confirm";
import { EmptyState } from "@/components/ui/empty";
import { Skeleton } from "@/components/ui/skeleton";
import type { Article, Category } from "@/lib/types";

const STATUSES = ["", "draft", "in_review", "approved", "scheduled", "published", "rejected", "archived"];

export function ArticlesPage() {
  const [params, setParams] = useSearchParams();
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [scheduleFor, setScheduleFor] = useState<string | null>(null);
  const [scheduleAt, setScheduleAt] = useState("");
  const qc = useQueryClient();
  const { toast } = useToast();

  const page = Number(params.get("page") ?? 1);
  const status = params.get("status") ?? "";
  const category = params.get("category") ?? "";
  const q = params.get("q") ?? "";

  const { data: categories } = useQuery({ queryKey: ["categories"], queryFn: () => api.get<Category[]>("/admin/categories") });

  const { data, isLoading } = useQuery({
    queryKey: ["articles", { page, status, category, q }],
    queryFn: () => api.get<{ items: Article[]; total: number; totalPages: number }>(`/admin/articles${qs({ page, pageSize: 20, status, category, q })}`),
  });

  const invalidate = () => {
    qc.invalidateQueries({ queryKey: ["articles"] });
    qc.invalidateQueries({ queryKey: ["analytics"] });
  };

  const action = useMutation({
    mutationFn: ({ id, op }: { id: string; op: string }) => api.post(`/admin/articles/${id}/${op}`),
    onSuccess: () => {
      toast("success", "Updated");
      invalidate();
    },
    onError: (e) => toast("error", (e as Error).message),
  });

  const bulkAction = useMutation({
    mutationFn: ({ op }: { op: string }) => Promise.all([...selected].map((id) => api.post(`/admin/articles/${id}/${op}`))),
    onSuccess: () => {
      toast("success", `Applied to ${selected.size} article(s)`);
      setSelected(new Set());
      invalidate();
    },
  });

  const remove = useMutation({
    mutationFn: (id: string) => api.delete(`/admin/articles/${id}`),
    onSuccess: () => {
      toast("success", "Article deleted");
      invalidate();
    },
  });

  const schedule = useMutation({
    mutationFn: () => {
      if (!scheduleFor || !scheduleAt) throw new Error("Pick a time");
      if (new Date(scheduleAt).getTime() <= Date.now()) throw new Error("Pick a future time");
      return api.post(`/admin/articles/${scheduleFor}/schedule`, { at: new Date(scheduleAt).toISOString() });
    },
    onSuccess: () => {
      toast("success", "Article scheduled");
      setScheduleFor(null);
      invalidate();
    },
    onError: (e) => toast("error", (e as Error).message),
  });

  const allChecked = useMemo(() => !!data?.items.length && data.items.every((a) => selected.has(a.id)), [data, selected]);
  const toggleAll = () => {
    if (allChecked) setSelected(new Set());
    else setSelected(new Set(data?.items.map((a) => a.id) ?? []));
  };

  return (
    <div>
      <PageHeader
        title="Articles"
        description={`${data?.total ?? 0} articles`}
        actions={
          <>
            <Link to="/articles/new"><Button><Plus className="size-4" /> New article</Button></Link>
          </>
        }
      />

      <div className="flex flex-wrap items-center gap-2 border-b border-line px-6 py-3">
        <Input value={q} onChange={(e) => setParams((p) => { p.set("q", e.target.value); p.delete("page"); return p; })} placeholder="Search title or slug…" className="w-56" />
        <Select value={status} onChange={(e) => setParams((p) => { e.target.value ? p.set("status", e.target.value) : p.delete("status"); p.delete("page"); return p; })} className="w-40">
          {STATUSES.map((s) => <option key={s} value={s}>{s ? s.replace(/_/g, " ") : "All statuses"}</option>)}
        </Select>
        <Select value={category} onChange={(e) => setParams((p) => { e.target.value ? p.set("category", e.target.value) : p.delete("category"); p.delete("page"); return p; })} className="w-44">
          <option value="">All categories</option>
          {categories?.map((c) => <option key={c.slug} value={c.slug}>{c.name.en}</option>)}
        </Select>
        {selected.size > 0 && (
          <div className="flex items-center gap-2 rounded-md bg-accent-soft px-3 py-1.5">
            <span className="text-[0.8125rem] font-semibold text-accent">{selected.size} selected</span>
            <Button size="sm" variant="subtle" onClick={() => bulkAction.mutate({ op: "publish" })} disabled={!selected.size}>Publish</Button>
            <Button size="sm" variant="subtle" onClick={() => bulkAction.mutate({ op: "archive" })}>Archive</Button>
            <Button size="sm" variant="ghost" onClick={() => setSelected(new Set())}>Clear</Button>
          </div>
        )}
      </div>

      <div className="p-6 pt-4">
        {isLoading ? (
          <div className="space-y-2"><Skeleton className="h-12 w-full" /><Skeleton className="h-12 w-full" /><Skeleton className="h-12 w-full" /></div>
        ) : !data || data.items.length === 0 ? (
          <EmptyState icon={<FileText className="size-8" />} title="No articles found" description="Adjust your filters or create a new article." action={<Link to="/articles/new"><Button>Create article</Button></Link>} />
        ) : (
          <Table>
            <THead>
              <TR>
                <TH className="w-8"><input type="checkbox" checked={allChecked} onChange={toggleAll} aria-label="Select all" /></TH>
                <TH>Title</TH>
                <TH>Category</TH>
                <TH>Author</TH>
                <TH>Status</TH>
                <TH className="text-right">Views</TH>
                <TH>Updated</TH>
                <TH className="text-right">Actions</TH>
              </TR>
            </THead>
            <TBody>
              {data.items.map((a) => (
                <TR key={a.id}>
                  <TD><input type="checkbox" checked={selected.has(a.id)} onChange={() => setSelected((s) => { const n = new Set(s); n.has(a.id) ? n.delete(a.id) : n.add(a.id); return n; })} aria-label={`Select ${a.title.en}`} /></TD>
                  <TD className="max-w-xs">
                    <Link to={`/articles/${a.id}`} className="line-clamp-2 font-semibold hover:text-accent">{a.title.en || a.title.km}</Link>
                    <p className="text-[0.6875rem] text-faint">/{a.slug}</p>
                  </TD>
                  <TD><span className="text-[0.8125rem] text-ink-soft">{a.category}</span></TD>
                  <TD><span className="text-[0.8125rem] text-ink-soft">{a.author}</span></TD>
                  <TD><Badge value={a.status} /></TD>
                  <TD className="text-right tabular-nums">{a.views.toLocaleString()}</TD>
                  <TD className="whitespace-nowrap text-[0.75rem] text-muted">{new Date(a.updatedAt).toLocaleDateString()}</TD>
                  <TD>
                    <div className="flex justify-end gap-1">
                      <Link to={`/articles/${a.id}`}><Button size="sm" variant="ghost">Edit</Button></Link>
                      {a.status !== "published" && <Button size="sm" variant="ghost" onClick={() => action.mutate({ id: a.id, op: "submit" })} disabled={!["draft", "rejected", "approved"].includes(a.status)}><Send className="size-3.5" /></Button>}
                      {a.status === "in_review" && (
                        <>                          <Button size="sm" variant="subtle" onClick={() => { void (async () => { await api.post(`/admin/articles/${a.id}/review`, { decision: "approve" }); toast("success", "Approved"); invalidate(); })(); }}><Check className="size-3.5" /></Button>
                          <Button size="sm" variant="ghost" onClick={() => { void (async () => { await api.post(`/admin/articles/${a.id}/review`, { decision: "reject", note: "Rejected from list" }); toast("info", "Rejected"); invalidate(); })(); }}><X className="size-3.5" /></Button>
                        </>
                      )}
                      {["draft", "approved", "scheduled"].includes(a.status) && <Button size="sm" variant="subtle" onClick={() => action.mutate({ id: a.id, op: "publish" })}>Publish</Button>}
                      {["draft", "approved", "in_review"].includes(a.status) && <Button size="sm" variant="ghost" onClick={() => { setScheduleFor(a.id); setScheduleAt(""); }}><CalendarClock className="size-3.5" /></Button>}
                      <Button size="sm" variant="ghost" onClick={() => action.mutate({ id: a.id, op: "duplicate" })}><Copy className="size-3.5" /></Button>
                      {a.status === "archived" ? (
                        <Button size="sm" variant="ghost" onClick={() => action.mutate({ id: a.id, op: "restore" })}>Restore</Button>
                      ) : (
                        <Button size="sm" variant="ghost" onClick={() => action.mutate({ id: a.id, op: "archive" })}><Archive className="size-3.5" /></Button>
                      )}
                      <Button size="sm" variant="ghost" className="text-red-600" onClick={() => setDeleteId(a.id)}><Trash2 className="size-3.5" /></Button>
                    </div>
                  </TD>
                </TR>
              ))}
            </TBody>
          </Table>
        )}

        {data && data.totalPages > 1 && (
          <div className="mt-4 flex items-center justify-between">
            <p className="text-[0.75rem] text-faint">Page {page} of {data.totalPages}</p>
            <div className="flex gap-2">
              <Button size="sm" variant="outline" disabled={page <= 1} onClick={() => setParams((p) => { p.set("page", String(page - 1)); return p; })}>Previous</Button>
              <Button size="sm" variant="outline" disabled={page >= data.totalPages} onClick={() => setParams((p) => { p.set("page", String(page + 1)); return p; })}>Next</Button>
            </div>
          </div>
        )}
      </div>

      <ConfirmDialog
        open={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={() => deleteId && remove.mutate(deleteId)}
        title="Delete article?"
        message="The article will be soft-deleted and hidden from the public site. You can restore it from the archive later."
      />

      <ConfirmDialog
        open={!!scheduleFor}
        onClose={() => setScheduleFor(null)}
        onConfirm={() => schedule.mutate()}
        title="Schedule publication"
        message=""
        confirmLabel="Schedule"
        danger={false}
      >
        <div className="mb-2">
          <label className="mb-1.5 block text-[0.8125rem] font-semibold">Publish at (Asia/Phnom_Penh)</label>
          <input type="datetime-local" value={scheduleAt} onChange={(e) => setScheduleAt(e.target.value)} className="h-9 w-full rounded-md border border-line-strong bg-surface px-3 text-[0.875rem]" />
        </div>
      </ConfirmDialog>
    </div>
  );
}
