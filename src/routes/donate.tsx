import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { PageHero, cardClass } from "@/components/site/PageHero";
import { useContent } from "@/lib/content";
import { pageHead } from "@/lib/head";

export const Route = createFileRoute("/donate")({
  head: () => pageHead("Donations and Support", "Support the institution and help keep Islamic learning accessible."),
  component: Page,
});

function Page() {
  const c = useContent("donate");
  const s = useContent("settings");
  const num = String(c.upiNumber ?? "").replace(/\D/g, "");
  const vpa = String(c.upiId ?? "").trim();
  const upi = vpa ? `upi://pay?pa=${encodeURIComponent(vpa)}&pn=${encodeURIComponent(String(c.payeeName ?? ""))}&cu=INR&tn=${encodeURIComponent("Donation")}` : "";
  const wa = String(s.whatsapp ?? "").replace(/\D/g, "");
  const copy = (t: string) => { void navigator.clipboard?.writeText(t).then(() => toast.success("Copied")); };
  return (
    <>
      <PageHero eyebrow="Donations and Support" title="Support Our Work" text={c.intro} />
      <section className="mx-auto max-w-4xl px-6 py-20">
        <div className="grid gap-6 md:grid-cols-3">{c.needs.map((n, i) => (<div key={i} className={`${cardClass} text-center`}><p className="font-display font-bold text-primary">{n.text}</p></div>))}</div>
        <div className="mt-12 rounded-3xl bg-emerald-deep islamic-pattern p-10 text-center"><p className="font-display text-2xl font-bold text-gold">{c.boxTitle}</p><p className="mt-3 text-primary-foreground/80">{c.boxText}</p>
          <div className="mx-auto mt-8 max-w-md space-y-3 rounded-2xl border border-gold/50 bg-card/95 p-6 text-left">
            {num && (<div className="flex items-center justify-between gap-3"><div className="min-w-0"><p className="text-xs uppercase tracking-wider text-muted-foreground">UPI number (GPay / PhonePe / Paytm)</p><p className="font-display text-xl font-bold text-primary">{num}</p></div><button type="button" onClick={() => copy(num)} className="shrink-0 rounded-full border border-gold px-4 py-2 text-sm font-semibold text-primary">Copy</button></div>)}
            {vpa && (<div className="flex items-center justify-between gap-3 border-t border-border pt-3"><div className="min-w-0"><p className="text-xs uppercase tracking-wider text-muted-foreground">UPI ID</p><p className="truncate font-display text-lg font-bold text-primary">{vpa}</p></div><button type="button" onClick={() => copy(vpa)} className="shrink-0 rounded-full border border-gold px-4 py-2 text-sm font-semibold text-primary">Copy</button></div>)}
            {c.payeeName && <p className="text-sm text-muted-foreground">Name: {c.payeeName}</p>}
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {upi && <a href={upi} className="rounded-full bg-gold-gradient px-8 py-3 font-display text-sm font-bold text-accent-foreground">Pay with UPI app</a>}
            <a href={`https://wa.me/${wa}?text=${encodeURIComponent("Assalamu Alaikum 🌙 I have sent a donation to Lover of Deen Institution Online. May Allah accept it. 🤍")}`} target="_blank" rel="noopener noreferrer" className="rounded-full border-2 border-gold px-8 py-3 font-display text-sm font-bold text-gold">I have donated — tell us on WhatsApp</a>
          </div></div>
      </section>
    </>
  );
}
