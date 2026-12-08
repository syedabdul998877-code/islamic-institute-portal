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
  const [mode, setMode] = useState<"in" | "up">("in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ kind: "error" | "info"; text: string } | null>(null);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    if (mode === "in") {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      setBusy(false);
      if (error) return setMsg({ kind: "error", text: error.message });
      navigate({ to: "/admin" });
    } else {
      const { data, error } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: `${window.location.origin}/auth` } });
      setBusy(false);
      if (error) return setMsg({ kind: "error", text: error.message });
      if (data.session) navigate({ to: "/admin" });
      else setMsg({ kind: "info", text: "Check your email to confirm your account, then sign in." });
    }
  }

  return (
    <div className="islamic-pattern flex min-h-screen items-center justify-center bg-primary px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-gold/50 bg-card p-8 shadow-elegant">
        <img src={settings.logo} alt="Lover of Deen logo" className="mx-auto h-28 w-auto" />
        <h1 className="mt-6 text-center font-display text-2xl font-bold text-primary">{mode === "in" ? "Admin sign in" : "Create admin account"}</h1>
        <p className="mt-2 text-center text-sm text-muted-foreground">
          {mode === "in" ? "Manage every page of your website." : "The first account created becomes the site admin."}
        </p>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <label className="block text-sm font-medium">Email
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2.5 outline-hidden focus:ring-2 focus:ring-gold" />
          </label>
          <label className="block text-sm font-medium">Password
            <input type="password" required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2.5 outline-hidden focus:ring-2 focus:ring-gold" />
          </label>
          {msg && <p className={`rounded-lg px-3 py-2 text-sm ${msg.kind === "error" ? "bg-destructive/10 text-destructive" : "bg-gold/15 text-primary"}`}>{msg.text}</p>}
          <button disabled={busy} className="w-full rounded-full bg-gold-gradient py-3 font-display text-sm font-bold tracking-wider text-accent-foreground shadow-elegant disabled:opacity-60">
            {busy ? "Please wait…" : mode === "in" ? "Sign in" : "Create account"}
          </button>
        </form>
        <button type="button" onClick={() => { setMode(mode === "in" ? "up" : "in"); setMsg(null); }} className="mt-4 w-full text-center text-sm text-primary underline-offset-4 hover:underline">
          {mode === "in" ? "No account yet? Create one" : "Already have an account? Sign in"}
        </button>
      </div>
    </div>
  );
}
