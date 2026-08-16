import { useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { UploadCloud, Image as ImageIcon, Film, Search, Copy, Trash2, Pencil, RefreshCw, FileImage } from "lucide-react";
import { api, qs } from "@/lib/api";
import { useToast } from "@/components/ui/toast";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { Input, Label, Field } from "@/components/ui/form";
import { Dialog } from "@/components/ui/dialog";
import { ConfirmDialog } from "@/components/ui/confirm";
import { EmptyState } from "@/components/ui/empty";
import { Skeleton } from "@/components/ui/skeleton";
import type { MediaItem } from "@/lib/types";

export function MediaPage() {
  const [page, setPage] = useState(1);
  const [q, setQ] = useState("");
  const [type, setType] = useState("");
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [editItem, setEditItem] = useState<MediaItem | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [usage, setUsage] = useState<{ articles: number; ads: number; authors: number; categories: number } | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const qc = useQueryClient();
  const { toast } = useToast();

  const { data, isLoading } = useQuery({
    queryKey: ["media", { page, q, type }],
    queryFn: () => api.get<{ items: MediaItem[]; total: number; totalPages: number }>(`/admin/media${qs({ page, pageSize: 24, q, type })}`),
  });

  const upload = useMutation({
    mutationFn: async (files: FileList | File[]) => {
      const form = new FormData();
      for (const f of Array.from(files)) form.append("files", f);
      setUploading(true);
      try {
        await api.upload("/admin/media/upload", form);
        toast("success", "Uploaded");
        qc.invalidateQueries({ queryKey: ["media"] });
      } finally {
        setUploading(false);
      }
    },
    onError: (e) => toast("error", (e as Error).message),
  });

  const update = useMutation({
    mutationFn: (m: MediaItem) => api.patch(`/admin/media/${m.id}`, {
      alt: m.alt, caption: m.caption, credit: m.credit,
    }),
    onSuccess: () => { toast("success", "Metadata updated"); qc.invalidateQueries({ queryKey: ["media"] }); setEditItem(null); },
    onError: (e) => toast("error", (e as Error).message),
  });

  const remove = useMutation({
    mutationFn: (id: string) => api.delete(`/admin/media/${id}`),
    onSuccess: () => { toast("success", "Media deleted"); qc.invalidateQueries({ queryKey: ["media"] }); },
    onError: (e) => toast("error", (e as Error).message),
  });

  const checkUsage = (m: MediaItem) => {
    api.get<{ articles: number; ads: number; authors: number; categories: number }>(`/admin/media/${m.id}/usage`)
      .then(setUsage)
      .catch(() => toast("error", "Could not check usage"));
    setDeleteId(m.id);
  };

  const items = data?.items ?? [];
  const isImage = (m: MediaItem) => m.mimeType.startsWith("image/");

  return (
    <div>
      <PageHeader
        title="Media library"
        description={`${data?.total ?? 0} files`}
        actions={
          <Button onClick={() => fileRef.current?.click()} disabled={uploading}>
            <UploadCloud className="size-4" /> {uploading ? "Uploading…" : "Upload"}
          </Button>
        }
      />
      <input
        ref={fileRef}
        type="file"
        multiple
        accept="image/jpeg,image/png,image/webp,image/avif,image/gif,video/mp4,video/webm"
        className="hidden"
        onChange={(e) => e.target.files && upload.mutate(e.target.files)}
      />

      <div
        className={`m-6 mb-0 rounded-lg border-2 border-dashed p-6 text-center transition-colors ${dragging ? "border-accent bg-accent-soft/40" : "border-line-strong"}`}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          if (e.dataTransfer.files.length) upload.mutate(e.dataTransfer.files);
        }}
      >
        <p className="text-[0.875rem] font-semibold text-ink-soft">Drag & drop images or videos here</p>
        <p className="mt-1 text-[0.75rem] text-faint">JPEG · PNG · WebP · AVIF · GIF · MP4 · WebM — processed and stored in MinIO</p>
      </div>

      <div className="flex flex-wrap items-center gap-2 px-6 py-4">
        <Input value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} placeholder="Search files…" className="w-56" />
        <select value={type} onChange={(e) => { setType(e.target.value); setPage(1); }} className="h-9 rounded-md border border-line-strong bg-surface px-2.5 text-[0.875rem]">
          <option value="">All types</option>
          <option value="image">Images</option>
          <option value="video">Videos</option>
        </select>
      </div>

      <div className="p-6 pt-0">
        {isLoading ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
            {Array.from({ length: 12 }).map((_, i) => <Skeleton key={i} className="aspect-video" />)}
          </div>
        ) : items.length === 0 ? (
          <EmptyState icon={<FileImage className="size-8" />} title="No media yet" description="Upload images or videos to use them in articles." />
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
            {items.map((m) => (
              <div key={m.id} className="group overflow-hidden rounded-lg border border-line bg-surface">
                <div className="relative aspect-video bg-line/40">
                  {isImage(m) ? (
                    <img src={m.url} alt={m.alt.en || m.alt.km || m.objectKey} loading="lazy" className="size-full object-cover" />
                  ) : (
                    <div className="flex size-full items-center justify-center bg-ink/5 text-faint dark:bg-white/5">
                      <Film className="size-8" />
                    </div>
                  )}
                  <div className="absolute inset-0 flex items-center justify-center gap-1 bg-black/0 opacity-0 transition group-hover:bg-black/30 group-hover:opacity-100">
                    <button type="button" onClick={() => setEditItem(m)} className="rounded bg-white/90 p-1.5 text-ink hover:bg-white" aria-label="Edit metadata">
                      <Pencil className="size-3.5" />
                    </button>
                    <button type="button" onClick={() => { navigator.clipboard?.writeText(m.url).then(() => toast("success", "URL copied")); }} className="rounded bg-white/90 p-1.5 text-ink hover:bg-white" aria-label="Copy URL">
                      <Copy className="size-3.5" />
                    </button>
                    <button type="button" onClick={() => checkUsage(m)} className="rounded bg-white/90 p-1.5 text-red-600 hover:bg-white" aria-label="Delete">
                      <Trash2 className="size-3.5" />
                    </button>
                  </div>
                </div>
                <div className="px-2.5 py-2">
                  <p className="truncate text-[0.75rem] font-semibold">{m.alt.en || m.alt.km || m.objectKey.split("/").pop()}</p>
                  <p className="mt-0.5 flex items-center gap-1 text-[0.6875rem] text-faint">
                    {isImage(m) ? <ImageIcon className="size-3" /> : <Film className="size-3" />}
                    {m.width}×{m.height} · {(m.size / 1024).toFixed(0)} KB
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {data && data.totalPages > 1 && (
          <div className="mt-6 flex items-center justify-between">
            <p className="text-[0.75rem] text-faint">Page {page} of {data.totalPages}</p>
            <div className="flex gap-2">
              <Button size="sm" variant="outline" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>Previous</Button>
              <Button size="sm" variant="outline" disabled={page >= data.totalPages} onClick={() => setPage((p) => p + 1)}>Next</Button>
            </div>
          </div>
        )}
      </div>

      <Dialog
        open={!!editItem}
        onClose={() => setEditItem(null)}
        title="Edit media metadata"
        footer={
          <>
            <Button variant="outline" onClick={() => setEditItem(null)}>Cancel</Button>
            <Button onClick={() => editItem && update.mutate(editItem)}>Save</Button>
          </>
        }
      >
        {editItem && (
          <div className="space-y-3">
            <div className="overflow-hidden rounded-md">
              {isImage(editItem) ? (
                <img src={editItem.url} alt="" className="max-h-44 w-full object-cover" />
              ) : (
                <div className="flex h-32 items-center justify-center bg-ink/5 text-faint"><Film className="size-8" /></div>
              )}
            </div>
            <Field label="Alt text (EN)">
              <Input value={editItem.alt.en} onChange={(e) => setEditItem({ ...editItem, alt: { ...editItem.alt, en: e.target.value } })} />
            </Field>
            <Field label="Alt text (KM)">
              <Input value={editItem.alt.km} dir="auto" onChange={(e) => setEditItem({ ...editItem, alt: { ...editItem.alt, km: e.target.value } })} />
            </Field>
            <Field label="Caption (EN)">
              <Input value={editItem.caption.en} onChange={(e) => setEditItem({ ...editItem, caption: { ...editItem.caption, en: e.target.value } })} />
            </Field>
            <Field label="Caption (KM)">
              <Input value={editItem.caption.km} dir="auto" onChange={(e) => setEditItem({ ...editItem, caption: { ...editItem.caption, km: e.target.value } })} />
            </Field>
            <Field label="Credit">
              <Input value={editItem.credit.en} onChange={(e) => setEditItem({ ...editItem, credit: { ...editItem.credit, en: e.target.value } })} />
            </Field>
            <p className="text-[0.75rem] text-faint">Object key: {editItem.objectKey}</p>
          </div>
        )}
      </Dialog>

      <ConfirmDialog
        open={!!deleteId}
        onClose={() => { setDeleteId(null); setUsage(null); }}
        onConfirm={() => deleteId && remove.mutate(deleteId)}
        title="Delete media?"
        message={
          usage && usage.articles + usage.ads + usage.authors + usage.categories > 0
            ? `This file is used in ${usage.articles} article(s), ${usage.ads} ad(s), ${usage.authors} author(s), ${usage.categories} category image(s). Deleting it will break those pages. Remove its references first, then delete.`
            : "This file is not referenced anywhere. It will be permanently removed from MinIO."
        }
      />
    </div>
  );
}
