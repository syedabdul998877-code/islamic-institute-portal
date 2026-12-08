import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { useContent } from "@/lib/content";
import { navLinks } from "./data";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const settings = useContent("settings");
  return (
    <header className="sticky top-0 z-50 border-b-2 border-gold/60 bg-card/95 backdrop-blur-md">
      <div className="h-1 bg-gold-gradient" />
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 sm:px-6">
        <Link to="/" className="flex shrink-0 items-center gap-3" aria-label="Lover of Deen Institution Online — Home">
          <img src={settings.logo} alt="Lover of Deen Institution Online logo" width={1147} height={1371} decoding="async" fetchPriority="high" className="h-[72px] w-auto sm:h-[88px]" />
        </Link>
        <div className="flex items-center gap-3">
          <Link to="/donate" className="hidden sm:inline-block rounded-full bg-gold-gradient px-5 py-2.5 font-display text-[13px] font-bold tracking-wider text-accent-foreground shadow-elegant transition-transform hover:scale-105">
            Donate
          </Link>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className="flex h-12 w-12 flex-col items-center justify-center gap-1.5 rounded-lg border-2 border-gold bg-primary shadow-elegant "
        >
          <span className={`h-0.5 w-6 rounded bg-gold transition-transform ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`h-0.5 w-6 rounded bg-gold transition-opacity ${open ? "opacity-0" : ""}`} />
          <span className={`h-0.5 w-6 rounded bg-gold transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-gold/40 bg-primary islamic-pattern" aria-label="Mobile">
          <div className="mx-auto grid max-w-7xl px-4 py-4 sm:grid-cols-2 sm:gap-x-8">
            {navLinks.map((l) => (
              <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="border-b border-gold/20 py-3 font-display text-sm font-semibold tracking-wide text-primary-foreground hover:text-gold">
                {l.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
