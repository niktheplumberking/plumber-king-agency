import { PageHero } from "@/components/PageHero";
import { stage } from "@/content/stage";
import { LeadForm } from "@/components/LeadForm";
import { WebsiteGrader } from "@/components/home/Interactive";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Free Website Audit for Plumbers",
  description: "Get a free, honest audit of your plumbing website: what's costing you calls, how you compare to local competitors on Google, and what to fix first.",
  path: "/free-website-audit/",
});

const checks = ["Mobile experience: can a homeowner call you in one tap?", "Speed on a phone signal", "Your Google Business Profile and map-pack presence", "Service and city pages: what's missing", "Trust signals: reviews, real photos, credentials, service promises", "How AI search tools see your business"];

export default function AuditPage() {
  return (
    <>
      <PageHero photo={stage.audit} word="Audit" facts={[["Done by","Nick, by hand"],["You get","A clear fix list"]]} crumbs={[{ name: "Free website audit", path: "/free-website-audit/" }]} title={<>Find out what your website is <span className="accent">costing you.</span></>} intro="Send us your site. Nick will review it personally and tell you straight what's holding it back." />
      {/* The six checks as one run-in sentence in big type, then the form, all on one centre line (Nick 19 Dec 2026). */}
      <section className="bg-paper py-16 md:py-24" aria-labelledby="checks-h">
        <div className="mx-auto max-w-5xl px-5 text-center">
          <h2 id="checks-h" className="text-t3 font-bold text-slate">What I look at, by hand</h2>
          <ol className="au-run mt-6">
            {checks.map((c, i) => <li key={c}><span className="au-n" aria-hidden>{i + 1}</span>{c}</li>)}
          </ol>
        </div>
        <div className="mx-auto mt-16 max-w-3xl px-5">
          <div className="ct-sheet"><LeadForm kind="website-audit" tone="light" /></div>
        </div>
      </section>
      <WebsiteGrader plain />
    </>
  );
}
