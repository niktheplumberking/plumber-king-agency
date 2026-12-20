import { ArrowRight, ArrowUpRight, Bot, Globe2, Languages, MonitorSmartphone, PhoneCall, Search } from "lucide-react";
import Link from "@/components/Link";
import { WorkShot } from "@/components/WorkShot";
import { cases, statusLabel } from "@/content/work";
import { PageHero } from "@/components/PageHero";
import { stage } from "@/content/stage";
import { AboutTabs } from "@/components/AboutTabs";
import { CtaButton } from "@/components/CtaButton";
import { FinalCta } from "@/components/FinalCta";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { founderFull, nick } from "@/content/about";
import { site } from "@/content/site";
import { pageMeta, personLd } from "@/lib/seo";
import { FacebookIcon, InstagramIcon, LinkedInIcon } from "@/components/SocialIcons";

export const metadata = pageMeta({
  title: "Nick Sukunda, Plumber Website Designer",
  description: "Meet Nick Sukunda, founder of Plumber King Agency: the web designer building websites, local SEO and AI search for plumbers in the USA and Canada.",
  path: "/about/nick-sukunda/",
});

const what = [
  { icon: MonitorSmartphone, t: "Plumber websites", d: "Fast, mobile-first websites built to turn visitors into calls." },
  { icon: Search, t: "Local SEO", d: "Service pages, Google Business Profile and the searches that bring jobs." },
  { icon: Bot, t: "AI search", d: "Clear answers so ChatGPT, Gemini and Google's AI Overviews can recommend you." },
  { icon: PhoneCall, t: "Lead follow-up", d: "Every call and quote request sent straight to your phone." },
];

/** Nick's path, from his own answers (interview 14 Dec 2026). Client brands from his German years stay unnamed. */
const path = [
  { y: "2022", t: "Started in e-commerce", d: "I built online stores in the dropshipping world, and a webinar I ran on building Shopify stores took off." },
  { y: "2022 to 2023", t: "Top seller on Fiverr", d: "For seven to eight months I was a top seller in my web design category, running a team of six people." },
  { y: "2023 to 2025", t: "Agency and freelance work in Germany", d: "I moved to Germany and designed websites for brands there, focused on conversion and SEO." },
  { y: "2025 to 2026", t: "My own clients", d: "MindXBridge in Ireland and Saudi Arabia, CourtHub in Dubai and RIZM in Saudi Arabia." },
  { y: "2026", t: "Founded Plumber King Agency", d: "One trade only: websites, SEO and AI search for plumbing companies in the USA and Canada." },
];

const listedOn = [
  { name: "LinkedIn", href: site.social.linkedin },
  { name: "Clutch", href: site.listings[0] },
  { name: "DesignRush", href: site.listings[1] },
  { name: "Crunchbase", href: site.listings[2] },
];

export default function NickPage() {
  return (
    <>
      <PageHero photo={stage.founder} word="Founder" facts={[["Building websites","Since 2022"],["Languages","Five"]]} crumbs={[{ name: "About", path: "/about/" }, { name: founderFull, path: "/about/nick-sukunda/" }]} title={<>Hi, I&apos;m {founderFull}. <span className="accent">I build websites for plumbers.</span></>} intro={<p>I&apos;m the founder of {site.name} and the person you talk to, from the first call to launch day and after.</p>}>
        <AboutTabs current="me" />
      </PageHero>

      {/* Body (Nick 19 Dec 2026): no left/right splits, no card grids. Manifesto, a stacked word list, a pipe timeline,
          a fanned stack of real builds, then the check-me links as big type. */}
      <section id="who" className="bg-paper py-20 md:py-28" aria-labelledby="who-h">
        <div className="mx-auto max-w-5xl px-5 text-center">
          <Reveal>
            <h2 id="who-h" className="text-t3 font-bold text-slate">Who I am, and my one rule</h2>
            <p className="fd-quote display mt-6"><span aria-hidden className="fd-mark">&ldquo;</span>{site.founderQuote}<span aria-hidden className="fd-mark">&rdquo;</span></p>
          </Reveal>
          <Reveal delay={0.08} className="mx-auto mt-12 max-w-2xl space-y-5 text-t3 text-slate md:text-t2 md:leading-relaxed">
            <p>I&apos;m a web designer who builds brands, online stores and websites, and I now work with one trade only: plumbing. My company, {site.name}, is owned by {site.legalEntity} and serves plumbing businesses across the USA and Canada.</p>
            <p>Most plumbers are brilliant at the work, but nobody ever taught them how websites, Google or online marketing work. Too many good plumbers end up with websites that don&apos;t bring in a single enquiry, while agencies take the money and disappear. I started {site.name} to change that.</p>
            <p className="font-semibold text-ink">When you work with me, you deal with me directly. No account managers, no call centre, no jargon.</p>
          </Reveal>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <CtaButton />
            <a href={site.social.instagram} target="_blank" rel="noopener" className="bt-soc border-2 border-ink" aria-label={`${founderFull} on Instagram`}><InstagramIcon className="h-5 w-5" /></a>
            <a href={site.social.facebook} target="_blank" rel="noopener" className="bt-soc border-2 border-ink" aria-label={`${site.name} on Facebook`}><FacebookIcon className="h-5 w-5" /></a>
            <a href={site.social.linkedin} target="_blank" rel="noopener me" className="bt-soc border-2 border-ink" aria-label={`${founderFull} on LinkedIn`}><LinkedInIcon className="h-5 w-5" /></a>
          </div>
        </div>
      </section>

      <section id="what" className="wave-top bg-ink py-20 text-white md:py-28" aria-labelledby="what-h">
        <div className="mx-auto max-w-6xl px-5 text-center">
          <Reveal><h2 id="what-h" className="text-t3 font-bold text-white/60">What I do, for plumbers only, in the USA and Canada</h2></Reveal>
          <ul className="fd-words mt-10">
            {what.map((w, i) => (
              <Reveal as="li" key={w.t} delay={i * 0.06}>
                <h3 className={`display ${i % 2 ? "fd-outline" : ""}`}>{w.t}</h3>
                <p className="mx-auto mt-2 max-w-[44ch] text-t3 text-white/65">{w.d}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section id="path" className="wave-top from-ink bg-white py-20 md:py-28" aria-labelledby="path-h">
        <div className="container-x">
          <Reveal><h2 id="path-h" className="display text-center text-t1">How I <span className="accent">got here</span></h2></Reveal>
          <ol className="fd-pipe mt-16">
            {path.map((p, i) => (
              <Reveal as="li" key={p.t} delay={i * 0.06}>
                <p className="fd-year">{p.y}</p>
                <span className="fd-joint" aria-hidden />
                <h3 className="mt-5 text-t2 font-bold">{p.t}</h3>
                <p className="mt-2 text-t3 text-slate">{p.d}</p>
              </Reveal>
            ))}
          </ol>
          <p className="mx-auto mt-14 max-w-[64ch] text-center text-t3 text-slate">Before all of this I trained as an electrical technician (automation) in Serbia, then went to work in Germany to fund my own business. No university degree: everything I know about websites I learned by building them for paying clients.</p>
        </div>
      </section>

      <section id="work" className="overflow-hidden bg-paper py-20 md:py-28" aria-labelledby="work-h">
        <div className="container-x text-center">
          <Reveal>
            <h2 id="work-h" className="display text-t1">Work I&apos;ve <span className="accent">built</span></h2>
            <p className="mx-auto mt-4 max-w-[56ch] text-t3 text-slate">Plumber websites and live client sites. Each one is labelled for what it is.</p>
          </Reveal>
          <div className="fd-fan mt-14" aria-hidden>
            {cases.slice(0, 3).map((c) => <div key={c.slug}><WorkShot c={c} sizes="(min-width: 1024px) 40vw, 92vw" /></div>)}
          </div>
          <ul className="mt-12 flex flex-wrap justify-center gap-x-10 gap-y-6">
            {cases.slice(0, 3).map((c) => (
              <li key={c.slug}>
                <Link href={`/work/${c.slug}/`} className="fd-case">
                  <span className="display text-t2">{c.name}</span>
                  <span className="block text-t3 text-slate">{c.trade} · {statusLabel[c.status]}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/work/" className="pf-link">See all my work<ArrowRight className="h-5 w-5" aria-hidden /></Link>
        </div>
      </section>

      <section id="where" className="bg-white py-20 md:py-28" aria-labelledby="where-h">
        <div className="mx-auto max-w-5xl px-5 text-center">
          <Reveal>
            <h2 id="where-h" className="display text-t1">Where you can <span className="accent">check me</span></h2>
            <p className="mx-auto mt-4 max-w-[56ch] text-t3 text-slate">Same name, same company, same facts everywhere.</p>
          </Reveal>
          <ul className="fd-checks mt-10">
            {listedOn.map((l) => (
              <li key={l.name}><a href={l.href} target="_blank" rel="noopener me" className="display">{l.name}<ArrowUpRight className="fd-arrow" aria-hidden /><span className="sr-only"> (opens in a new tab)</span></a></li>
            ))}
          </ul>
          <p className="mx-auto mt-14 max-w-[60ch] text-t3 text-slate md:text-t2 md:leading-relaxed">
            <Globe2 className="mr-2 inline h-6 w-6 align-[-0.2em] text-ribbon-deep" aria-hidden />I&apos;ve lived in Serbia, Italy and Germany, and today I work remotely while I travel between Europe and Dubai. You book calls in your own time zone.
          </p>
          <p className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-t2 font-bold">
            <Languages className="h-6 w-6 text-ribbon-deep" aria-label="Languages I speak:" />
            {["English", "Serbian", "Italian", "German", "Spanish"].map((l, i) => <span key={l} className={i % 2 ? "text-ribbon-deep" : ""}>{l}</span>)}
          </p>
        </div>
      </section>

      <FinalCta />
      <JsonLd data={personLd()} />
    </>
  );
}
