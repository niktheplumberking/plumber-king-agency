import { ArrowRight, ArrowUpRight, Bot, Globe2, Languages, MapPin, MonitorSmartphone, PhoneCall, Search, ShieldCheck } from "lucide-react";
import Link from "@/components/Link";
import { WorkShot } from "@/components/WorkShot";
import { cases, statusLabel } from "@/content/work";
import { PageHero } from "@/components/PageHero";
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
      <PageHero photo={nick.realFounder} crumbs={[{ name: "About", path: "/about/" }, { name: founderFull, path: "/about/nick-sukunda/" }]} title={<>Hi, I&apos;m {founderFull}. <span className="accent">I build websites for plumbers.</span></>} intro={<p>I&apos;m the founder of {site.name} and the person you talk to, from the first call to launch day and after.</p>}>
        <AboutTabs current="me" />
      </PageHero>

      <section id="who" className="bg-paper py-20 md:py-28" aria-labelledby="who-h">
        <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center">
          <Reveal>
            <h2 id="who-h" className="display text-t1">Who I am</h2>
            <div className="mt-6 space-y-4 text-t3 text-slate">
              <p>I&apos;m a web designer who builds brands, online stores and websites, and I now work with one trade only: plumbing. My company, {site.name}, is owned by {site.legalEntity} and serves plumbing businesses across the USA and Canada.</p>
              <p>Most plumbers are brilliant at the work, but nobody ever taught them how websites, Google or online marketing work. Too many good plumbers end up with websites that don&apos;t bring in a single enquiry, while agencies take the money and disappear. I started {site.name} to change that.</p>
              <p>When you work with me, you deal with me directly. No account managers, no call centre, no jargon.</p>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <CtaButton />
              <a href={site.social.instagram} target="_blank" rel="noopener" className="bt-soc border-2 border-ink" aria-label={`${founderFull} on Instagram`}><InstagramIcon className="h-5 w-5" /></a>
              <a href={site.social.facebook} target="_blank" rel="noopener" className="bt-soc border-2 border-ink" aria-label={`${site.name} on Facebook`}><FacebookIcon className="h-5 w-5" /></a>
              <a href={site.social.linkedin} target="_blank" rel="noopener me" className="bt-soc border-2 border-ink" aria-label={`${founderFull} on LinkedIn`}><LinkedInIcon className="h-5 w-5" /></a>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="bt bt-rule">
            <p className="text-t3 font-bold tracking-widest uppercase">My rule</p>
            <p className="display mt-3 text-t1">&ldquo;{site.founderQuote}&rdquo;</p>
          </Reveal>
        </div>
      </section>

      <section id="what" className="bg-white py-20 md:py-28" aria-labelledby="what-h">
        <div className="container-x">
          <Reveal><h2 id="what-h" className="display text-t1">What I do <span className="accent">for plumbers</span></h2></Reveal>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {what.map((w, i) => (
              <Reveal as="li" key={w.t} delay={i * 0.06} className="bt">
                <w.icon className="h-7 w-7 text-ribbon-deep" aria-hidden />
                <h3 className="mt-4 text-t2 font-bold">{w.t}</h3>
                <p className="mt-2 text-t3 text-slate">{w.d}</p>
              </Reveal>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <span className="bt-chip"><ShieldCheck className="h-5 w-5" aria-hidden />Plumbers only</span>
            <span className="bt-chip"><MapPin className="h-5 w-5" aria-hidden />USA and Canada</span>
          </div>
        </div>
      </section>

      <section id="path" className="bg-white py-20 md:py-28" aria-labelledby="path-h">
        <div className="container-x">
          <Reveal><h2 id="path-h" className="display text-t1">How I <span className="accent">got here</span></h2></Reveal>
          <ol className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
            {path.map((p, i) => (
              <Reveal as="li" key={p.t} delay={i * 0.06} className="bt">
                <p className="text-t3 font-bold tracking-widest text-ribbon-deep uppercase">{p.y}</p>
                <h3 className="mt-3 text-t2 font-bold">{p.t}</h3>
                <p className="mt-2 text-t3 text-slate">{p.d}</p>
              </Reveal>
            ))}
          </ol>
          <p className="mt-8 max-w-[70ch] text-t3 text-slate">Before all of this I trained as an electrical technician (automation) in Serbia, then went to work in Germany to fund my own business. No university degree: everything I know about websites I learned by building them for paying clients.</p>
        </div>
      </section>

      <section id="work" className="bg-paper py-20 md:py-28" aria-labelledby="work-h">
        <div className="container-x">
          <Reveal>
            <h2 id="work-h" className="display text-t1">Work I&apos;ve <span className="accent">built</span></h2>
            <p className="mt-4 max-w-[60ch] text-t3 text-slate">Plumber websites and live client sites. Each one is labelled for what it is.</p>
          </Reveal>
          <ul className="mt-12 grid gap-10 md:grid-cols-3">
            {cases.slice(0, 3).map((c) => (
              <Reveal as="li" key={c.slug} className="ws-card min-w-0">
                <Link href={`/work/${c.slug}/`} className="block">
                  <WorkShot c={c} sizes="(min-width: 768px) 30vw, 92vw" />
                  <p className="ws-tag mt-2" data-s={c.status}>{statusLabel[c.status]}</p>
                  <h3 className="display mt-3 text-t2">{c.name}</h3>
                  <p className="mt-1 text-t3 text-slate">{c.trade} · {c.place}</p>
                </Link>
              </Reveal>
            ))}
          </ul>
          <Link href="/work/" className="pf-link">See all my work<ArrowRight className="h-5 w-5" aria-hidden /></Link>
        </div>
      </section>

      <section id="where" className="bg-white py-20 md:py-28" aria-labelledby="where-h">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <Reveal>
            <h2 id="where-h" className="display text-t1">Where you can <span className="accent">check me</span></h2>
            <p className="mt-4 max-w-[56ch] text-t3 text-slate">Same name, same company, same facts everywhere.</p>
            <ul className="mt-8 flex flex-wrap gap-3">
              {listedOn.map((l) => (
                <li key={l.name}><a href={l.href} target="_blank" rel="noopener me" className="bt-chip">{l.name}<ArrowUpRight className="h-5 w-5" aria-hidden /><span className="sr-only"> (opens in a new tab)</span></a></li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1} className="bt">
            <p className="flex items-center gap-3 text-t2 font-bold"><Globe2 className="h-6 w-6 text-ribbon-deep" aria-hidden />I work from anywhere</p>
            <p className="mt-3 text-t3 text-slate">I&apos;ve lived in Serbia, Italy and Germany, and today I work remotely while I travel between Europe and Dubai. You book calls in your own time zone.</p>
            <p className="mt-6 flex items-center gap-3 text-t2 font-bold"><Languages className="h-6 w-6 text-ribbon-deep" aria-hidden />Five languages</p>
            <p className="mt-3 text-t3 text-slate">English, Serbian, Italian, German and Spanish.</p>
          </Reveal>
        </div>
      </section>

      <FinalCta />
      <JsonLd data={personLd()} />
    </>
  );
}
