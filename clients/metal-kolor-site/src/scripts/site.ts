import { startMotion } from './motion';
import { entrance } from './entrance';
/** Sections add their own scroll moments with `import { ready } from '../../scripts/site'; ready.then(() => scrollMoment(...))`. */
// One section per frame sets itself up, so the headline does not hitch while the door opens.
const page = startMotion(entrance).ready; let turn = 0;
export const ready = { then: (set: () => void) => { page.then(() => setTimeout(set, 17 * turn++)); } };
