import Link from "@/components/Link";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { CtaButton } from "@/components/CtaButton";
import { FinalCta } from "@/components/FinalCta";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { WorkShot } from "@/components/WorkShot";
import { founderFull, nick } from "@/content/about";
import { cases, earlier, statusLabel, type CaseStudy } from "@/content/work";
import { site } from "@/content/site";
import { abs, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Plumber Website Examples and Portfolio",
  description: "Real websites by Nick Sukunda of Plumber King Agency: plumber websites in Florida and California, plus live client sites in Dubai, Saudi Arabia and Ireland.",
  path: "/work/",
});

const listings = [
  { name: "Clutch", href: site.listings[0] },
  { name: "DesignRush", href: site.listings[1] },
  { name: "Crunchbase", href: site.listings[2] },
  { name: "LinkedIn", href: site.social.linkedin },
];

function Card({ c, i }: { c: CaseStudy; i: number }) {
  return (
    <Reveal as="article" className="ws-card grid gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:items-center">
      <Link href={`/work/${c.slug}/`} tabIndex={-1} aria-hidden className={`block min-w-0 ${i % 2 ? "lg:order-2" : ""}`}><WorkShot c={c} eager={i === 0} /></Link>
      <div>
        <p className="ws-tag" data-s={c.status}>{statusLabel[c.status]}</p>
        <h3 className="display mt-4 text-t1 [overflow-wrap:anywhere]"><Link href={`/work/${c.slug}/`} className="hover:text-ribbon-deep">{c.name}</Link></h3>
        <p className="mt-2 text-t3 font-bold text-ribbon-deep">{c.trade} · {c.place}</p>
        <p className="mt-4 max-w-[56ch] text-t3 text-slate">{c.summary}</p>
        <Link href={`/work/${c.slug}/`} className="pf-link">Read the case study<ArrowRight className="h-5 w-5" aria-hidden /></Link>
      </div>
    </Reveal>
  );
}

export default function WorkPage() {
  const plumbers = cases.filter((c) => c.status !== "live");
  const clients = cases.filter((c) => c.status === "live");
  return (
    <>
      <PageHero photo={nick.figma} crumbs={[{ name: "Work", path: "/work/" }]} title={<>Real websites, <span className="accent">built by me.</span></>} intro={<p>Plumber websites I designed and built, and the live sites of the businesses I work for. Every project here is labelled for what it is: live, built and waiting to launch, or a concept.</p>}>
        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
          <CtaButton />
          <p className="text-t3 font-bold text-slate">Listed on {listings.map((l, i) => (
            <span key={l.name}>{i > 0 && (i === listings.length - 1 ? " and " : ", ")}<a href={l.href} target="_blank" rel="noopener" className="underline decoration-ribbon decoration-2 underline-offset-4 hover:text-ink">{l.name}</a></span>
          ))}</p>
        </div>
      </PageHero>

      <section className="bg-paper py-20 md:py-28" aria-labelledby="plumbers-h">
        <div className="container-x">
          <Reveal>
            <h2 id="plumbers-h" className="display text-t1">Plumber websites</h2>
            <p className="mt-4 max-w-[62ch] text-t3 text-slate">Full websites for plumbing companies in Florida and California, designed and built by me. None is live on the owner&apos;s own domain yet; the links open the finished preview.</p>
          </Reveal>
          <div className="mt-14 space-y-20 md:space-y-28">{plumbers.map((c, i) => <Card key={c.slug} c={c} i={i} />)}</div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-28" aria-labelledby="clients-h">
        <div className="container-x">
          <Reveal>
            <h2 id="clients-h" className="display text-t1">Live client sites</h2>
            <p className="mt-4 max-w-[62ch] text-t3 text-slate">Before I worked only with plumbers, I built for a research incubator, a padel company and a software studio. All three are live, and all three are on my <a href={site.listings[0]} target="_blank" rel="noopener" className="underline decoration-ribbon decoration-2 underline-offset-4">Clutch profile</a>.</p>
          </Reveal>
          <div className="mt-14 space-y-20 md:space-y-28">{clients.map((c, i) => <Card key={c.slug} c={c} i={i + 1} />)}</div>
          <Reveal className="bt mt-20 max-w-3xl">
            <ShoppingBag className="h-8 w-8 text-ribbon-deep" aria-hidden />
            <h3 className="display mt-4 text-t2">{earlier.name}</h3>
            <p className="mt-3 text-t3 text-slate">{earlier.what}</p>
          </Reveal>
          <p className="mt-10 text-t3 text-slate">Brand names belong to their owners and are shown to describe work {founderFull} did for them.</p>
        </div>
      </section>

      <FinalCta />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "CollectionPage", name: `Work by ${founderFull}`, url: abs("/work/"),
        about: { "@type": "Person", name: founderFull, url: abs("/about/nick-sukunda/") },
        mainEntity: { "@type": "ItemList", itemListElement: cases.map((c, i) => ({ "@type": "ListItem", position: i + 1, url: abs(`/work/${c.slug}/`), name: c.name })) },
      }} />
    </>
  );
}
