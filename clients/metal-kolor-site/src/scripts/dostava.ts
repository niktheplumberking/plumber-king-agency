/* /dostava/: the drive behind the windscreen, the load of the van, the straps that are pulled into the buckle. */
import { ready } from './site';
import { scrollMoment } from './motion';
import { addToAsk, goToAsk } from './ask';

/* ---------- the load ---------- */
const load = document.querySelector<HTMLElement>('[data-load]');
if (load) {
  const boxes = [...load.querySelectorAll<HTMLInputElement>('input[data-k]')], say = load.querySelector<HTMLElement>('[data-load-say]')!;
  let added = false;
  const list = () => boxes.filter((b) => b.checked).map((b) => b.value).join(', ');
  const line = () => (list() ? `Tovar: ${list()}` : '');
  const paint = () => boxes.forEach((b) => load.querySelectorAll(`[data-good="${b.dataset.k}"]`).forEach((g) => g.classList.toggle('off', !b.checked)));
  boxes.forEach((b) => b.addEventListener('change', () => { paint(); say.textContent = list() ? `U tovaru: ${list()}` : ''; if (added) addToAsk('tovar', line()); }));
  load.querySelector('[data-load-send]')!.addEventListener('click', (e) => { e.preventDefault(); added = true; addToAsk('tovar', line()); goToAsk(); });
  paint();
}
document.querySelector('[data-ask-place]')?.addEventListener('click', (e) => { e.preventDefault(); goToAsk(); });

/* ---------- scroll moments ---------- */
ready.then(() => {
  const glass = document.querySelector('[data-glass]'), view = document.querySelector('[data-view]');
  if (glass && view) scrollMoment(glass.closest('section')!, (tl) => { tl.fromTo(view, { scale: 1 }, { scale: 1.2 }); }, 'top top', 'bottom 25%');
  const wide = document.querySelector<HTMLElement>('[data-bare].only-d'), slim = document.querySelector<HTMLElement>('[data-bare].only-m');
  if (!wide || !slim) return;
  // Both are built: only the one of this screen is drawn.
  scrollMoment(wide.parentElement!, (tl) => { tl.fromTo(wide, { '--x': '-18%' }, { '--x': '50%', ease: 'sine.inOut' }); }, 'top 60%', 'top -8%');
  scrollMoment(slim.parentElement!, (tl) => {
    tl.fromTo(slim, { '--a': '0%' }, { '--a': '100%', ease: 'sine.inOut', duration: 1 }, 0)
      .fromTo(slim, { '--b': '0%' }, { '--b': '100%', ease: 'sine.inOut', duration: 1 }, 0.8)
      .fromTo(slim, { '--c': '0%' }, { '--c': '50%', ease: 'sine.inOut', duration: 1 }, 1.8);
  }, 'top 70%', 'top -30%');
});
