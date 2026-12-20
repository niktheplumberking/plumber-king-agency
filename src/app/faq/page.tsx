import { PageHero } from "@/components/PageHero";
import { stage } from "@/content/stage";
import { FaqList } from "@/components/Faq";
import { FinalCta } from "@/components/FinalCta";
import { JsonLd } from "@/components/JsonLd";
import { faqs } from "@/content/faq";
import { services } from "@/content/services";
import { faqLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Plumber Marketing FAQ: Websites & SEO",
  description: "Straight answers for plumbers: what a website costs, how long SEO takes, whether you own your site, and how to show up in ChatGPT and Google AI Overviews.",
  path: "/faq/",
});

export default function FaqPage() {
  // Service FAQs repeat some main questions; keep the first copy of each question.
  const all = [...faqs, ...services.flatMap((s) => s.faqs)].filter((f, i, arr) => arr.findIndex((o) => o.q === f.q) === i);
  return (
    <>
      <PageHero photo={stage.faq} word="FAQ" crumbs={[{ name: "FAQ", path: "/faq/" }]} title={<>Straight answers to <span className="accent">what plumbers ask us.</span></>} intro="If your question isn't here, ask it on a free strategy call." />
      <section className="bg-paper py-20 md:py-28">
        <div className="container-x max-w-4xl"><FaqList items={all} level={2} /></div>
      </section>
      <FinalCta />
      <JsonLd data={faqLd(all)} />
    </>
  );
}
