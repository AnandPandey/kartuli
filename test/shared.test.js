import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as kartuli from '../src/index.js';

const cases = JSON.parse(readFileSync(new URL('../shared/cases.json', import.meta.url), 'utf8'));
const camel = (name) => name.replace(/_(.)/g, (_, letter) => letter.toUpperCase());

test('shared cases, also used by the Python version', () => {
  for (const [name, list] of Object.entries(cases)) {
    for (const [given, expected] of list) assert.equal(kartuli[camel(name)](...[given].flat()), expected, name);
  }
});
