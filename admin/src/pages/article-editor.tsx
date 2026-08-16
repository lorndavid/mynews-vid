import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  ArrowLeft, Save, Send, Check, X, CalendarClock, History, ImagePlus, Plus, Trash2, GripVertical, Eye, ExternalLink, ChevronDown,
} from "lucide-react";
import { api } from "@/lib/api";
import { useToast } from "@/components/ui/toast";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input, Textarea, Select, Label, Field } from "@/components/ui/form";
import { Dialog } from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import type { Article, ContentBlock, Localized, MediaItem } from "@/lib/types";

const BLOCK_TYPES = ["paragraph", "heading", "quote", "list", "image", "embed", "divider", "callout"] as const;

interface EditorState {
  title: Localized;
  slug: string;
  subtitle: Localized;
  excerpt: Localized;
  content: ContentBlock[];
  category: string;
  subcategory: string;
  author: string;
  tags: string[];
  type: string;
  featuredImageId: string;
  galleryIds: string[];
  videoUrl: string;
  videoDuration: string;
  sponsoredBy: string;
  seoTitle: Localized;
  seoDescription: Localized;
  canonical: string;
  robots: string;
  flags: { featured: boolean; editorsPick: boolean; breaking: boolean };
}

const empty: EditorState = {
  title: { en: "", km: "" },
  slug: "",
  subtitle: { en: "", km: "" },
  excerpt: { en: "", km: "" },
  content: [],
  category: "",
  subcategory: "",
  author: "",
  tags: [],
  type: "news",
  featuredImageId: "",
  galleryIds: [],
  videoUrl: "",
  videoDuration: "",
  sponsoredBy: "",
  seoTitle: { en: "", km: "" },
  seoDescription: { en: "", km: "" },
  canonical: "",
  robots: "",
  flags: { featured: false, editorsPick: false, breaking: false },
};

function toState(a: Article): EditorState {
  return {
    title: a.title,
    slug: a.slug ?? "",
    subtitle: a.subtitle ?? { en: "", km: "" },
    excerpt: a.excerpt ?? { en: "", km: "" },
    content: a.content ?? [],
    category: a.category ?? "",
    subcategory: a.subcategory ?? "",
    author: a.author ?? "",
    tags: a.tags ?? [],
    type: a.type ?? "news",
    featuredImageId: "",
    galleryIds: [],
    videoUrl: a.video?.url ?? "",
    videoDuration: a.video?.duration ?? "",
    sponsoredBy: a.sponsoredBy ?? "",
    seoTitle: a.seo?.title ?? { en: "", km: "" },
    seoDescription: a.seo?.description ?? { en: "", km: "" },
    canonical: a.seo?.canonical ?? "",
    robots: a.seo?.robots ?? "",
    flags: { featured: a.isFeatured ?? false, editorsPick: a.isEditorsPick ?? false, breaking: a.isBreaking ?? false },
  };
}

function toPayload(s: EditorState) {
  return {
    title: s.title,
    slug: s.slug || undefined,
    subtitle: s.subtitle,
    excerpt: s.excerpt,
    content: s.content,
    category: s.category,
    subcategory: s.subcategory || undefined,
    author: s.author || undefined,
    tags: s.tags,
    type: s.type,
    featuredImage: s.featuredImageId || undefined,
    gallery: s.galleryIds,
    video: { url: s.videoUrl || undefined, duration: s.videoDuration || undefined },
    sponsoredBy: s.sponsoredBy || undefined,
    seo: {
      title: s.seoTitle,
      description: s.seoDescription,
      canonical: s.canonical || undefined,
      robots: s.robots || undefined,
    },
    flags: s.flags,
  };
}

function LocalizedInput({
  label,
  value,
  onChange,
  textarea,
  placeholderEn,
  placeholderKm,
}: {
  label: string;
  value: Localized;
  onChange: (v: Localized) => void;
  textarea?: boolean;
  placeholderEn?: string;
  placeholderKm?: string;
}) {
  const C = textarea ? Textarea : Input;
  return (
    <div>
      <Label>{label}</Label>
      <div className="space-y-2">
        <C value={value.en} onChange={(e) => onChange({ ...value, en: e.target.value })} placeholder={placeholderEn ?? "English…"} />
        <C value={value.km} onChange={(e) => onChange({ ...value, km: e.target.value })} placeholder={placeholderKm ?? "ខ្មែរ…"} dir="auto" />
      </div>
    </div>
  );
}

function MediaPicker({ open, onClose, onPick, multiple }: { open: boolean; onClose: () => void; onPick: (items: MediaItem[]) => void; multiple?: boolean }) {
  const [page, setPage] = useState(1);
  const { data } = useQuery({
    queryKey: ["media", { page, pageSize: 12 }],
    queryFn: () => api.get<{ items: MediaItem[]; totalPages: number }>(`/admin/media?page=${page}&pageSize=12`),
    enabled: open,
  });
  const [selected, setSelected] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (open) {
      setSelected(new Set());
      setPage(1);
    }
  }, [open]);

  const toggle = (id: string) => {
    if (!multiple) {
      setSelected(new Set([id]));
      return;
    }
    setSelected((s) => {
      const n = new Set(s);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="Choose media"
      wide
      footer={
        <>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button
            disabled={selected.size === 0}
            onClick={() => {
              const picked = (data?.items ?? []).filter((m) => selected.has(m.id));
              onPick(picked);
              onClose();
            }}
          >
            Use {selected.size > 0 ? `${selected.size} ` : ""}selected
          </Button>
        </>
      }
    >
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
        {(data?.items ?? []).map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => toggle(m.id)}
            className={`group relative aspect-video overflow-hidden rounded-md border-2 ${selected.has(m.id) ? "border-accent" : "border-transparent hover:border-line-strong"}`}
          >
            <img src={m.url} alt={m.alt.en || m.alt.km || m.objectKey} className="size-full object-cover" loading="lazy" />
            {selected.has(m.id) && (
              <span className="absolute right-1.5 top-1.5 flex size-5 items-center justify-center rounded-full bg-accent text-[0.625rem] font-bold text-on-accent">
                <Check className="size-3" />
              </span>
            )}
          </button>
        ))}
      </div>
      {data && data.totalPages > 1 && (
        <div className="mt-4 flex justify-center gap-2">
          <Button size="sm" variant="outline" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>Previous</Button>
          <Button size="sm" variant="outline" disabled={page >= data.totalPages} onClick={() => setPage((p) => p + 1)}>Next</Button>
        </div>
      )}
    </Dialog>
  );
}

function BlockEditor({ blocks, onChange }: { blocks: ContentBlock[]; onChange: (b: ContentBlock[]) => void }) {
  const update = (i: number, b: ContentBlock) => {
    onChange(blocks.map((x, j) => (j === i ? b : x)));
  };
  const remove = (i: number) => onChange(blocks.filter((_, j) => j !== i));
  const move = (i: number, dir: -1 | 1) => {
    const j = i + dir;
    if (j < 0 || j >= blocks.length) return;
    const next = [...blocks];
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  };
  const add = (type: ContentBlock["type"]) => {
    let block: ContentBlock;
    switch (type) {
      case "paragraph": block = { type, text: { en: "", km: "" } }; break;
      case "heading": block = { type, text: { en: "", km: "" } }; break;
      case "quote": block = { type, text: { en: "", km: "" }, attribution: { en: "", km: "" } }; break;
      case "list": block = { type, items: [{ en: "", km: "" }, { en: "", km: "" }] }; break;
      case "image": block = { type, image: { src: "", alt: { en: "", km: "" }, width: 1200, height: 675, aspectRatio: "16:9" } }; break;
      case "embed": block = { type, url: "", provider: "" }; break;
      case "divider": block = { type }; break;
      case "callout": block = { type, text: { en: "", km: "" } }; break;
    }
    onChange([...blocks, block]);
  };

  return (
    <div className="space-y-3">
      {blocks.map((b, i) => (
        <div key={i} className="rounded-md border border-line bg-surface p-3">
          <div className="mb-2 flex items-center gap-2">
            <GripVertical className="size-4 cursor-grab text-faint" />
            <span className="text-[0.6875rem] font-bold uppercase tracking-wider text-faint">{b.type}</span>
            <div className="ml-auto flex items-center gap-1">
              <Button size="sm" variant="ghost" onClick={() => move(i, -1)} disabled={i === 0}>↑</Button>
              <Button size="sm" variant="ghost" onClick={() => move(i, 1)} disabled={i === blocks.length - 1}>↓</Button>
              <Button size="sm" variant="ghost" onClick={() => remove(i)}><Trash2 className="size-3.5" /></Button>
            </div>
          </div>
          {b.type === "paragraph" && <LocalizedInput label="Paragraph" value={b.text} onChange={(v) => update(i, { ...b, text: v })} textarea />}
          {b.type === "heading" && <LocalizedInput label="Heading" value={b.text} onChange={(v) => update(i, { ...b, text: v })} />}
          {b.type === "quote" && (
            <div className="space-y-2">
              <LocalizedInput label="Quote" value={b.text} onChange={(v) => update(i, { ...b, text: v })} textarea />
              <LocalizedInput label="Attribution" value={b.attribution ?? { en: "", km: "" }} onChange={(v) => update(i, { ...b, attribution: v })} />
            </div>
          )}
          {b.type === "list" && (
            <div className="space-y-2">
              {b.items.map((it, j) => (
                <div key={j} className="flex items-start gap-2">
                  <span className="mt-2 text-[0.8125rem] text-faint">{j + 1}.</span>
                  <div className="flex-1 space-y-1">
                    <Input value={it.en} onChange={(e) => {
                      const items = b.items.map((x, k) => (k === j ? { ...x, en: e.target.value } : x));
                      update(i, { ...b, items });
                    }} placeholder="English…" />
                    <Input value={it.km} dir="auto" onChange={(e) => {
                      const items = b.items.map((x, k) => (k === j ? { ...x, km: e.target.value } : x));
                      update(i, { ...b, items });
                    }} placeholder="ខ្មែរ…" />
                  </div>
                  <Button size="sm" variant="ghost" onClick={() => update(i, { ...b, items: b.items.filter((_, k) => k !== j) })}><Trash2 className="size-3.5" /></Button>
                </div>
              ))}
              <Button size="sm" variant="outline" onClick={() => update(i, { ...b, items: [...b.items, { en: "", km: "" }] })}><Plus className="size-3.5" /> Add item</Button>
            </div>
          )}
          {b.type === "callout" && <LocalizedInput label="Callout" value={b.text} onChange={(v) => update(i, { ...b, text: v })} textarea />}
          {b.type === "embed" && (
            <div className="space-y-2">
              <Field label="Embed URL">
                <Input value={b.url} onChange={(e) => update(i, { ...b, url: e.target.value })} placeholder="https://…" />
              </Field>
              <Field label="Provider">
                <Input value={b.provider ?? ""} onChange={(e) => update(i, { ...b, provider: e.target.value })} placeholder="youtube / facebook / twitter" />
              </Field>
            </div>
          )}
          {b.type === "image" && (
            <div className="space-y-2">
              <Field label="Image URL">
                <Input value={b.image.src} onChange={(e) => update(i, { ...b, image: { ...b.image, src: e.target.value } })} placeholder="https://… or /api/v1/media/…" />
              </Field>
              <LocalizedInput label="Alt text" value={b.image.alt} onChange={(v) => update(i, { ...b, image: { ...b.image, alt: v } })} />
            </div>
          )}
        </div>
      ))}
      <div className="flex flex-wrap items-center gap-2 rounded-md border border-dashed border-line-strong p-3">
        <span className="text-[0.8125rem] font-semibold text-faint">Add block:</span>
        {BLOCK_TYPES.map((t) => (
          <Button key={t} size="sm" variant="outline" onClick={() => add(t)}>{t}</Button>
        ))}
      </div>
    </div>
  );
}

export function ArticleEditorPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const qc = useQueryClient();
  const { toast } = useToast();
  const [state, setState] = useState<EditorState>(empty);
  const [loaded, setLoaded] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [savedAt, setSavedAt] = useState<Date | null>(null);
  const [showMedia, setShowMedia] = useState(false);
  const [mediaFor, setMediaFor] = useState<"featured" | "gallery">("featured");
  const [showRevisions, setShowRevisions] = useState(false);
  const [showSchedule, setShowSchedule] = useState(false);
  const [scheduleAt, setScheduleAt] = useState("");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const firstRender = useRef(true);

  const { data: article, isLoading } = useQuery({
    queryKey: ["article", id],
    queryFn: () => api.get<Article>(`/admin/articles/${id}`),
    enabled: !!id,
  });

  const { data: categories } = useQuery({ queryKey: ["categories"], queryFn: () => api.get<{ slug: string; name: Localized; parent?: string | null }[]>("/admin/categories") });
  const { data: authors } = useQuery({ queryKey: ["authors"], queryFn: () => api.get<{ slug: string; name: string; nameKhmer: string }[]>("/admin/authors") });
  const { data: tags } = useQuery({ queryKey: ["tags"], queryFn: () => api.get<{ slug: string; name: Localized }[]>("/admin/tags") });
  const { data: revisions } = useQuery({
    queryKey: ["revisions", id],
    queryFn: () => api.get<{ id: string; version: number; editedByName: string; createdAt: string; summary?: string }[]>(`/admin/articles/${id}/revisions`),
    enabled: !!id && showRevisions,
  });

  useEffect(() => {
    if (article && !loaded) {
      setState(toState(article));
      setLoaded(true);
      setDirty(false);
    }
  }, [article, loaded]);

  const save = useCallback(
    async (silent = false) => {
      if (!state.category) {
        if (!silent) toast("error", "Pick a category before saving");
        return;
      }
      setSaving(true);
      try {
        if (id) {
          await api.patch(`/admin/articles/${id}`, toPayload(state));
        } else {
          const created = await api.post<Article>("/admin/articles", toPayload(state));
          navigate(`/articles/${created.id}`, { replace: true });
        }
        setDirty(false);
        setSavedAt(new Date());
        qc.invalidateQueries({ queryKey: ["articles"] });
        if (!silent) toast("success", "Article saved");
      } catch (e) {
        if (!silent) toast("error", (e as Error).message);
      } finally {
        setSaving(false);
      }
    },
    [state, id, navigate, qc, toast],
  );

  // Debounced autosave for drafts.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    if (!id || !dirty || (article && article.status !== "draft" && article.status !== "rejected")) return;
    const t = setTimeout(() => void save(true), 2500);
    return () => clearTimeout(t);
  }, [state, dirty, id, article, save]);

  // Unsaved-changes guard.
  useEffect(() => {
    const handler = (e: BeforeUnloadEvent) => {
      if (dirty) e.preventDefault();
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [dirty]);

  const set = <K extends keyof EditorState>(key: K, value: EditorState[K]) => {
    setState((s) => ({ ...s, [key]: value }));
    setDirty(true);
  };
  const setLoc = <K extends "title" | "subtitle" | "excerpt" | "seoTitle" | "seoDescription">(key: K, v: Localized) => set(key, v as EditorState[K]);

  const invalidate = () => {
    qc.invalidateQueries({ queryKey: ["article", id] });
    qc.invalidateQueries({ queryKey: ["articles"] });
  };

  const action = useMutation({
    mutationFn: ({ op, body }: { op: string; body?: unknown }) => api.post(`/admin/articles/${id}/${op}`, body),
    onSuccess: (data) => {
      toast("success", "Done");
      invalidate();
      setState((s) => ({ ...s, slug: (data as { slug?: string })?.slug ?? s.slug }));
    },
    onError: (e) => toast("error", (e as Error).message),
  });

  const review = useMutation({
    mutationFn: (decision: "approve" | "reject") => api.post(`/admin/articles/${id}/review`, { decision, note: decision === "reject" ? "Rejected from editor" : undefined }),
    onSuccess: () => { toast("success", "Review recorded"); invalidate(); },
    onError: (e) => toast("error", (e as Error).message),
  });

  const restoreRevision = useMutation({
    mutationFn: (revId: string) => api.post(`/admin/articles/${id}/revisions/${revId}/restore`),
    onSuccess: () => { toast("success", "Revision restored"); invalidate(); },
    onError: (e) => toast("error", (e as Error).message),
  });

  const getPreview = useMutation({
    mutationFn: () => api.post<{ token: string }>(`/admin/articles/${id}/preview-token`),
    onSuccess: (d) => setPreviewUrl(`/api/v1/admin/preview/${id}?token=${d.token}`),
    onError: (e) => toast("error", (e as Error).message),
  });

  const status = article?.status ?? "new";
  const topCategories = useMemo(() => (categories ?? []).filter((c) => !c.parent), [categories]);
  const subCategories = useMemo(() => (categories ?? []).filter((c) => c.parent === state.category), [categories, state.category]);

  if (isLoading) {
    return <div className="space-y-4 p-6"><Skeleton className="h-10 w-2/3" /><Skeleton className="h-64 w-full" /></div>;
  }

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3 border-b border-line px-6 py-4">
        <button type="button" onClick={() => navigate("/articles")} className="rounded-md p-1.5 text-ink-soft hover:bg-ink/5" aria-label="Back">
          <ArrowLeft className="size-5" />
        </button>
        <div className="min-w-0 flex-1">
          <p className="truncate font-bold">{state.title.en || state.title.km || "Untitled article"}</p>
          <p className="flex items-center gap-2 text-[0.75rem] text-faint">
            {id ? <>/{article?.slug}</> : "New article"} · <Badge value={status === "new" ? "draft" : status} />
            {savedAt && <span className="text-green-700 dark:text-green-400">Saved {savedAt.toLocaleTimeString()}</span>}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => setShowRevisions((v) => !v)} disabled={!id}><History className="size-4" /> Revisions</Button>
          <Button variant="outline" onClick={() => getPreview.mutate()} disabled={!id}><Eye className="size-4" /> Preview</Button>
          <Button onClick={() => void save()} disabled={saving}><Save className="size-4" /> {saving ? "Saving…" : "Save"}</Button>
        </div>
      </div>

      <div className="grid gap-6 p-6 lg:grid-cols-[1fr_340px]">
        {/* Main editor column */}
        <div className="min-w-0 space-y-5">
          <LocalizedInput label="Title" value={state.title} onChange={(v) => setLoc("title", v)} placeholderEn="Headline (English)" placeholderKm="ចំណងជើង (ខ្មែរ)" />
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Slug" hint="Leave blank to auto-generate">
              <Input value={state.slug} onChange={(e) => set("slug", e.target.value)} placeholder="auto-generated" />
            </Field>
            <Field label="Type">
              <Select value={state.type} onChange={(e) => set("type", e.target.value)}>
                {["news", "opinion", "sponsored", "video", "photo", "feature"].map((t) => <option key={t} value={t}>{t}</option>)}
              </Select>
            </Field>
          </div>
          <LocalizedInput label="Subtitle" value={state.subtitle} onChange={(v) => setLoc("subtitle", v)} textarea />
          <LocalizedInput label="Excerpt" value={state.excerpt} onChange={(v) => setLoc("excerpt", v)} textarea />
          <div>
            <div className="mb-2 flex items-center justify-between">
              <Label>Content</Label>
            </div>
            <BlockEditor blocks={state.content} onChange={(b) => { set("content", b); }} />
          </div>
        </div>

        {/* Publish sidebar */}
        <aside className="space-y-4">
          <div className="rounded-lg border border-line bg-surface p-4">
            <p className="mb-3 text-[0.8125rem] font-bold">Publish</p>
            <div className="space-y-2">
              <Button className="w-full" disabled={!id || !["draft", "approved", "scheduled"].includes(status)} onClick={() => action.mutate({ op: "publish" })}>Publish now</Button>
              <div className="flex gap-2">
                <Button variant="outline" className="flex-1" disabled={!id || !["draft", "approved", "in_review", "scheduled"].includes(status)} onClick={() => { setShowSchedule(true); setScheduleAt(""); }}><CalendarClock className="size-4" /> Schedule</Button>
                <Button variant="outline" className="flex-1" disabled={!id || ["published", "in_review", "approved"].includes(status)} onClick={() => action.mutate({ op: "submit" })}><Send className="size-4" /> Submit</Button>
              </div>
              {status === "in_review" && (
                <div className="flex gap-2">
                  <Button variant="subtle" className="flex-1" onClick={() => review.mutate("approve")}><Check className="size-4" /> Approve</Button>
                  <Button variant="ghost" className="flex-1" onClick={() => review.mutate("reject")}><X className="size-4" /> Reject</Button>
                </div>
              )}
              {status === "published" && (
                <Button variant="outline" className="w-full" onClick={() => action.mutate({ op: "unpublish" })}><X className="size-4" /> Unpublish</Button>
              )}
              {article?.scheduledAt && (
                <p className="rounded bg-blue-600/10 px-2 py-1.5 text-[0.75rem] font-medium text-blue-700 dark:text-blue-400">
                  Scheduled for {new Date(article.scheduledAt).toLocaleString()}
                </p>
              )}
            </div>
          </div>

          <div className="rounded-lg border border-line bg-surface p-4">
            <p className="mb-3 text-[0.8125rem] font-bold">Details</p>
            <div className="space-y-3">
              <Field label="Category">
                <Select value={state.category} onChange={(e) => set("category", e.target.value)}>
                  <option value="">Select…</option>
                  {topCategories.map((c) => <option key={c.slug} value={c.slug}>{c.name.en}</option>)}
                </Select>
              </Field>
              {subCategories.length > 0 && (
                <Field label="Subcategory">
                  <Select value={state.subcategory} onChange={(e) => set("subcategory", e.target.value)}>
                    <option value="">None</option>
                    {subCategories.map((c) => <option key={c.slug} value={c.slug}>{c.name.en}</option>)}
                  </Select>
                </Field>
              )}
              <Field label="Author">
                <Select value={state.author} onChange={(e) => set("author", e.target.value)}>
                  <option value="">Unassigned</option>
                  {authors?.map((a) => <option key={a.slug} value={a.slug}>{a.name}</option>)}
                </Select>
              </Field>
              <Field label="Tags">
                <Select
                  value=""
                  onChange={(e) => {
                    if (e.target.value && !state.tags.includes(e.target.value)) set("tags", [...state.tags, e.target.value]);
                  }}
                >
                  <option value="">Add tag…</option>
                  {tags?.filter((t) => !state.tags.includes(t.slug)).map((t) => <option key={t.slug} value={t.slug}>{t.name.en}</option>)}
                </Select>
                {state.tags.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {state.tags.map((t) => (
                      <span key={t} className="flex items-center gap-1 rounded-full bg-accent-soft px-2 py-0.5 text-[0.75rem] font-semibold text-accent">
                        {t}
                        <button type="button" onClick={() => set("tags", state.tags.filter((x) => x !== t))} aria-label={`Remove ${t}`}><X className="size-3" /></button>
                      </span>
                    ))}
                  </div>
                )}
              </Field>
            </div>
          </div>

          <div className="rounded-lg border border-line bg-surface p-4">
            <p className="mb-3 text-[0.8125rem] font-bold">Featured image</p>
            {article?.featuredImage ? (
              <div className="mb-2 overflow-hidden rounded-md">
                <img src={article.featuredImage.src} alt={article.featuredImage.alt.en} className="aspect-video w-full object-cover" />
              </div>
            ) : (
              <div className="mb-2 flex aspect-video items-center justify-center rounded-md border border-dashed border-line-strong text-faint">
                <ImagePlus className="size-6" />
              </div>
            )}
            <div className="flex gap-2">
              <Button size="sm" variant="outline" className="flex-1" onClick={() => { setMediaFor("featured"); setShowMedia(true); }}>Choose</Button>
              {article?.featuredImage && (
                <Button size="sm" variant="ghost" onClick={() => set("featuredImageId", "")}>Remove</Button>
              )}
            </div>
            {article?.video?.url && (
              <p className="mt-2 truncate text-[0.75rem] text-faint">Video: {article.video.url}</p>
            )}
          </div>

          <div className="rounded-lg border border-line bg-surface p-4">
            <p className="mb-3 text-[0.8125rem] font-bold">Flags</p>
            <label className="flex items-center gap-2 text-[0.8125rem] font-medium">
              <input type="checkbox" checked={state.flags.featured} onChange={(e) => set("flags", { ...state.flags, featured: e.target.checked })} /> Featured
            </label>
            <label className="mt-2 flex items-center gap-2 text-[0.8125rem] font-medium">
              <input type="checkbox" checked={state.flags.editorsPick} onChange={(e) => set("flags", { ...state.flags, editorsPick: e.target.checked })} /> Editor's pick
            </label>
            <label className="mt-2 flex items-center gap-2 text-[0.8125rem] font-medium">
              <input type="checkbox" checked={state.flags.breaking} onChange={(e) => set("flags", { ...state.flags, breaking: e.target.checked })} /> Breaking
            </label>
          </div>

          <div className="rounded-lg border border-line bg-surface p-4">
            <p className="mb-3 text-[0.8125rem] font-bold">SEO</p>
            <div className="space-y-3">
              <LocalizedInput label="SEO title" value={state.seoTitle} onChange={(v) => setLoc("seoTitle", v)} />
              <LocalizedInput label="SEO description" value={state.seoDescription} onChange={(v) => setLoc("seoDescription", v)} textarea />
              <Field label="Canonical URL">
                <Input value={state.canonical} onChange={(e) => set("canonical", e.target.value)} placeholder="https://…" />
              </Field>
              <Field label="Robots">
                <Select value={state.robots || "index,follow"} onChange={(e) => set("robots", e.target.value)}>
                  <option value="index,follow">index, follow</option>
                  <option value="noindex,follow">noindex, follow</option>
                  <option value="noindex,nofollow">noindex, nofollow</option>
                </Select>
              </Field>
            </div>
          </div>
        </aside>
      </div>

      <MediaPicker
        open={showMedia}
        onClose={() => setShowMedia(false)}
        multiple={mediaFor === "gallery"}
        onPick={(items) => {
          if (mediaFor === "featured" && items[0]) set("featuredImageId", items[0].id);
          if (mediaFor === "gallery") set("galleryIds", [...new Set([...state.galleryIds, ...items.map((m) => m.id)])]);
        }}
      />

      <Dialog open={showRevisions} onClose={() => setShowRevisions(false)} title="Revision history" wide>
        <div className="space-y-2">
          {revisions?.map((r) => (
            <div key={r.id} className="flex items-center justify-between rounded-md border border-line px-3 py-2">
              <div>
                <p className="text-[0.8125rem] font-semibold">v{r.version} — {r.editedByName}</p>
                <p className="text-[0.75rem] text-faint">{new Date(r.createdAt).toLocaleString()}{r.summary ? ` · ${r.summary}` : ""}</p>
              </div>
              <Button size="sm" variant="outline" onClick={() => restoreRevision.mutate(r.id)}>Restore</Button>
            </div>
          ))}
          {revisions?.length === 0 && <p className="py-6 text-center text-[0.8125rem] text-faint">No revisions yet</p>}
        </div>
      </Dialog>

      <Dialog
        open={showSchedule}
        onClose={() => setShowSchedule(false)}
        title="Schedule publication"
        footer={
          <>
            <Button variant="outline" onClick={() => setShowSchedule(false)}>Cancel</Button>
            <Button
              disabled={!scheduleAt || new Date(scheduleAt).getTime() <= Date.now()}
              onClick={() => { action.mutate({ op: "schedule", body: { at: new Date(scheduleAt).toISOString() } }); setShowSchedule(false); }}
            >
              Schedule
            </Button>
          </>
        }
      >
        <label className="mb-1.5 block text-[0.8125rem] font-semibold">Publish at (Asia/Phnom_Penh)</label>
        <input type="datetime-local" value={scheduleAt} onChange={(e) => setScheduleAt(e.target.value)} className="h-9 w-full rounded-md border border-line-strong bg-surface px-3 text-[0.875rem]" />
        {scheduleAt && new Date(scheduleAt).getTime() <= Date.now() && (
          <p className="mt-1.5 text-[0.75rem] text-red-600 dark:text-red-400">Choose a time in the future</p>
        )}
      </Dialog>

      <Dialog open={!!previewUrl} onClose={() => setPreviewUrl(null)} title="Article preview" wide>
        <p className="mb-3 text-[0.8125rem] text-muted">This preview link is token-protected and only shows the current saved version.</p>
        <div className="flex items-center gap-2">
          <Input readOnly value={previewUrl ?? ""} />
          <Button variant="outline" onClick={() => { navigator.clipboard?.writeText(`${window.location.origin}${previewUrl}`).then(() => toast("success", "Link copied")); }}>
            <ExternalLink className="size-4" /> Copy
          </Button>
        </div>
      </Dialog>
    </div>
  );
}
