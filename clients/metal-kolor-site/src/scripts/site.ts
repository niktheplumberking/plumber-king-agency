import { startMotion } from './motion';
import { entrance } from './entrance';
/** Sections add their own scroll moments with `import { ready } from '../../scripts/site'; ready.then(() => scrollMoment(...))`. */
// One section per frame sets itself up, so the headline does not hitch while the door opens.
// The door and the header's own entrance belong to the homepage. On the other pages the header is simply there.
const page = startMotion('home' in document.documentElement.dataset ? entrance : undefined).ready; let turn = 0;
export const ready = { then: (set: () => void) => { page.then(() => setTimeout(set, 17 * turn++)); } };
