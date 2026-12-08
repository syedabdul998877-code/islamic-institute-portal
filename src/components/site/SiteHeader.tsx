import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useContent } from "@/lib/content";
import { navLinks } from "./data";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const settings = useContent("settings");
  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); };
  }, [open]);
  return (
    <>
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
          className="flex h-12 w-12 flex-col items-center justify-center gap-1.5 rounded-lg border-2 border-gold bg-primary relative z-[60] shadow-elegant"
        >
          <span className={`h-0.5 w-6 rounded bg-gold transition-transform ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`h-0.5 w-6 rounded bg-gold transition-opacity ${open ? "opacity-0" : ""}`} />
          <span className={`h-0.5 w-6 rounded bg-gold transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
        </div>
      </div>
    </header>
      <div
        onClick={() => setOpen(false)}
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity duration-300 ease-out ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
      />
      <nav
        aria-label="Mobile"
        aria-hidden={!open}
        className={`islamic-pattern fixed inset-y-0 right-0 z-50 w-[70vw] max-w-sm overflow-y-auto border-l-2 border-gold/60 bg-primary shadow-2xl duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${open ? "visible translate-x-0" : "invisible translate-x-full shadow-none"} transition-[transform,visibility]`}
      >
        <div className="flex items-center justify-between border-b border-gold/30 px-5 py-4">
          <span className="font-display text-sm font-bold tracking-widest text-gold">MENU</span>
          <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/60 text-xl text-gold">×</button>
        </div>
        <div className="grid px-5 py-2">
          {navLinks.map((l) => (
            <Link key={l.to} to={l.to} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)} className="border-b border-gold/20 py-3.5 font-display text-sm font-semibold tracking-wide text-primary-foreground transition-colors hover:text-gold">
              {l.label}
            </Link>
          ))}
          <Link to="/donate" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)} className="my-5 rounded-full bg-gold-gradient py-3 text-center font-display text-sm font-bold tracking-wider text-accent-foreground">Donate</Link>
        </div>
      </nav>
    </>
  );
}
