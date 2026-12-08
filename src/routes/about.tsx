import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { useContent } from "@/lib/content";
import { pageHead } from "@/lib/head";

export const Route = createFileRoute("/about")({
  head: () => pageHead("About Us", "Who we are, whom we serve and our approach to Islamic learning."),
  component: Page,
});

function Page() {
  const c = useContent("about");
  return (
    <>
      <PageHero eyebrow="About Us" title={c.title} text={c.intro} />
      <section className="mx-auto max-w-4xl space-y-6 px-6 py-20 font-serif text-xl leading-relaxed text-foreground/85">
        {c.paragraphs.map((p, i) => <p key={i}>{p.text}</p>)}
        <Link to="/mission" className="inline-block font-display text-sm font-bold tracking-wider text-primary underline decoration-gold decoration-2 underline-offset-8">Our vision & mission →</Link>
      </section>
    </>
  );
}
