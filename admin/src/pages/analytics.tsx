import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { Eye, FileText, Users as UsersIcon, Megaphone } from "lucide-react";
import { api } from "@/lib/api";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardBody, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { Article } from "@/lib/types";

interface AdPerf { name: string; placement: string; impressions: number; clicks: number; ctr: number }

export function AnalyticsPage() {
  const { data: views, isLoading } = useQuery({ queryKey: ["analytics", "views"], queryFn: () => api.get<{ day: string; views: number }[]>("/admin/analytics/views?days=30") });
  const { data: topArticles } = useQuery({ queryKey: ["analytics", "top"], queryFn: () => api.get<Article[]>("/admin/analytics/top-articles?limit=10") });
  const { data: authorPerf } = useQuery({ queryKey: ["analytics", "authors"], queryFn: () => api.get<{ author: string; slug: string; views: number; articles: number }[]>("/admin/analytics/authors") });
  const { data: adPerf } = useQuery({ queryKey: ["analytics", "ads"], queryFn: () => api.get<AdPerf[]>("/admin/analytics/ads") });

  return (
    <div>
      <PageHeader title="Analytics" description="Real traffic data from the public site" />

      <div className="grid gap-4 p-6 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Views — last 30 days</CardTitle></CardHeader>
          <CardBody>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={views ?? []}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-line)" />
                <XAxis dataKey="day" tick={{ fontSize: 10 }} stroke="var(--color-faint)" />
                <YAxis tick={{ fontSize: 10 }} stroke="var(--color-faint)" />
                <Tooltip />
                <Line type="monotone" dataKey="views" stroke="#a8441d" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>

        <Card>
          <CardHeader><CardTitle>Ad performance</CardTitle></CardHeader>
          <CardBody>
            {isLoading ? <Skeleton className="h-56" /> : !adPerf || adPerf.length === 0 ? (
              <p className="py-10 text-center text-[0.8125rem] text-faint">No ad data yet</p>
            ) : (
              <div className="space-y-3">
                {adPerf.map((a) => (
                  <div key={a.name} className="flex items-center justify-between gap-3 text-[0.8125rem]">
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-semibold">{a.name}</p>
                      <p className="text-[0.6875rem] text-faint">{a.placement}</p>
                    </div>
                    <span className="tabular-nums text-faint">{a.impressions.toLocaleString()} impr</span>
                    <span className="tabular-nums text-faint">{a.clicks.toLocaleString()} clk</span>
                    <span className="w-14 text-right font-semibold tabular-nums">{a.ctr}%</span>
                  </div>
                ))}
              </div>
            )}
          </CardBody>
        </Card>

        <Card>
          <CardHeader><CardTitle>Top articles</CardTitle></CardHeader>
          <CardBody>
            {topArticles && topArticles.length > 0 ? (
              <ul className="divide-y divide-line">
                {topArticles.map((a, i) => (
                  <li key={a.id} className="flex items-center gap-3 py-2.5">
                    <span className="w-6 text-center font-serif text-lg font-bold text-faint">{String(i + 1).padStart(2, "0")}</span>
                    <Link to={`/articles/${a.id}`} className="min-w-0 flex-1 truncate text-[0.8125rem] font-semibold hover:text-accent">{a.title.en || a.title.km}</Link>
                    <span className="flex shrink-0 items-center gap-1 text-[0.75rem] tabular-nums text-faint"><Eye className="size-3.5" />{a.views.toLocaleString()}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="py-10 text-center text-[0.8125rem] text-faint">No published articles yet</p>
            )}
          </CardBody>
        </Card>

        <Card>
          <CardHeader><CardTitle>Author performance</CardTitle></CardHeader>
          <CardBody>
            {authorPerf && authorPerf.length > 0 ? (
              <div className="space-y-3">
                {authorPerf.map((a) => (
                  <div key={a.slug} className="flex items-center gap-3 text-[0.8125rem]">
                    <span className="w-6 text-center font-serif text-lg font-bold text-faint">{String(authorPerf.indexOf(a) + 1).padStart(2, "0")}</span>
                    <span className="min-w-0 flex-1 truncate font-semibold">{a.author}</span>
                    <span className="text-[0.75rem] text-faint">{a.articles} articles</span>
                    <span className="flex items-center gap-1 tabular-nums text-faint"><Eye className="size-3.5" />{a.views.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="py-10 text-center text-[0.8125rem] text-faint">No data yet</p>
            )}
          </CardBody>
        </Card>
      </div>

      <div className="px-6 pb-6">
        <Card>
          <CardHeader><CardTitle>Category views</CardTitle></CardHeader>
          <CardBody>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={(topArticles ?? []).slice(0, 6).map((a) => ({ name: a.category, views: a.views }))}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-line)" />
                <XAxis dataKey="name" tick={{ fontSize: 10 }} stroke="var(--color-faint)" />
                <YAxis tick={{ fontSize: 10 }} stroke="var(--color-faint)" />
                <Tooltip />
                <Bar dataKey="views" fill="#a8441d" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-4 px-6 pb-6 sm:grid-cols-3">
        <div className="flex items-center gap-3 rounded-lg border border-line bg-surface p-4">
          <Eye className="size-5 text-accent" />
          <div><p className="text-[0.75rem] text-muted">Views tracked</p><p className="text-lg font-bold tabular-nums">{views?.reduce((s, v) => s + v.views, 0).toLocaleString() ?? "—"}</p></div>
        </div>
        <div className="flex items-center gap-3 rounded-lg border border-line bg-surface p-4">
          <FileText className="size-5 text-accent" />
          <div><p className="text-[0.75rem] text-muted">Top articles listed</p><p className="text-lg font-bold tabular-nums">{topArticles?.length ?? 0}</p></div>
        </div>
        <div className="flex items-center gap-3 rounded-lg border border-line bg-surface p-4">
          <Megaphone className="size-5 text-accent" />
          <div><p className="text-[0.75rem] text-muted">Ad campaigns tracked</p><p className="text-lg font-bold tabular-nums">{adPerf?.length ?? 0}</p></div>
        </div>
      </div>
    </div>
  );
}
