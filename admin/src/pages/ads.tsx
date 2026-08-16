import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Megaphone, Plus, Pencil, Trash2 } from "lucide-react";
import { api, qs } from "@/lib/api";
import { useToast } from "@/components/ui/toast";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input, Select, Field } from "@/components/ui/form";
import { Table, THead, TBody, TR, TH, TD } from "@/components/ui/table";
import { Dialog } from "@/components/ui/dialog";
import { ConfirmDialog } from "@/components/ui/confirm";
import { EmptyState } from "@/components/ui/empty";
import { Skeleton } from "@/components/ui/skeleton";
import type { Ad } from "@/lib/types";

const PLACEMENTS = ["top-banner", "leaderboard", "sidebar", "in-content", "mobile-banner", "homepage-feature", "category-banner"];

const blank = {
  name: "",
  sponsor: "",
  placement: "leaderboard",
  targetUrl: "",
  startAt: "",
  endAt: "",
  priority: 1,
  status: "draft",
};

export function AdsPage() {
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState("");
  const [editing, setEditing] = useState<{ id?: string; values: typeof blank } | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const qc = useQueryClient();
  const { toast } = useToast();

  const { data, isLoading } = useQuery({
    queryKey: ["ads", { page, status }],
    queryFn: () => api.get<{ items: Ad[]; total: number; totalPages: number }>(`/admin/ads${qs({ page, pageSize: 20, status })}`),
  });

  const invalidate = () => qc.invalidateQueries({ queryKey: ["ads"] });

  const save = useMutation({
    mutationFn: (v: { id?: string; values: typeof blank }) => {
      const body = {
        ...v.values,
        startAt: v.values.startAt ? new Date(v.values.startAt).toISOString() : undefined,
        endAt: v.values.endAt ? new Date(v.values.endAt).toISOString() : undefined,
      };
      return v.id ? api.patch(`/admin/ads/${v.id}`, body) : api.post("/admin/ads", body);
    },
    onSuccess: () => { toast("success", "Advertisement saved"); invalidate(); setEditing(null); },
    onError: (e) => toast("error", (e as Error).message),
  });

  const remove = useMutation({
    mutationFn: (id: string) => api.delete(`/admin/ads/${id}`),
    onSuccess: () => { toast("success", "Advertisement deleted"); invalidate(); },
    onError: (e) => toast("error", (e as Error).message),
  });

  const items = data?.items ?? [];

  return (
    <div>
      <PageHeader
        title="Advertisements"
        description={`${data?.total ?? 0} campaigns`}
        actions={<Button onClick={() => setEditing({ values: { ...blank } })}><Plus className="size-4" /> New ad</Button>}
      />

      <div className="flex items-center gap-2 border-b border-line px-6 py-3">
        <Select value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }} className="w-40">
          <option value="">All statuses</option>
          {["draft", "scheduled", "active", "paused", "expired"].map((s) => <option key={s} value={s}>{s}</option>)}
        </Select>
      </div>

      <div className="p-6 pt-4">
        {isLoading ? (
          <div className="space-y-2"><Skeleton className="h-12 w-full" /><Skeleton className="h-12 w-full" /></div>
        ) : items.length === 0 ? (
          <EmptyState icon={<Megaphone className="size-8" />} title="No advertisements" description="Create a campaign to start monetizing placements." />
        ) : (
          <Table>
            <THead>
              <TR>
                <TH>Name</TH>
                <TH>Placement</TH>
                <TH>Sponsor</TH>
                <TH>Status</TH>
                <TH>Impressions</TH>
                <TH>Clicks</TH>
                <TH>CTR</TH>
                <TH>Window</TH>
                <TH className="text-right">Actions</TH>
              </TR>
            </THead>
            <TBody>
              {items.map((a) => {
                const ctr = a.stats.impressions > 0 ? ((a.stats.clicks / a.stats.impressions) * 100).toFixed(2) : "0.00";
                return (
                  <TR key={a.id}>
                    <TD className="font-semibold">{a.name}</TD>
                    <TD><span className="text-[0.8125rem] text-ink-soft">{a.placement}</span></TD>
                    <TD><span className="text-[0.8125rem] text-ink-soft">{a.sponsor || "—"}</span></TD>
                    <TD><Badge value={a.status} /></TD>
                    <TD className="tabular-nums">{a.stats.impressions.toLocaleString()}</TD>
                    <TD className="tabular-nums">{a.stats.clicks.toLocaleString()}</TD>
                    <TD className="tabular-nums">{ctr}%</TD>
                    <TD className="whitespace-nowrap text-[0.75rem] text-muted">
                      {a.startAt ? new Date(a.startAt).toLocaleDateString() : "—"} → {a.endAt ? new Date(a.endAt).toLocaleDateString() : "∞"}
                    </TD>
                    <TD>
                      <div className="flex justify-end gap-1">
                        <Button size="sm" variant="ghost" onClick={() => setEditing({ id: a.id, values: { name: a.name, sponsor: a.sponsor, placement: a.placement, targetUrl: a.targetUrl ?? "", startAt: a.startAt ?? "", endAt: a.endAt ?? "", priority: a.priority ?? 1, status: a.status } })}>
                          <Pencil className="size-3.5" />
                        </Button>
                        <Button size="sm" variant="ghost" className="text-red-600" onClick={() => setDeleteId(a.id)}>
                          <Trash2 className="size-3.5" />
                        </Button>
                      </div>
                    </TD>
                  </TR>
                );
              })}
            </TBody>
          </Table>
        )}

        {data && data.totalPages > 1 && (
          <div className="mt-4 flex items-center justify-between">
            <p className="text-[0.75rem] text-faint">Page {page} of {data.totalPages}</p>
            <div className="flex gap-2">
              <Button size="sm" variant="outline" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>Previous</Button>
              <Button size="sm" variant="outline" disabled={page >= data.totalPages} onClick={() => setPage((p) => p + 1)}>Next</Button>
            </div>
          </div>
        )}
      </div>

      <Dialog
        open={!!editing}
        onClose={() => setEditing(null)}
        title={editing?.id ? "Edit advertisement" : "New advertisement"}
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
            <Field label="Campaign name">
              <Input value={editing.values.name} onChange={(e) => setEditing({ ...editing, values: { ...editing.values, name: e.target.value } })} />
            </Field>
            <Field label="Sponsor">
              <Input value={editing.values.sponsor} onChange={(e) => setEditing({ ...editing, values: { ...editing.values, sponsor: e.target.value } })} />
            </Field>
            <Field label="Placement">
              <Select value={editing.values.placement} onChange={(e) => setEditing({ ...editing, values: { ...editing.values, placement: e.target.value } })}>
                {PLACEMENTS.map((p) => <option key={p} value={p}>{p}</option>)}
              </Select>
            </Field>
            <Field label="Status">
              <Select value={editing.values.status} onChange={(e) => setEditing({ ...editing, values: { ...editing.values, status: e.target.value } })}>
                {["draft", "scheduled", "active", "paused"].map((s) => <option key={s} value={s}>{s}</option>)}
              </Select>
            </Field>
            <Field label="Target URL" className="sm:col-span-2">
              <Input value={editing.values.targetUrl} onChange={(e) => setEditing({ ...editing, values: { ...editing.values, targetUrl: e.target.value } })} placeholder="https://…" />
            </Field>
            <Field label="Start">
              <input type="datetime-local" value={editing.values.startAt} onChange={(e) => setEditing({ ...editing, values: { ...editing.values, startAt: e.target.value } })} className="h-9 w-full rounded-md border border-line-strong bg-surface px-3 text-[0.875rem]" />
            </Field>
            <Field label="End">
              <input type="datetime-local" value={editing.values.endAt} onChange={(e) => setEditing({ ...editing, values: { ...editing.values, endAt: e.target.value } })} className="h-9 w-full rounded-md border border-line-strong bg-surface px-3 text-[0.875rem]" />
            </Field>
            <Field label="Priority">
              <Input type="number" value={editing.values.priority} onChange={(e) => setEditing({ ...editing, values: { ...editing.values, priority: Number(e.target.value) } })} />
            </Field>
          </div>
        )}
      </Dialog>

      <ConfirmDialog
        open={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={() => deleteId && remove.mutate(deleteId)}
        title="Delete advertisement?"
        message="The campaign and its tracking data will be removed. This cannot be undone."
      />
    </div>
  );
}
