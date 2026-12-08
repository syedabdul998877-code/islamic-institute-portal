import { createFileRoute } from "@tanstack/react-router";
import { PageHero, cardClass } from "@/components/site/PageHero";
import { useContent } from "@/lib/content";
import { pageHead } from "@/lib/head";

export const Route = createFileRoute("/activities")({
  head: () => pageHead("Activities and Achievements", "Five years of Islamic courses, workshops and community programmes."),
  component: Page,
});

function Page() {
  const c = useContent("activities");
  return (
    <>
      <PageHero eyebrow="Activities and Achievements" title="Five Years of Service" text={c.intro} />
      <section className="mx-auto grid max-w-6xl gap-6 px-6 py-20 md:grid-cols-2 lg:grid-cols-3">
        {c.items.map((a, i) => (
          <article key={i} className={cardClass}>
            {a.image && <img src={a.image} alt={a.title} loading="lazy" className="mb-4 aspect-video w-full rounded-lg object-cover" />}
            <h2 className="font-display text-lg font-bold text-primary">{a.title}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{a.description}</p>
          </article>
        ))}
      </section>
    </>
  );
}
