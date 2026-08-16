import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { FileText, Eye, Clock, PenLine, MessageSquare, TrendingUp, Users, Megaphone } from "lucide-react";
import { api } from "@/lib/api";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardBody, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Article } from "@/lib/types";

interface DashboardStats {
  articles: { total: number; publishedToday: number; drafts: number; scheduled: number; published: number };
  views: { today: number; week: number };
  engagement: { pendingComments: number };
  ads: { active: number };
  team: { authors: number; activeUsers: number };
  topArticle: Article | null;
}

export function DashboardPage() {
  const { data: stats, isLoading } = useQuery({ queryKey: ["analytics", "dashboard"], queryFn: () => api.get<DashboardStats>("/admin/analytics/dashboard") });
  const { data: viewsSeries } = useQuery({ queryKey: ["analytics", "views"], queryFn: () => api.get<{ day: string; views: number }[]>("/admin/analytics/views?days=14") });
  const { data: publishedSeries } = useQuery({ queryKey: ["analytics", "published"], queryFn: () => api.get<{ day: string; count: number }[]>("/admin/analytics/published?days=14") });
  const { data: categoryPerf } = useQuery({ queryKey: ["analytics", "categories"], queryFn: () => api.get<{ category: { en: string; km: string }; slug: string; views: number; articles: number }[]>("/admin/analytics/categories") });

  const cards = [
    { label: "Published today", value: stats?.articles.publishedToday, icon: FileText },
    { label: "Drafts", value: stats?.articles.drafts, icon: PenLine },
    { label: "Scheduled", value: stats?.articles.scheduled, icon: Clock },
    { label: "Total articles", value: stats?.articles.total, icon: FileText },
    { label: "Views today", value: stats?.views.today, icon: Eye },
    { label: "Views this week", value: stats?.views.week, icon: TrendingUp },
    { label: "Pending comments", value: stats?.engagement.pendingComments, icon: MessageSquare },
    { label: "Active ads", value: stats?.ads.active, icon: Megaphone },
  ];

  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="A live view of the newsroom"
        actions={
          <>
            <Link to="/breaking-news"><Button variant="subtle">+ Breaking news</Button></Link>
            <Link to="/articles/new"><Button>+ Create article</Button></Link>
          </>
        }
      />

      <div className="grid gap-4 p-6 sm:grid-cols-2 lg:grid-cols-4">
        {isLoading
          ? Array.from({ length: 8 }).map((_, i) => <Skeleton key={i} className="h-24" />)
          : cards.map((c) => (
              <Card key={c.label}>
                <CardBody className="flex items-center gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-md bg-accent-soft text-accent">
                    <c.icon className="size-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-[0.75rem] font-medium text-muted">{c.label}</p>
                    <p className="text-2xl font-bold tabular-nums">{c.value ?? "—"}</p>
                  </div>
                </CardBody>
              </Card>
            ))}
      </div>

      <div className="grid gap-4 p-6 pt-0 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Views — last 14 days</CardTitle></CardHeader>
          <CardBody>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={viewsSeries ?? []}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-line)" />
                <XAxis dataKey="day" tick={{ fontSize: 11 }} stroke="var(--color-faint)" />
                <YAxis tick={{ fontSize: 11 }} stroke="var(--color-faint)" />
                <Tooltip />
                <Line type="monotone" dataKey="views" stroke="#a8441d" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>

        <Card>
          <CardHeader><CardTitle>Articles published — last 14 days</CardTitle></CardHeader>
          <CardBody>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={publishedSeries ?? []}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-line)" />
                <XAxis dataKey="day" tick={{ fontSize: 11 }} stroke="var(--color-faint)" />
                <YAxis tick={{ fontSize: 11 }} stroke="var(--color-faint)" />
                <Tooltip />
                <Bar dataKey="count" fill="#a8441d" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>

        <Card>
          <CardHeader><CardTitle>Top article</CardTitle></CardHeader>
          <CardBody>
            {stats?.topArticle ? (
              <div className="flex gap-4">
                {stats.topArticle.featuredImage && (
                  <img src={stats.topArticle.featuredImage.src} alt="" className="h-20 w-32 shrink-0 rounded object-cover" />
                )}
                <div className="min-w-0">
                  <Badge value={stats.topArticle.status ?? "published"} />
                  <p className="mt-1 font-semibold leading-snug">{stats.topArticle.title.en || stats.topArticle.title.km}</p>
                  <p className="mt-1 text-[0.75rem] text-faint">{stats.topArticle.views.toLocaleString()} views</p>
                </div>
              </div>
            ) : (
              <p className="py-8 text-center text-[0.8125rem] text-faint">No published articles yet</p>
            )}
          </CardBody>
        </Card>

        <Card>
          <CardHeader><CardTitle>Traffic by category</CardTitle></CardHeader>
          <CardBody>
            {categoryPerf && categoryPerf.length > 0 ? (
              <ul className="space-y-3">
                {categoryPerf.slice(0, 6).map((c) => {
                  const max = Math.max(...categoryPerf.map((x) => x.views), 1);
                  return (
                    <li key={c.slug}>
                      <div className="mb-1 flex items-center justify-between text-[0.8125rem]">
                        <span className="font-medium">{c.category.en || c.category.km}</span>
                        <span className="text-faint">{c.views.toLocaleString()}</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-line">
                        <div className="h-1.5 rounded-full bg-accent" style={{ width: `${(c.views / max) * 100}%` }} />
                      </div>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="py-8 text-center text-[0.8125rem] text-faint">No data yet</p>
            )}
          </CardBody>
        </Card>
      </div>

      <div className="px-6 pb-6">
        <Card>
          <CardHeader><CardTitle>Newsroom at a glance</CardTitle></CardHeader>
          <CardBody className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div>
              <p className="text-[0.75rem] text-muted">Active authors</p>
              <p className="text-xl font-bold">{stats?.team.authors ?? "—"}</p>
            </div>
            <div>
              <p className="text-[0.75rem] text-muted">Active users</p>
              <p className="text-xl font-bold">{stats?.team.activeUsers ?? "—"}</p>
            </div>
            <div>
              <p className="text-[0.75rem] text-muted">Total published</p>
              <p className="text-xl font-bold">{stats?.articles.published ?? "—"}</p>
            </div>
            <div>
              <p className="text-[0.75rem] text-muted">Team</p>
              <p className="flex items-center gap-1 text-xl font-bold"><Users className="size-5 text-accent" /></p>
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
