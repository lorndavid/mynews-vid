import { useMemo, useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  LayoutDashboard, FileText, Image as ImageIcon, FolderTree, Tags as TagsIcon, Users as UsersIcon, MessageSquare,
  Megaphone, Zap, BarChart3, Settings as SettingsIcon, ScrollText, Bell, LogOut, Search, Moon, Sun, Monitor, ChevronLeft, Menu,
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { useTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";
import type { Notification } from "@/lib/types";

const NAV = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/articles", label: "Articles", icon: FileText },
  { to: "/media", label: "Media", icon: ImageIcon },
  { to: "/categories", label: "Categories", icon: FolderTree },
  { to: "/tags", label: "Tags", icon: TagsIcon },
  { to: "/authors", label: "Authors", icon: UsersIcon },
  { to: "/comments", label: "Comments", icon: MessageSquare },
  { to: "/ads", label: "Advertisements", icon: Megaphone },
  { to: "/breaking-news", label: "Breaking News", icon: Zap },
  { to: "/users", label: "Users", icon: UsersIcon },
  { to: "/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/settings", label: "Settings", icon: SettingsIcon },
  { to: "/audit", label: "Audit Logs", icon: ScrollText },
];

function NotificationsBell() {
  const [open, setOpen] = useState(false);
  const { data } = useQuery({
    queryKey: ["notifications"],
    queryFn: () => api.get<{ items: Notification[]; unread: number }>("/admin/notifications?limit=8"),
    refetchInterval: 60_000,
  });
  const unread = data?.unread ?? 0;

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Notifications"
        className="relative rounded-md p-2 text-ink-soft hover:bg-ink/5 dark:hover:bg-white/5"
      >
        <Bell className="size-[18px]" />
        {unread > 0 && (
          <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[0.625rem] font-bold text-on-accent">
            {unread > 9 ? "9+" : unread}
          </span>
        )}
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 z-50 mt-1 w-80 overflow-hidden rounded-md border border-line bg-surface shadow-xl">
            <div className="border-b border-line px-3 py-2 text-[0.8125rem] font-bold">Notifications</div>
            <div className="max-h-80 overflow-y-auto">
              {data?.items.length === 0 && <p className="px-3 py-6 text-center text-[0.8125rem] text-faint">No notifications</p>}
              {data?.items.map((n) => (
                <div key={n.id} className={cn("border-b border-line/60 px-3 py-2.5", !n.read && "bg-accent-soft/40")}>
                  <p className="text-[0.8125rem] font-semibold">{n.title.en || n.title.km}</p>
                  <p className="text-[0.75rem] text-muted">{n.message.en || n.message.km}</p>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function ThemeMenu() {
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const options = [
    { value: "light", label: "Light", icon: Sun },
    { value: "dark", label: "Dark", icon: Moon },
    { value: "system", label: "System", icon: Monitor },
  ] as const;
  return (
    <div className="relative">
      <button type="button" onClick={() => setOpen((v) => !v)} aria-label="Theme" className="rounded-md p-2 text-ink-soft hover:bg-ink/5 dark:hover:bg-white/5">
        {theme === "dark" ? <Moon className="size-[18px]" /> : theme === "light" ? <Sun className="size-[18px]" /> : <Monitor className="size-[18px]" />}
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 z-50 mt-1 w-36 rounded-md border border-line bg-surface p-1 shadow-xl">
            {options.map((o) => (
              <button
                key={o.value}
                type="button"
                onClick={() => {
                  setTheme(o.value);
                  setOpen(false);
                }}
                className={cn(
                  "flex w-full items-center gap-2 rounded px-2.5 py-1.5 text-[0.8125rem] font-medium",
                  theme === o.value ? "bg-accent-soft text-accent" : "text-ink-soft hover:bg-ink/5",
                )}
              >
                <o.icon className="size-4" /> {o.label}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function QuickSearch() {
  const [q, setQ] = useState("");
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const { data: articles } = useQuery({
    queryKey: ["quick-search", q],
    queryFn: () => api.get<{ items: { id: string; title: { en: string; km: string }; slug: string }[] }>(`/admin/articles?q=${encodeURIComponent(q)}&pageSize=5`),
    enabled: q.trim().length > 1,
  });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setOpen(false);
    navigate(`/articles?q=${encodeURIComponent(q)}`);
  };

  return (
    <div className="relative hidden sm:block">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex h-9 w-64 items-center gap-2 rounded-md border border-line bg-surface px-3 text-[0.8125rem] text-faint hover:border-line-strong"
      >
        <Search className="size-4" />
        Search admin…
        <kbd className="ml-auto rounded border border-line bg-paper px-1.5 py-0.5 text-[0.625rem] text-faint">⌘K</kbd>
      </button>
      {open && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 p-4 pt-[10vh]" onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}>
          <div className="w-full max-w-md overflow-hidden rounded-lg border border-line bg-surface shadow-2xl">
            <form onSubmit={submit} className="flex items-center gap-2 border-b border-line px-3">
              <Search className="size-4 text-faint" />
              <input
                autoFocus
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search articles…"
                className="h-11 flex-1 bg-transparent text-[0.875rem] outline-none placeholder:text-faint"
              />
              <button type="button" onClick={() => setOpen(false)} className="text-[0.6875rem] text-faint">ESC</button>
            </form>
            <div className="max-h-72 overflow-y-auto p-1.5">
              {articles?.items.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    navigate(`/articles/${a.id}`);
                  }}
                  className="flex w-full items-center justify-between rounded px-3 py-2 text-left text-[0.8125rem] hover:bg-ink/5 dark:hover:bg-white/5"
                >
                  <span className="truncate font-medium text-ink">{a.title.en || a.title.km}</span>
                  <span className="ml-3 shrink-0 text-faint">Edit</span>
                </button>
              ))}
              {q.trim().length > 1 && articles && articles.items.length === 0 && (
                <p className="px-3 py-4 text-center text-[0.8125rem] text-faint">No articles match “{q}”</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function AppLayout() {
  const { user, logout } = useAuth();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const initials = useMemo(() => user?.name?.split(" ").map((p) => p[0]).slice(0, 2).join("") ?? "?", [user]);

  const sidebar = (
    <div className={cn("flex h-full flex-col border-r border-line bg-surface", collapsed ? "w-14" : "w-60")}>
      <div className={cn("flex items-center gap-2 border-b border-line px-4 py-4", collapsed && "justify-center px-2")}>
        <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-accent font-serif text-sm font-bold text-on-accent">S</div>
        {!collapsed && (
          <div>
            <p className="font-serif text-[0.9375rem] font-bold leading-none">Sovann</p>
            <p className="text-[0.6875rem] text-faint">Admin</p>
          </div>
        )}
      </div>
      <nav className="flex-1 space-y-0.5 overflow-y-auto p-2" aria-label="Admin">
        {NAV.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            title={item.label}
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-2.5 rounded-md px-2.5 py-2 text-[0.8125rem] font-semibold transition-colors",
                isActive ? "bg-accent-soft text-accent" : "text-ink-soft hover:bg-ink/5 dark:hover:bg-white/5",
                collapsed && "justify-center px-0",
              )
            }
          >
            <item.icon className="size-[17px] shrink-0" />
            {!collapsed && <span className="truncate">{item.label}</span>}
          </NavLink>
        ))}
      </nav>
      <div className="border-t border-line p-2">
        <div className={cn("flex items-center gap-2.5 rounded-md px-2 py-2", collapsed && "justify-center")}>
          <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-accent-soft text-[0.6875rem] font-bold text-accent">{initials}</div>
          {!collapsed && (
            <div className="min-w-0 flex-1">
              <p className="truncate text-[0.8125rem] font-semibold">{user?.name}</p>
              <p className="truncate text-[0.6875rem] text-faint">{user?.role.replace(/_/g, " ")}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex h-full">
      <div className={cn("hidden md:block", collapsed ? "w-14" : "w-60", "transition-[width] duration-200")}>{sidebar}</div>
      {mobileOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMobileOpen(false)} />
          <div className="absolute inset-y-0 left-0">{sidebar}</div>
        </div>
      )}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-14 items-center gap-2 border-b border-line bg-paper/90 px-4 backdrop-blur">
          <button type="button" className="rounded-md p-1.5 text-ink-soft hover:bg-ink/5 md:hidden" onClick={() => setMobileOpen(true)} aria-label="Open menu">
            <Menu className="size-5" />
          </button>
          <button
            type="button"
            className="hidden rounded-md p-1.5 text-ink-soft hover:bg-ink/5 md:block"
            onClick={() => setCollapsed((v) => !v)}
            aria-label="Toggle sidebar"
          >
            <ChevronLeft className={cn("size-5 transition-transform", collapsed && "rotate-180")} />
          </button>
          <QuickSearch />
          <div className="ml-auto flex items-center gap-1">
            <NotificationsBell />
            <ThemeMenu />
            <button type="button" onClick={() => void logout()} aria-label="Log out" className="rounded-md p-2 text-ink-soft hover:bg-ink/5 dark:hover:bg-white/5">
              <LogOut className="size-[18px]" />
            </button>
          </div>
        </header>
        <main className="min-w-0 flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
