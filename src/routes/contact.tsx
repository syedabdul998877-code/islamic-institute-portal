import { createFileRoute } from "@tanstack/react-router";
import { PageHero, cardClass } from "@/components/site/PageHero";
import { useContent } from "@/lib/content";
import { pageHead } from "@/lib/head";

export const Route = createFileRoute("/contact")({
  head: () => pageHead("Contact Us", "Get in touch about courses, support or questions."),
  component: Page,
});

function Page() {
  const c = useContent("contact");
  const s = useContent("settings");
  return (
    <>
      <PageHero eyebrow="Contact Us" title="Get in Touch" text={c.intro} />
      <section className="mx-auto grid max-w-5xl gap-6 px-6 py-20 md:grid-cols-3">
        {[["Email", s.email], ["Phone / WhatsApp", s.phone], ["Social", s.social]].map(([k, v]) => (
          <div key={k} className={`${cardClass} text-center`}><p className="font-display text-lg font-bold text-primary">{k}</p><p className="mt-3 break-words text-muted-foreground">{v}</p></div>
        ))}
      </section>
    </>
  );
}
