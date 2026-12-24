/** What the scroll has painted stays painted: at the end the moment lets go, so scrolling back does not take it away. */
import { gsap } from 'gsap';
export function stay(tl: gsap.core.Timeline) {
  tl.eventCallback('onComplete', () => { gsap.delayedCall(0.05, () => { // not in the middle of ScrollTrigger's own round
    if (tl.progress() < 1) return;
    const els = tl.getChildren().flatMap((t) => (t as gsap.core.Tween).targets());
    tl.scrollTrigger?.kill(false, true); tl.kill(); gsap.set(els, { clearProps: 'clipPath,transform' });
  }); });
}
