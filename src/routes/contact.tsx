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
  const wa = String(s.whatsapp ?? "").replace(/\D/g, "");
  const tel = String(s.phone ?? "").replace(/[^\d+]/g, "");
  const hello = encodeURIComponent("Assalamu Alaikum 🌙 I would like to know more about Lover of Deen Institution Online.");
  const options = [
    { k: "WhatsApp Chat", v: s.phone, href: `https://wa.me/${wa}?text=${hello}`, icon: "💬", ext: true },
    { k: "Call Us", v: s.phone, href: `tel:${tel}`, icon: "📞" },
    { k: "Send SMS", v: s.phone, href: `sms:${tel}`, icon: "✉️" },
    { k: "Email", v: s.email, href: `mailto:${s.email}`, icon: "📧" },
    { k: "Course Enquiry", v: "Ask about any course on WhatsApp", href: `https://wa.me/${wa}?text=${encodeURIComponent("Assalamu Alaikum 🌙 Could you kindly share the list of current courses, timings and fees? JazakAllahu Khairan 🤍")}`, icon: "📖", ext: true },
    { k: "Social", v: s.social, href: "", icon: "🌐" },
  ];
  return (
    <>
      <PageHero eyebrow="Contact Us" title="Get in Touch" text={c.intro} />
      <section className="mx-auto grid max-w-5xl gap-5 px-5 py-14 sm:px-6 sm:py-20 sm:grid-cols-2 md:grid-cols-3">
        {options.map((o) => {
          const inner = (<><p className="text-3xl">{o.icon}</p><p className="mt-2 font-display text-lg font-bold text-primary">{o.k}</p><p className="mt-3 break-words text-muted-foreground">{o.v}</p></>);
          return o.href ? (
            <a key={o.k} href={o.href} {...(o.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={`${cardClass} block text-center transition-transform hover:-translate-y-1`}>{inner}</a>
          ) : (<div key={o.k} className={`${cardClass} text-center`}>{inner}</div>);
        })}
      </section>
    </>
  );
}
