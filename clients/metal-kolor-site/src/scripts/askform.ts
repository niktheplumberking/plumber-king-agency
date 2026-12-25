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

  // the field takes the wheel or the finger only while its text is longer than the field; otherwise the page scrolls on
  const long = () => msg.toggleAttribute('data-lenis-prevent', msg.scrollHeight > msg.clientHeight + 1);
  for (const e of ['wheel', 'touchstart', 'input'] as const) msg.addEventListener(e, long, { passive: true });

  const tell = (t: string) => { say.textContent = t; say.scrollIntoView({ block: 'nearest' }); }; // on a phone the answer may be under the fold
  let busy = false;
  const work = (on: boolean) => { busy = on; label.textContent = on ? 'Šaljemo…' : TEXT; if (on) { go.setAttribute('aria-disabled', 'true'); f.setAttribute('aria-busy', 'true'); } else { go.removeAttribute('aria-disabled'); f.removeAttribute('aria-busy'); } };
  addEventListener('pageshow', (e) => { if (e.persisted) work(false); }); // back from the thank-you page: the form is ready again
  f.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    if (busy) return;
    say.textContent = '';
    const bad = [name, tel, msg].filter((el) => mark(el));
    if (bad.length) { bad.sort((x, y) => (x.compareDocumentPosition(y) & 4 ? -1 : 1))[0].focus(); return; }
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
  if (!document.documentElement.classList.contains('motion') || !sec.querySelector('[data-roller]')) return;
  if (sec.getBoundingClientRect().top + scrollY < innerHeight) return; // already in the first window: the wall is simply painted
  gsap.registerPlugin(ScrollTrigger);
  const $ = (s: string) => sec.querySelector<HTMLElement>(s)!;
  const mm = gsap.matchMedia();
  let painted = false; // painted once is painted, also after the phone is turned
  // Desktop: two passes beside the form, one up, one down, and the roller comes to rest where the photo has it.
  mm.add('(min-width:1000px)', () => {
    const r = $('[data-roller]'), p1 = $('[data-p1]'), p2 = $('[data-p2]');
    const X = -18.303, Y = -92.838, e = 'sine.inOut';
    let mine: gsap.core.Timeline | undefined;
    scrollMoment(sec, (tl) => {
      mine = tl;
      tl.fromTo(r, { yPercent: 0 }, { yPercent: Y, duration: 1, ease: e }, 0).fromTo(p1, { clipPath: 'inset(90.2% 0% 0% 0%)' }, { clipPath: 'inset(9.6% 0% 0% 0%)', duration: 1, ease: e }, 0)
        .fromTo(r, { xPercent: X }, { xPercent: 0, duration: 0.5, ease: e }, 0.82)
        .fromTo(p2, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 90.4% 0%)', duration: 0.24, ease: 'none' }, 0.98)
        .fromTo(r, { yPercent: Y }, { yPercent: 0, duration: 1, ease: e, immediateRender: false }, 1.22).fromTo(p2, { clipPath: 'inset(0% 0% 90.4% 0%)' }, { clipPath: 'inset(0% 0% 9.8% 0%)', duration: 1, ease: e, immediateRender: false }, 1.22)
        .to(p2, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.02 }, 2.2);
    }, 'top 58%', 'top 4%');
    return () => { mine?.scrollTrigger?.kill(); mine?.kill(); gsap.set([r, p1, p2], { clearProps: 'transform,clipPath' }); };
  });
  // Phone: one quick stroke. The wide roller waits at the top edge, runs down the wall in one go and leaves the window; text and form are
  // already standing on the paint behind it. Time, not scroll, moves it, so it can never stay lying on top of the headline.
  mm.add('(max-width:999px)', () => {
    const r = $('[data-roller-m]'), blue = $('[data-blue]'), on = $('[data-on]');
    const free = () => { blue.style.clipPath = on.style.clipPath = r.style.transform = r.style.visibility = ''; };
    if (painted) return;
    const d = { p: 0 };
    let run: gsap.core.Tween | null = null, st: ScrollTrigger | null = null, low = 0;
    const draw = () => {
      const u = parseFloat(getComputedStyle(document.documentElement).fontSize), half = r.offsetWidth * 0.133;
      low = Math.max(low, 5 * u + d.p * Math.max(0, innerHeight - sec.getBoundingClientRect().top + half - 5 * u)); // the way ends under the window, wherever the page is now
      r.style.visibility = 'visible'; r.style.transform = `translate3d(0,${low - half}px,0)`;
      blue.style.clipPath = `inset(0 0 ${Math.max(0, blue.offsetHeight - low)}px 0)`;
      on.style.clipPath = `inset(-2rem -50vw ${Math.max(0, on.offsetHeight - low)}px -50vw)`;
    };
    const finish = () => { if (painted) return; painted = true; run?.kill(); st?.kill(); free(); };
    const top = () => sec.getBoundingClientRect().top / innerHeight;
    on.addEventListener('focusin', finish); // whoever is already in the form gets all of it
    if (top() < 0.45) finish(); // opened right here (#upit): the wall is painted
    else {
      draw();
      st = ScrollTrigger.create({ trigger: sec, start: 'clamp(top 72%)', end: 'clamp(top 45%)',
        onEnter: () => { run ??= gsap.to(d, { p: 1, duration: 0.7, ease: 'sine.inOut', onUpdate: draw, onComplete: finish }); },
        onLeave: () => { if (top() < -0.2) finish(); else run?.timeScale(2.4); } }); // a fast swipe: the stroke hurries up
    }
    return () => { run?.kill(); st?.kill(); if (run) painted = true; free(); on.removeEventListener('focusin', finish); };
  });
}
