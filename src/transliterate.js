import { NATIONAL } from './alphabet.js';

const TO_GEORGIAN = Object.fromEntries(Object.entries(NATIONAL).map(([ka, latin]) => [latin, ka]));
// Longest first, so that "ch'" wins over "ch".
const LATIN = new RegExp(Object.keys(TO_GEORGIAN).sort((a, b) => b.length - a.length).join('|'), 'g');

/** Georgian to Latin, national system: "წყალი" becomes "ts'q'ali". */
export const toLatin = (text) =>
  text.toLowerCase().replace(/[ა-ჰ]/g, (letter) => NATIONAL[letter] ?? letter);

/** Latin (national system, with apostrophes) back to Georgian. For casual typing use `normalize`. */
export const toGeorgian = (text) =>
  text.toLowerCase().replace(/[’ʼ`]/g, "'").replace(LATIN, (match) => TO_GEORGIAN[match]);
