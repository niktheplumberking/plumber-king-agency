/** Plays something once, on time, when `el` comes in: its top passes `line` (0.88 = 88% of the window height). Also when it already stands
 *  in the first window, and when somebody jumps past it (a ScrollTrigger with clamp() stays silent at scroll 0). */
export function once(el: Element, line: number, play: () => void) {
  const io = new IntersectionObserver((l) => { if (l.some((x) => x.isIntersecting)) { io.disconnect(); play(); } }, { rootMargin: `99999px 0px -${Math.round((1 - line) * 100)}% 0px` });
  io.observe(el);
}
