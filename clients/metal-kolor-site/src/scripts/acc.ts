/* Questions on inner pages. One open at a time, both rows move on the same curve (CSS, global.css). The look belongs to the section:
 *   <ul data-acc><li class="open"><h3><button type="button" aria-expanded="true" aria-controls="a1">Question</button></h3><div class="ans" id="a1"><p>Answer</p></div></li>...</ul>
 * Style the open row with li.open; colours and the plus sign with a transition of .6s var(--ease). */
import { ScrollTrigger } from 'gsap/ScrollTrigger';
for (const list of document.querySelectorAll<HTMLElement>('[data-acc]')) {
  const rows = [...list.children] as HTMLElement[], btn = (r: HTMLElement) => r.querySelector('button')!;
  list.classList.add('live');
  const set = (r: HTMLElement, on: boolean) => { r.classList.toggle('open', on); btn(r).setAttribute('aria-expanded', String(on)); };
  let t = 0;
  rows.forEach((r) => btn(r).addEventListener('click', () => {
    const on = !r.classList.contains('open'); rows.forEach((o) => set(o, o === r && on));
    clearTimeout(t); t = window.setTimeout(() => ScrollTrigger.refresh(), 700); // what comes below moved
  }));
}
