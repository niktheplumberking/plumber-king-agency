import { caseShot, type CaseStudy } from "@/content/work";

/** A case study's desktop screenshot in a browser frame, with the phone version laid over its corner. */
export function WorkShot({ c, eager = false, sizes = "(min-width: 1024px) 50vw, 92vw" }: { c: CaseStudy; eager?: boolean; sizes?: string }) {
  const s = caseShot(c);
  const host = new URL(c.url).hostname;
  return (
    <div className="ws-stage">
      <div className="ws-browser">
        <div className="ws-bar" aria-hidden><i /><i /><i /><span>{host}</span></div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={s.desk} srcSet={`${s.deskSmall} 720w, ${s.desk} 1440w`} sizes={sizes} alt={`${c.shotAlt} (desktop)`} width={1440} height={900} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} decoding="async" />
      </div>
      <div className="ws-phone">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={s.phone} alt={`${c.name} on a phone`} width={390} height={700} loading="lazy" decoding="async" />
      </div>
    </div>
  );
}
