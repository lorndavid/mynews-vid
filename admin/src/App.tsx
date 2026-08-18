import { Navigate, Route, Routes } from "react-router-dom";
import { AppLayout } from "./components/layout/app-layout";
import { useAuth } from "./lib/auth";
import { LoginPage } from "./pages/login";
import { DashboardPage } from "./pages/dashboard";
import { ArticlesPage } from "./pages/articles-list";
import { ArticleEditorPage } from "./pages/article-editor";
import { MediaPage } from "./pages/media";
import { CategoriesPage } from "./pages/categories";
import { TagsPage } from "./pages/tags";
import { AuthorsPage } from "./pages/authors";
import { CommentsPage } from "./pages/comments";
import { AdsPage } from "./pages/ads";
import { BreakingNewsPage } from "./pages/breaking-news";
import { LiveTickerPage } from "./pages/live-ticker";
import { UsersPage } from "./pages/users";
import { AnalyticsPage } from "./pages/analytics";
import { SettingsPage } from "./pages/settings";
import { AuditPage } from "./pages/audit";

function RequireAuth({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="flex h-screen items-center justify-center text-[0.875rem] text-faint">Loading…</div>;
  if (!user) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

export function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route
        element={
          <RequireAuth>
            <AppLayout />
          </RequireAuth>
        }
      >
        <Route path="/" element={<DashboardPage />} />
        <Route path="/articles" element={<ArticlesPage />} />
        <Route path="/articles/new" element={<ArticleEditorPage />} />
        <Route path="/articles/:id" element={<ArticleEditorPage />} />
        <Route path="/media" element={<MediaPage />} />
        <Route path="/categories" element={<CategoriesPage />} />
        <Route path="/tags" element={<TagsPage />} />
        <Route path="/authors" element={<AuthorsPage />} />
        <Route path="/comments" element={<CommentsPage />} />
        <Route path="/ads" element={<AdsPage />} />
        <Route path="/breaking-news" element={<BreakingNewsPage />} />
        <Route path="/live-ticker" element={<LiveTickerPage />} />
        <Route path="/users" element={<UsersPage />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/audit" element={<AuditPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
