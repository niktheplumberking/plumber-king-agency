/** Buttons that take a subject to the enquiry form: <a href="#upit" data-ask-line="tapete|Tapete i dekorativni materijali">. Without a script the link simply goes to the form. */
import { addToAsk, goToAsk } from './ask';
document.addEventListener('click', (e) => {
  const b = (e.target as Element).closest?.<HTMLElement>('[data-ask-line]'); if (!b) return;
  const [key, line] = b.dataset.askLine!.split('|'); e.preventDefault(); addToAsk(key, line); goToAsk();
});
