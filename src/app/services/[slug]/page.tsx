import { notFound } from "next/navigation";
import Link from "@/components/Link";
import { serviceBySlug, services } from "@/content/services";
import { guideBySlug } from "@/content/guides";
import { PageHero } from "@/components/PageHero";
import { stage } from "@/content/stage";
import { Reveal } from "@/components/Reveal";
import { CtaButton } from "@/components/CtaButton";
import { FaqList } from "@/components/Faq";
import { FinalCta } from "@/components/FinalCta";
import { JsonLd } from "@/components/JsonLd";
import { faqLd, pageMeta, serviceLd } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const s = serviceBySlug((await params).slug);
  if (!s) return {};
  return pageMeta({ title: s.metaTitle, description: s.metaDescription, path: `/services/${s.slug}/` });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const s = serviceBySlug((await params).slug);
  if (!s) notFound();
  // Lowercase the name for running text but keep acronyms (AI, SEO) in capitals.
  const lower = s.name.split(" ").map((w) => (/^[A-Z]{2,}$/.test(w) ? w : w.toLowerCase())).join(" ");
  const others = services.filter((o) => o.slug !== s.slug);
  const related = (s.guides ?? []).map(guideBySlug).filter((g) => g !== undefined);
  return (
    <>
      <PageHero photo={stage.service} word="Service" crumbs={[{ name: "Services", path: "/services/" }, { name: s.name, path: `/services/${s.slug}/` }]} title={s.name} intro={<p>{s.outcome}</p>}>
        <CtaButton className="mt-9" />
      </PageHero>
      {/* Body (Nick 19 Dec 2026): one centre line, no left/right splits or box grids. Lede, a "built for" ticker,
          a pipe run of what's included, the long read, a pipe timeline of steps, then FAQs. */}
      <section className="bg-paper pt-16 pb-14 md:pt-24 md:pb-20">
        {/* Above the fold on most screens: no scroll reveal, so it paints at once (LCP). */}
        <p className="cs-lede mx-auto max-w-3xl px-5 text-center !text-ink">{s.intro}</p>
      </section>
      <section className="sv-ticker" aria-label="Built for">
        <ul className="sv-track">
          {[0, 1].map((k) => s.forWho.map((w) => <li key={`${k}-${w}`} aria-hidden={k === 1 || undefined}>{w}</li>))}
        </ul>
      </section>
      <section className="bg-ink py-20 text-white md:py-28" aria-labelledby="inc-h">
        <div className="mx-auto max-w-3xl px-5 text-center">
          <h2 id="inc-h" className="display text-t1">What&apos;s <span className="accent">included</span></h2>
          <dl className="sv-run mt-14">
            {s.includes.map((inc, i) => (
              <Reveal key={inc.title} delay={(i % 3) * 0.05}>
                <dt className="display text-t2 md:text-[2rem] md:leading-tight">{inc.title}</dt>
                <dd className="mx-auto mt-2 max-w-[54ch] text-t3 text-white/70">{inc.body}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>
      {s.sections && (
        <section className="wave-top from-ink bg-paper py-20 md:py-28" aria-label={`More about ${lower}`}>
          <div className="prose-pk mx-auto max-w-[70ch] px-5">
            {s.sections.map((sec) => (
              <section key={sec.heading}>
                <h2>{sec.heading}</h2>
                {sec.body.map((p, i) => <p key={i}>{p}</p>)}
                {sec.list && <ul>{sec.list.map((l) => <li key={l}>{l}</li>)}</ul>}
              </section>
            ))}
          </div>
        </section>
      )}
      {s.steps && (
        <section className="bg-ivory py-20 md:py-28" aria-labelledby="steps-h">
          <div className="container-x">
            <h2 id="steps-h" className="display text-center text-t1">How it <span className="accent">works</span></h2>
            <ol className="fd-pipe sv-steps mt-16" style={{ "--n": s.steps.length } as React.CSSProperties}>
              {s.steps.map((st, i) => (
                <Reveal as="li" key={st.title} delay={i * 0.06}>
                  <p className="fd-year">Step {i + 1}</p>
                  <span className="fd-joint" aria-hidden />
                  <h3 className="mt-5 text-t2 font-bold">{st.title}</h3>
                  <p className="mt-2 text-t3 text-slate">{st.body}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>
      )}
      <section className="bg-paper py-20 md:py-28" aria-labelledby="sfaq-h">
        <div className="mx-auto max-w-4xl px-5">
          <div className="text-center">
            <h2 id="sfaq-h" className="display text-t1">Questions about <span className="accent">{lower}</span></h2>
            <p className="mt-5 text-t3 text-slate">Also see: {others.map((o, i) => (<span key={o.slug}>{i > 0 && (i === others.length - 1 ? " and " : ", ")}<Link href={`/services/${o.slug}/`} className="txt-link inline-block py-1.5 font-semibold">{o.name}</Link></span>))}.</p>
            {related.length > 0 && (
              <p className="mt-2 text-t3 text-slate">Free guides: {related.map((g, i) => (<span key={g.slug}>{i > 0 && (i === related.length - 1 ? " and " : ", ")}<Link href={`/resources/${g.slug}/`} className="txt-link inline-block py-1.5 font-semibold">{g.title.split(":")[0]}</Link></span>))}.</p>
            )}
          </div>
          <div className="mt-12"><FaqList items={s.faqs} /></div>
        </div>
      </section>
      <FinalCta />
      <JsonLd data={[serviceLd({ name: s.name, description: s.metaDescription, path: `/services/${s.slug}/` }), faqLd(s.faqs)]} />
    </>
  );
}
