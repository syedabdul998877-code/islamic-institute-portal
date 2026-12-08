import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { useContent } from "@/lib/content";
import { pageHead } from "@/lib/head";

export const Route = createFileRoute("/gallery")({
  head: () => pageHead("Media Gallery", "Photos and posters from our programmes, workshops and events."),
  component: Page,
});

function Page() {
  const c = useContent("gallery");
  return (
    <>
      <PageHero eyebrow="Media Gallery" title="Moments from Our Programmes" text={c.intro} />
      <section className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-6 py-20 md:grid-cols-3">
        {c.photos.map((p, i) => (
          <figure key={i} className="overflow-hidden rounded-2xl border border-gold/40 bg-emerald-deep islamic-pattern">
            {p.image ? <img src={p.image} alt={p.caption} loading="lazy" className="aspect-square w-full object-cover" /> : <div className="flex aspect-square items-center justify-center"><span className="font-display text-sm text-gold">Photo coming soon</span></div>}
            {p.image && p.caption && <figcaption className="bg-card px-3 py-2 text-sm text-foreground">{p.caption}</figcaption>}
          </figure>
        ))}
      </section>
    </>
  );
}
