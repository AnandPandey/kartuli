import test from 'node:test';
import assert from 'node:assert/strict';
import { hasGeorgian, matches, normalize, numberToWords, slugify, toGeorgian, toLatin } from '../src/index.js';

test('transliterates with the national system', () => {
  assert.equal(toLatin('წყალი'), "ts'q'ali");
  assert.equal(toLatin('საქართველო'), 'sakartvelo');
  assert.equal(toGeorgian("ch'ich'iko"), 'ჭიჭიქო');
});

test('every letter survives a round trip', () => {
  const alphabet = 'აბგდევზთიკლმნოპჟრსტუფქღყშჩცძწჭხჯჰ';
  assert.equal(toGeorgian(toLatin(alphabet)), alphabet);
});

test('matches casual Latin spelling', () => {
  for (const typed of ['წყალი', 'wyali', 'tsqali', "ts'q'ali"]) assert.equal(normalize(typed), normalize('წყალი'), typed);
  assert.ok(matches('ვარდების თაიგული', 'vardebi'));
  assert.ok(matches('ra girs mitana?', 'მიტან'));
  assert.ok(!matches('ტიტები', 'vardi'));
  assert.ok(!matches('ტიტები', '?!'));
});

test('writes numbers in words', () => {
  const words = {
    0: 'ნული', 20: 'ოცი', 21: 'ოცდაერთი', 40: 'ორმოცი', 75: 'სამოცდათხუთმეტი', 99: 'ოთხმოცდაცხრამეტი',
    100: 'ასი', 101: 'ას ერთი', 225: 'ორას ოცდახუთი', 1000: 'ათასი', 1995: 'ათას ცხრაას ოთხმოცდათხუთმეტი',
    2026: 'ორი ათას ოცდაექვსი', 1000000: 'ერთი მილიონი',
  };
  for (const [n, text] of Object.entries(words)) assert.equal(numberToWords(Number(n)), text);
  assert.equal(numberToWords(-5), 'მინუს ხუთი');
  assert.throws(() => numberToWords(1.5), RangeError);
});

test('makes slugs and detects Georgian', () => {
  assert.equal(slugify('ვარდების თაიგული, 2026!'), 'vardebis-taiguli-2026');
  assert.ok(hasGeorgian('hello გამარჯობა'));
  assert.ok(!hasGeorgian('hello'));
});
