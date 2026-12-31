// People type Georgian in Latin letters in many ways: "wyali", "tsqali", "ts'q'ali".
// Both spellings are reduced to one simple form that can be compared.
const CASUAL = {
  sh: 'შ', ch: 'ჩ', gh: 'გ', kh: 'ხ', ts: 'ც', dz: 'ძ', zh: 'ჟ',
  a: 'ა', b: 'ბ', c: 'ც', d: 'დ', e: 'ე', f: 'ფ', g: 'გ', h: 'ჰ', i: 'ი', j: 'ჯ', k: 'ქ', l: 'ლ',
  m: 'მ', n: 'ნ', o: 'ო', p: 'ფ', q: 'ქ', r: 'რ', s: 'ს', t: 'თ', u: 'უ', v: 'ვ', w: 'ც', x: 'ხ',
  y: 'ქ', z: 'ზ',
};
// Letters that casual Latin typing cannot tell apart.
const MERGED = { ტ: 'თ', კ: 'ქ', პ: 'ფ', ყ: 'ქ', ჭ: 'ჩ', წ: 'ც', ღ: 'გ' };

/** One comparable form for Georgian and casual Latin spelling. Not meant for display. */
export const normalize = (text) =>
  text
    .toLowerCase()
    .replace(/['’ʼ`]/g, '')
    .replace(/sh|ch|gh|kh|ts|dz|zh|[a-z]/g, (match) => CASUAL[match])
    .replace(/[ტკპყჭწღ]/g, (letter) => MERGED[letter])
    .replace(/[^ა-ჰ0-9]+/g, ' ')
    .trim();

/** True if `text` contains `query`, whichever alphabet either is typed in. */
export const matches = (text, query) => {
  const needle = normalize(query);
  return needle !== '' && normalize(text).includes(needle);
};
