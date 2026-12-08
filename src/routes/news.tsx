import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { useContent } from "@/lib/content";
import { pageHead } from "@/lib/head";

export const Route = createFileRoute("/news")({
  head: () => pageHead("News and Announcements", "Updates, reflections and announcements from the institution."),
  component: Page,
});

function Page() {
  const c = useContent("news");
  return (
    <>
      <PageHero eyebrow="News and Announcements" title="Latest Updates" text={c.intro} />
      <section className="mx-auto grid max-w-6xl gap-6 px-6 py-20 md:grid-cols-3">
        {c.posts.map((p, i) => (
          <article key={i} className="rounded-2xl border border-border bg-card p-7">
            {p.image && <img src={p.image} alt={p.title} loading="lazy" className="mb-4 aspect-video w-full rounded-lg object-cover" />}
            <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-gold">{p.category}</span>
            <h2 className="mt-5 font-display text-lg font-bold text-primary">{p.title}</h2>
            <p className="mt-2 text-xs text-muted-foreground">{p.date}</p>
            {p.text && <p className="mt-3 whitespace-pre-line text-sm text-foreground/80">{p.text}</p>}
          </article>
        ))}
      </section>
    </>
  );
}
