import { Mail, MapPin } from "lucide-react";
import { site } from "@/content/site";
import { PageHero } from "@/components/PageHero";
import { stage } from "@/content/stage";
import { LeadForm } from "@/components/LeadForm";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact Us: Book a Free Strategy Call",
  description: "Book a free strategy call with Nick at Plumber King Agency. Websites, SEO and lead capture for plumbing companies in the USA and Canada.",
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <>
      <PageHero photo={stage.contact} word="Contact" facts={[["Call length","15 minutes"],["You talk to","Nick, the founder"]]} crumbs={[{ name: "Contact", path: "/contact/" }]} title={<>Let&apos;s get your <span className="accent">phone ringing.</span></>} intro="Tell us a little about your business. Nick will reply personally to set up your free strategy call." />
      {/* One centred column (Nick 19 Dec 2026: no form-left / info-right split). */}
      <section className="bg-paper py-16 md:py-24" aria-labelledby="form-h">
        <div className="mx-auto max-w-3xl px-5">
          <h2 id="form-h" className="display text-center text-t1">Send the <span className="accent">details</span></h2>
          <p className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-center text-t3 text-slate">
            <a href={`mailto:${site.email}`} className="tap txt-link inline-flex items-center gap-2 font-semibold"><Mail className="h-5 w-5" aria-hidden />{site.email}</a>
            <span className="inline-flex items-center gap-2"><MapPin className="h-5 w-5" aria-hidden />Serving USA &amp; Canada</span>
          </p>
          <div className="ct-sheet mt-10"><LeadForm tone="light" /></div>
        </div>
      </section>
    </>
  );
}
