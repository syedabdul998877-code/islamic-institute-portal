import { Link } from "@tanstack/react-router";
import { navLinks } from "./data";
import { useContent } from "@/lib/content";

export function SiteFooter() {
  const s = useContent("settings");
  return (
    <footer className="relative bg-emerald-deep text-primary-foreground islamic-pattern">
      <div className="h-1 bg-gold-gradient" />
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-3">
        <div>
          <p className="font-display text-xl font-bold text-gold">{s.siteName}</p>
          <p className="font-display text-sm uppercase tracking-[0.3em] text-gold-light">{s.subtitle}</p>
          <p className="mt-4 text-sm leading-relaxed text-primary-foreground/80">{s.footerText}</p>
          <p className="mt-3 font-display text-xs uppercase tracking-widest text-gold-light">{s.tagline}</p>
        </div>
        <div>
          <p className="font-display font-semibold text-gold">Quick Links</p>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.to}><Link to={l.to} className="text-primary-foreground/80 hover:text-gold">{l.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-display font-semibold text-gold">Get in Touch</p>
          <ul className="mt-4 space-y-2 text-sm text-primary-foreground/80">
            <li>Email: <a href={`mailto:${s.email}`} className="hover:text-gold">{s.email}</a></li>
            <li>Phone / WhatsApp: <a href={`https://wa.me/${s.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer" className="hover:text-gold">{s.phone}</a></li>
            <li>{s.social}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gold/20 py-5 text-center text-xs text-primary-foreground/60">
        © {new Date().getFullYear()} {s.siteName} {s.subtitle} · <Link to="/admin" className="hover:text-gold">Admin</Link>
      </div>
    </footer>
  );
}
