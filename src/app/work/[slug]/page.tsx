import { notFound } from "next/navigation";
import Link from "@/components/Link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { FinalCta } from "@/components/FinalCta";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { WorkShot } from "@/components/WorkShot";
import { founderFull } from "@/content/about";
import { caseBySlug, cases, caseShot, statusLabel } from "@/content/work";
import { site } from "@/content/site";
import { abs, pageMeta } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  return cases.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const c = caseBySlug((await params).slug);
  if (!c) return {};
  const kind = c.status === "concept" ? "Concept website" : "Website";
  return pageMeta({ title: `${c.name}: ${kind} Case Study`, description: c.summary, path: `/work/${c.slug}/` });
}

export default async function CasePage({ params }: { params: Promise<{ slug: string }> }) {
  const c = caseBySlug((await params).slug);
  if (!c) notFound();
  const i = cases.indexOf(c);
  const next = cases[(i + 1) % cases.length];
  const linkText = c.status === "live" ? `Visit ${new URL(c.url).hostname}` : "Open the finished preview";
  const facts = [
    { k: "Business", v: c.trade },
    { k: "Location", v: c.place },
    { k: "Year", v: c.year },
    { k: "Status", v: statusLabel[c.status] },
  ];
  return (
    <>
      <PageHero word="Work" visual={<div className="stage-site w-[min(100%,58rem)] pb-8"><WorkShot c={c} eager sizes="(min-width: 1024px) 58rem, 92vw" /></div>} crumbs={[{ name: "Work", path: "/work/" }, { name: c.name, path: `/work/${c.slug}/` }]} title={<>{c.name}: <span className="accent">{c.status === "concept" ? "a concept website" : "the website I built"}</span></>} intro={<p>{c.summary}</p>}/>

      {/* Below the hero (Nick 19 Dec: no left/right splits, no box grids). Spec strip, a story spine, a feature index in
          big type, then one giant "next project" link. */}
      <section className="bg-paper py-14 md:py-20" aria-label="Project facts">
        <div className="container-x">
          <dl className="cs-spec">
            {facts.map((f) => (
              <div key={f.k}>
                <dt>{f.k}</dt>
                <dd>{f.v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-center">
            <a href={c.url} target="_blank" rel="noopener noreferrer" className="pf-link !mt-0">{linkText}<ArrowUpRight className="h-5 w-5" aria-hidden /><span className="sr-only"> (opens in a new tab)</span></a>
            {c.clutch && <p className="text-t3 text-slate">Listed on <a href={c.clutch} target="_blank" rel="noopener" className="underline decoration-ribbon decoration-2 underline-offset-4">my Clutch profile</a>.</p>}
          </div>
        </div>
      </section>

      <section className="cs-story bg-white py-20 md:py-28" aria-labelledby="start-h">
        <div className="mx-auto max-w-3xl px-5 text-center">
          <Reveal>
            <h2 id="start-h" className="display text-t1">Where it <span className="accent">started</span></h2>
            <p className="cs-lede mt-8">{c.start}</p>
          </Reveal>
        </div>
        <div className="mx-auto mt-16 max-w-2xl px-5">
          <Reveal><h2 className="display text-center text-t1">What I did</h2></Reveal>
          <ol className="cs-spine mt-12">
            {c.did.map((d, n) => (
              <Reveal as="li" key={d} delay={n * 0.05}>
                <span className="cs-node" aria-hidden><Check className="h-4 w-4" /></span>
                <p className="text-t3 md:text-t2">{d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="cs-index bg-ink py-20 text-white md:py-28" aria-labelledby="feat-h">
        <div className="container-x">
          <Reveal><h2 id="feat-h" className="display text-center text-t1">What the site <span className="accent">does</span></h2></Reveal>
          <ol className="mx-auto mt-14 max-w-4xl">
            {c.features.map((f, n) => (
              <Reveal as="li" key={f.t} delay={n * 0.05} className="cs-row">
                <span className="cs-num" aria-hidden>{String(n + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="display text-t2 md:text-[2.25rem] md:leading-tight">{f.t}</h3>
                  <p className="mt-2 max-w-[60ch] text-t3 text-white/70">{f.d}</p>
                </div>
              </Reveal>
            ))}
          </ol>
          {c.results.length > 0 && (
            <dl className="cs-results mt-20">
              {c.results.map((r) => (
                <Reveal key={r.label} className="flex flex-col">
                  <dt className="mt-2 text-t3 font-bold">{r.label}</dt>
                  <dd className="display order-first">{r.value}</dd>
                  <dd className="mt-1 text-t3 text-white/60">{r.basis}</dd>
                </Reveal>
              ))}
            </dl>
          )}
        </div>
      </section>

      <section className="bg-paper py-16 md:py-24" aria-labelledby="next-h">
        <div className="container-x text-center">
          <p id="next-h" className="text-t3 font-bold text-slate">Next project · {next.trade}, {next.place}</p>
          <Link href={`/work/${next.slug}/`} className="cs-next display">{next.name}<ArrowRight className="cs-next-arrow" aria-hidden /></Link>
          <p className="mt-6"><Link href="/work/" className="tap inline-block py-2 text-t3 font-bold underline decoration-ribbon decoration-2 underline-offset-4">All work</Link></p>
        </div>
      </section>

      <FinalCta />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "CreativeWork", name: `${c.name} website`, url: abs(`/work/${c.slug}/`),
        description: c.summary, image: abs(caseShot(c).desk), dateCreated: c.year.slice(-4),
        creator: { "@type": "Person", name: founderFull, url: abs("/about/nick-sukunda/") },
        publisher: { "@type": "Organization", name: site.name, url: site.url },
        about: { "@type": "Organization", name: c.name, ...(c.status === "live" ? { url: c.url } : {}) },
      }} />
    </>
  );
}
