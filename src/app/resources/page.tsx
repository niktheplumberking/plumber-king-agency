import Link from "@/components/Link";
import { ArrowRight, Clock } from "lucide-react";
import { guides } from "@/content/guides";
import { PageHero } from "@/components/PageHero";
import { stage } from "@/content/stage";
import { Reveal } from "@/components/Reveal";
import { FinalCta } from "@/components/FinalCta";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Plumber Website & SEO Guides",
  description: "Free, practical guides for plumbers: the website checklist that gets calls, how to show up in AI search, and how to set up your Google Business Profile.",
  path: "/resources/",
});

export default function ResourcesPage() {
  return (
    <>
      <PageHero photo={stage.guides} word="Guides" crumbs={[{ name: "Guides", path: "/resources/" }]} title={<>Straight-talking guides for <span className="accent">plumbing business owners.</span></>} intro="No fluff. What works online for plumbers, and what to fix first." />
      {/* A magazine cover for the newest guide, then a centred contents list (Nick 19 Dec 2026: no card grid). */}
      <section className="bg-paper py-16 md:py-24" aria-label="All guides">
        <div className="container-x">
          {guides.slice(0, 1).map((g) => (
            <Link key={g.slug} href={`/resources/${g.slug}/`} className="gd-cover group">
              <span className="text-t3 font-bold text-ribbon">Start here · {g.readMinutes} min read</span>
              <h2 className="display mt-4">{g.title}</h2>
              <p className="mx-auto mt-5 max-w-[56ch] text-t3 text-white/75 md:text-t2">{g.description}</p>
              <span className="mt-8 inline-flex items-center gap-2 font-bold">Read the guide<ArrowRight className="h-5 w-5 transition-transform duration-500 group-hover:translate-x-1" aria-hidden /></span>
            </Link>
          ))}
          <ol className="gd-list mx-auto mt-16 max-w-4xl">
            {guides.slice(1).map((g, i) => (
              <Reveal as="li" key={g.slug} delay={(i % 3) * 0.05}>
                <Link href={`/resources/${g.slug}/`} className="gd-row group">
                  <h2 className="display">{g.title}</h2>
                  <p className="mx-auto mt-3 max-w-[60ch] text-t3 text-slate">{g.description}</p>
                  <span className="mt-3 inline-flex items-center gap-2 text-t3 font-semibold text-slate"><Clock className="h-4 w-4" aria-hidden />{g.readMinutes} min read<ArrowRight className="h-4 w-4 text-ribbon-deep transition-transform duration-500 group-hover:translate-x-1" aria-hidden /></span>
                </Link>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
