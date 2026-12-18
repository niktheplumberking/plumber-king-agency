import { notFound } from "next/navigation";
import Link from "@/components/Link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { CtaButton } from "@/components/CtaButton";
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
      <PageHero crumbs={[{ name: "Work", path: "/work/" }, { name: c.name, path: `/work/${c.slug}/` }]} title={<>{c.name}: <span className="accent">{c.status === "concept" ? "a concept website" : "the website I built"}</span></>} intro={<p>{c.summary}</p>}>
        <p className="ws-tag mt-6" data-s={c.status}>{statusLabel[c.status]}</p>
      </PageHero>

      <section className="bg-paper py-16 md:py-24" aria-label="The finished site">
        <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-start">
          <Reveal><WorkShot c={c} eager sizes="(min-width: 1024px) 60vw, 92vw" /></Reveal>
          <Reveal delay={0.1} className="bt">
            <dl className="grid gap-4">
              {facts.map((f) => (
                <div key={f.k} className="border-b-2 border-ink/10 pb-3 last:border-0 last:pb-0">
                  <dt className="text-t3 font-bold tracking-widest text-slate uppercase">{f.k}</dt>
                  <dd className="mt-1 text-t3 font-bold">{f.v}</dd>
                </div>
              ))}
            </dl>
            <a href={c.url} target="_blank" rel="noopener noreferrer" className="pf-link">{linkText}<ArrowUpRight className="h-5 w-5" aria-hidden /><span className="sr-only"> (opens in a new tab)</span></a>
            {c.clutch && <p className="mt-4 text-t3 text-slate">Listed on <a href={c.clutch} target="_blank" rel="noopener" className="underline decoration-ribbon decoration-2 underline-offset-4">my Clutch profile</a>.</p>}
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20 md:py-28" aria-labelledby="start-h">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <Reveal>
            <h2 id="start-h" className="display text-t1">Where it <span className="accent">started</span></h2>
            <p className="mt-6 max-w-[60ch] text-t3 text-slate md:text-t2">{c.start}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="display text-t1">What I did</h2>
            <ul className="mt-6 space-y-3">
              {c.did.map((d) => <li key={d} className="flex gap-3 text-t3"><Check className="mt-1 h-5 w-5 shrink-0 text-ribbon" aria-hidden />{d}</li>)}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper py-20 md:py-28" aria-labelledby="feat-h">
        <div className="container-x">
          <Reveal><h2 id="feat-h" className="display text-t1">What the site <span className="accent">does</span></h2></Reveal>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2">
            {c.features.map((f, n) => (
              <Reveal as="li" key={f.t} delay={n * 0.06} className="bt">
                <p className="xg-num">0{n + 1}</p>
                <h3 className="display mt-3 text-t2">{f.t}</h3>
                <p className="mt-2 text-t3 text-slate">{f.d}</p>
              </Reveal>
            ))}
          </ul>
          {c.results.length > 0 && (
            <div className="mt-16 grid gap-5 sm:grid-cols-3">
              {c.results.map((r) => (
                <Reveal key={r.label} className="bt">
                  <p className="xg-num">{r.value}</p>
                  <p className="mt-2 text-t3 font-bold">{r.label}</p>
                  <p className="mt-1 text-t3 text-slate">{r.basis}</p>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="bg-ivory py-20 md:py-24" aria-labelledby="next-h">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <h2 id="next-h" className="display text-t1">Want a site like <span className="accent">this?</span></h2>
            <p className="mt-4 max-w-[56ch] text-t3 text-slate">Book a 15-minute call with me. No pitch deck, no pressure.</p>
            <div className="mt-6"><CtaButton /></div>
          </Reveal>
          <Reveal delay={0.1} className="bt">
            <p className="text-t3 font-bold tracking-widest text-slate uppercase">Next project</p>
            <p className="display mt-2 text-t2">{next.name}</p>
            <p className="mt-1 text-t3 text-slate">{next.trade} · {next.place}</p>
            <Link href={`/work/${next.slug}/`} className="pf-link">See {next.name}<ArrowRight className="h-5 w-5" aria-hidden /></Link>
            <p className="mt-4"><Link href="/work/" className="text-t3 font-bold underline decoration-ribbon decoration-2 underline-offset-4">All work</Link></p>
          </Reveal>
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
