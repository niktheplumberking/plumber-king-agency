import Link from "@/components/Link";
import { ChevronRight } from "lucide-react";
import { JsonLd } from "./JsonLd";
import { breadcrumbLd } from "@/lib/seo";
import type { StagePhoto } from "@/content/stage";

const listings = [
  { name: "Clutch", href: "https://clutch.co/profile/plumber-king-agency" },
  { name: "DesignRush", href: "https://www.designrush.com/agency/profile/plumber-king-agency" },
  { name: "Crunchbase", href: "https://www.crunchbase.com/organization/plumber-king-agency" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/nicksukunda/" },
];

/**
 * Inner-page hero, "the stage" (Nick, 19 Dec 2026: the old light strip with a photo on the right looked cheap).
 * Refs: 21st.dev Cover Bleed Hero + Letterform Hero (giant word behind the subject), Facts Hero (dark, serious, one
 * photo carries the page). Everything sits on one centre line: breadcrumb, H1, intro, then Nick's photo rising from the
 * bottom edge in an arch, a giant page word behind him. The backdrop is the same photo blurred, so every page has its
 * own colour. `visual` replaces the arch (case studies show the site instead). `facts` float either side of the arch.
 */
export function PageHero({ title, intro, crumbs, children, photo, word, visual, facts }: {
  title: React.ReactNode; intro?: React.ReactNode; crumbs: { name: string; path: string }[]; children?: React.ReactNode;
  photo?: StagePhoto; word?: string; visual?: React.ReactNode; facts?: [string, string][];
}) {
  const all = [{ name: "Home", path: "/" }, ...crumbs];
  const bg = photo ? `/stage/${photo.key}-bg.webp` : undefined;
  return (
    <section className="stage-wrap bg-paper px-2 pt-[5.5rem] pb-2 sm:px-3 lg:pt-[6.5rem]">
      <div className="stage relative isolate overflow-hidden rounded-[1.75rem] bg-ink text-white lg:rounded-[2.5rem]">
        {bg ? <div aria-hidden className="absolute inset-0 -z-20 bg-cover bg-center opacity-90" style={{ backgroundImage: `url(${bg})` }} /> : <div aria-hidden className="stage-grid absolute inset-0 -z-20" />}
        <div aria-hidden className="stage-shade absolute inset-0 -z-10" />
        {word && <div aria-hidden className="stage-word pointer-events-none absolute inset-x-0 bottom-[-0.12em] -z-10 select-none text-center">{word}</div>}

        <div className="relative mx-auto flex max-w-5xl flex-col items-center px-5 pt-8 text-center md:pt-10">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center justify-center gap-1.5 text-t3 text-white/60">
              {all.map((c, i) => (
                <li key={c.path} className="flex min-w-0 items-center gap-1.5">
                  {i < all.length - 1 ? <Link href={c.path} className="tap inline-block py-1.5 hover:text-white">{c.name}</Link> : <span aria-current="page" className="truncate font-semibold text-white">{c.name}</span>}
                  {i < all.length - 1 && <ChevronRight className="h-3.5 w-3.5" aria-hidden />}
                </li>
              ))}
            </ol>
          </nav>
          <h1 className="display stage-title mt-4 text-balance">{title}</h1>
          {intro && <div className="mt-4 max-w-2xl text-t3 text-white/75 md:text-t2">{intro}</div>}
          {children && <div className="stage-actions mt-6 flex flex-wrap justify-center gap-3">{children}</div>}
        </div>

        <div className="relative mx-auto mt-8 flex max-w-6xl justify-center px-5 md:mt-10">
          {facts && (
            <dl className="pointer-events-none absolute inset-x-5 bottom-16 hidden justify-between lg:flex">
              {facts.map(([k, v], i) => (
                <div key={k} className={`stage-fact ${i % 2 ? "text-right" : "text-left"}`}>
                  <dt className="text-t3 text-white/55">{k}</dt>
                  <dd className="display text-t2 text-white">{v}</dd>
                </div>
              ))}
            </dl>
          )}
          {visual ?? (photo && (
            <div className="stage-arch relative w-[min(74vw,20rem)] lg:w-[21rem]">
              <div aria-hidden className="absolute -inset-3 rounded-t-full border-2 border-b-0 border-ribbon/80" />
              <picture>
                <source media="(max-width: 767px)" srcSet={`/stage/${photo.key}-560.webp`} />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/stage/${photo.key}-960.webp`} alt={photo.alt} width={960} height={1200} fetchPriority="high" decoding="async" className="relative block aspect-[4/5] w-full rounded-t-full object-cover object-center" />
              </picture>
            </div>
          ))}
        </div>
        <ul aria-label="Where to check us" className="relative flex flex-wrap items-center justify-center gap-x-6 gap-y-1 border-t border-white/10 bg-ink/70 px-5 py-3 text-t3 font-semibold text-white/60 backdrop-blur">
          <li className="text-white/40">Listed on</li>
          {listings.map((l) => <li key={l.name}><a href={l.href} target="_blank" rel="noopener" className="tap inline-block py-1 transition-colors hover:text-white">{l.name}</a></li>)}
        </ul>
      </div>
      <JsonLd data={breadcrumbLd(all)} />
    </section>
  );
}
