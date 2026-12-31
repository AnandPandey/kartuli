import { toLatin } from './transliterate.js';

/** Web address part: "ვარდების თაიგული" becomes "vardebis-taiguli". */
export const slugify = (text) =>
  toLatin(text).replace(/['’ʼ`]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
