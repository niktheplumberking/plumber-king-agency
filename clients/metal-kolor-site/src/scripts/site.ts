import { startMotion } from './motion';
import { entrance } from './entrance';
/** Sections add their own scroll moments with `import { ready } from '../../scripts/site'; ready.then(() => scrollMoment(...))`. */
export const ready = startMotion(entrance).ready;
