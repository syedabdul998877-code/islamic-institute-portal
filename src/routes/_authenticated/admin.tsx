import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import { ExternalLink, LayoutDashboard, Loader2, LogOut, RotateCcw, Save } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { contentQuery } from "@/lib/content";
import { mergeWithDefaults } from "@/lib/admin-content";
import { defaults, sectionLabels, type ContentKey } from "@/components/site/data";
import { ContentEditor } from "@/components/admin/ContentEditor";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({
    meta: [
      { title: "Admin panel — Lover of Deen" },
      { name: "description", content: "Edit every page of the Lover of Deen website." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Admin panel — Lover of Deen" },
      { property: "og:description", content: "Edit every page of the Lover of Deen website." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AdminPage,
});

const keys = Object.keys(defaults) as ContentKey[];

function AdminPage() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const role = useQuery({
    queryKey: ["is_admin"],
    queryFn: async () => {
      const { data: u } = await supabase.auth.getUser();
      if (!u.user) return { admin: false, email: "" };
      const { data } = await supabase.from("user_roles").select("role").eq("user_id", u.user.id).eq("role", "admin").maybeSingle();
      return { admin: !!data, email: u.user.email ?? "" };
    },
  });
  const content = useQuery(contentQuery);
  const [active, setActive] = useState<ContentKey>("settings");
  const [drafts, setDrafts] = useState<Partial<Record<ContentKey, unknown>>>({});
  const [saving, setSaving] = useState(false);

  const current = useMemo(() => drafts[active] ?? mergeWithDefaults(defaults[active], content.data?.[active]), [drafts, active, content.data]);
  const dirty = Object.keys(drafts).length > 0;

  useEffect(() => {
    if (!dirty) return undefined;
    const h = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [dirty]);

  async function save() {
    setSaving(true);
    const rows = Object.entries(drafts).map(([key, data]) => ({ key, data: data as never, updated_at: new Date().toISOString() }));
    const { error } = await supabase.from("site_content").upsert(rows);
    setSaving(false);
    if (error) { toast.error("Could not save. Please try again."); return; }
    setDrafts({});
    await queryClient.invalidateQueries({ queryKey: contentQuery.queryKey });
    toast.success("Saved — your website is updated for everyone");
  }

  async function signOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    navigate({ to: "/auth", replace: true });
  }

  if (role.isLoading || content.isLoading) {
    return <div className="flex min-h-screen items-center justify-center bg-background"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  }
  if (!role.data?.admin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-4">
        <div className="max-w-md rounded-2xl border border-border bg-card p-8 text-center shadow-elegant">
          <h1 className="font-display text-xl font-bold text-primary">Admin access needed</h1>
          <p className="mt-2 text-sm text-muted-foreground">You are signed in as {role.data?.email}, but this account is not an admin.</p>
          <button onClick={signOut} className="mt-6 rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground">Sign out</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 border-b border-gold/40 bg-primary text-primary-foreground shadow-elegant">
        <div className="h-1 bg-gold-gradient" />
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gold-gradient text-accent-foreground"><LayoutDashboard className="h-5 w-5" /></span>
            <div className="min-w-0">
              <p className="font-display text-base font-bold tracking-wide text-gold">Admin Panel</p>
              <p className="truncate text-xs text-primary-foreground/70">{role.data.email}</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link to="/" target="_blank" className="inline-flex items-center gap-1.5 rounded-full border border-gold/50 px-4 py-2 text-xs font-semibold hover:bg-white/10"><ExternalLink className="h-4 w-4" /> View site</Link>
            <button onClick={signOut} className="inline-flex items-center gap-1.5 rounded-full border border-gold/50 px-4 py-2 text-xs font-semibold hover:bg-white/10"><LogOut className="h-4 w-4" /> Sign out</button>
            <button onClick={save} disabled={!dirty || saving} className="inline-flex items-center gap-1.5 rounded-full bg-gold-gradient px-5 py-2 text-xs font-bold tracking-wide text-accent-foreground shadow-elegant disabled:opacity-50">
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />} {dirty ? "Save changes" : "All saved"}
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[260px_minmax(0,1fr)]">
        <nav aria-label="Sections" className="lg:sticky lg:top-24 lg:self-start">
          <div className="flex gap-2 overflow-x-auto rounded-2xl border border-border bg-card p-2 shadow-elegant lg:flex-col">
            {keys.map((k) => (
              <button key={k} onClick={() => setActive(k)} className={`shrink-0 rounded-xl px-4 py-2.5 text-left text-sm font-medium transition ${active === k ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted"}`}>
                {sectionLabels[k]}{drafts[k] !== undefined && <span className="ml-2 inline-block h-2 w-2 rounded-full bg-gold" aria-label="unsaved" />}
              </button>
            ))}
          </div>
        </nav>

        <section className="rounded-2xl border border-border bg-card p-5 shadow-elegant sm:p-8">
          <div className="mb-6 grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3 border-b border-border pb-5">
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Editing</p>
              <h1 className="truncate font-display text-2xl font-bold text-primary">{sectionLabels[active]}</h1>
            </div>
            <button
              onClick={() => { if (confirm("Reset this section to the original content? You still need to save.")) setDrafts((d) => ({ ...d, [active]: structuredClone(defaults[active]) })); }}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground hover:bg-muted"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </button>
          </div>
          <ContentEditor value={current} template={defaults[active]} onChange={(v) => setDrafts((d) => ({ ...d, [active]: v }))} />
        </section>
      </div>
    </div>
  );
}
