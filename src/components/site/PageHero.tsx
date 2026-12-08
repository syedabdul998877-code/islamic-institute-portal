import { useContent } from "@/lib/content";

export function PageHero({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  const home = useContent("home");
  return (
    <section className="relative overflow-hidden bg-emerald-deep">
      <img src={home.heroImage} alt="" className="absolute inset-0 h-full w-full object-cover opacity-40" fetchPriority="high" />
      <div className="absolute inset-0 bg-linear-to-r from-emerald-deep via-emerald-deep/80 to-transparent" />
      <div className="relative mx-auto max-w-7xl px-6 py-20 md:py-28">
        <p className="font-display text-xs uppercase tracking-[0.35em] text-gold">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold text-primary-foreground md:text-5xl">{title}</h1>
        <div className="mt-5 h-px w-24 bg-gold-gradient" />
        <p className="mt-5 max-w-2xl font-serif text-xl text-primary-foreground/85">{text}</p>
      </div>
    </section>
  );
}

export function SectionTitle({ eyebrow, title, light }: { eyebrow: string; title: string; light?: boolean }) {
  return (
    <div className="text-center">
      <p className="font-display text-xs uppercase tracking-[0.35em] text-gold">{eyebrow}</p>
      <h2 className={`mt-3 font-display text-3xl font-bold md:text-4xl ${light ? "text-primary-foreground" : "text-primary"}`}>{title}</h2>
      <div className="mx-auto mt-4 flex items-center justify-center gap-2">
        <span className="h-px w-12 bg-gold" /><span className="h-2 w-2 rotate-45 bg-gold" /><span className="h-px w-12 bg-gold" />
      </div>
    </div>
  );
}

export const cardClass = "rounded-2xl border-t-4 border-gold bg-card p-7 shadow-elegant";
