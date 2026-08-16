import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { MessageSquare, Check, X, Ban, Trash2 } from "lucide-react";
import { api, qs } from "@/lib/api";
import { useToast } from "@/components/ui/toast";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input, Select } from "@/components/ui/form";
import { Table, THead, TBody, TR, TH, TD } from "@/components/ui/table";
import { EmptyState } from "@/components/ui/empty";
import { Skeleton } from "@/components/ui/skeleton";
import type { Comment } from "@/lib/types";

const STATUSES = ["", "pending", "approved", "rejected", "spam"];

export function CommentsPage() {
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState("");
  const [q, setQ] = useState("");
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const qc = useQueryClient();
  const { toast } = useToast();

  const { data, isLoading } = useQuery({
    queryKey: ["comments", { page, status, q }],
    queryFn: () => api.get<{ items: Comment[]; total: number; totalPages: number }>(`/admin/comments${qs({ page, pageSize: 25, status, q })}`),
  });

  const moderate = useMutation({
    mutationFn: ({ ids, action }: { ids: string[]; action: "approve" | "reject" | "spam" | "delete" }) =>
      api.post("/admin/comments/moderate", { ids, action }),
    onSuccess: () => {
      toast("success", "Comments moderated");
      setSelected(new Set());
      qc.invalidateQueries({ queryKey: ["comments"] });
      qc.invalidateQueries({ queryKey: ["analytics"] });
    },
    onError: (e) => toast("error", (e as Error).message),
  });

  const allChecked = !!data?.items.length && data.items.every((c) => selected.has(c.id));
  const toggleAll = () => {
    if (allChecked) setSelected(new Set());
    else setSelected(new Set(data?.items.map((c) => c.id) ?? []));
  };

  return (
    <div>
      <PageHeader title="Comments" description={`${data?.total ?? 0} comments`} />

      <div className="flex flex-wrap items-center gap-2 border-b border-line px-6 py-3">
        <Input value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} placeholder="Search name or content…" className="w-56" />
        <Select value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }} className="w-40">
          {STATUSES.map((s) => <option key={s} value={s}>{s ? s : "All statuses"}</option>)}
        </Select>
        {selected.size > 0 && (
          <div className="flex items-center gap-2 rounded-md bg-accent-soft px-3 py-1.5">
            <span className="text-[0.8125rem] font-semibold text-accent">{selected.size} selected</span>
            <Button size="sm" variant="subtle" onClick={() => moderate.mutate({ ids: [...selected], action: "approve" })}><Check className="size-3.5" /> Approve</Button>
            <Button size="sm" variant="ghost" onClick={() => moderate.mutate({ ids: [...selected], action: "reject" })}><X className="size-3.5" /> Reject</Button>
            <Button size="sm" variant="ghost" onClick={() => moderate.mutate({ ids: [...selected], action: "spam" })}><Ban className="size-3.5" /> Spam</Button>
            <Button size="sm" variant="ghost" className="text-red-600" onClick={() => moderate.mutate({ ids: [...selected], action: "delete" })}><Trash2 className="size-3.5" /></Button>
          </div>
        )}
      </div>

      <div className="p-6 pt-4">
        {isLoading ? (
          <div className="space-y-2"><Skeleton className="h-14 w-full" /><Skeleton className="h-14 w-full" /><Skeleton className="h-14 w-full" /></div>
        ) : !data || data.items.length === 0 ? (
          <EmptyState icon={<MessageSquare className="size-8" />} title="No comments found" description="Comments from readers will appear here for moderation." />
        ) : (
          <Table>
            <THead>
              <TR>
                <TH className="w-8"><input type="checkbox" checked={allChecked} onChange={toggleAll} aria-label="Select all" /></TH>
                <TH>Comment</TH>
                <TH>Author</TH>
                <TH>Article</TH>
                <TH>Status</TH>
                <TH>Date</TH>
                <TH className="text-right">Actions</TH>
              </TR>
            </THead>
            <TBody>
              {data.items.map((c) => (
                <TR key={c.id}>
                  <TD><input type="checkbox" checked={selected.has(c.id)} onChange={() => setSelected((s) => { const n = new Set(s); n.has(c.id) ? n.delete(c.id) : n.add(c.id); return n; })} aria-label={`Select comment by ${c.authorName}`} /></TD>
                  <TD className="max-w-md">
                    <p className="line-clamp-2 text-[0.8125rem] leading-snug">{c.content}</p>
                    {c.reported && <p className="mt-1 text-[0.6875rem] font-semibold text-amber-600">⚠ Reported{c.reportReason ? `: ${c.reportReason}` : ""}</p>}
                  </TD>
                  <TD className="whitespace-nowrap">
                    <p className="text-[0.8125rem] font-semibold">{c.authorName}</p>
                    <p className="text-[0.6875rem] text-faint">{c.authorEmail}</p>
                  </TD>
                  <TD className="max-w-[10rem] truncate text-[0.75rem] text-muted">{c.article?.title?.en ?? c.article?.slug ?? "—"}</TD>
                  <TD><Badge value={c.status} /></TD>
                  <TD className="whitespace-nowrap text-[0.75rem] text-muted">{new Date(c.createdAt).toLocaleDateString()}</TD>
                  <TD>
                    <div className="flex justify-end gap-1">
                      {c.status !== "approved" && <Button size="sm" variant="ghost" onClick={() => moderate.mutate({ ids: [c.id], action: "approve" })}><Check className="size-3.5" /></Button>}
                      {c.status !== "rejected" && <Button size="sm" variant="ghost" onClick={() => moderate.mutate({ ids: [c.id], action: "reject" })}><X className="size-3.5" /></Button>}
                      {c.status !== "spam" && <Button size="sm" variant="ghost" onClick={() => moderate.mutate({ ids: [c.id], action: "spam" })}><Ban className="size-3.5" /></Button>}
                      <Button size="sm" variant="ghost" className="text-red-600" onClick={() => moderate.mutate({ ids: [c.id], action: "delete" })}><Trash2 className="size-3.5" /></Button>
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
              <Button size="sm" variant="outline" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>Previous</Button>
              <Button size="sm" variant="outline" disabled={page >= data.totalPages} onClick={() => setPage((p) => p + 1)}>Next</Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
