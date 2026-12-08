import { createFileRoute, Link } from "@tanstack/react-router";
import { SectionTitle } from "@/components/site/PageHero";
import { useContent } from "@/lib/content";
import { BookOpen, HeartHandshake, MessageCircle, Moon, Star } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Lover of Deen Institution Online — Learn, Grow and Strengthen Your Deen" },
      { name: "description", content: "Islamic learning made accessible: Tajweed, Qur’an with translation, Namaz training, Nikah course and workshops." },
      { property: "og:title", content: "Lover of Deen Institution Online" },
      { property: "og:description", content: "Learn, grow and strengthen your Deen with our online Islamic programmes." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});


function Index() {
  const h = useContent("home");
  const settings = useContent("settings");
  const { values, mission } = useContent("mission");
  const { groups } = useContent("programmes");
  const { posts } = useContent("news");
  const featured = groups.map((g) => g.items[0]).filter((p) => p !== undefined).slice(0, 3);
  const stats = h.stats;
  return (
    <>
      {/* Hero */}
      <section className="relative isolate min-h-[88vh] overflow-hidden bg-emerald-deep">
        <img src={h.heroImage} alt="Golden lantern-lit arches of a mosque" className="absolute inset-0 -z-10 h-full w-full object-cover" fetchPriority="high" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-emerald-deep via-emerald-deep/85 to-emerald-deep/10" />
        <div className="absolute inset-0 -z-10 islamic-pattern opacity-60" />
        <div className="mx-auto flex min-h-[88vh] max-w-7xl flex-col justify-center px-6 py-20">
          <p className="font-serif text-3xl text-gold md:text-4xl" lang="ar" dir="rtl" style={{ textAlign: "left" }}>{h.bismillah}</p>
          <p className="mt-6 font-display text-xs uppercase tracking-[0.4em] text-gold-light">{h.eyebrow}</p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl font-bold leading-tight text-primary-foreground md:text-7xl">
            {h.heroTitle}
          </h1>
          <p className="mt-6 max-w-xl font-serif text-xl leading-relaxed text-primary-foreground/85 md:text-2xl">{h.heroText}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link to="/programs" className="rounded-full bg-gold-gradient px-8 py-4 font-display text-sm font-bold tracking-wider text-accent-foreground shadow-elegant transition-transform hover:scale-105">{h.primaryButton}</Link>
            <Link to="/donate" className="rounded-full border-2 border-gold px-8 py-4 font-display text-sm font-bold tracking-wider text-gold transition-colors hover:bg-gold hover:text-accent-foreground">{h.secondaryButton}</Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative z-10 mx-auto -mt-16 max-w-6xl px-6">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-gold/50 bg-gold/40 shadow-elegant md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-card px-6 py-8 text-center">
              <p className="font-display text-4xl font-bold text-primary">{s.number}</p>
              <p className="mt-1 text-sm font-medium tracking-wide text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Welcome */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-2">
        <div className="relative mx-auto">
          <div className="absolute -inset-4 rounded-t-full border-2 border-gold/60" />
          <div className="overflow-hidden rounded-t-full border-4 border-gold bg-card p-8 shadow-elegant">
            <img src={settings.logo} alt="Lover of Deen Institution Online emblem" loading="lazy" className="w-72" />
          </div>
        </div>
        <div>
          <p className="font-display text-xs tracking-[0.35em] text-gold">WELCOME</p>
          <h2 className="mt-3 font-display text-3xl font-bold text-primary md:text-4xl">{h.welcomeTitle}</h2>
          <p className="mt-6 font-serif text-xl leading-relaxed text-foreground/80">{h.welcomeText}</p>
          <Link to="/about" className="mt-8 inline-block border-b-2 border-gold pb-1 font-display text-sm font-bold tracking-wider text-primary hover:text-gold">Read our story →</Link>
        </div>
      </section>

      {/* Values */}
      <section className="bg-emerald-deep islamic-pattern py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionTitle eyebrow="OUR MISSION & VALUES" title={h.valuesTitle} light />
          <p className="mx-auto mt-6 max-w-2xl text-center font-serif text-xl text-primary-foreground/80">{mission}</p>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {values.map((v) => (
              <div key={v.name + v.text} className="rounded-t-[3rem] border border-gold/40 bg-primary/40 p-6 text-center backdrop-blur-sm">
                <Star className="mx-auto h-6 w-6 text-gold" />
                <p className="mt-3 font-display text-lg font-bold text-gold">{v.name}</p>
                <p className="mt-2 text-sm text-primary-foreground/75">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programmes */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <SectionTitle eyebrow="FEATURED PROGRAMMES" title={h.programmesTitle} />
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {featured.map((p, i) => {
            const Icon = [BookOpen, Moon, HeartHandshake][i] ?? BookOpen;
            return (
              <article key={p.title} className="group relative overflow-hidden rounded-t-[4rem] rounded-b-2xl border border-border bg-card p-8 pt-12 text-center shadow-elegant transition-transform hover:-translate-y-2">
                <div className="absolute inset-x-0 top-0 h-1.5 bg-gold-gradient" />
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary text-gold ring-4 ring-gold/30"><Icon className="h-7 w-7" /></div>
                <h3 className="mt-6 font-display text-xl font-bold text-primary">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.summary}</p>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-gold">{p.audience}</p>
                <Link to="/programs" className="mt-6 inline-block rounded-full border border-primary px-5 py-2 text-sm font-semibold text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">Learn More</Link>
              </article>
            );
          })}
        </div>
        <div className="mt-12 text-center">
          <Link to="/programs" className="font-display text-sm font-bold tracking-wider text-primary underline decoration-gold decoration-2 underline-offset-8 hover:text-gold">View all programmes</Link>
        </div>
      </section>

      {/* Resources / blog */}
      <section className="bg-secondary islamic-pattern py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionTitle eyebrow="NEWS & ANNOUNCEMENTS" title={h.newsTitle} />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {posts.slice(0, 3).map((p) => (
              <article key={p.title} className="rounded-2xl border border-border bg-card p-7">
                <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-gold">{p.category}</span>
                <h3 className="mt-5 font-display text-lg font-bold text-primary">{p.title}</h3>
                <p className="mt-3 text-xs text-muted-foreground">{p.date}</p>
              </article>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link to="/news" className="font-display text-sm font-bold tracking-wider text-primary underline decoration-gold decoration-2 underline-offset-8 hover:text-gold">View All News</Link>
          </div>
        </div>
      </section>

      {/* Support */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="relative overflow-hidden rounded-3xl bg-emerald-deep p-10 md:p-16">
          <img src={h.heroImage} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-25" />
          <div className="relative grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_auto]">
            <div>
              <p className="font-display text-xs tracking-[0.35em] text-gold">SUPPORT OUR WORK</p>
              <h2 className="mt-3 font-display text-3xl font-bold text-primary-foreground md:text-4xl">{h.supportTitle}</h2>
              <p className="mt-4 max-w-2xl font-serif text-xl text-primary-foreground/80">{h.supportText}</p>
            </div>
            <Link to="/donate" className="justify-self-start rounded-full bg-gold-gradient px-8 py-4 font-display text-sm font-bold tracking-wider text-accent-foreground shadow-elegant">Donate Now</Link>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="border-t border-border pb-24 pt-4 text-center">
        <MessageCircle className="mx-auto h-10 w-10 text-gold" />
        <h2 className="mt-4 font-display text-3xl font-bold text-primary">{h.contactTitle}</h2>
        <p className="mx-auto mt-3 max-w-xl text-muted-foreground">{h.contactText}</p>
        <Link to="/contact" className="mt-8 inline-block rounded-full bg-primary px-8 py-4 font-display text-sm font-bold tracking-wider text-primary-foreground hover:bg-primary/90">Contact Us</Link>
      </section>
    </>
  );
}
