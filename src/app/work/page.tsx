import Link from "@/components/Link";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { stage } from "@/content/stage";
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

/** One project as a centred exhibit (Nick 19 Dec 2026: no alternating left/right cards). */
function Card({ c, i, dark }: { c: CaseStudy; i: number; dark?: boolean }) {
  return (
    <Reveal as="article" className="wk-exhibit">
      <p className={`text-t3 font-bold ${dark ? "text-white/60" : "text-slate"}`}>{c.trade} · {c.place} · {statusLabel[c.status]}</p>
      <h3 className="display wk-name"><Link href={`/work/${c.slug}/`} className="hover:text-ribbon-deep">{c.name}</Link></h3>
      <Link href={`/work/${c.slug}/`} tabIndex={-1} aria-hidden className="mx-auto mt-10 block w-[min(100%,60rem)] min-w-0"><WorkShot c={c} eager={i === 0} sizes="(min-width: 1024px) 60rem, 92vw" /></Link>
      <p className={`mx-auto mt-8 max-w-[60ch] text-t3 md:text-t2 md:leading-relaxed ${dark ? "text-white/75" : "text-slate"}`}>{c.summary}</p>
      <Link href={`/work/${c.slug}/`} className="pf-link">Read the case study<ArrowRight className="h-5 w-5" aria-hidden /></Link>
    </Reveal>
  );
}

export default function WorkPage() {
  const plumbers = cases.filter((c) => c.status !== "live");
  const clients = cases.filter((c) => c.status === "live");
  return (
    <>
      <PageHero photo={stage.work} word="Work" facts={[["Projects","6 case studies"],["Building websites","Since 2022"]]} crumbs={[{ name: "Work", path: "/work/" }]} title={<>Real websites, <span className="accent">built by me.</span></>} intro={<p>Plumber websites I designed and built, and the live sites of the businesses I work for. Every project here is labelled for what it is: live, built and waiting to launch, or a concept.</p>}>
        <CtaButton />
      </PageHero>

      <section className="bg-paper py-20 md:py-28" aria-labelledby="plumbers-h">
        <div className="container-x text-center">
          <Reveal>
            <h2 id="plumbers-h" className="display text-t1">Plumber <span className="accent">websites</span></h2>
            <p className="mx-auto mt-4 max-w-[62ch] text-t3 text-slate">Full websites for plumbing companies in Florida and California, designed and built by me. None is live on the owner&apos;s own domain yet; the links open the finished preview.</p>
          </Reveal>
          <div className="mt-16 space-y-28 md:space-y-36">{plumbers.map((c, i) => <Card key={c.slug} c={c} i={i} />)}</div>
        </div>
      </section>

      <section className="wave-top bg-ink py-24 text-white md:py-32" aria-labelledby="clients-h">
        <div className="container-x text-center">
          <Reveal>
            <h2 id="clients-h" className="display text-t1">Live client <span className="accent">sites</span></h2>
            <p className="mx-auto mt-4 max-w-[62ch] text-t3 text-white/70">Before I worked only with plumbers, I built for a research incubator, a padel company and a software studio. All three are live, and all three are on my <a href={site.listings[0]} target="_blank" rel="noopener" className="underline decoration-ribbon decoration-2 underline-offset-4">Clutch profile</a>.</p>
          </Reveal>
          <div className="mt-16 space-y-28 md:space-y-36">{clients.map((c, i) => <Card key={c.slug} c={c} i={i + 1} dark />)}</div>
          <Reveal className="mx-auto mt-28 max-w-3xl border-y border-white/15 py-10">
            <ShoppingBag className="mx-auto h-8 w-8 text-ribbon" aria-hidden />
            <h3 className="display mt-4 text-t2">{earlier.name}</h3>
            <p className="mt-3 text-t3 text-white/70">{earlier.what}</p>
          </Reveal>
          <p className="mt-10 text-t3 text-white/50">Brand names belong to their owners and are shown to describe work {founderFull} did for them.</p>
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
