import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ScrollText } from "lucide-react";
import { api, qs } from "@/lib/api";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { Input, Select } from "@/components/ui/form";
import { Table, THead, TBody, TR, TH, TD } from "@/components/ui/table";
import { EmptyState } from "@/components/ui/empty";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";

interface AuditRow {
  id: string;
  user: string;
  action: string;
  resource: string;
  resourceId: string;
  metadata?: Record<string, unknown>;
  ip?: string;
  userAgent?: string;
  createdAt: string;
}

const ACTIONS = ["", "login", "logout", "create", "update", "delete", "publish", "unpublish", "schedule", "restore", "review", "approve", "reject", "reset_password", "role_change"];

export function AuditPage() {
  const [page, setPage] = useState(1);
  const [resource, setResource] = useState("");
  const [action, setAction] = useState("");
  const [q, setQ] = useState("");

  const { data, isLoading } = useQuery({
    queryKey: ["audit", { page, resource, action, q }],
    queryFn: () => api.get<{ items: AuditRow[]; total: number; totalPages: number }>(`/admin/audit-logs${qs({ page, pageSize: 30, resource, action, q })}`),
  });

  return (
    <div>
      <PageHeader title="Audit logs" description={`${data?.total ?? 0} recorded events`} />

      <div className="flex flex-wrap items-center gap-2 border-b border-line px-6 py-3">
        <Input value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} placeholder="Search user…" className="w-48" />
        <Select value={resource} onChange={(e) => { setResource(e.target.value); setPage(1); }} className="w-40">
          <option value="">All resources</option>
          {["article", "user", "category", "tag", "author", "media", "comment", "advertisement", "sponsor", "breaking", "settings", "auth"].map((r) => <option key={r} value={r}>{r}</option>)}
        </Select>
        <Select value={action} onChange={(e) => { setAction(e.target.value); setPage(1); }} className="w-40">
          {ACTIONS.map((a) => <option key={a} value={a}>{a ? a.replace(/_/g, " ") : "All actions"}</option>)}
        </Select>
      </div>

      <div className="p-6 pt-4">
        {isLoading ? (
          <div className="space-y-2"><Skeleton className="h-10 w-full" /><Skeleton className="h-10 w-full" /><Skeleton className="h-10 w-full" /></div>
        ) : !data || data.items.length === 0 ? (
          <EmptyState icon={<ScrollText className="size-8" />} title="No audit events" description="Actions taken in the admin will be recorded here." />
        ) : (
          <Table>
            <THead>
              <TR>
                <TH>When</TH>
                <TH>User</TH>
                <TH>Action</TH>
                <TH>Resource</TH>
                <TH>Details</TH>
                <TH>IP</TH>
              </TR>
            </THead>
            <TBody>
              {data.items.map((row) => (
                <TR key={row.id}>
                  <TD className="whitespace-nowrap text-[0.75rem] text-muted">{new Date(row.createdAt).toLocaleString()}</TD>
                  <TD className="text-[0.8125rem] font-semibold">{row.user}</TD>
                  <TD><Badge value={row.action} /></TD>
                  <TD className="text-[0.75rem] text-muted">{row.resource}{row.resourceId ? ` #${row.resourceId.slice(-6)}` : ""}</TD>
                  <TD className="max-w-md">
                    <p className="line-clamp-2 text-[0.75rem] text-muted">
                      {row.metadata ? JSON.stringify(row.metadata) : "—"}
                    </p>
                  </TD>
                  <TD className="whitespace-nowrap font-mono text-[0.6875rem] text-faint">{row.ip ?? "—"}</TD>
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
