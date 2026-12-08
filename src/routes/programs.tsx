import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, SectionTitle } from "@/components/site/PageHero";
import { useContent } from "@/lib/content";
import { pageHead } from "@/lib/head";

export const Route = createFileRoute("/programs")({
  head: () => pageHead("Courses and Programmes", "Tajweed, Qur’an with translation, Namaz training, Nikah course, workshops and more."),
  component: Page,
});

function Page() {
  const c = useContent("programmes");
  return (
    <>
      <PageHero eyebrow="Courses and Programmes" title="Courses & Activities" text={c.intro} />
      <div className="mx-auto max-w-7xl space-y-20 px-6 py-20">
        {c.groups.map((g, gi) => (
          <section key={gi}>
            <SectionTitle eyebrow="Programmes" title={g.name} />
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {g.items.map((p, i) => (
                <article key={i} className="flex flex-col rounded-t-[3rem] rounded-b-xl border border-border bg-card p-6 pt-10 shadow-elegant">
                  <h3 className="font-display text-lg font-bold text-primary">{p.title}</h3>
                  <p className="mt-3 flex-1 text-sm text-muted-foreground">{p.summary}</p>
                  <dl className="mt-4 space-y-1 text-xs"><div><dt className="inline font-semibold text-gold">For: </dt><dd className="inline text-foreground/80">{p.audience}</dd></div><div><dt className="inline font-semibold text-gold">Format: </dt><dd className="inline text-foreground/80">{p.format}</dd></div>{p.fee ? <div><dt className="inline font-semibold text-gold">Fee: </dt><dd className="inline font-semibold text-primary">{p.fee}</dd></div> : null}</dl>
                  <Link to="/contact" className="mt-5 rounded-full bg-primary py-2 text-center text-sm font-semibold text-primary-foreground hover:bg-primary/90">Enquire</Link>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
