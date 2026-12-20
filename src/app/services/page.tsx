import Link from "@/components/Link";
import { ArrowRight } from "lucide-react";
import { services } from "@/content/services";
import { PageHero } from "@/components/PageHero";
import { stage } from "@/content/stage";
import { Reveal } from "@/components/Reveal";
import { FinalCta } from "@/components/FinalCta";
import { JsonLd } from "@/components/JsonLd";
import { pageMeta, serviceLd } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Marketing Services for Plumbers",
  description: "Plumber website design, local SEO and AI-search visibility, and lead capture that sends every inquiry to your phone. Built for plumbing companies only.",
  path: "/services/",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero photo={stage.services} word="Services" facts={[["Built for","Plumbing companies"],["Serving","USA & Canada"]]} crumbs={[{ name: "Services", path: "/services/" }]} title={<>Everything a plumbing company needs to <span className="accent">get found, trusted and called.</span></>} intro="Four services that work as one system. Pick one or let us run all of it." />
      {/* Four "doors" in giant type, one per service (Nick 19 Dec 2026: no box rows). Hover sweeps the row pink. */}
      <section className="bg-paper py-16 md:py-24" aria-label="Our services">
        <ul className="sv-doors">
          {services.map((s, i) => (
            <Reveal as="li" key={s.slug}>
              <Link href={`/services/${s.slug}/`} className="sv-door group">
                <span className="sv-n">0{i + 1}</span>
                <h2 className="display">{s.name}</h2>
                <p className="mx-auto mt-3 max-w-[52ch] text-t3 md:text-t2">{s.outcome}</p>
                <span className="mt-5 inline-flex items-center gap-2 font-bold">Learn more<ArrowRight className="h-5 w-5 transition-transform duration-500 group-hover:translate-x-1" aria-hidden /></span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </section>
      <FinalCta />
      <JsonLd data={services.map((s) => serviceLd({ name: s.name, description: s.metaDescription, path: `/services/${s.slug}/` }))} />
    </>
  );
}
