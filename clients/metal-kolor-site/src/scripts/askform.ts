/* The enquiry form: check, send, say plainly what happened. Below it the wall: the roller finishes the paint as the section comes in. */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ready } from './site';
import { scrollMoment } from './motion';
import { clearAsk } from './ask';

const sec = document.querySelector<HTMLElement>('[data-ask]');
if (sec) { form(sec); ready.then(() => wall(sec)); }

function form(sec: HTMLElement) {
  const f = sec.querySelector<HTMLFormElement>('[data-form]')!, go = f.querySelector<HTMLButtonElement>('[data-go]')!, say = f.querySelector<HTMLElement>('[data-say]')!;
  const label = go.querySelector('span')!, TEXT = label.textContent!;
  const [name, tel, msg] = ['ime', 'telefon', 'poruka'].map((n) => f.elements.namedItem(n) as HTMLInputElement | HTMLTextAreaElement);
  const wide = matchMedia('(min-width:1000px)'), short = msg.placeholder;
  const hint = () => { msg.placeholder = wide.matches ? msg.dataset.long! : short; }; hint(); wide.addEventListener('change', hint);
  f.noValidate = true; // our own words instead of the browser's

  const digits = (s: string) => s.replace(/\D/g, '').length;
  const wrong = (el: HTMLInputElement | HTMLTextAreaElement) => {
    const v = el.value.trim();
    if (el === name) return v.length < 2 ? 'Upišite ime.' : '';
    if (el === tel) return !v ? 'Upišite broj telefona.' : digits(v) < 8 || digits(v) > 15 || /[^\d\s+()/.\-]/.test(v) ? 'Proverite broj telefona.' : '';
    return v.length < 2 ? 'Napišite šta vam treba.' : '';
  };
  const mark = (el: HTMLInputElement | HTMLTextAreaElement) => {
    const e = wrong(el); document.getElementById(el.getAttribute('aria-describedby')!)!.textContent = e;
    if (e) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
    return e;
  };
  for (const el of [name, tel, msg]) el.addEventListener('input', () => { if (el.hasAttribute('aria-invalid')) mark(el); if (!busy) say.textContent = ''; });

  const tell = (t: string) => { say.textContent = t; say.scrollIntoView({ block: 'nearest' }); }; // on a phone the answer may be under the fold
  let busy = false;
  const work = (on: boolean) => { busy = on; label.textContent = on ? 'Šaljemo…' : TEXT; if (on) { go.setAttribute('aria-disabled', 'true'); f.setAttribute('aria-busy', 'true'); } else { go.removeAttribute('aria-disabled'); f.removeAttribute('aria-busy'); } };
  f.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    if (busy) return;
    say.textContent = '';
    const bad = [name, tel, msg].filter((el) => mark(el));
    if (bad.length) { bad[0].focus(); return; }
    if (!f.dataset.to) { tell('Ovo je probna verzija sajta i upit još ne stiže u radnju. Pozovite 064 852 0101.'); return; }
    if ((f.elements.namedItem('website') as HTMLInputElement).value) { location.href = '/hvala/'; return; } // a robot filled the hidden field: nothing is sent
    work(true);
    const stop = new AbortController(), t = setTimeout(() => stop.abort(), 20000);
    try {
      const r = await fetch(f.dataset.to, { method: 'POST', body: new FormData(f), headers: { Accept: 'application/json' }, signal: stop.signal });
      if (!r.ok) throw new Error(String(r.status));
      clearAsk(); location.href = '/hvala/';
    } catch { work(false); tell('Upit nije poslat. Pokušajte ponovo ili nas pozovite na 064 852 0101.'); } finally { clearTimeout(t); }
  });
}

function wall(sec: HTMLElement) {
  if (!document.documentElement.classList.contains('motion')) return;
  if (sec.getBoundingClientRect().top + scrollY < innerHeight) return; // already in the first window: the wall is simply painted
  gsap.registerPlugin(ScrollTrigger);
  const $ = (s: string) => sec.querySelector<HTMLElement>(s)!;
  const mm = gsap.matchMedia();
  // Desktop: two passes beside the form, one up, one down, and the roller comes to rest where the photo has it.
  mm.add('(min-width:1000px)', () => {
    const r = $('[data-roller]'), p1 = $('[data-p1]'), p2 = $('[data-p2]');
    const X = '-8.07rem', Y = '-37.85rem', e = 'sine.inOut';
    scrollMoment(sec, (tl) => {
      tl.fromTo(r, { y: 0 }, { y: Y, duration: 1, ease: e }, 0).fromTo(p1, { clipPath: 'inset(90.2% 0% 0% 0%)' }, { clipPath: 'inset(9.6% 0% 0% 0%)', duration: 1, ease: e }, 0)
        .fromTo(r, { x: X }, { x: 0, duration: 0.5, ease: e }, 0.82)
        .fromTo(p2, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 90.4% 0%)', duration: 0.24, ease: 'none' }, 0.98)
        .fromTo(r, { y: Y }, { y: 0, duration: 1, ease: e, immediateRender: false }, 1.22).fromTo(p2, { clipPath: 'inset(0% 0% 90.4% 0%)' }, { clipPath: 'inset(0% 0% 9.8% 0%)', duration: 1, ease: e, immediateRender: false }, 1.22)
        .to(p2, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.02 }, 2.2);
    }, 'top 58%', 'top 4%');
  });
  // Phone: a wide roller pulls the paint down ahead of the content and rolls out of the window. What is above it is ready to use.
  mm.add('(max-width:999px)', () => {
    const r = $('[data-roller-m]'), blue = $('[data-blue]'), on = $('[data-on]');
    const rem = () => parseFloat(getComputedStyle(document.documentElement).fontSize);
    let done = false;
    const free = () => { blue.style.clipPath = on.style.clipPath = ''; r.style.visibility = 'hidden'; };
    const draw = (p: number) => {
      if (p >= 1) { free(); return; }
      const u = rem(), y = (5 + 104 * p * p) * u, half = r.offsetWidth * 0.087;
      r.style.visibility = 'visible'; r.style.transform = `translate3d(0,${y - half}px,0)`;
      blue.style.clipPath = `inset(0 0 ${Math.max(0, 96 * u - y)}px 0)`;
      on.style.clipPath = `inset(-2rem -50vw ${Math.max(0, 98 * u - y)}px -50vw)`;
    };
    const st = ScrollTrigger.create({ trigger: sec, start: 'clamp(top 88%)', end: 'clamp(top 16%)', onUpdate: (s) => { if (!done) draw(s.progress); }, onRefresh: (s) => { if (!done) draw(s.progress); }, onLeave: finish });
    // painted once is painted; and whoever is already in the form gets all of it
    function finish() { if (done) return; done = true; free(); st.kill(); }
    const touch = () => finish();
    on.addEventListener('focusin', touch);
    if (st.progress >= 1) finish(); else draw(st.progress);
    return () => { done = true; free(); on.removeEventListener('focusin', touch); };
  });
}
