import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useContent } from "@/lib/content";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Admin sign in — Lover of Deen Institution Online" },
      { name: "description", content: "Sign in to manage the Lover of Deen website." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Admin sign in — Lover of Deen" },
      { property: "og:description", content: "Sign in to manage the Lover of Deen website." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const settings = useContent("settings");
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ kind: "error" | "info"; text: string } | null>(null);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    const email = `${username.trim().toLowerCase().replace(/[^a-z0-9._-]/g, "")}@admin.loverofdeen.app`;
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) return setMsg({ kind: "error", text: "Wrong username or password." });
    navigate({ to: "/admin" });
  }

  return (
    <div className="islamic-pattern flex min-h-screen items-center justify-center bg-primary px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-gold/50 bg-card p-8 shadow-elegant">
        <img src={settings.logo} alt="Lover of Deen logo" className="mx-auto h-28 w-auto" />
        <h1 className="mt-6 text-center font-display text-2xl font-bold text-primary">Admin sign in</h1>
        <p className="mt-2 text-center text-sm text-muted-foreground">
          Manage every page of your website.
        </p>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <label className="block text-sm font-medium">Username
            <input type="text" autoComplete="username" autoCapitalize="none" required value={username} onChange={(e) => setUsername(e.target.value)} className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2.5 outline-hidden focus:ring-2 focus:ring-gold" />
          </label>
          <label className="block text-sm font-medium">Password
            <input type="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2.5 outline-hidden focus:ring-2 focus:ring-gold" />
          </label>
          {msg && <p className={`rounded-lg px-3 py-2 text-sm ${msg.kind === "error" ? "bg-destructive/10 text-destructive" : "bg-gold/15 text-primary"}`}>{msg.text}</p>}
          <button disabled={busy} className="w-full rounded-full bg-gold-gradient py-3 font-display text-sm font-bold tracking-wider text-accent-foreground shadow-elegant disabled:opacity-60">
            {busy ? "Please wait…" : "Sign in"}
          </button>
        </form>
      </div>
    </div>
  );
}
