import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Users as UsersIcon, Plus, Pencil, Trash2, KeyRound } from "lucide-react";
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
import { useAuth } from "@/lib/auth";
import type { User } from "@/lib/types";

const ROLES = ["SUPER_ADMIN", "ADMIN", "EDITOR", "WRITER", "MODERATOR", "AD_MANAGER", "ANALYST"];

export function UsersPage() {
  const { user: me } = useAuth();
  const [page, setPage] = useState(1);
  const [role, setRole] = useState("");
  const [q, setQ] = useState("");
  const [createOpen, setCreateOpen] = useState(false);
  const [editUser, setEditUser] = useState<User | null>(null);
  const [resetUser, setResetUser] = useState<User | null>(null);
  const [newPassword, setNewPassword] = useState("");
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "WRITER" });
  const qc = useQueryClient();
  const { toast } = useToast();

  const { data, isLoading } = useQuery({
    queryKey: ["users", { page, role, q }],
    queryFn: () => api.get<{ items: User[]; total: number; totalPages: number }>(`/admin/users${qs({ page, pageSize: 25, role, q })}`),
  });

  const invalidate = () => qc.invalidateQueries({ queryKey: ["users"] });

  const create = useMutation({
    mutationFn: () => api.post("/admin/users", form),
    onSuccess: () => { toast("success", "User created"); invalidate(); setCreateOpen(false); setForm({ name: "", email: "", password: "", role: "WRITER" }); },
    onError: (e) => toast("error", (e as Error).message),
  });

  const update = useMutation({
    mutationFn: (u: User) => api.patch(`/admin/users/${u.id}`, { name: u.name, role: u.role, status: u.status }),
    onSuccess: () => { toast("success", "User updated"); invalidate(); setEditUser(null); },
    onError: (e) => toast("error", (e as Error).message),
  });

  const resetPassword = useMutation({
    mutationFn: () => api.post(`/admin/users/${resetUser?.id}/reset-password`, { password: newPassword }),
    onSuccess: () => { toast("success", "Password reset — user must log in again"); setResetUser(null); setNewPassword(""); },
    onError: (e) => toast("error", (e as Error).message),
  });

  const remove = useMutation({
    mutationFn: (id: string) => api.delete(`/admin/users/${id}`),
    onSuccess: () => { toast("success", "User deleted"); invalidate(); },
    onError: (e) => toast("error", (e as Error).message),
  });

  const items = data?.items ?? [];

  return (
    <div>
      <PageHeader
        title="Users"
        description={`${data?.total ?? 0} team members`}
        actions={<Button onClick={() => setCreateOpen(true)}><Plus className="size-4" /> New user</Button>}
      />

      <div className="flex flex-wrap items-center gap-2 border-b border-line px-6 py-3">
        <Input value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} placeholder="Search email…" className="w-56" />
        <Select value={role} onChange={(e) => { setRole(e.target.value); setPage(1); }} className="w-44">
          <option value="">All roles</option>
          {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
        </Select>
      </div>

      <div className="p-6 pt-4">
        {isLoading ? (
          <div className="space-y-2"><Skeleton className="h-12 w-full" /><Skeleton className="h-12 w-full" /></div>
        ) : items.length === 0 ? (
          <EmptyState icon={<UsersIcon className="size-8" />} title="No users found" />
        ) : (
          <Table>
            <THead>
              <TR>
                <TH>User</TH>
                <TH>Role</TH>
                <TH>Status</TH>
                <TH>Last login</TH>
                <TH>Created</TH>
                <TH className="text-right">Actions</TH>
              </TR>
            </THead>
            <TBody>
              {items.map((u) => (
                <TR key={u.id}>
                  <TD>
                    <div className="flex items-center gap-2.5">
                      <div className="flex size-8 items-center justify-center rounded-full bg-accent-soft text-[0.6875rem] font-bold text-accent">
                        {u.name.split(" ").map((p) => p[0]).slice(0, 2).join("")}
                      </div>
                      <div>
                        <p className="text-[0.8125rem] font-semibold">{u.name}{u.id === me?.id && <span className="ml-1.5 text-[0.6875rem] font-medium text-accent">(you)</span>}</p>
                        <p className="text-[0.6875rem] text-faint">{u.email}</p>
                      </div>
                    </div>
                  </TD>
                  <TD><Badge value={u.role} /></TD>
                  <TD><Badge value={u.status} /></TD>
                  <TD className="whitespace-nowrap text-[0.75rem] text-muted">{u.lastLoginAt ? new Date(u.lastLoginAt).toLocaleString() : "Never"}</TD>
                  <TD className="whitespace-nowrap text-[0.75rem] text-muted">{new Date(u.createdAt).toLocaleDateString()}</TD>
                  <TD>
                    <div className="flex justify-end gap-1">
                      <Button size="sm" variant="ghost" onClick={() => setEditUser(u)}><Pencil className="size-3.5" /></Button>
                      <Button size="sm" variant="ghost" onClick={() => { setResetUser(u); setNewPassword(""); }}><KeyRound className="size-3.5" /></Button>
                      <Button size="sm" variant="ghost" className="text-red-600" onClick={() => setDeleteId(u.id)} disabled={u.id === me?.id}><Trash2 className="size-3.5" /></Button>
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

      <Dialog
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Create user"
        footer={
          <>
            <Button variant="outline" onClick={() => setCreateOpen(false)}>Cancel</Button>
            <Button disabled={!form.name || !form.email || form.password.length < 8} onClick={() => create.mutate()}>Create</Button>
          </>
        }
      >
        <div className="space-y-3">
          <Field label="Full name">
            <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </Field>
          <Field label="Email">
            <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </Field>
          <Field label="Password" hint="Minimum 8 characters">
            <Input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          </Field>
          <Field label="Role">
            <Select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
              {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
            </Select>
          </Field>
        </div>
      </Dialog>

      <Dialog
        open={!!editUser}
        onClose={() => setEditUser(null)}
        title={`Edit ${editUser?.name ?? "user"}`}
        footer={
          <>
            <Button variant="outline" onClick={() => setEditUser(null)}>Cancel</Button>
            <Button onClick={() => editUser && update.mutate(editUser)}>Save</Button>
          </>
        }
      >
        {editUser && (
          <div className="space-y-3">
            <Field label="Name">
              <Input value={editUser.name} onChange={(e) => setEditUser({ ...editUser, name: e.target.value })} />
            </Field>
            <Field label="Role">
              <Select value={editUser.role} onChange={(e) => setEditUser({ ...editUser, role: e.target.value })}>
                {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
              </Select>
            </Field>
            <Field label="Status">
              <Select value={editUser.status} onChange={(e) => setEditUser({ ...editUser, status: e.target.value as "active" | "inactive" })}>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </Select>
            </Field>
            <div className="rounded bg-line/50 px-2.5 py-2">
              <p className="text-[0.6875rem] font-semibold uppercase tracking-wide text-faint">Permissions ({editUser.permissions.length})</p>
              <p className="mt-1 line-clamp-3 text-[0.75rem] text-muted">{editUser.permissions.join(", ")}</p>
            </div>
          </div>
        )}
      </Dialog>

      <Dialog
        open={!!resetUser}
        onClose={() => setResetUser(null)}
        title={`Reset password for ${resetUser?.name ?? ""}`}
        footer={
          <>
            <Button variant="outline" onClick={() => setResetUser(null)}>Cancel</Button>
            <Button disabled={newPassword.length < 8} onClick={() => resetPassword.mutate()}>Reset</Button>
          </>
        }
      >
        <Field label="New password" hint="Minimum 8 characters. All existing sessions are revoked.">
          <Input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
        </Field>
      </Dialog>

      <ConfirmDialog
        open={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={() => deleteId && remove.mutate(deleteId)}
        title="Delete user?"
        message="The user will lose access immediately. Their articles are not deleted."
      />
    </div>
  );
}
