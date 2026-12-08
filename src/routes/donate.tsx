import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, cardClass } from "@/components/site/PageHero";
import { useContent } from "@/lib/content";
import { pageHead } from "@/lib/head";

export const Route = createFileRoute("/donate")({
  head: () => pageHead("Donations and Support", "Support the institution and help keep Islamic learning accessible."),
  component: Page,
});

function Page() {
  const c = useContent("donate");
  return (
    <>
      <PageHero eyebrow="Donations and Support" title="Support Our Work" text={c.intro} />
      <section className="mx-auto max-w-4xl px-6 py-20">
        <div className="grid gap-6 md:grid-cols-3">{c.needs.map((n, i) => (<div key={i} className={`${cardClass} text-center`}><p className="font-display font-bold text-primary">{n.text}</p></div>))}</div>
        <div className="mt-12 rounded-3xl bg-emerald-deep islamic-pattern p-10 text-center"><p className="font-display text-2xl font-bold text-gold">{c.boxTitle}</p><p className="mt-3 text-primary-foreground/80">{c.boxText}</p><Link to="/contact" className="mt-6 inline-block rounded-full bg-gold-gradient px-8 py-3 font-display text-sm font-bold text-accent-foreground">Contact Us</Link></div>
      </section>
    </>
  );
}
